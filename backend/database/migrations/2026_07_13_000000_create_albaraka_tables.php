<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // 1. Roles Table
        Schema::create('roles', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->timestamps();
        });

        // 2. Permissions Table
        Schema::create('permissions', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->timestamps();
        });

        // 3. Role-User Pivot Table
        Schema::create('role_user', function (Blueprint $table) {
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('role_id')->constrained()->onDelete('cascade');
            $table->primary(['user_id', 'role_id']);
        });

        // 4. Permission-Role Pivot Table
        Schema::create('permission_role', function (Blueprint $table) {
            $table->foreignId('role_id')->constrained()->onDelete('cascade');
            $table->foreignId('permission_id')->constrained()->onDelete('cascade');
            $table->primary(['role_id', 'permission_id']);
        });

        // 5. Services Table
        Schema::create('services', function (Blueprint $table) {
            $table->id();
            $table->string('slug')->unique();
            $table->string('title');
            $table->string('icon');
            $table->text('summary');
            $table->longText('content');
            $table->string('image_path')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // 6. Categories Table (used for projects and gallery)
        Schema::create('categories', function (Blueprint $table) {
            $table->id();
            $table->string('slug')->unique();
            $table->string('name');
            $table->enum('type', ['projects', 'gallery']);
            $table->timestamps();
        });

        // 7. Projects Table
        Schema::create('projects', function (Blueprint $table) {
            $table->id();
            $table->string('slug')->unique();
            $table->string('title');
            $table->text('description');
            $table->string('client');
            $table->string('location');
            $table->string('completion_year');
            $table->string('budget')->nullable();
            $table->text('scope');
            $table->json('technologies')->nullable();
            $table->enum('status', ['public', 'private', 'featured', 'hidden', 'draft'])->default('draft');
            $table->timestamp('scheduled_publication_at')->nullable();
            $table->timestamps();
        });

        // 8. Project Images Table
        Schema::create('project_images', function (Blueprint $table) {
            $table->id();
            $table->foreignId('project_id')->constrained()->onDelete('cascade');
            $table->string('image_path');
            $table->boolean('is_featured')->default(false);
            $table->timestamps();
        });

        // 9. Project-Category Pivot Table
        Schema::create('project_category', function (Blueprint $table) {
            $table->foreignId('project_id')->constrained()->onDelete('cascade');
            $table->foreignId('category_id')->constrained()->onDelete('cascade');
            $table->primary(['project_id', 'category_id']);
        });

        // 10. Certifications Table
        Schema::create('certifications', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('image_path');
            $table->date('issue_date');
            $table->date('expiry_date')->nullable();
            $table->string('certificate_number');
            $table->text('description');
            $table->string('pdf_path')->nullable();
            $table->timestamps();
        });

        // 11. Machineries Table
        Schema::create('machineries', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->enum('category', [
                'earth_moving',
                'road_equipment',
                'steel_fabrication',
                'transport',
                'concrete_equipment',
                'generators',
                'heavy_machinery'
            ]);
            $table->string('photo_path')->nullable();
            $table->json('specifications')->nullable();
            $table->integer('quantity')->default(1);
            $table->enum('status', ['active', 'maintenance', 'in_use'])->default('active');
            $table->timestamps();
        });

        // 12. Team Members Table
        Schema::create('team_members', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('designation');
            $table->string('qualification');
            $table->string('experience');
            $table->text('biography');
            $table->string('linkedin')->nullable();
            $table->string('photo_path')->nullable();
            $table->integer('sort_order')->default(0);
            $table->timestamps();
        });

        // 13. Clients Table
        Schema::create('clients', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('logo_path');
            $table->enum('type', ['government', 'private', 'developer', 'industrial']);
            $table->boolean('is_featured')->default(false);
            $table->timestamps();
        });

        // 14. Testimonials Table
        Schema::create('testimonials', function (Blueprint $table) {
            $table->id();
            $table->string('client_name');
            $table->string('designation');
            $table->string('company');
            $table->integer('rating')->default(5);
            $table->text('feedback');
            $table->string('photo_path')->nullable();
            $table->string('video_url')->nullable();
            $table->timestamps();
        });

        // 15. Careers Table
        Schema::create('careers', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('department');
            $table->string('location');
            $table->enum('type', ['full_time', 'part_time', 'contract', 'internship']);
            $table->text('description');
            $table->json('requirements')->nullable();
            $table->json('benefits')->nullable();
            $table->string('salary_range')->nullable();
            $table->enum('status', ['open', 'closed'])->default('open');
            $table->date('deadline')->nullable();
            $table->timestamps();
        });

        // 16. Applications Table
        Schema::create('applications', function (Blueprint $table) {
            $table->id();
            $table->foreignId('career_id')->constrained()->onDelete('cascade');
            $table->string('name');
            $table->string('email');
            $table->string('phone');
            $table->string('resume_path');
            $table->text('cover_letter')->nullable();
            $table->enum('status', ['pending', 'reviewed', 'shortlisted', 'rejected'])->default('pending');
            $table->timestamps();
        });

        // 17. Blogs Table
        Schema::create('blogs', function (Blueprint $table) {
            $table->id();
            $table->string('slug')->unique();
            $table->string('title');
            $table->longText('content');
            $table->string('image_path')->nullable();
            $table->json('tags')->nullable();
            $table->string('author_name');
            $table->enum('status', ['draft', 'published'])->default('draft');
            $table->timestamps();
        });

        // 18. Gallery Table
        Schema::create('gallery', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('image_path');
            $table->foreignId('category_id')->constrained('categories')->onDelete('cascade');
            $table->boolean('is_featured')->default(false);
            $table->timestamps();
        });

        // 19. Inquiries Table
        Schema::create('inquiries', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email');
            $table->string('phone');
            $table->string('company')->nullable();
            $table->string('project_type');
            $table->string('project_scale')->nullable();
            $table->string('budget_tier');
            $table->text('message')->nullable();
            $table->string('attachment_path')->nullable();
            $table->enum('status', ['unread', 'read', 'archived'])->default('unread');
            $table->timestamps();
        });

        // 20. Settings Table
        Schema::create('settings', function (Blueprint $table) {
            $table->id();
            $table->string('key')->unique();
            $table->text('value')->nullable();
            $table->timestamps();
        });

        // 21. Newsletters Table
        Schema::create('newsletters', function (Blueprint $table) {
            $table->id();
            $table->string('email')->unique();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // 22. Activity Logs Table
        Schema::create('activity_logs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained()->onDelete('set null');
            $table->string('action');
            $table->text('description');
            $table->string('ip_address')->nullable();
            $table->string('user_agent')->nullable();
            $table->timestamps();
        });

        // 23. SEO Table (polymorphic)
        Schema::create('seos', function (Blueprint $table) {
            $table->id();
            $table->string('seoable_type');
            $table->unsignedBigInteger('seoable_id');
            $table->string('meta_title')->nullable();
            $table->text('meta_description')->nullable();
            $table->string('meta_keywords')->nullable();
            $table->timestamps();

            $table->index(['seoable_type', 'seoable_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('seos');
        Schema::dropIfExists('activity_logs');
        Schema::dropIfExists('newsletters');
        Schema::dropIfExists('settings');
        Schema::dropIfExists('inquiries');
        Schema::dropIfExists('gallery');
        Schema::dropIfExists('blogs');
        Schema::dropIfExists('applications');
        Schema::dropIfExists('careers');
        Schema::dropIfExists('testimonials');
        Schema::dropIfExists('clients');
        Schema::dropIfExists('team_members');
        Schema::dropIfExists('machineries');
        Schema::dropIfExists('certifications');
        Schema::dropIfExists('project_category');
        Schema::dropIfExists('project_images');
        Schema::dropIfExists('projects');
        Schema::dropIfExists('categories');
        Schema::dropIfExists('services');
        Schema::dropIfExists('permission_role');
        Schema::dropIfExists('role_user');
        Schema::dropIfExists('permissions');
        Schema::dropIfExists('roles');
    }
};
