<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Role;
use App\Models\Permission;
use App\Models\Category;
use App\Models\Service;
use App\Models\Project;
use App\Models\ProjectImage;
use App\Models\Certification;
use App\Models\Machinery;
use App\Models\TeamMember;
use App\Models\Client;
use App\Models\Testimonial;
use App\Models\Blog;
use App\Models\Setting;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Roles and Permissions
        $permissions = [
            'manage_projects' => 'Manage Projects CRUD',
            'manage_services' => 'Manage Services CRUD',
            'manage_gallery' => 'Manage Gallery CRUD',
            'manage_certifications' => 'Manage Certifications CRUD',
            'manage_machinery' => 'Manage Machinery CRUD',
            'manage_team' => 'Manage Team CRUD',
            'manage_clients' => 'Manage Clients CRUD',
            'manage_testimonials' => 'Manage Testimonials CRUD',
            'manage_careers' => 'Manage Careers CRUD',
            'manage_blogs' => 'Manage Blogs CRUD',
            'manage_inquiries' => 'Manage Inquiries and Contacts',
            'manage_settings' => 'Manage Global Site Settings',
        ];

        $createdPermissions = [];
        foreach ($permissions as $slug => $name) {
            $createdPermissions[$slug] = Permission::create([
                'name' => $name,
                'slug' => $slug,
            ]);
        }

        $superAdminRole = Role::create([
            'name' => 'Super Admin',
            'slug' => 'super_admin',
        ]);
        // Grant all permissions
        $superAdminRole->permissions()->attach(array_column($createdPermissions, 'id'));

        $managerRole = Role::create([
            'name' => 'Project Manager',
            'slug' => 'manager',
        ]);
        // Grant project and blog permissions
        $managerRole->permissions()->attach([
            $createdPermissions['manage_projects']->id,
            $createdPermissions['manage_gallery']->id,
            $createdPermissions['manage_blogs']->id,
        ]);

        // 2. Create Users
        $admin = User::create([
            'name' => 'Super Administrator',
            'email' => 'admin@albaraka.com',
            'password' => Hash::make('admin123'),
        ]);
        $admin->roles()->attach($superAdminRole->id);

        $manager = User::create([
            'name' => 'Planning Manager',
            'email' => 'manager@albaraka.com',
            'password' => Hash::make('manager123'),
        ]);
        $manager->roles()->attach($managerRole->id);

        // 3. Project & Gallery Categories
        $projectCategories = [
            'Residential' => 'Residential',
            'Commercial' => 'Commercial',
            'Infrastructure' => 'Infrastructure',
            'Industrial' => 'Industrial',
            'Roads' => 'Roads',
            'Bridges' => 'Bridges',
        ];

        $createdCategories = [];
        foreach ($projectCategories as $name => $slug) {
            $createdCategories[strtolower($name)] = Category::create([
                'name' => $name,
                'slug' => strtolower($slug),
                'type' => 'projects',
            ]);
        }

        // 4. Services
        $services = [
            [
                'title' => 'Civil Construction',
                'slug' => 'civil-construction',
                'icon' => 'Building2',
                'summary' => 'Large-scale structural works, deep piling foundations, and commercial tower skeletons.',
                'content' => 'Al-Baraka Associates specializes in complex high-rise residential towers and heavy reinforced concrete skeletons. Utilizing state-of-the-art self-compacting concrete technology and post-tensioned slab techniques, we ensure seismic resistance (Zone 4) and premium masonry work across Pakistan. Our professional structural teams manage formwork fabrication, rebar layout execution, and high-strength concrete pours under rigorous quality guidelines.'
            ],
            [
                'title' => 'Road Construction',
                'slug' => 'road-construction',
                'icon' => 'Compass',
                'summary' => 'Expressways, national highway links, asphalt paving, and sub-base stability works.',
                'content' => 'We design and construct heavy-load highway systems, regional bypass expressways, and high-durability commercial asphalt roadways. Our capabilities encompass sub-grade preparation, aggregates crushing, asphalt laying, and laser-guided grading to ensure optimal friction coefficients and long-term structural integrity.'
            ],
            [
                'title' => 'Bridge Construction',
                'slug' => 'bridge-construction',
                'icon' => 'Bridge',
                'summary' => 'Prestressed concrete girder flyovers, interchange ramps, and seismic isolation bearings.',
                'content' => 'Al-Baraka is a licensed contractor for major highway interchanges and prestressed concrete flyover girders. Our engineering group handles deep pile drilling, pier cap fabrication, prestressed girder erection, and high-load expansion joints.'
            ],
            [
                'title' => 'Industrial Buildings',
                'slug' => 'industrial-buildings',
                'icon' => 'Warehouse',
                'summary' => 'Pre-Engineered steel buildings, heavy portal warehouses, and FM2 jointless industrial flooring.',
                'content' => 'We design and erect modern logistics warehouses, manufacturing plants, and heavy-duty steel portal frame workshops. Integrating FM2 class high-flatness jointless concrete floors, dock levelers, and overhead crane rails, we construct optimal spaces for heavy industrial operators.'
            ],
            [
                'title' => 'MEP Services',
                'slug' => 'mep-services',
                'icon' => 'Settings',
                'summary' => 'Central HVAC layout installation, fire suppression systems, and high-voltage grid integrations.',
                'content' => 'Our mechanical, electrical, and plumbing division covers full-scale commercial installations. We execute central variable refrigerant flow (VRF) air conditioning layouts, intelligent sprinkler grids, high-power substation integrations, and process piping systems.'
            ],
            [
                'title' => 'Design & Build',
                'slug' => 'design-and-build',
                'icon' => 'LayoutGrid',
                'summary' => 'Turnkey design-construct services integrating virtual BIM testing and cost optimization.',
                'content' => 'Offering single-source accountability, our Design-Build process streamlines the construction timeline. By combining architectural design, structural engineering, and site execution under one entity, we eliminate coordination gaps and reduce client costs.'
            ],
        ];

        foreach ($services as $service) {
            Service::create($service);
        }

        // 5. Projects & Images
        $projects = [
            [
                'title' => 'Al Baraka Heights',
                'slug' => 'al-baraka-heights',
                'description' => 'A luxury residential skyscraper offering premium penthouses and apartments. Constructed with state-of-the-art earthquake-resistant engineering and high-efficiency double-glazed glass facades. The tower stands as a landmark of modern luxury living in Islamabad.',
                'client' => 'Al Baraka Builders',
                'location' => 'Sector F-11, Islamabad',
                'completion_year' => '2024',
                'budget' => '12.5M',
                'scope' => 'Piling, Reinforced Concrete Frame, Double-Glazed Facade, MEP installation, Interior finishing.',
                'technologies' => ['Zone 4 Earthquake Core', 'Smart Elevators', 'VRF HVAC', 'Underground Parking'],
                'status' => 'featured',
                'category_slug' => 'residential',
                'image' => '/src/assets/baraka_heights.png',
            ],
            [
                'title' => 'Grand Square Commercial Hub',
                'slug' => 'grand-square-commercial-hub',
                'description' => 'A high-concept commercial shopping mall and executive office hub. Features a grand atrium, central HVAC system, and custom glass structural curtain walls that optimize natural ambient lighting while keeping heat gain to a minimum.',
                'client' => 'Apex Developments',
                'location' => 'Gulberg III, Lahore',
                'completion_year' => '2023',
                'budget' => '24.0M',
                'scope' => '2-level basement excavation, diaphragm wall retaining structure, core concrete casting, structural curtain glass installation.',
                'technologies' => ['Centrally Air-Conditioned VRF', 'Integrated BMS', 'Fire Suppression System', 'Capsule Lifts'],
                'status' => 'public',
                'category_slug' => 'commercial',
                'image' => '/src/assets/commercial_plaza.png',
            ],
            [
                'title' => 'Chenab Expressway Flyover',
                'slug' => 'chenab-expressway-flyover',
                'description' => 'A critical transportation infrastructure project consisting of a 4-lane flyover designed to ease traffic congestion. Constructed using high-strength prestressed concrete girders and advanced pile foundations capable of withstanding extreme hydraulic and seismic stresses.',
                'client' => 'National Highway Authority',
                'location' => 'Chenab Bypass',
                'completion_year' => '2022',
                'budget' => '18.2M',
                'scope' => 'Substructure piling, pier caps fabrication, precast girder post-tensioning, deck slab pouring, expansion joints, LED lighting.',
                'technologies' => ['Prestressed Concrete Girders', 'Seismic Isolation Bearings', 'Reinforced Earth Retaining Walls'],
                'status' => 'public',
                'category_slug' => 'infrastructure',
                'image' => '/src/assets/infrastructure_bridge.png',
            ],
            [
                'title' => 'Eco-Industrial Logistic Park',
                'slug' => 'eco-industrial-logistic-park',
                'description' => 'A massive warehouse and industrial logistics hub built with prefabricated steel portal frames. Features high-load floor slabs, smart loading bays, solar roof integration, and advanced rainwater harvesting systems to support green industrial practices.',
                'client' => 'Karachi Port Trust',
                'location' => 'Port Qasim, Karachi',
                'completion_year' => '2026',
                'budget' => '15.0M',
                'scope' => 'Soil stabilization, PEB steel portal framing, FM2 jointless concrete floor slab casting, solar panel installation.',
                'technologies' => ['PEB Steel Portal Frames', 'FM2 Jointless Slab', '1MW Solar Array', 'Automated Dock Levelers'],
                'status' => 'featured',
                'category_slug' => 'industrial',
                'image' => '/src/assets/industrial_warehouse.png',
            ],
            [
                'title' => 'Capital Premium Villas',
                'slug' => 'capital-premium-villas',
                'description' => 'An exclusive gated cluster of 10 modern smart villas. Each villa integrates automation systems, private infinity pools, high-end stone masonry facade accents, and thermal insulation layers for ultimate comfort and energy conservation.',
                'client' => 'DHA Phase VIII Authority',
                'location' => 'DHA Phase VIII, Karachi',
                'completion_year' => '2026',
                'budget' => '8.8M',
                'scope' => 'Turnkey villa structural framing, smart home electrical wiring, luxury stone cladding, infinity pool fabrication.',
                'technologies' => ['Smart Home Automation', 'Infinity Pools', 'Low-E Windows', 'Solar Water Heating'],
                'status' => 'public',
                'category_slug' => 'residential',
                'image' => '/src/assets/capital_villas.png',
            ],
            [
                'title' => 'Sensitive Military Facility Project',
                'slug' => 'sensitive-military-facility-project',
                'description' => 'A highly secure, blast-resistant control facility constructed for the regional security command. Contains reinforced bunkers, emergency backups, and secure server vault layouts.',
                'client' => 'Military Engineering Services',
                'location' => 'Rawalpindi Cantonment',
                'completion_year' => '2025',
                'budget' => '10.5M',
                'scope' => 'Excavation of secure chambers, blast-proof concrete casting (C60 mix), high-voltage grid redundancy installation.',
                'technologies' => ['Blast Resistant Core', 'EMP Shielding', 'Redundant Gensets', 'Secure Server Vaults'],
                'status' => 'hidden', // Hidden project feature demonstration!
                'category_slug' => 'infrastructure',
                'image' => '/src/assets/military_vault.png',
            ]
        ];

        foreach ($projects as $projData) {
            $catSlug = $projData['category_slug'];
            $imagePath = $projData['image'];
            unset($projData['category_slug'], $projData['image']);

            $project = Project::create($projData);
            
            // Link category
            if (isset($createdCategories[$catSlug])) {
                $project->categories()->attach($createdCategories[$catSlug]->id);
            }

            // Create image
            ProjectImage::create([
                'project_id' => $project->id,
                'image_path' => $imagePath,
                'is_featured' => true,
            ]);

            // Add polymorphic SEO
            $project->seo()->create([
                'meta_title' => $project->title . ' | Al-Baraka Associates',
                'meta_description' => Str::limit($project->description, 150),
                'meta_keywords' => 'construction, project, ' . $project->location . ', Al-Baraka',
            ]);
        }

        // 6. Certifications
        $certifications = [
            [
                'title' => 'ISO 9051:2025 Standard',
                'image_path' => '/src/assets/iso_certification.png',
                'issue_date' => '2025-01-10',
                'expiry_date' => '2028-01-09',
                'certificate_number' => 'ISO-9051-2025-0453',
                'description' => 'Quality Management Systems in Civil Construction and High-Rise Engineering.',
                'pdf_path' => '/storage/certificates/iso_standard.pdf',
            ],
            [
                'title' => 'PEC License (CA Category)',
                'image_path' => '/src/assets/pec_license.png',
                'issue_date' => '1998-05-15',
                'expiry_date' => '2027-06-30',
                'certificate_number' => 'PEC-CA-001095',
                'description' => 'No-limit budget categorization allowing execution of unlimited scale public engineering works in Pakistan.',
                'pdf_path' => '/storage/certificates/pec_license.pdf',
            ],
            [
                'title' => 'Islamabad Chamber of Commerce',
                'image_path' => '/src/assets/chamber_license.png',
                'issue_date' => '2002-09-20',
                'expiry_date' => '2027-09-19',
                'certificate_number' => 'ICCI-LTM-8874',
                'description' => 'Corporate Lifetime Member of Islamabad Chamber of Commerce and Industry.',
                'pdf_path' => '/storage/certificates/icci_license.pdf',
            ],
            [
                'title' => 'Green Building Council',
                'image_path' => '/src/assets/green_building.png',
                'issue_date' => '2024-11-01',
                'expiry_date' => '2027-10-31',
                'certificate_number' => 'PGBC-AP-2024-0012',
                'description' => 'Associate Partner promoting solar grid integrations and eco-friendly concrete aggregates.',
                'pdf_path' => '/storage/certificates/pgbc_license.pdf',
            ]
        ];

        foreach ($certifications as $cert) {
            Certification::create($cert);
        }

        // 7. Machinery
        $machineries = [
            [
                'name' => 'Caterpillar 320 Excavator',
                'category' => 'earth_moving',
                'photo_path' => '/src/assets/excavator.png',
                'specifications' => [
                    'Engine Power' => '145 HP',
                    'Operating Weight' => '22,000 kg',
                    'Bucket Capacity' => '1.2 m³',
                    'Max Digging Depth' => '6.7 meters'
                ],
                'quantity' => 6,
                'status' => 'active',
            ],
            [
                'name' => 'Dynapac CC2200 Asphalt Roller',
                'category' => 'road_equipment',
                'photo_path' => '/src/assets/roller.png',
                'specifications' => [
                    'Operating Mass' => '7,700 kg',
                    'Drum Width' => '1,500 mm',
                    'Vibration Frequency' => '48 Hz',
                    'Engine Type' => 'Cummins QSB3.3'
                ],
                'quantity' => 4,
                'status' => 'active',
            ],
            [
                'name' => 'Zoomlion 50-Ton Truck Crane',
                'category' => 'heavy_machinery',
                'photo_path' => '/src/assets/crane.png',
                'specifications' => [
                    'Lifting Capacity' => '50,000 kg',
                    'Main Boom Length' => '42 meters',
                    'Engine Model' => 'Weichai WP10',
                    'Max Travel Speed' => '80 km/h'
                ],
                'quantity' => 3,
                'status' => 'active',
            ],
            [
                'name' => 'Schwing Stetter Concrete Pump (SP1800)',
                'category' => 'concrete_equipment',
                'photo_path' => '/src/assets/concrete_pump.png',
                'specifications' => [
                    'Concrete Output' => '70 m³/h',
                    'Max Concrete Pressure' => '108 Bar',
                    'Horizontal Reach' => '350 meters',
                    'Vertical Reach' => '120 meters'
                ],
                'quantity' => 5,
                'status' => 'active',
            ]
        ];

        foreach ($machineries as $mach) {
            Machinery::create($mach);
        }

        // 8. Team Members
        $team = [
            [
                'name' => 'Engr. M. Al-Baraka',
                'designation' => 'Founder & CEO',
                'qualification' => 'B.Sc. Civil Engineering (UET Lahore)',
                'experience' => '25+ Years in Civil Construction',
                'biography' => 'Engr. Al-Baraka established the firm in 1995 with a mission to develop resilient structural foundations and infrastructure works across Pakistan. He oversees strategic operations and coordinates with government bodies.',
                'linkedin' => 'https://linkedin.com/in/engr-m-albaraka',
                'photo_path' => null,
                'sort_order' => 1,
            ],
            [
                'name' => 'Haris Al-Baraka',
                'designation' => 'Executive Director',
                'qualification' => 'MBA, Operations & Project Planning (LUMS)',
                'experience' => '12 Years in Construction Management',
                'biography' => 'Haris manages key project logistics, supplier contracts, client coordination, and legal compliance structures. Under his leadership, the firm migrated to digital BIM modeling systems.',
                'linkedin' => 'https://linkedin.com/in/haris-albaraka',
                'photo_path' => null,
                'sort_order' => 2,
            ],
            [
                'name' => 'Dr. Tariq Mahmood',
                'designation' => 'Chief Structural Engineer',
                'qualification' => 'Ph.D. Seismic Engineering (NUST)',
                'experience' => '18 Years in Earth-Resistant Design',
                'biography' => 'Dr. Tariq is a registered PEC Professional Engineer. He designs all core foundation models and runs dynamic wind and earth-stress simulations for high-rise buildings.',
                'linkedin' => 'https://linkedin.com/in/dr-tariq-mahmood',
                'photo_path' => null,
                'sort_order' => 3,
            ],
            [
                'name' => 'Ayesha Malik',
                'designation' => 'Head of Safety & QA',
                'qualification' => 'M.Sc. Construction Management, Lead ISO Auditor',
                'experience' => '10 Years in On-site Quality & Auditing',
                'biography' => 'Ayesha monitors safety standard practices across all high-rise sites. She oversees material testing records (such as concrete slumps and steel tension tests) to maintain ISO compliance.',
                'linkedin' => 'https://linkedin.com/in/ayesha-malik-qa',
                'photo_path' => null,
                'sort_order' => 4,
            ]
        ];

        foreach ($team as $member) {
            TeamMember::create($member);
        }

        // 9. Clients
        $clients = [
            ['name' => 'National Highway Authority', 'logo_path' => '/src/assets/nha_logo.png', 'type' => 'government', 'is_featured' => true],
            ['name' => 'Military Engineering Services', 'logo_path' => '/src/assets/mes_logo.png', 'type' => 'government', 'is_featured' => true],
            ['name' => 'DHA Islamabad', 'logo_path' => '/src/assets/dha_logo.png', 'type' => 'developer', 'is_featured' => true],
            ['name' => 'Attock Refinery Limited', 'logo_path' => '/src/assets/arl_logo.png', 'type' => 'industrial', 'is_featured' => true],
            ['name' => 'Apex Private Developments', 'logo_path' => '/src/assets/apex_logo.png', 'type' => 'private', 'is_featured' => false]
        ];

        foreach ($clients as $c) {
            Client::create($c);
        }

        // 10. Testimonials
        $testimonials = [
            [
                'client_name' => 'Brigadier Riaz Ahmed',
                'designation' => 'Director Planning',
                'company' => 'DHA Phase VIII Authority',
                'rating' => 5,
                'feedback' => 'Al-Baraka Associates executed the structural foundations for the DHA Premium Gated Cluster on schedule. Their concrete pour quality and safety protocols are exceptionally high-level.',
                'photo_path' => null,
                'video_url' => null,
            ],
            [
                'client_name' => 'Salim Akhter',
                'designation' => 'VP Infrastructure Development',
                'company' => 'Apex Developments',
                'rating' => 5,
                'feedback' => 'The Grand Square Commercial Hub curtain walls and central HVAC structures look and perform outstandingly. Their BIM coordination saved us weeks of rework on-site.',
                'photo_path' => null,
                'video_url' => null,
            ]
        ];

        foreach ($testimonials as $t) {
            Testimonial::create($t);
        }

        // 11. Blogs
        $blogs = [
            [
                'slug' => 'iso-certification-2026',
                'title' => 'Al Baraka Builders and Associates Achieves ISO 9051:2025 Certification',
                'content' => 'We are proud to announce that Al Baraka Builders and Associates has officially been certified under ISO 9051:2025 for Quality Management Systems in Civil Construction. This certification represents our team\'s relentless dedication to structural safety, engineering precision, and operational transparency across all of our high-rise and infrastructure projects.',
                'image_path' => '/src/assets/iso_certification.png',
                'tags' => ['Quality Assurance', 'ISO Certified', 'Management'],
                'author_name' => 'Ayesha Malik',
                'status' => 'published',
            ],
            [
                'slug' => 'logistic-park-concreting',
                'title' => 'Continuous 24-Hour Concrete Pour Completed at Eco-Industrial Park',
                'content' => 'Our engineering crew successfully executed a continuous 24-hour pour of 4,500 cubic meters of high-strength self-compacting concrete (C40/50 mix) for the main logistics slab at Port Qasim. Over 85 transit mixers and 4 concrete pumps operated continuously to ensure a jointless, flat floor finish that meets global industrial standards.',
                'image_path' => '/src/assets/logistic_park_slab.png',
                'tags' => ['Port Qasim', 'Concreting', 'Infrastructure'],
                'author_name' => 'Haris Al-Baraka',
                'status' => 'published',
            ],
            [
                'slug' => 'safety-award-2026',
                'title' => 'Celebration of 1.5 Million Safe Man-Hours at Al Baraka Heights',
                'content' => 'Safety is our core foundation. We have officially surpassed 1.5 million consecutive man-hours without any lost-time incidents (LTI) at our Al Baraka Heights high-rise residential construction site. Congratulations to our safety officers, structural engineers, and site workers for maintaining a zero-accident workplace.',
                'image_path' => '/src/assets/safety_award.png',
                'tags' => ['Safety First', 'Zero Incidents', 'High-Rise'],
                'author_name' => 'Engr. M. Al-Baraka',
                'status' => 'published',
            ]
        ];

        foreach ($blogs as $blogData) {
            $blog = Blog::create($blogData);
            
            // Add SEO tag
            $blog->seo()->create([
                'meta_title' => $blog->title . ' | Construction News',
                'meta_description' => Str::limit(strip_tags($blog->content), 150),
                'meta_keywords' => 'construction, news, engineering, safety, ' . implode(', ', $blog->tags),
            ]);
        }

        // 12. Settings
        $settings = [
            'contact_phone' => '03318444336',
            'contact_email' => 'info@albaraka-associates.com',
            'hq_address' => '102, First Floor, Al Baraka Plaza, Sector G-11 Markaz, Islamabad, Pakistan',
            'working_hours' => 'Monday - Friday: 9:00 AM - 6:00 PM | Saturday: 9:00 AM - 2:00 PM',
            'facebook_url' => 'https://facebook.com/albaraka-associates',
            'linkedin_url' => 'https://linkedin.com/company/albaraka-associates',
            'twitter_url' => 'https://twitter.com/albaraka_const',
            'whatsapp_number' => '+923318444336',
            'experience_years' => '31', // Established 1995 to 2026
            'completed_projects_count' => '45+',
            'engineers_count' => '25',
            'clients_count' => '120+',
        ];

        foreach ($settings as $key => $val) {
            Setting::create([
                'key' => $key,
                'value' => $val,
            ]);
        }
    }
}
