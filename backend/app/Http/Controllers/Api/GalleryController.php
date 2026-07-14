<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Gallery;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;

class GalleryController extends Controller
{
    /**
     * Display a listing of the gallery items.
     */
    public function index(Request $request): JsonResponse
    {
        $query = Gallery::with('category');

        if ($request->has('category')) {
            $query->whereHas('category', function ($q) use ($request) {
                $q->where('slug', $request->category);
            });
        }

        $items = $query->latest()->paginate($request->integer('per_page', 12));
        return response()->json($items);
    }

    /**
     * Store a newly created gallery item.
     */
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'category_id' => 'required|exists:categories,id',
            'image' => 'required|image|mimes:jpeg,png,jpg,gif|max:5120',
            'is_featured' => 'boolean',
        ]);

        $path = $request->file('image')->store('gallery', 'public');

        $gallery = Gallery::create([
            'title' => $request->title,
            'category_id' => $request->category_id,
            'image_path' => Storage::url($path),
            'is_featured' => $request->boolean('is_featured', false),
        ]);

        return response()->json([
            'message' => 'Gallery image uploaded successfully',
            'gallery' => $gallery->load('category')
        ], 211);
    }

    /**
     * Remove the specified gallery item.
     */
    public function destroy(int $id): JsonResponse
    {
        $item = Gallery::findOrFail($id);

        // Delete from storage
        Storage::disk('public')->delete(str_replace('/storage/', '', $item->image_path));
        $item->delete();

        return response()->json([
            'message' => 'Gallery image deleted successfully'
        ]);
    }
}
