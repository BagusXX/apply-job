<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Product;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class CatalogTest extends TestCase
{
    use RefreshDatabase;

    public function test_login_and_logout(): void
    {
        $this->get('/produk')->assertRedirect('/login');
        $this->get('/login')->assertOk();
        $this->getJson('/api/products')->assertUnauthorized();
        $user = User::factory()->create(['password' => bcrypt('password-for-test')]);
        $this->post('/login', ['email' => $user->email, 'password' => 'password-for-test'])
            ->assertRedirect('/produk');
        $this->assertAuthenticatedAs($user);
        $this->post('/logout')->assertRedirect('/login');
        $this->assertGuest();
    }

    public function test_catalog_validation_and_permissions(): void
    {
        $this->actingAs(User::factory()->create());
        $this->postJson('/api/products', ['price' => -1])
            ->assertJsonValidationErrors(['price', 'name', 'category_id']);
        $data = ['name' => 'Beras', 'price' => 15000, 'category_id' => Category::firstOrFail()->id];
        $id = $this->postJson('/api/products', $data)->assertCreated()->json('id');
        $url = "/api/products/$id";
        $this->get('/produk')->assertOk()->assertSee('Beras')->assertDontSee('data-delete');
        $this->getJson($url)->assertJsonPath('name', 'Beras');
        $data['name'] = 'Beras merah';
        $this->putJson($url, $data)->assertOk()->assertJsonPath('name', 'Beras merah');
        $this->deleteJson($url)->assertForbidden();
        $this->actingAs(User::factory()->create(['is_admin' => true]));
        $this->deleteJson($url)->assertNoContent();
        $this->getJson($url)->assertNotFound();
    }

    public function test_three_products_use_two_queries_instead_of_four(): void
    {
        $this->actingAs(User::factory()->create());
        $category = Category::firstOrFail();
        foreach (['Teh', 'Kopi', 'Susu'] as $name) {
            $category->products()->create(['name' => $name, 'price' => 5000]);
        }

        DB::enableQueryLog();
        DB::flushQueryLog();
        Product::all()->each(fn ($product) => $product->category->name);
        $this->assertCount(4, DB::getQueryLog());

        DB::flushQueryLog();
        $this->getJson('/api/products')->assertOk()->assertJsonCount(3, 'data')
            ->assertJsonPath('data.0.category.name', $category->name);
        $this->assertCount(2, DB::getQueryLog());
        DB::disableQueryLog();
    }
}
