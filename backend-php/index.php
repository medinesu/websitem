<?php

require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/config/cors.php';
require_once __DIR__ . '/controllers/MessageController.php';
require_once __DIR__ . '/controllers/AboutController.php';
require_once __DIR__ . '/controllers/ContactController.php';
require_once __DIR__ . '/controllers/FeedbackController.php';

// ── CORS ──
handleCors();

// ── JSON response header ──
header('Content-Type: application/json; charset=utf-8');

// ── Parse request ──
$method = $_SERVER['REQUEST_METHOD'];
$uri    = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$uri    = rtrim($uri, '/');

// ── Helper: read JSON body ──
function getJsonBody(): array {
    $raw = file_get_contents('php://input');
    return json_decode($raw, true) ?? [];
}

// ── Helper: send JSON response ──
function jsonResponse(array $data, int $status = 200): void {
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

// ── Helper: extract ID from path like /api/messages/5/read ──
function extractId(string $uri, string $prefix): ?int {
    $pattern = '#^' . preg_quote($prefix, '#') . '/(\d+)#';
    if (preg_match($pattern, $uri, $matches)) {
        return (int) $matches[1];
    }
    return null;
}

// ── Routing ──
try {
    $db = Database::getConnection();

    // --- Messages ---
    if ($uri === '/api/messages' && $method === 'GET') {
        $ctrl = new MessageController($db);
        $ctrl->getAll();
    } elseif ($uri === '/api/messages/unread' && $method === 'GET') {
        $ctrl = new MessageController($db);
        $ctrl->getUnread();
    } elseif ($uri === '/api/messages' && $method === 'POST') {
        $ctrl = new MessageController($db);
        $ctrl->create(getJsonBody());
    } elseif (preg_match('#^/api/messages/(\d+)/read$#', $uri, $m) && $method === 'PATCH') {
        $ctrl = new MessageController($db);
        $ctrl->markAsRead((int) $m[1]);
    }

    // --- Contact ---
    elseif ($uri === '/api/contact' && $method === 'POST') {
        $ctrl = new ContactController($db);
        $ctrl->submit(getJsonBody());
    }

    // --- About ---
    elseif ($uri === '/api/about' && $method === 'GET') {
        $ctrl = new AboutController($db);
        $lang = $_GET['lang'] ?? 'en';
        $ctrl->get($lang);
    } elseif ($uri === '/api/about' && $method === 'POST') {
        $ctrl = new AboutController($db);
        $ctrl->save(getJsonBody());
    }

    // --- Feedback ---
    elseif ($uri === '/api/feedback' && $method === 'GET') {
        $ctrl = new FeedbackController($db);
        $ctrl->getAll();
    } elseif ($uri === '/api/feedback/unreviewed' && $method === 'GET') {
        $ctrl = new FeedbackController($db);
        $ctrl->getUnreviewed();
    } elseif ($uri === '/api/feedback' && $method === 'POST') {
        $ctrl = new FeedbackController($db);
        $ctrl->submit(getJsonBody());
    } elseif (preg_match('#^/api/feedback/(\d+)/review$#', $uri, $m) && $method === 'PATCH') {
        $ctrl = new FeedbackController($db);
        $ctrl->markAsReviewed((int) $m[1]);
    }

    // --- 404 ---
    else {
        jsonResponse(['success' => false, 'message' => 'Route not found'], 404);
    }

} catch (PDOException $e) {
    error_log('Database error: ' . $e->getMessage());
    jsonResponse([
        'success'   => false,
        'message'   => 'An internal server error occurred',
        'timestamp' => date('c'),
    ], 500);
} catch (Exception $e) {
    error_log('Server error: ' . $e->getMessage());
    jsonResponse([
        'success'   => false,
        'message'   => 'An internal server error occurred',
        'timestamp' => date('c'),
    ], 500);
}
