<?php
declare(strict_types=1);

namespace Petopia\Services;

use InvalidArgumentException;
use Petopia\Contracts\PetRepositoryInterface;
use Petopia\Models\Pet;

class PetCatalogService
{
    private const ALLOWED_CATEGORIES = ['kucing', 'anjing', 'burung', 'ikan', 'hamster', 'kelinci'];

    public function __construct(private PetRepositoryInterface $repository) {}

    public function getCatalog(?string $category, ?string $keyword): array
    {
        $cleanCategory = $category ? strtolower(trim($category)) : null;
        if ($cleanCategory !== null && $cleanCategory !== '' && !in_array($cleanCategory, self::ALLOWED_CATEGORIES, true)) {
            throw new InvalidArgumentException("Kategori hewan tidak valid.");
        }

        $cleanKeyword = $keyword ? htmlspecialchars(trim($keyword), ENT_QUOTES, 'UTF-8') : null;
        $pets = $this->repository->findAll($cleanCategory, $cleanKeyword);

        return array_map(fn(Pet $pet): array => $pet->toArray(), $pets);
    }
}