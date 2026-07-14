<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Attributes\Fillable;

#[Fillable(['slug', 'name', 'type'])]
class Category extends Model
{
    /**
     * Projects belonging to this category.
     */
    public function projects(): BelongsToMany
    {
        return $this->belongsToMany(Project::class, 'project_category');
    }

    /**
     * Gallery items belonging to this category.
     */
    public function galleryItems(): HasMany
    {
        return $this->hasMany(Gallery::class);
    }
}
