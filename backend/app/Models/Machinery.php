<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Attributes\Fillable;

#[Fillable(['name', 'category', 'photo_path', 'specifications', 'quantity', 'status'])]
class Machinery extends Model
{
    /**
     * Get the attributes that should be cast.
     */
    protected function casts(): array
    {
        return [
            'specifications' => 'array',
            'quantity' => 'integer',
        ];
    }
}
