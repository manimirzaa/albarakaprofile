<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Certification;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;

class CertificationController extends Controller
{
    /**
     * Display a listing of the certifications.
     */
    public function index(): JsonResponse
    {
        $certs = Certification::orderBy('issue_date', 'desc')->get();
        return response()->json($certs);
    }

    /**
     * Store a newly created certification.
     */
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'certificate_number' => 'required|string|max:255',
            'issue_date' => 'required|date',
            'expiry_date' => 'nullable|date',
            'description' => 'required|string',
            'image' => 'required|image|mimes:jpeg,png,jpg,gif|max:5120',
            'pdf' => 'nullable|file|mimes:pdf|max:10240',
        ]);

        $imagePath = null;
        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('certificates', 'public');
            $imagePath = Storage::url($path);
        }

        $pdfPath = null;
        if ($request->hasFile('pdf')) {
            $path = $request->file('pdf')->store('certificates/pdfs', 'public');
            $pdfPath = Storage::url($path);
        }

        $cert = Certification::create([
            'title' => $request->title,
            'certificate_number' => $request->certificate_number,
            'issue_date' => $request->issue_date,
            'expiry_date' => $request->expiry_date,
            'description' => $request->description,
            'image_path' => $imagePath,
            'pdf_path' => $pdfPath,
        ]);

        return response()->json([
            'message' => 'Certification uploaded successfully',
            'certification' => $cert
        ], 211);
    }

    /**
     * Update the specified certification.
     */
    public function update(Request $request, int $id): JsonResponse
    {
        $cert = Certification::findOrFail($id);

        $request->validate([
            'title' => 'required|string|max:255',
            'certificate_number' => 'required|string|max:255',
            'issue_date' => 'required|date',
            'expiry_date' => 'nullable|date',
            'description' => 'required|string',
        ]);

        $imagePath = $cert->image_path;
        if ($request->hasFile('image')) {
            $request->validate(['image' => 'image|mimes:jpeg,png,jpg,gif|max:5120']);
            if ($cert->image_path) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $cert->image_path));
            }
            $path = $request->file('image')->store('certificates', 'public');
            $imagePath = Storage::url($path);
        }

        $pdfPath = $cert->pdf_path;
        if ($request->hasFile('pdf')) {
            $request->validate(['pdf' => 'file|mimes:pdf|max:10240']);
            if ($cert->pdf_path) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $cert->pdf_path));
            }
            $path = $request->file('pdf')->store('certificates/pdfs', 'public');
            $pdfPath = Storage::url($path);
        }

        $cert->update([
            'title' => $request->title,
            'certificate_number' => $request->certificate_number,
            'issue_date' => $request->issue_date,
            'expiry_date' => $request->expiry_date,
            'description' => $request->description,
            'image_path' => $imagePath,
            'pdf_path' => $pdfPath,
        ]);

        return response()->json([
            'message' => 'Certification updated successfully',
            'certification' => $cert
        ]);
    }

    /**
     * Remove the specified certification.
     */
    public function destroy(int $id): JsonResponse
    {
        $cert = Certification::findOrFail($id);

        if ($cert->image_path) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $cert->image_path));
        }

        if ($cert->pdf_path) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $cert->pdf_path));
        }

        $cert->delete();

        return response()->json([
            'message' => 'Certification deleted successfully'
        ]);
    }
}
