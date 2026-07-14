<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Client;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;

class ClientController extends Controller
{
    /**
     * Display a listing of client logos.
     */
    public function index(Request $request): JsonResponse
    {
        $query = Client::query();

        if ($request->boolean('featured')) {
            $query->where('is_featured', true);
        }

        $clients = $query->orderBy('name', 'asc')->get();
        return response()->json($clients);
    }

    /**
     * Store a newly created client.
     */
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'type' => 'required|in:government,private,developer,industrial',
            'is_featured' => 'boolean',
            'logo' => 'required|image|mimes:jpeg,png,jpg,gif|max:5120',
        ]);

        $logoPath = null;
        if ($request->hasFile('logo')) {
            $path = $request->file('logo')->store('clients', 'public');
            $logoPath = Storage::url($path);
        }

        $client = Client::create([
            'name' => $request->name,
            'type' => $request->type,
            'is_featured' => $request->boolean('is_featured', false),
            'logo_path' => $logoPath,
        ]);

        return response()->json([
            'message' => 'Client brand added successfully',
            'client' => $client
        ], 211);
    }

    /**
     * Remove the specified client.
     */
    public function destroy(int $id): JsonResponse
    {
        $client = Client::findOrFail($id);

        if ($client->logo_path) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $client->logo_path));
        }

        $client->delete();

        return response()->json([
            'message' => 'Client brand deleted successfully'
        ]);
    }
}
