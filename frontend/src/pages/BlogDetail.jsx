import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api, { getImageUrl } from '../utils/api';
import { ArrowLeft, Calendar, User, Tag } from 'lucide-react';

const BlogDetail = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.get(`/blogs/${slug}`)
      .then((res) => {
        setBlog(res.data);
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

  if (!blog) {
    return (
      <div className="min-h-screen bg-transparent pt-28 pb-20 text-center">
        <h1 className="text-3xl font-bold text-white">Article Not Found</h1>
        <Link to="/blog" className="text-accent hover:underline mt-4 inline-block">Back to News Wall</Link>
      </div>
    );
  }

  return (
    <div className="bg-transparent min-h-screen pt-28 pb-20 text-gray-200">
      <div className="max-w-4xl mx-auto px-6">
        {/* Back navigation */}
        <Link to="/blog" className="flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors mb-8">
          <ArrowLeft size={16} />
          Back to News Wall
        </Link>

        {/* Cover Image */}
        {blog.image_path && (
          <div className="w-full h-80 md:h-[450px] rounded-2xl overflow-hidden border border-gray-200/60 relative shadow-2xl">
            <img src={getImageUrl(blog.image_path)} alt={blog.title} className="w-full h-full object-cover" />
          </div>
        )}

        {/* Meta Info */}
        <div className="flex flex-wrap items-center gap-6 mt-8 text-xs text-gray-500 font-semibold border-b border-gray-100 pb-4">
          <span className="flex items-center gap-1">
            <Calendar size={14} className="text-primary-light" />
            {new Date(blog.created_at).toLocaleDateString()}
          </span>
          <span className="flex items-center gap-1">
            <User size={14} className="text-primary-light" />
            Written by: {blog.author_name}
          </span>
          {blog.status === 'draft' && (
            <span className="text-[10px] uppercase font-extrabold text-accent px-2 py-0.5 bg-accent/15 border border-accent/20 rounded">
              Draft
            </span>
          )}
        </div>

        <h1 className="text-3xl md:text-5xl font-black text-neutral-dark mt-6 uppercase tracking-tight leading-tight">
          {blog.title}
        </h1>

        {/* Article content */}
        <div className="glass-panel p-8 rounded-2xl border border-gray-200/60 mt-10">
          <div className="prose prose-invert max-w-none text-gray-600 leading-relaxed text-sm md:text-base whitespace-pre-line">
            {blog.content}
          </div>
        </div>

        {/* Tags */}
        {blog.tags && blog.tags.length > 0 && (
          <div className="flex items-center gap-3 mt-8 pt-6 border-t border-gray-100">
            <Tag size={16} className="text-primary" />
            <div className="flex flex-wrap gap-2">
              {blog.tags.map((tag, i) => (
                <span key={i} className="text-[10px] font-black uppercase tracking-wider bg-white border border-gray-200/80 shadow-sm px-2.5 py-1 rounded text-gray-500">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogDetail;
