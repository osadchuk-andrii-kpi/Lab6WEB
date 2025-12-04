<?php
header('Content-Type: application/json; charset=utf-8');

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);

if (!$data || !isset($data['items']) || !is_array($data['items'])) {
    echo json_encode([
        'success' => false,
        'message' => 'Invalid data'
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

// можна трохи почистити елементи
$items = [];
foreach ($data['items'] as $item) {
    $title = isset($item['title']) ? trim($item['title']) : '';
    $content = isset($item['content']) ? trim($item['content']) : '';
    $items[] = [
        'title' => $title,
        'content' => $content
    ];
}

$fileData = [
    'items' => $items
];

file_put_contents('accordion.json', json_encode($fileData, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));

echo json_encode([
    'success' => true,
    'message' => 'Saved',
    'updatedAt' => time()
], JSON_UNESCAPED_UNICODE);
