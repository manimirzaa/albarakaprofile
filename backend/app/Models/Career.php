<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\MorphOne;
use Illuminate\Database\Eloquent\Attributes\Fillable;

#[Fillable(['title', 'department', 'location', 'type', 'description', 'requirements', 'benefits', 'salary_range', 'status', 'deadline'])]
class Career extends Model
{
    /**
     * Get the attributes that should be cast.
     */
    protected function casts(): array
    {
        return [
            'requirements' => 'array',
            'benefits' => 'array',
            'deadline' => 'date',
        ];
    }

    /**
     * Applications received for this job.
     */
    public function applications(): HasMany
    {
        return $this->hasMany(Application::class);
    }

    /**
     * SEO metadata.
     */
    public function seo(): MorphOne
    {
        return $this->morphOne(Seo::class, 'seoable');
    }
}
