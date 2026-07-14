<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Project;
use App\Models\Service;
use App\Models\Inquiry;
use App\Models\Application;
use App\Models\Blog;
use App\Models\Machinery;
use App\Models\ActivityLog;
use Illuminate\Http\JsonResponse;

class DashboardController extends Controller
{
    /**
     * Get analytical stats for admin dashboard.
     */
    public function analytics(): JsonResponse
    {
        return response()->json([
            'projects_count' => Project::count(),
            'services_count' => Service::count(),
            'inquiries_total' => Inquiry::count(),
            'inquiries_unread' => Inquiry::where('status', 'unread')->count(),
            'applications_total' => Application::count(),
            'applications_pending' => Application::where('status', 'pending')->count(),
            'blogs_count' => Blog::count(),
            'machinery_count' => Machinery::count(),
            'recent_logs' => ActivityLog::with('user')->latest()->limit(5)->get(),
        ]);
    }

    /**
     * Get system activity logs.
     */
    public function logs(): JsonResponse
    {
        $logs = ActivityLog::with('user')->latest()->paginate(20);
        return response()->json($logs);
    }
}
