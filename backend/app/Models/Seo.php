<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\MorphTo;
use Illuminate\Database\Eloquent\Attributes\Fillable;

#[Fillable(['seoable_type', 'seoable_id', 'meta_title', 'meta_description', 'meta_keywords'])]
class Seo extends Model
{
    /**
     * Get the owning seoable model.
     */
    public function seoable(): MorphTo
    {
        return $this->morphTo();
    }
}
