<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Attributes\Fillable;

#[Fillable([
    'name', 'email', 'phone', 'company', 'project_type', 
    'project_scale', 'budget_tier', 'message', 'attachment_path', 'status'
])]
class Inquiry extends Model
{
    // Simple table configuration
}
