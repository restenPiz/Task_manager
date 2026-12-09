<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class TaskManagementTest extends TestCase
{
    use RefreshDatabase;

    private function withCsrfToken(): static
    {
        $token = 'task-management-test-token';

        return $this->withSession(['_token' => $token])
            ->withHeader('X-CSRF-TOKEN', $token);
    }

    public function test_guests_are_redirected_to_login_from_task_pages(): void
    {
        $this->get(route('tasks.index'))
            ->assertRedirect(route('login'));
    }

    public function test_authenticated_users_can_view_their_tasks_and_create_form(): void
    {
        $user = User::factory()->create();
        $task = $user->tasks()->create([
            'title' => 'Prepare launch',
            'status' => 'in_progress',
            'priority' => 'high',
        ]);
        User::factory()->create()->tasks()->create([
            'title' => 'Another user task',
            'status' => 'todo',
            'priority' => 'low',
        ]);

        $this->actingAs($user)
            ->get(route('tasks.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('tasks/index')
                ->has('tasks.data', 1)
                ->where('tasks.data.0.id', $task->id)
                ->where('counts.all', 1));

        $this->get(route('tasks.create'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('tasks/create'));
    }

    public function test_users_can_create_tasks_with_validated_fields(): void
    {
        $user = User::factory()->create();

        $this->withCsrfToken()
            ->actingAs($user)
            ->post(route('tasks.store'), [
                'title' => 'Prepare launch',
                'description' => 'Review the final checklist.',
                'status' => 'in_progress',
                'priority' => 'high',
                'due_date' => '2026-12-15',
            ])
            ->assertSessionHasNoErrors()
            ->assertRedirect(route('tasks.index'));

        $this->assertDatabaseHas('tasks', [
            'user_id' => $user->id,
            'title' => 'Prepare launch',
            'description' => 'Review the final checklist.',
            'status' => 'in_progress',
            'priority' => 'high',
            'due_date' => '2026-12-15',
        ]);
    }

    public function test_task_creation_validates_title_status_and_priority(): void
    {
        $user = User::factory()->create();

        $this->withCsrfToken()
            ->actingAs($user)
            ->from(route('tasks.create'))
            ->post(route('tasks.store'), [
                'title' => '',
                'status' => 'blocked',
                'priority' => 'urgent',
            ])
            ->assertSessionHasErrors(['title', 'status', 'priority'])
            ->assertRedirect(route('tasks.create'));

        $this->assertDatabaseCount('tasks', 0);
    }

    public function test_users_can_edit_update_toggle_and_delete_their_tasks(): void
    {
        $user = User::factory()->create();
        $task = $user->tasks()->create([
            'title' => 'Draft plan',
            'status' => 'todo',
            'priority' => 'medium',
        ]);

        $this->actingAs($user)
            ->get(route('tasks.edit', $task))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('tasks/edit')
                ->where('task.id', $task->id));

        $this->withCsrfToken()->patch(route('tasks.update', $task), [
            'title' => 'Updated plan',
            'description' => 'Add project milestones.',
            'status' => 'in_progress',
            'priority' => 'high',
            'due_date' => null,
        ])->assertSessionHasNoErrors()
            ->assertRedirect(route('tasks.index'));

        $this->assertDatabaseHas('tasks', [
            'id' => $task->id,
            'user_id' => $user->id,
            'title' => 'Updated plan',
            'status' => 'in_progress',
        ]);

        $this->withCsrfToken()
            ->patch(route('tasks.toggle', $task))
            ->assertRedirect();
        $this->assertSame('done', $task->fresh()->status);

        $this->withCsrfToken()
            ->delete(route('tasks.destroy', $task))
            ->assertRedirect(route('tasks.index'));
        $this->assertDatabaseMissing('tasks', ['id' => $task->id]);
    }

    public function test_users_cannot_access_or_modify_another_users_task(): void
    {
        $owner = User::factory()->create();
        $task = $owner->tasks()->create([
            'title' => 'Private task',
            'status' => 'todo',
            'priority' => 'medium',
        ]);
        $otherUser = User::factory()->create();

        $this->actingAs($otherUser);

        $this->get(route('tasks.edit', $task))->assertNotFound();
        $this->withCsrfToken()->patch(route('tasks.update', $task), [
            'title' => 'Changed task',
            'status' => 'done',
            'priority' => 'low',
        ])->assertNotFound();
        $this->withCsrfToken()
            ->patch(route('tasks.toggle', $task))
            ->assertNotFound();
        $this->withCsrfToken()
            ->delete(route('tasks.destroy', $task))
            ->assertNotFound();

        $this->assertSame('Private task', $task->fresh()->title);
    }

    public function test_tasks_can_be_filtered_by_status_and_search_term(): void
    {
        $user = User::factory()->create();
        $user->tasks()->create([
            'title' => 'Prepare launch',
            'status' => 'todo',
            'priority' => 'high',
        ]);
        $user->tasks()->create([
            'title' => 'Review wireframes',
            'status' => 'in_progress',
            'priority' => 'medium',
        ]);

        $this->actingAs($user)
            ->get(route('tasks.index', ['status' => 'todo', 'search' => 'launch']))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->has('tasks.data', 1)
                ->where('tasks.data.0.title', 'Prepare launch'));
    }
}
