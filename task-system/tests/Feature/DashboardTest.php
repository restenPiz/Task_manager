<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class DashboardTest extends TestCase
{
    use RefreshDatabase;

    public function test_guests_are_redirected_to_the_login_page()
    {
        $response = $this->get(route('dashboard'));
        $response->assertRedirect(route('login'));
    }

    public function test_authenticated_users_can_visit_the_dashboard()
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $response = $this->get(route('dashboard'));
        $response->assertOk();
    }

    public function test_dashboard_summary_uses_only_the_authenticated_users_tasks()
    {
        $user = User::factory()->create();
        $user->tasks()->create([
            'title' => 'Finish project plan',
            'status' => 'in_progress',
            'priority' => 'high',
        ]);
        User::factory()->create()->tasks()->create([
            'title' => 'Someone else task',
            'status' => 'todo',
            'priority' => 'low',
        ]);

        $this->actingAs($user)
            ->get(route('dashboard'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('dashboard')
                ->where('stats.total', 1)
                ->where('stats.in_progress', 1)
                ->where('stats.todo', 0)
                ->has('tasks', 1));
    }
}
