<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Attributes\Fillable;

#[Fillable(['name', 'designation', 'qualification', 'experience', 'biography', 'linkedin', 'photo_path', 'sort_order'])]
class TeamMember extends Model
{
    /**
     * Get the attributes that should be cast.
     */
    protected function casts(): array
    {
        return [
            'sort_order' => 'integer',
        ];
    }
}
