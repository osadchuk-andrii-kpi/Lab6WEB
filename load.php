<?php
header('Content-Type: application/json; charset=utf-8');

$file = 'accordion.json';

if (!file_exists($file)) {
    echo json_encode([
        'items' => [],
        'updatedAt' => null
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

$content = file_get_contents($file);
$data = json_decode($content, true);

if (!$data || !isset($data['items'])) {
    echo json_encode([
        'items' => [],
        'updatedAt' => filemtime($file)
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

echo json_encode([
    'items' => $data['items'],
    'updatedAt' => filemtime($file)
], JSON_UNESCAPED_UNICODE);
