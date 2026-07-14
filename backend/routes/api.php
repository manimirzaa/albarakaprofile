<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\BlogController;
use App\Http\Controllers\Api\CareerController;
use App\Http\Controllers\Api\CertificationController;
use App\Http\Controllers\Api\ClientController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\GalleryController;
use App\Http\Controllers\Api\InquiryController;
use App\Http\Controllers\Api\MachineryController;
use App\Http\Controllers\Api\ProjectController;
use App\Http\Controllers\Api\ServiceController;
use App\Http\Controllers\Api\SettingController;
use App\Http\Controllers\Api\TestimonialController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Public Routes
|--------------------------------------------------------------------------
*/

// Auth
Route::post('/login', [AuthController::class, 'login']);

// Services
Route::get('/services', [ServiceController::class, 'index']);
Route::get('/services/{slug}', [ServiceController::class, 'show']);

// Projects
Route::get('/projects', [ProjectController::class, 'index']);
Route::get('/projects/{slug}', [ProjectController::class, 'show']);

// Blogs
Route::get('/blogs', [BlogController::class, 'index']);
Route::get('/blogs/{slug}', [BlogController::class, 'show']);

// Gallery
Route::get('/gallery', [GalleryController::class, 'index']);

// Certifications
Route::get('/certifications', [CertificationController::class, 'index']);

// Machinery
Route::get('/machinery', [MachineryController::class, 'index']);

// Team Members
Route::get('/team', [TeamMemberController::class, 'index']);

// Clients & Testimonials
Route::get('/clients', [ClientController::class, 'index']);
Route::get('/testimonials', [TestimonialController::class, 'index']);

// Careers
Route::get('/careers', [CareerController::class, 'index']);
Route::get('/careers/{id}', [CareerController::class, 'show']);
Route::post('/careers/{id}/apply', [CareerController::class, 'apply']);

// Settings
Route::get('/settings', [SettingController::class, 'index']);

// Inquiries & Newsletters
Route::post('/inquiries', [InquiryController::class, 'store']);
Route::post('/newsletters/subscribe', [NewsletterController::class, 'subscribe']);


/*
|--------------------------------------------------------------------------
| Authenticated (Admin) Routes
|--------------------------------------------------------------------------
*/
Route::middleware('auth:sanctum')->group(function () {
    // Auth
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    // Admin Dashboard & Logs
    Route::get('/admin/analytics', [DashboardController::class, 'analytics']);
    Route::get('/admin/logs', [DashboardController::class, 'logs']);

    // Admin Settings
    Route::put('/settings', [SettingController::class, 'update'])->middleware('permission:manage_settings');

    // Admin Projects
    Route::get('/admin/projects', [ProjectController::class, 'adminIndex'])->middleware('permission:manage_projects');
    Route::post('/projects', [ProjectController::class, 'store'])->middleware('permission:manage_projects');
    Route::post('/projects/{id}', [ProjectController::class, 'update'])->middleware('permission:manage_projects'); // Multipart POST for updates
    Route::delete('/projects/{id}', [ProjectController::class, 'destroy'])->middleware('permission:manage_projects');

    // Admin Services
    Route::get('/admin/services', [ServiceController::class, 'adminIndex'])->middleware('permission:manage_services');
    Route::post('/services', [ServiceController::class, 'store'])->middleware('permission:manage_services');
    Route::put('/services/{id}', [ServiceController::class, 'update'])->middleware('permission:manage_services');
    Route::delete('/services/{id}', [ServiceController::class, 'destroy'])->middleware('permission:manage_services');

    // Admin Blogs
    Route::get('/admin/blogs', [BlogController::class, 'adminIndex'])->middleware('permission:manage_blogs');
    Route::post('/blogs', [BlogController::class, 'store'])->middleware('permission:manage_blogs');
    Route::post('/blogs/{id}', [BlogController::class, 'update'])->middleware('permission:manage_blogs'); // Multipart POST for updates
    Route::delete('/blogs/{id}', [BlogController::class, 'destroy'])->middleware('permission:manage_blogs');

    // Admin Gallery
    Route::post('/gallery', [GalleryController::class, 'store'])->middleware('permission:manage_gallery');
    Route::delete('/gallery/{id}', [GalleryController::class, 'destroy'])->middleware('permission:manage_gallery');

    // Admin Certifications
    Route::post('/certifications', [CertificationController::class, 'store'])->middleware('permission:manage_certifications');
    Route::post('/certifications/{id}', [CertificationController::class, 'update'])->middleware('permission:manage_certifications'); // Multipart POST for updates
    Route::delete('/certifications/{id}', [CertificationController::class, 'destroy'])->middleware('permission:manage_certifications');

    // Admin Machinery
    Route::post('/machinery', [MachineryController::class, 'store'])->middleware('permission:manage_machinery');
    Route::post('/machinery/{id}', [MachineryController::class, 'update'])->middleware('permission:manage_machinery'); // Multipart POST for updates
    Route::delete('/machinery/{id}', [MachineryController::class, 'destroy'])->middleware('permission:manage_machinery');

    // Admin Team Members
    Route::post('/team', [TeamMemberController::class, 'store'])->middleware('permission:manage_team');
    Route::post('/team/{id}', [TeamMemberController::class, 'update'])->middleware('permission:manage_team'); // Multipart POST for updates
    Route::delete('/team/{id}', [TeamMemberController::class, 'destroy'])->middleware('permission:manage_team');

    // Admin Clients
    Route::post('/clients', [ClientController::class, 'store'])->middleware('permission:manage_clients');
    Route::delete('/clients/{id}', [ClientController::class, 'destroy'])->middleware('permission:manage_clients');

    // Admin Testimonials
    Route::post('/testimonials', [TestimonialController::class, 'store'])->middleware('permission:manage_testimonials');
    Route::delete('/testimonials/{id}', [TestimonialController::class, 'destroy'])->middleware('permission:manage_testimonials');

    // Admin Careers & Applications
    Route::get('/admin/careers', [CareerController::class, 'adminIndex'])->middleware('permission:manage_careers');
    Route::post('/careers', [CareerController::class, 'store'])->middleware('permission:manage_careers');
    Route::put('/careers/{id}', [CareerController::class, 'update'])->middleware('permission:manage_careers');
    Route::delete('/careers/{id}', [CareerController::class, 'destroy'])->middleware('permission:manage_careers');
    Route::get('/admin/applications', [CareerController::class, 'allApplications'])->middleware('permission:manage_careers');
    Route::put('/admin/applications/{id}/status', [CareerController::class, 'updateApplicationStatus'])->middleware('permission:manage_careers');

    // Admin Inquiries & Newsletter Management
    Route::get('/admin/inquiries', [InquiryController::class, 'index'])->middleware('permission:manage_inquiries');
    Route::put('/admin/inquiries/{id}/status', [InquiryController::class, 'updateStatus'])->middleware('permission:manage_inquiries');
    Route::get('/admin/subscribers', [NewsletterController::class, 'index'])->middleware('permission:manage_inquiries');
    Route::delete('/admin/subscribers/{id}', [NewsletterController::class, 'destroy'])->middleware('permission:manage_inquiries');
});
