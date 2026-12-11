<?php
declare(strict_types=1);

namespace Petopia\Repositories;

use PDO;
use Petopia\Contracts\PetRepositoryInterface;
use Petopia\Models\Pet;

class PdoPetRepository implements PetRepositoryInterface
{
    public function __construct(private PDO $connection) {}

    public function findAll(?string $category = null, ?string $keyword = null): array
    {
        $sql = "SELECT id, name, category, breed, price, age_months, seller_verified, image_url 
                FROM pets WHERE 1=1";
        $params = [];

        if ($category !== null && $category !== '') {
            $sql .= " AND LOWER(category) = LOWER(:category)";
            $params[':category'] = $category;
        }

        if ($keyword !== null && $keyword !== '') {
            $sql .= " AND (LOWER(name) LIKE LOWER(:kw) OR LOWER(breed) LIKE LOWER(:kw))";
            $params[':kw'] = '%' . $keyword . '%';
        }

        $stmt = $this->connection->prepare($sql);
        $stmt->execute($params);
        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

        return array_map(fn(array $row): Pet => new Pet(
            (int) $row['id'],
            $row['name'],
            $row['category'],
            $row['breed'],
            (int) $row['price'],
            (int) $row['age_months'],
            (bool) $row['seller_verified'],
            $row['image_url']
        ), $rows);
    }

    public function findById(int $id): ?Pet
    {
        $stmt = $this->connection->prepare("SELECT * FROM pets WHERE id = :id LIMIT 1");
        $stmt->execute([':id' => $id]);
        $row = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$row) {
            return null;
        }

        return new Pet(
            (int) $row['id'],
            $row['name'],
            $row['category'],
            $row['breed'],
            (int) $row['price'],
            (int) $row['age_months'],
            (bool) $row['seller_verified'],
            $row['image_url']
        );
    }
}