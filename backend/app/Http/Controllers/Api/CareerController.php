<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Career;
use App\Models\Application;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;

class CareerController extends Controller
{
    /**
     * Display a listing of open careers.
     */
    public function index(): JsonResponse
    {
        $careers = Career::where('status', 'open')
            ->where(function ($q) {
                $q->whereNull('deadline')
                  ->orWhere('deadline', '>=', now()->toDateString());
            })
            ->latest()
            ->get();

        return response()->json($careers);
    }

    /**
     * Display all career postings for administration.
     */
    public function adminIndex(): JsonResponse
    {
        $careers = Career::withCount('applications')->latest()->get();
        return response()->json($careers);
    }

    /**
     * Store new career posting.
     */
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'department' => 'required|string|max:255',
            'location' => 'required|string|max:255',
            'type' => 'required|in:full_time,part_time,contract,internship',
            'description' => 'required|string',
            'requirements' => 'nullable|array',
            'benefits' => 'nullable|array',
            'salary_range' => 'nullable|string',
            'status' => 'required|in:open,closed',
            'deadline' => 'nullable|date',
        ]);

        $career = Career::create([
            'title' => $request->title,
            'department' => $request->department,
            'location' => $request->location,
            'type' => $request->type,
            'description' => $request->description,
            'requirements' => $request->requirements ?? [],
            'benefits' => $request->benefits ?? [],
            'salary_range' => $request->salary_range,
            'status' => $request->status,
            'deadline' => $request->deadline,
        ]);

        return response()->json([
            'message' => 'Career posting created successfully',
            'career' => $career
        ], 211);
    }

    /**
     * Display specific career posting.
     */
    public function show(int $id): JsonResponse
    {
        $career = Career::findOrFail($id);
        return response()->json($career);
    }

    /**
     * Update the specified career posting.
     */
    public function update(Request $request, int $id): JsonResponse
    {
        $career = Career::findOrFail($id);

        $request->validate([
            'title' => 'required|string|max:255',
            'department' => 'required|string|max:255',
            'location' => 'required|string|max:255',
            'type' => 'required|in:full_time,part_time,contract,internship',
            'description' => 'required|string',
            'requirements' => 'nullable|array',
            'benefits' => 'nullable|array',
            'salary_range' => 'nullable|string',
            'status' => 'required|in:open,closed',
            'deadline' => 'nullable|date',
        ]);

        $career->update([
            'title' => $request->title,
            'department' => $request->department,
            'location' => $request->location,
            'type' => $request->type,
            'description' => $request->description,
            'requirements' => $request->requirements ?? [],
            'benefits' => $request->benefits ?? [],
            'salary_range' => $request->salary_range,
            'status' => $request->status,
            'deadline' => $request->deadline,
        ]);

        return response()->json([
            'message' => 'Career posting updated successfully',
            'career' => $career
        ]);
    }

    /**
     * Remove the specified career posting.
     */
    public function destroy(int $id): JsonResponse
    {
        $career = Career::findOrFail($id);
        $career->delete();

        return response()->json([
            'message' => 'Career posting deleted successfully'
        ]);
    }

    /**
     * Submit an online job application.
     */
    public function apply(Request $request, int $id): JsonResponse
    {
        $career = Career::findOrFail($id);

        if ($career->status !== 'open') {
            return response()->json(['message' => 'This job vacancy is no longer open.'], 400);
        }

        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'required|string|max:255',
            'resume' => 'required|file|mimes:pdf,doc,docx|max:10240', // Limit to 10MB
            'cover_letter' => 'nullable|string',
        ]);

        $resumePath = null;
        if ($request->hasFile('resume')) {
            $path = $request->file('resume')->store('resumes', 'public');
            $resumePath = Storage::url($path);
        }

        $application = Application::create([
            'career_id' => $career->id,
            'name' => $request->name,
            'email' => $request->email,
            'phone' => $request->phone,
            'resume_path' => $resumePath,
            'cover_letter' => $request->cover_letter,
            'status' => 'pending',
        ]);

        return response()->json([
            'message' => 'Your application has been submitted successfully.',
            'application' => $application
        ], 211);
    }

    /**
     * List all applications (Admin).
     */
    public function allApplications(): JsonResponse
    {
        $apps = Application::with('career')->latest()->get();
        return response()->json($apps);
    }

    /**
     * Update candidate application status (Admin).
     */
    public function updateApplicationStatus(Request $request, int $id): JsonResponse
    {
        $app = Application::findOrFail($id);

        $request->validate([
            'status' => 'required|in:pending,reviewed,shortlisted,rejected',
        ]);

        $app->update([
            'status' => $request->status,
        ]);

        return response()->json([
            'message' => 'Candidate application status updated to ' . $request->status,
            'application' => $app
        ]);
    }
}
