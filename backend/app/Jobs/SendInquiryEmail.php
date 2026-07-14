<?php

namespace App\Jobs;

use App\Models\Inquiry;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;

class SendInquiryEmail implements ShouldQueue
{
    use InteractsWithQueue, Queueable, SerializesModels;

    /**
     * Create a new job instance.
     */
    public function __construct(public Inquiry $inquiry)
    {
        //
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        // In a real application, you would send an email here.
        // e.g., Mail::to('admin@albaraka.com')->send(new InquiryReceivedMail($this->inquiry));
        
        Log::info("Asynchronous Queue Job Executing: Inquiry email sent for #{$this->inquiry->id} - Client: {$this->inquiry->name} ({$this->inquiry->email})");
    }
}
