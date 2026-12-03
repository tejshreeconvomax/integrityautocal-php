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
?><!doctype html>
<html lang="en" class="inter_7b064e0d-module__MOT0tq__variable bebas_neue_54a8fb21-module__J0bW5a__variable space_mono_7a76e90a-module__3OByLW__variable h-full antialiased">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title><?= e($pageTitle) ?></title><meta name="description" content="<?= e($post[5] ?? 'Ceramic coating, paint correction, detailing, window tint, and boat detailing in the South Bay.') ?>"><meta property="og:title" content="<?= e($pageTitle) ?>"><meta property="og:description" content="<?= e($post[5] ?? 'Ceramic coating, paint correction, detailing and tint in Redondo Beach, CA.') ?>"><meta property="og:type" content="<?= isset($post) ? 'article' : 'website' ?>"><meta name="twitter:card" content="summary_large_image"><?php if (isset($post)): ?><meta property="og:image" content="https://integrityautocal.com/assets/images/<?= e($post[6]) ?>"><?php endif ?><link rel="icon" href="/assets/images/favicon.ico"><link rel="stylesheet" href="/assets/css/reference/2hv-bf-j02ghi.css"><link rel="stylesheet" href="/assets/css/reference/1e27j_g6teobk.css"><link rel="stylesheet" href="/assets/css/reference/19b3tl0qbx2cf.css"><link rel="stylesheet" href="/assets/css/reference-overrides.css"></head>
<body class="min-h-full flex flex-col bg-ink text-off selection:bg-red selection:text-white">
