<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Attributes\Fillable;

#[Fillable(['project_id', 'image_path', 'is_featured'])]
class ProjectImage extends Model
{
    /**
     * Get the attributes that should be cast.
     */
    protected function casts(): array
    {
        return [
            'is_featured' => 'boolean',
        ];
    }

    /**
     * Project associated with the image.
     */
    public function project(): BelongsTo
    {
        return $this->belongsTo(Project::class);
    }
}
