<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Inquiry;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;

class InquiryController extends Controller
{
    /**
     * Display a listing of client inquiries (Admin).
     */
    public function index(): JsonResponse
    {
        $inquiries = Inquiry::latest()->get();
        return response()->json($inquiries);
    }

    /**
     * Store a newly created inquiry.
     */
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'required|string|max:255',
            'company' => 'nullable|string|max:255',
            'project_type' => 'required|string|max:255',
            'project_scale' => 'nullable|string|max:255',
            'budget_tier' => 'required|string|max:255',
            'message' => 'nullable|string',
            'attachment' => 'nullable|file|mimes:pdf,zip,doc,docx,jpg,jpeg,png|max:20480', // Limit to 20MB
        ]);

        $attachmentPath = null;
        if ($request->hasFile('attachment')) {
            $path = $request->file('attachment')->store('inquiries', 'public');
            $attachmentPath = Storage::url($path);
        }

        $inquiry = Inquiry::create([
            'name' => $request->name,
            'email' => $request->email,
            'phone' => $request->phone,
            'company' => $request->company,
            'project_type' => $request->project_type,
            'project_scale' => $request->project_scale,
            'budget_tier' => $request->budget_tier,
            'message' => $request->message,
            'attachment_path' => $attachmentPath,
            'status' => 'unread',
        ]);

        // Dispatch Asynchronous Queue Job
        \App\Jobs\SendInquiryEmail::dispatch($inquiry);

        return response()->json([
            'message' => 'Your inquiry has been submitted. Our planning division will contact you shortly.',
            'inquiry' => $inquiry
        ], 211);
    }

    /**
     * Update inquiry read/archive status (Admin).
     */
    public function updateStatus(Request $request, int $id): JsonResponse
    {
        $inquiry = Inquiry::findOrFail($id);

        $request->validate([
            'status' => 'required|in:unread,read,archived',
        ]);

        $inquiry->update([
            'status' => $request->status,
        ]);

        return response()->json([
            'message' => 'Inquiry status updated successfully',
            'inquiry' => $inquiry
        ]);
    }
}
