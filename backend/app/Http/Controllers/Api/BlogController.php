<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Blog;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;

class BlogController extends Controller
{
    /**
     * Display listing of published blogs.
     */
    public function index(Request $request): JsonResponse
    {
        $query = Blog::where('status', 'published');

        if ($request->has('tag')) {
            $query->where('tags', 'like', "%\"{$request->tag}\"%");
        }

        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('content', 'like', "%{$search}%");
            });
        }

        $blogs = $query->latest()->paginate($request->integer('per_page', 6));
        return response()->json($blogs);
    }

    /**
     * Display all blogs for administration.
     */
    public function adminIndex(Request $request): JsonResponse
    {
        $query = Blog::query();

        if ($request->has('search')) {
            $query->where('title', 'like', "%{$request->search}%");
        }

        $blogs = $query->latest()->paginate($request->integer('per_page', 10));
        return response()->json($blogs);
    }

    /**
     * Store new blog.
     */
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'author_name' => 'required|string|max:255',
            'status' => 'required|in:draft,published',
            'tags' => 'nullable|array',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:5120',
        ]);

        $imagePath = null;
        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('blogs', 'public');
            $imagePath = Storage::url($path);
        }

        $blog = Blog::create([
            'title' => $request->title,
            'slug' => Str::slug($request->title) . '-' . uniqid(),
            'content' => $request->content,
            'author_name' => $request->author_name,
            'status' => $request->status,
            'tags' => $request->tags ?? [],
            'image_path' => $imagePath,
        ]);

        // Add SEO
        $blog->seo()->create([
            'meta_title' => $blog->title . ' | Al-Baraka Associates',
            'meta_description' => Str::limit(strip_tags($blog->content), 150),
            'meta_keywords' => 'construction, news, ' . implode(',', $blog->tags ?? []),
        ]);

        return response()->json([
            'message' => 'Blog post created successfully',
            'blog' => $blog
        ], 211);
    }

    /**
     * Display specific blog.
     */
    public function show(string $slug): JsonResponse
    {
        $blog = Blog::with(['seo'])->where('slug', $slug)->firstOrFail();

        if ($blog->status === 'draft') {
            $user = auth('sanctum')->user();
            if (!$user || !$user->hasPermission('manage_blogs')) {
                return response()->json(['message' => 'Unauthorized access to this draft.'], 403);
            }
        }

        return response()->json($blog);
    }

    /**
     * Update the specified blog.
     */
    public function update(Request $request, int $id): JsonResponse
    {
        $blog = Blog::findOrFail($id);

        $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'author_name' => 'required|string|max:255',
            'status' => 'required|in:draft,published',
            'tags' => 'nullable|array',
        ]);

        $imagePath = $blog->image_path;
        if ($request->hasFile('image')) {
            $request->validate([
                'image' => 'image|mimes:jpeg,png,jpg,gif|max:5120',
            ]);
            // Delete old image
            if ($blog->image_path) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $blog->image_path));
            }
            $path = $request->file('image')->store('blogs', 'public');
            $imagePath = Storage::url($path);
        }

        $blog->update([
            'title' => $request->title,
            'content' => $request->content,
            'author_name' => $request->author_name,
            'status' => $request->status,
            'tags' => $request->tags ?? [],
            'image_path' => $imagePath,
        ]);

        // Update SEO
        $blog->seo()->updateOrCreate([], [
            'meta_title' => $blog->title . ' | Al-Baraka Associates',
            'meta_description' => Str::limit(strip_tags($blog->content), 150),
            'meta_keywords' => 'construction, news, ' . implode(',', $blog->tags ?? []),
        ]);

        return response()->json([
            'message' => 'Blog post updated successfully',
            'blog' => $blog
        ]);
    }

    /**
     * Remove the specified blog.
     */
    public function destroy(int $id): JsonResponse
    {
        $blog = Blog::findOrFail($id);

        if ($blog->image_path) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $blog->image_path));
        }

        $blog->delete();

        return response()->json([
            'message' => 'Blog post deleted successfully'
        ]);
    }
}
