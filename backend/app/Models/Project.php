<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\MorphOne;
use Illuminate\Database\Eloquent\Attributes\Fillable;

#[Fillable([
    'slug', 'title', 'description', 'client', 'location', 
    'completion_year', 'budget', 'scope', 'technologies', 
    'status', 'scheduled_publication_at'
])]
class Project extends Model
{
    /**
     * Get the attributes that should be cast.
     */
    protected function casts(): array
    {
        return [
            'technologies' => 'array',
            'scheduled_publication_at' => 'datetime',
        ];
    }

    /**
     * Categories associated with the project.
     */
    public function categories(): BelongsToMany
    {
        return $this->belongsToMany(Category::class, 'project_category');
    }

    /**
     * Images associated with the project.
     */
    public function images(): HasMany
    {
        return $this->hasMany(ProjectImage::class);
    }

    /**
     * Featured image for the project.
     */
    public function featuredImage()
    {
        return $this->hasOne(ProjectImage::class)->where('is_featured', true);
    }

    /**
     * SEO metadata.
     */
    public function seo(): MorphOne
    {
        return $this->morphOne(Seo::class, 'seoable');
    }
}
