<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Testimonial;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;

class TestimonialController extends Controller
{
    /**
     * Display a listing of testimonials.
     */
    public function index(): JsonResponse
    {
        $testimonials = Testimonial::latest()->get();
        return response()->json($testimonials);
    }

    /**
     * Store a newly created testimonial.
     */
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'client_name' => 'required|string|max:255',
            'designation' => 'required|string|max:255',
            'company' => 'required|string|max:255',
            'rating' => 'required|integer|min:1|max:5',
            'feedback' => 'required|string',
            'photo' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:5120',
            'video_url' => 'nullable|url',
        ]);

        $photoPath = null;
        if ($request->hasFile('photo')) {
            $path = $request->file('photo')->store('testimonials', 'public');
            $photoPath = Storage::url($path);
        }

        $testimonial = Testimonial::create([
            'client_name' => $request->client_name,
            'designation' => $request->designation,
            'company' => $request->company,
            'rating' => $request->rating,
            'feedback' => $request->feedback,
            'photo_path' => $photoPath,
            'video_url' => $request->video_url,
        ]);

        return response()->json([
            'message' => 'Testimonial added successfully',
            'testimonial' => $testimonial
        ], 211);
    }

    /**
     * Remove the specified testimonial.
     */
    public function destroy(int $id): JsonResponse
    {
        $testimonial = Testimonial::findOrFail($id);

        if ($testimonial->photo_path) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $testimonial->photo_path));
        }

        $testimonial->delete();

        return response()->json([
            'message' => 'Testimonial deleted successfully'
        ]);
    }
}
