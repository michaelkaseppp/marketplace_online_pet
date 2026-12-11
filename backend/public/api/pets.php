<?php
declare(strict_types=1);

require_once __DIR__ . '/../../vendor/autoload.php';

use Petopia\Controllers\PetController;
use Petopia\Repositories\PdoPetRepository;
use Petopia\Services\PetCatalogService;

try {
    $dsn = $_ENV['DB_DSN'] ?? 'mysql:host=127.0.0.1;dbname=petopia_db;charset=utf8mb4';
    $pdo = new PDO($dsn, $_ENV['DB_USER'] ?? 'root', $_ENV['DB_PASS'] ?? '', [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    ]);

    $repository = new PdoPetRepository($pdo);
    $service    = new PetCatalogService($repository);
    $controller = new PetController($service);

    $controller->index($_GET);
} catch (Throwable $e) {
    header('Content-Type: application/json; charset=utf-8');
    http_response_code(500);
    echo json_encode([
        'status'  => 'error',
        'message' => 'Koneksi database gagal: ' . $e->getMessage(),
        'data'    => [],
    ], JSON_PRETTY_PRINT);
}