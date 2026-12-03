<?php
declare(strict_types=1);

// When this file is used as the PHP development server's router, let the
// server deliver real assets with their correct content types.
if (PHP_SAPI === 'cli-server') {
    $requestPath = rawurldecode(parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?? '/');
    $assetRoot = realpath(__DIR__ . '/assets');
    $requestedFile = realpath(__DIR__ . $requestPath);
    if ($assetRoot !== false && $requestedFile !== false &&
        str_starts_with($requestedFile, $assetRoot . DIRECTORY_SEPARATOR) && is_file($requestedFile)) {
        return false;
    }
}

require __DIR__ . '/components/bootstrap.php';

$path = trim(parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?? '/', '/');
$routes = [
    '' => 'home', 'contact-us' => 'contact', 'services/ceramic-coating' => 'ceramic-coating',
    'areas/redondo-beach' => 'redondo-beach', 'blog' => 'blog',
    'blog/how-long-does-ceramic-coating-last' => 'post-coating-duration',
    'blog/ceramic-coating-vs-wax-vs-ppf' => 'post-comparison',
    'blog/5-signs-your-car-needs-paint-correction' => 'post-paint-correction',
];
if (isset($routes[$path])) {
    if (str_starts_with($path, 'blog/')) $post = find_post(substr($path, 5));
    require __DIR__ . '/pages/reference/' . $routes[$path] . '.php';
    exit;
}

http_response_code(404);
require __DIR__ . '/components/reference/head.php';
?>
<main class="bg-ink text-off min-h-screen"><?php require __DIR__ . '/components/reference/nav.php'; require __DIR__ . '/components/reference/mobile-menu.php'; ?><section class="mx-auto max-w-[1600px] px-6 py-48 md:px-12"><p class="text-red">404</p><h1>PAGE NOT FOUND<span class="text-red">.</span></h1><p class="mt-6">The page you requested does not exist.</p><a class="mt-8 inline-block bg-red px-6 py-4 text-white" href="/">Back home →</a></section><?php require __DIR__ . '/components/reference/footer.php'; ?></main><script src="/assets/js/reference.js" defer></script></body></html>
