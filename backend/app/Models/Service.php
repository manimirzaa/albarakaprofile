<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\MorphOne;
use Illuminate\Database\Eloquent\Attributes\Fillable;

#[Fillable(['slug', 'title', 'icon', 'summary', 'content', 'image_path', 'is_active'])]
class Service extends Model
{
    /**
     * Get the service's SEO metadata.
     */
    public function seo(): MorphOne
    {
        return $this->morphOne(Seo::class, 'seoable');
    }
}
