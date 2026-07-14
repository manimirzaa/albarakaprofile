<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Service;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Str;

class ServiceController extends Controller
{
    /**
     * Display listing of active services.
     */
    public function index(): JsonResponse
    {
        $services = Service::where('is_active', true)->get();
        return response()->json($services);
    }

    /**
     * Display all services for administration.
     */
    public function adminIndex(): JsonResponse
    {
        $services = Service::all();
        return response()->json($services);
    }

    /**
     * Store new service.
     */
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'icon' => 'required|string|max:255',
            'summary' => 'required|string',
            'content' => 'required|string',
            'image_path' => 'nullable|string',
            'is_active' => 'boolean',
        ]);

        $service = Service::create([
            'title' => $request->title,
            'slug' => Str::slug($request->title),
            'icon' => $request->icon,
            'summary' => $request->summary,
            'content' => $request->content,
            'image_path' => $request->image_path,
            'is_active' => $request->boolean('is_active', true),
        ]);

        return response()->json([
            'message' => 'Service created successfully',
            'service' => $service
        ], 211);
    }

    /**
     * Display a specific service.
     */
    public function show(string $slug): JsonResponse
    {
        $service = Service::where('slug', $slug)->firstOrFail();
        return response()->json($service);
    }

    /**
     * Update the specified service.
     */
    public function update(Request $request, int $id): JsonResponse
    {
        $service = Service::findOrFail($id);

        $request->validate([
            'title' => 'required|string|max:255',
            'icon' => 'required|string|max:255',
            'summary' => 'required|string',
            'content' => 'required|string',
            'image_path' => 'nullable|string',
            'is_active' => 'boolean',
        ]);

        $service->update([
            'title' => $request->title,
            'slug' => Str::slug($request->title),
            'icon' => $request->icon,
            'summary' => $request->summary,
            'content' => $request->content,
            'image_path' => $request->image_path,
            'is_active' => $request->boolean('is_active', true),
        ]);

        return response()->json([
            'message' => 'Service updated successfully',
            'service' => $service
        ]);
    }

    /**
     * Remove the specified service.
     */
    public function destroy(int $id): JsonResponse
    {
        $service = Service::findOrFail($id);
        $service->delete();

        return response()->json([
            'message' => 'Service deleted successfully'
        ]);
    }
}
