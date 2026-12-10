<?php

namespace App\Http\Controllers;

use App\Http\Requests\TaskRequest;
use App\Models\Task;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class TaskController extends Controller
{
    public function index(Request $request): Response
    {
        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:100'],
            'status' => ['nullable', Rule::in(Task::STATUSES)],
            'priority' => ['nullable', Rule::in(Task::PRIORITIES)],
        ]);

        $userTasks = $request->user()->tasks();
        $tasks = (clone $userTasks)
            ->when($filters['status'] ?? null, fn (Builder $query, string $status) => $query->where('status', $status))
            ->when($filters['priority'] ?? null, fn (Builder $query, string $priority) => $query->where('priority', $priority))
            ->when($filters['search'] ?? null, function (Builder $query, string $search) {
                $query->where(function (Builder $query) use ($search) {
                    $query->where('title', 'like', "%{$search}%")
                        ->orWhere('description', 'like', "%{$search}%");
                });
            })
            ->orderByRaw('due_date IS NULL')
            ->orderBy('due_date')
            ->latest('created_at')
            ->paginate(10)
            ->withQueryString()
            ->through(fn (Task $task) => $this->taskData($task));

        $statusCounts = $userTasks
            ->selectRaw('status, COUNT(*) AS aggregate')
            ->groupBy('status')
            ->pluck('aggregate', 'status');

        return Inertia::render('tasks/index', [
            'tasks' => $tasks,
            'filters' => [
                'search' => $filters['search'] ?? '',
                'status' => $filters['status'] ?? '',
                'priority' => $filters['priority'] ?? '',
            ],
            'counts' => [
                'all' => $statusCounts->sum(),
                'todo' => (int) $statusCounts->get('todo', 0),
                'in_progress' => (int) $statusCounts->get('in_progress', 0),
                'done' => (int) $statusCounts->get('done', 0),
            ],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('tasks/create');
    }

    public function store(TaskRequest $request): RedirectResponse
    {
        $request->user()->tasks()->create($request->validated());

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Task created.')]);

        return to_route('tasks.index');
    }

    public function edit(Request $request, int $task): Response
    {
        $task = $request->user()->tasks()->findOrFail($task);

        return Inertia::render('tasks/edit', [
            'task' => $this->taskData($task),
        ]);
    }

    public function update(TaskRequest $request, int $task): RedirectResponse
    {
        $request->user()->tasks()->findOrFail($task)->update($request->validated());

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Task updated.')]);

        return to_route('tasks.index');
    }

    public function destroy(Request $request, int $task): RedirectResponse
    {
        $request->user()->tasks()->findOrFail($task)->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Task deleted.')]);

        return to_route('tasks.index');
    }

    public function toggle(Request $request, int $task): RedirectResponse
    {
        $task = $request->user()->tasks()->findOrFail($task);
        $task->update([
            'status' => $task->status === 'done' ? 'todo' : 'done',
        ]);

        return back();
    }

    /**
     * @return array{id: int, title: string, description: string|null, status: string, priority: string, due_date: string|null}
     */
    private function taskData(Task $task): array
    {
        return [
            'id' => $task->id,
            'title' => $task->title,
            'description' => $task->description,
            'status' => $task->status,
            'priority' => $task->priority,
            'due_date' => $task->due_date?->format('Y-m-d'),
        ];
    }
}
