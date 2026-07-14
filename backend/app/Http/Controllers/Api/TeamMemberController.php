<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\TeamMember;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;

class TeamMemberController extends Controller
{
    /**
     * Display a listing of team members.
     */
    public function index(): JsonResponse
    {
        $team = TeamMember::orderBy('sort_order', 'asc')->get();
        return response()->json($team);
    }

    /**
     * Store a newly created team member.
     */
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'designation' => 'required|string|max:255',
            'qualification' => 'required|string|max:255',
            'experience' => 'required|string|max:255',
            'biography' => 'required|string',
            'linkedin' => 'nullable|url',
            'photo' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:5120',
            'sort_order' => 'integer',
        ]);

        $photoPath = null;
        if ($request->hasFile('photo')) {
            $path = $request->file('photo')->store('team', 'public');
            $photoPath = Storage::url($path);
        }

        $member = TeamMember::create([
            'name' => $request->name,
            'designation' => $request->designation,
            'qualification' => $request->qualification,
            'experience' => $request->experience,
            'biography' => $request->biography,
            'linkedin' => $request->linkedin,
            'photo_path' => $photoPath,
            'sort_order' => $request->integer('sort_order', 0),
        ]);

        return response()->json([
            'message' => 'Team member added successfully',
            'member' => $member
        ], 211);
    }

    /**
     * Update the specified team member.
     */
    public function update(Request $request, int $id): JsonResponse
    {
        $member = TeamMember::findOrFail($id);

        $request->validate([
            'name' => 'required|string|max:255',
            'designation' => 'required|string|max:255',
            'qualification' => 'required|string|max:255',
            'experience' => 'required|string|max:255',
            'biography' => 'required|string',
            'linkedin' => 'nullable|url',
            'sort_order' => 'integer',
        ]);

        $photoPath = $member->photo_path;
        if ($request->hasFile('photo')) {
            $request->validate(['photo' => 'image|mimes:jpeg,png,jpg,gif|max:5120']);
            if ($member->photo_path) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $member->photo_path));
            }
            $path = $request->file('photo')->store('team', 'public');
            $photoPath = Storage::url($path);
        }

        $member->update([
            'name' => $request->name,
            'designation' => $request->designation,
            'qualification' => $request->qualification,
            'experience' => $request->experience,
            'biography' => $request->biography,
            'linkedin' => $request->linkedin,
            'photo_path' => $photoPath,
            'sort_order' => $request->integer('sort_order', 0),
        ]);

        return response()->json([
            'message' => 'Team member updated successfully',
            'member' => $member
        ]);
    }

    /**
     * Remove the specified team member.
     */
    public function destroy(int $id): JsonResponse
    {
        $member = TeamMember::findOrFail($id);

        if ($member->photo_path) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $member->photo_path));
        }

        $member->delete();

        return response()->json([
            'message' => 'Team member deleted successfully'
        ]);
    }
}
