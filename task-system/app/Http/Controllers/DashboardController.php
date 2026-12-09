<?php

namespace App\Http\Controllers;

use App\Models\Task;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $startOfWeek = now()->startOfWeek();
        $endOfWeek = now()->endOfWeek();

        $statusCounts = $request->user()->tasks()
            ->selectRaw('status, COUNT(*) AS aggregate')
            ->groupBy('status')
            ->pluck('aggregate', 'status');

        $weeklyActivityCounts = $request->user()->tasks()
            ->where('status', 'done')
            ->whereBetween('updated_at', [$startOfWeek, $endOfWeek])
            ->selectRaw('DATE(updated_at) AS activity_date, COUNT(*) AS aggregate')
            ->groupBy('activity_date')
            ->pluck('aggregate', 'activity_date');

        $weeklyActivity = collect(range(0, 6))->map(function (int $offset) use ($startOfWeek, $weeklyActivityCounts) {
            $date = $startOfWeek->copy()->addDays($offset);

            return [
                'day' => $date->format('D')[0],
                'label' => $date->format('D'),
                'completed' => (int) $weeklyActivityCounts->get($date->toDateString(), 0),
                'isToday' => $date->isToday(),
            ];
        });

        $tasks = $request->user()->tasks()
            ->orderByRaw('due_date IS NULL')
            ->orderBy('due_date')
            ->latest('created_at')
            ->limit(5)
            ->get()
            ->map(fn (Task $task) => [
                'id' => $task->id,
                'title' => $task->title,
                'description' => $task->description,
                'status' => $task->status,
                'priority' => $task->priority,
                'due_date' => $task->due_date?->format('Y-m-d'),
            ]);

        return Inertia::render('dashboard', [
            'stats' => [
                'total' => (int) $statusCounts->sum(),
                'todo' => (int) $statusCounts->get('todo', 0),
                'in_progress' => (int) $statusCounts->get('in_progress', 0),
                'done' => (int) $statusCounts->get('done', 0),
                'completed_this_week' => (int) $weeklyActivityCounts->sum(),
                'due_this_week' => $request->user()->tasks()
                    ->whereIn('status', ['todo', 'in_progress'])
                    ->whereBetween('due_date', [$startOfWeek->toDateString(), $endOfWeek->toDateString()])
                    ->count(),
                'overdue' => $request->user()->tasks()
                    ->whereIn('status', ['todo', 'in_progress'])
                    ->whereDate('due_date', '<', today())
                    ->count(),
            ],
            'tasks' => $tasks,
            'weeklyActivity' => $weeklyActivity,
        ]);
    }
}
