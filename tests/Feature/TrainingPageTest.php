<?php

namespace Tests\Feature;

use Tests\TestCase;

class TrainingPageTest extends TestCase
{
    public function test_training_page_is_accessible(): void
    {
        $response = $this->get('/');

        $response->assertOk();
        $response->assertSee('Apply Job Training');
        $response->assertSee('Belajar Laravel');
        $response->assertSee('js/lessons.js');
        $response->assertSee('js/learn.js');
        $response->assertSee('/latihan-lengkap');
    }

    public function test_full_training_is_still_accessible(): void
    {
        $response = $this->get('/latihan-lengkap');
        $response->assertOk();
        $response->assertSee('Latihan Full Stack Developer');
        $response->assertSee('Mulai dulu');
    }
}
