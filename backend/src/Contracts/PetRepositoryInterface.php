<?php
declare(strict_types=1);

namespace Petopia\Contracts;

use Petopia\Models\Pet;

interface PetRepositoryInterface
{
    /** @return Pet[] */
    public function findAll(?string $category = null, ?string $keyword = null): array;

    public function findById(int $id): ?Pet;
}