<?php
declare(strict_types=1);

define('POSTS', json_decode(file_get_contents(__DIR__ . '/posts.json'), true, 512, JSON_THROW_ON_ERROR));

function find_post(string $slug): ?array
{
    foreach (POSTS as $post) {
        if ($post[0] === $slug) return $post;
    }
    return null;
}

