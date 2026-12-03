<?php

declare(strict_types=1);
$pageTitles = [
    '' => 'Ceramic Coating & Auto Detailing | Integrity Auto Salon',
    'services/ceramic-coating' => 'Ceramic Coating in the South Bay | Integrity Auto Salon',
    'areas/redondo-beach' => 'Auto Detailing in Redondo Beach | Integrity Auto Salon',
    'contact-us' => 'Contact Integrity Auto Salon | South Bay Auto Detailing',
    'blog' => 'Auto Care Blog | Integrity Auto Salon',
];
$pageTitle = $pageTitles[$path] ?? (($post[1] ?? 'Integrity Auto Salon') . ' — Integrity Auto Salon');
?>
<!doctype html>
<html lang="en" class="document-001">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title><?= e($pageTitle) ?></title>
    <meta name="description" content="<?= e($post[5] ?? 'Ceramic coating, paint correction, detailing, window tint, and boat detailing in the South Bay.') ?>">
    <meta property="og:title" content="<?= e($pageTitle) ?>">
    <meta property="og:description" content="<?= e($post[5] ?? 'Ceramic coating, paint correction, detailing and tint in Redondo Beach, CA.') ?>">
    <meta property="og:type" content="<?= isset($post) ? 'article' : 'website' ?>">
    <meta name="twitter:card" content="summary_large_image"><?php if (isset($post)): ?>
        <meta property="og:image" content="https://integrityautocal.com/assets/images/<?= e($post[6]) ?>"><?php endif ?>
    <link rel="icon" href="/assets/images/favicon.ico">
    <link rel="stylesheet" href="/assets/css/app.css">
    <link rel="stylesheet" href="/assets/css/components/sections.css">
    <link rel="stylesheet" href="/assets/css/components/contact.css">
    <link rel="stylesheet" href="/assets/css/components/contact-popup.css">
    <link rel="stylesheet" href="/assets/css/components/overrides.css">
    <link rel="stylesheet" href="/assets/css/components/typography-parity.css">
</head>

<body class="document-002">
<?php require __DIR__ . '/../sections/contact-popup.php'; ?>

