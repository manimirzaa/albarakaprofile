<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Newsletter;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class NewsletterController extends Controller
{
    /**
     * Display a listing of newsletter subscribers (Admin).
     */
    public function index(): JsonResponse
    {
        $subscribers = Newsletter::latest()->get();
        return response()->json($subscribers);
    }

    /**
     * Subscribe to the newsletter.
     */
    public function subscribe(Request $request): JsonResponse
    {
        $request->validate([
            'email' => 'required|email|max:255',
        ]);

        $sub = Newsletter::updateOrCreate(
            ['email' => $request->email],
            ['is_active' => true]
        );

        return response()->json([
            'message' => 'Thank you for subscribing to our newsletter.',
            'subscriber' => $sub
        ], 211);
    }

    /**
     * Deactivate a subscriber (Admin/Unsubscribe).
     */
    public function destroy(int $id): JsonResponse
    {
        $sub = Newsletter::findOrFail($id);
        $sub->delete();

        return response()->json([
            'message' => 'Subscriber unsubscribed successfully'
        ]);
    }
}
