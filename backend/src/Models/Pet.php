<?php
declare(strict_types=1);

namespace Petopia\Models;

class Pet
{
    public function __construct(
        private int $id,
        private string $name,
        private string $category,
        private string $breed,
        private int $price,
        private int $ageMonths,
        private bool $sellerVerified,
        private string $imageUrl
    ) {}

    public function toArray(): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'category' => $this->category,
            'breed' => $this->breed,
            'price' => $this->price,
            'age_months' => $this->ageMonths,
            'seller_verified' => $this->sellerVerified,
            'image_url' => $this->imageUrl,
        ];
    }
}