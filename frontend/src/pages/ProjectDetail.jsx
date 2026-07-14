import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api, { getImageUrl } from '../utils/api';
import { ArrowLeft, MapPin, Calendar, Users, DollarSign, Award, X } from 'lucide-react';

const ProjectDetail = () => {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImageIndex, setActiveImageIndex] = useState(null);

  useEffect(() => {
    setLoading(true);
    api.get(`/projects/${slug}`)
      .then((res) => {
        setProject(res.data);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-transparent flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-primary border-t-accent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-transparent pt-28 pb-20 text-center">
        <h1 className="text-3xl font-bold text-white">Project Not Found</h1>
        <Link to="/projects" className="text-accent hover:underline mt-4 inline-block">Back to Portfolio</Link>
      </div>
    );
  }

  return (
    <div className="bg-transparent min-h-screen pt-28 pb-20 text-gray-200">
      <div className="max-w-6xl mx-auto px-6">
        {/* Back navigation */}
        <Link to="/projects" className="flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors mb-8">
          <ArrowLeft size={16} />
          Back to Portfolio
        </Link>

        {/* Project Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Info */}
          <div className="lg:col-span-8">
            {/* Banner Image */}
            <div className="w-full h-80 md:h-[450px] rounded-2xl overflow-hidden border border-gray-200/60 relative shadow-2xl">
              <img
                src={getImageUrl(project.featured_image?.image_path || project.images?.[0]?.image_path) || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800'}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-6 left-6 bg-primary px-3 py-1 rounded text-xs font-bold uppercase tracking-wider shadow-md">
                {project.categories?.[0]?.name || 'Civil Project'}
              </div>
            </div>

            <h1 className="text-3xl md:text-5xl font-black text-neutral-dark mt-8 uppercase tracking-tight leading-tight">
              {project.title}
            </h1>

            {/* Description */}
            <div className="mt-8 text-gray-600 leading-relaxed text-sm md:text-base">
              <h4 className="text-xs uppercase tracking-widest text-primary-light font-bold mb-3">Project Overview</h4>
              <p className="whitespace-pre-line">{project.description}</p>
            </div>

            {/* Project Scope */}
            {project.scope && (
              <div className="mt-8 pt-8 border-t border-gray-100 text-gray-600 leading-relaxed text-sm">
                <h4 className="text-xs uppercase tracking-widest text-primary-light font-bold mb-3">Scope of Work</h4>
                <p className="whitespace-pre-line">{project.scope}</p>
              </div>
            )}

            {/* Technologies/Specs tags */}
            {project.technologies && project.technologies.length > 0 && (
              <div className="mt-8 pt-8 border-t border-gray-100">
                <h4 className="text-xs uppercase tracking-widest text-primary-light font-bold mb-4">Engineering Parameters</h4>
                <div className="flex flex-wrap gap-2.5">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="text-xs font-semibold bg-white border border-gray-200/80 shadow-sm px-3 py-1.5 rounded-lg text-gray-600">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar Metadata */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            <div className="p-6 bg-white border border-gray-200/80 shadow-sm rounded-2xl flex flex-col gap-6 shadow-lg">
              <h3 className="font-heading font-bold text-neutral-dark uppercase text-base tracking-wider pb-3 border-b border-gray-100">
                Project Parameters
              </h3>

              {/* Client */}
              <div className="flex gap-3">
                <Users size={18} className="text-primary shrink-0" />
                <div>
                  <span className="text-[10px] uppercase font-bold text-gray-500 block tracking-wider">Client / Partner</span>
                  <span className="text-sm font-semibold text-white mt-0.5 block">{project.client}</span>
                </div>
              </div>

              {/* Location */}
              <div className="flex gap-3">
                <MapPin size={18} className="text-primary shrink-0" />
                <div>
                  <span className="text-[10px] uppercase font-bold text-gray-500 block tracking-wider">Site Location</span>
                  <span className="text-sm font-semibold text-white mt-0.5 block">{project.location}</span>
                </div>
              </div>

              {/* Year */}
              <div className="flex gap-3">
                <Calendar size={18} className="text-primary shrink-0" />
                <div>
                  <span className="text-[10px] uppercase font-bold text-gray-500 block tracking-wider">Completion Year</span>
                  <span className="text-sm font-semibold text-white mt-0.5 block">{project.completion_year}</span>
                </div>
              </div>

              {/* Budget */}
              {project.budget && (
                <div className="flex gap-3">
                  <DollarSign size={18} className="text-primary shrink-0" />
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-500 block tracking-wider">Contract Budget Value</span>
                    <span className="text-sm font-semibold text-accent mt-0.5 block">${project.budget} Million</span>
                  </div>
                </div>
              )}

              {/* Status */}
              <div className="flex gap-3">
                <Award size={18} className="text-primary shrink-0" />
                <div>
                  <span className="text-[10px] uppercase font-bold text-gray-500 block tracking-wider">Project Status</span>
                  <span className="text-xs uppercase font-extrabold text-white mt-1 px-2.5 py-0.5 bg-accent/20 border border-accent/30 rounded inline-block">
                    {project.status}
                  </span>
                </div>
              </div>
            </div>

            {/* Project Photo Gallery */}
            {project.images && project.images.length > 0 && (
              <div className="p-6 bg-white border border-gray-200/80 shadow-sm rounded-2xl shadow-lg">
                <h3 className="font-heading font-bold text-neutral-dark uppercase text-base tracking-wider pb-3 border-b border-gray-100 mb-4">
                  Photo Gallery
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {project.images.map((img, index) => (
                    <div
                      key={img.id}
                      onClick={() => setActiveImageIndex(index)}
                      className="relative h-24 rounded-lg overflow-hidden border border-gray-100 cursor-zoom-in group shadow"
                    >
                      <img src={getImageUrl(img.image_path)} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                      <div className="absolute inset-0 bg-neutral-dark/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold">
                        Zoom
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeImageIndex !== null && project.images && (
        <div className="fixed inset-0 bg-neutral-dark/95 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
          <button
            onClick={() => setActiveImageIndex(null)}
            className="absolute top-6 right-6 text-white hover:text-accent transition-colors"
          >
            <X size={32} />
          </button>

          <div className="max-w-4xl max-h-[80vh] flex flex-col items-center justify-center">
            <img
              src={getImageUrl(project.images[activeImageIndex].image_path)}
              alt=""
              className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl border border-gray-200/60"
            />
            <div className="flex gap-4 mt-6">
              <button
                onClick={() => setActiveImageIndex((idx) => (idx > 0 ? idx - 1 : project.images.length - 1))}
                className="text-sm font-semibold uppercase tracking-wider text-gray-500 hover:text-white"
              >
                &larr; Prev
              </button>
              <span className="text-xs text-gray-500 font-bold">
                {activeImageIndex + 1} of {project.images.length}
              </span>
              <button
                onClick={() => setActiveImageIndex((idx) => (idx < project.images.length - 1 ? idx + 1 : 0))}
                className="text-sm font-semibold uppercase tracking-wider text-gray-500 hover:text-white"
              >
                Next &rarr;
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectDetail;
