<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class LocaleTest extends TestCase
{
    use RefreshDatabase;

    private function withCsrfToken(): static
    {
        $token = 'locale-test-token';

        return $this->withSession(['_token' => $token])
            ->withHeader('X-CSRF-TOKEN', $token);
    }

    public function test_authenticated_users_can_change_and_keep_their_locale(): void
    {
        $user = User::factory()->create();

        $this->withCsrfToken()
            ->actingAs($user)
            ->patch(route('locale.update'), ['locale' => 'pt-PT'])
            ->assertRedirect();

        $this->assertSame('pt-PT', session('locale'));

        $this->get(route('tasks.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('locale', 'pt-PT'));

        $this->withCsrfToken()
            ->patch(route('locale.update'), ['locale' => 'en'])
            ->assertRedirect();

        $this->assertSame('en', session('locale'));
    }

    public function test_locale_switch_rejects_unsupported_locales(): void
    {
        $user = User::factory()->create();

        $this->withCsrfToken()
            ->actingAs($user)
            ->from(route('dashboard'))
            ->patch(route('locale.update'), ['locale' => 'fr'])
            ->assertSessionHasErrors('locale')
            ->assertRedirect(route('dashboard'));

        $this->assertNull(session('locale'));
    }

    public function test_task_validation_messages_follow_the_selected_locale(): void
    {
        $user = User::factory()->create();

        $this->withCsrfToken()
            ->withSession(['locale' => 'pt-PT'])
            ->actingAs($user)
            ->from(route('tasks.create'))
            ->post(route('tasks.store'), [
                'title' => '',
                'status' => 'todo',
                'priority' => 'medium',
            ])
            ->assertSessionHasErrors('title');

        $this->assertSame(
            'O campo título é obrigatório.',
            session('errors')->getBag('default')->first('title'),
        );
    }
}
