<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Attributes\Fillable;

#[Fillable(['career_id', 'name', 'email', 'phone', 'resume_path', 'cover_letter', 'status'])]
class Application extends Model
{
    /**
     * Get the job vacancy associated with this application.
     */
    public function career(): BelongsTo
    {
        return $this->belongsTo(Career::class);
    }
}
