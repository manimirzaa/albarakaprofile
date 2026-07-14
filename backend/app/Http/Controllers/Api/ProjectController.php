<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Project;
use App\Models\ProjectImage;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;

class ProjectController extends Controller
{
    /**
     * Display a listing of public projects.
     */
    public function index(Request $request): JsonResponse
    {
        $query = Project::with(['categories', 'featuredImage'])
            ->whereIn('status', ['public', 'featured']);

        // Filter by category
        if ($request->has('category')) {
            $query->whereHas('categories', function ($q) use ($request) {
                $q->where('slug', $request->category);
            });
        }

        // Filter by featured status
        if ($request->boolean('featured')) {
            $query->where('status', 'featured');
        }

        // Search query
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%")
                  ->orWhere('location', 'like', "%{$search}%")
                  ->orWhere('client', 'like', "%{$search}%");
            });
        }

        $projects = $query->latest()->paginate($request->integer('per_page', 9));

        return response()->json($projects);
    }

    /**
     * Display listing of all projects for admin dashboard.
     */
    public function adminIndex(Request $request): JsonResponse
    {
        $query = Project::with(['categories', 'featuredImage']);

        if ($request->has('search')) {
            $search = $request->search;
            $query->where('title', 'like', "%{$search}%")
                  ->orWhere('client', 'like', "%{$search}%");
        }

        $projects = $query->latest()->paginate($request->integer('per_page', 10));
        return response()->json($projects);
    }

    /**
     * Store a newly created project.
     */
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'client' => 'required|string|max:255',
            'location' => 'required|string|max:255',
            'completion_year' => 'required|string',
            'budget' => 'nullable|string',
            'scope' => 'required|string',
            'technologies' => 'nullable|array',
            'status' => 'required|in:public,private,featured,hidden,draft',
            'scheduled_publication_at' => 'nullable|date',
            'categories' => 'required|array',
            'categories.*' => 'exists:categories,id',
            'images' => 'nullable|array',
            'images.*' => 'image|mimes:jpeg,png,jpg,gif|max:5120',
        ]);

        $project = Project::create([
            'title' => $request->title,
            'slug' => Str::slug($request->title) . '-' . uniqid(),
            'description' => $request->description,
            'client' => $request->client,
            'location' => $request->location,
            'completion_year' => $request->completion_year,
            'budget' => $request->budget,
            'scope' => $request->scope,
            'technologies' => $request->technologies ?? [],
            'status' => $request->status,
            'scheduled_publication_at' => $request->scheduled_publication_at,
        ]);

        $project->categories()->sync($request->categories);

        // Handle image uploads
        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $index => $file) {
                $path = $file->store('projects', 'public');
                ProjectImage::create([
                    'project_id' => $project->id,
                    'image_path' => Storage::url($path),
                    'is_featured' => $index === 0, // Mark first image as featured
                ]);
            }
        }

        // Create SEO details
        $project->seo()->create([
            'meta_title' => $project->title . ' | Al-Baraka Associates',
            'meta_description' => Str::limit(strip_tags($project->description), 150),
            'meta_keywords' => 'construction, project, ' . $project->location,
        ]);

        return response()->json([
            'message' => 'Project created successfully',
            'project' => $project->load(['categories', 'images'])
        ], 211); // 201 Created
    }

    /**
     * Display a specific project.
     */
    public function show(string $slug): JsonResponse
    {
        $project = Project::with(['categories', 'images', 'seo'])->where('slug', $slug)->firstOrFail();

        // If the project is hidden or draft, restrict to administrators
        if (in_array($project->status, ['hidden', 'draft'])) {
            $user = auth('sanctum')->user();
            if (!$user || !$user->hasPermission('manage_projects')) {
                return response()->json(['message' => 'Unauthorized access to this project.'], 403);
            }
        }

        return response()->json($project);
    }

    /**
     * Update the specified project.
     */
    public function update(Request $request, int $id): JsonResponse
    {
        $project = Project::findOrFail($id);

        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'client' => 'required|string|max:255',
            'location' => 'required|string|max:255',
            'completion_year' => 'required|string',
            'budget' => 'nullable|string',
            'scope' => 'required|string',
            'technologies' => 'nullable|array',
            'status' => 'required|in:public,private,featured,hidden,draft',
            'scheduled_publication_at' => 'nullable|date',
            'categories' => 'required|array',
            'categories.*' => 'exists:categories,id',
        ]);

        $project->update([
            'title' => $request->title,
            'description' => $request->description,
            'client' => $request->client,
            'location' => $request->location,
            'completion_year' => $request->completion_year,
            'budget' => $request->budget,
            'scope' => $request->scope,
            'technologies' => $request->technologies ?? [],
            'status' => $request->status,
            'scheduled_publication_at' => $request->scheduled_publication_at,
        ]);

        $project->categories()->sync($request->categories);

        // Handle new image uploads if present
        if ($request->hasFile('images')) {
            $request->validate([
                'images' => 'array',
                'images.*' => 'image|mimes:jpeg,png,jpg,gif|max:5120',
            ]);

            // Optional: delete existing images if overriding.
            // For now, we append images to the project gallery.
            foreach ($request->file('images') as $file) {
                $path = $file->store('projects', 'public');
                ProjectImage::create([
                    'project_id' => $project->id,
                    'image_path' => Storage::url($path),
                    'is_featured' => false,
                ]);
            }
        }

        // Update SEO details
        $project->seo()->updateOrCreate([], [
            'meta_title' => $project->title . ' | Al-Baraka Associates',
            'meta_description' => Str::limit(strip_tags($project->description), 150),
            'meta_keywords' => 'construction, project, ' . $project->location,
        ]);

        return response()->json([
            'message' => 'Project updated successfully',
            'project' => $project->load(['categories', 'images'])
        ]);
    }

    /**
     * Remove the specified project.
     */
    public function destroy(int $id): JsonResponse
    {
        $project = Project::findOrFail($id);
        
        // Delete associated files from storage
        foreach ($project->images as $img) {
            $filename = basename($img->image_path);
            Storage::disk('public')->delete('projects/' . $filename);
        }

        $project->delete();

        return response()->json([
            'message' => 'Project deleted successfully'
        ]);
    }
}
