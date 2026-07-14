<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Machinery;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;

class MachineryController extends Controller
{
    /**
     * Display a listing of machinery.
     */
    public function index(Request $request): JsonResponse
    {
        $query = Machinery::query();

        if ($request->has('category')) {
            $query->where('category', $request->category);
        }

        $machinery = $query->orderBy('name', 'asc')->get();
        return response()->json($machinery);
    }

    /**
     * Store a newly created machinery item.
     */
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'category' => 'required|in:earth_moving,road_equipment,steel_fabrication,transport,concrete_equipment,generators,heavy_machinery',
            'quantity' => 'required|integer|min:1',
            'status' => 'required|in:active,maintenance,in_use',
            'specifications' => 'nullable|array',
            'photo' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:5120',
        ]);

        $photoPath = null;
        if ($request->hasFile('photo')) {
            $path = $request->file('photo')->store('machinery', 'public');
            $photoPath = Storage::url($path);
        }

        $machinery = Machinery::create([
            'name' => $request->name,
            'category' => $request->category,
            'quantity' => $request->quantity,
            'status' => $request->status,
            'specifications' => $request->specifications ?? [],
            'photo_path' => $photoPath,
        ]);

        return response()->json([
            'message' => 'Machinery item added successfully',
            'machinery' => $machinery
        ], 211);
    }

    /**
     * Update the specified machinery item.
     */
    public function update(Request $request, int $id): JsonResponse
    {
        $machinery = Machinery::findOrFail($id);

        $request->validate([
            'name' => 'required|string|max:255',
            'category' => 'required|in:earth_moving,road_equipment,steel_fabrication,transport,concrete_equipment,generators,heavy_machinery',
            'quantity' => 'required|integer|min:1',
            'status' => 'required|in:active,maintenance,in_use',
            'specifications' => 'nullable|array',
        ]);

        $photoPath = $machinery->photo_path;
        if ($request->hasFile('photo')) {
            $request->validate(['photo' => 'image|mimes:jpeg,png,jpg,gif|max:5120']);
            if ($machinery->photo_path) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $machinery->photo_path));
            }
            $path = $request->file('photo')->store('machinery', 'public');
            $photoPath = Storage::url($path);
        }

        $machinery->update([
            'name' => $request->name,
            'category' => $request->category,
            'quantity' => $request->quantity,
            'status' => $request->status,
            'specifications' => $request->specifications ?? [],
            'photo_path' => $photoPath,
        ]);

        return response()->json([
            'message' => 'Machinery item updated successfully',
            'machinery' => $machinery
        ]);
    }

    /**
     * Remove the specified machinery item.
     */
    public function destroy(int $id): JsonResponse
    {
        $machinery = Machinery::findOrFail($id);

        if ($machinery->photo_path) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $machinery->photo_path));
        }

        $machinery->delete();

        return response()->json([
            'message' => 'Machinery item deleted successfully'
        ]);
    }
}
