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
        $response->assertSee('Latihan Full Stack Developer');
        $response->assertSee('Mulai dulu');
    }
}
