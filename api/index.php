<?php

// Prepare storage directory in Vercel's writable /tmp folder
$storagePath = '/tmp/storage';
$cachePath = '/tmp/storage/framework/views';

if (!is_dir($cachePath)) {
    mkdir($cachePath, 0755, true);
}

// ITO YUNG KULANG KANINA: Set environment variables for writable paths
$_ENV['APP_STORAGE_PATH'] = $storagePath;
$_ENV['VIEW_COMPILED_PATH'] = $cachePath;

// Forward request to Laravel's public entry point
require __DIR__ . '/../public/index.php';