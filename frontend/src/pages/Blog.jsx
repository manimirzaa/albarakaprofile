import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { getImageUrl } from '../utils/api';
import { Search, Calendar, User, ArrowRight } from 'lucide-react';

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [loading, setLoading] = useState(true);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    setLoading(true);
    let url = `/blogs?page=${currentPage}&per_page=6`;
    if (selectedTag) {
      url += `&tag=${selectedTag}`;
    }
    if (searchQuery) {
      url += `&search=${searchQuery}`;
    }

    api.get(url)
      .then((res) => {
        setBlogs(res.data.data || []);
        setTotalPages(res.data.last_page || 1);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [selectedTag, searchQuery, currentPage]);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleTagSelect = (tag) => {
    setSelectedTag(tag === selectedTag ? '' : tag); // toggle tag
    setCurrentPage(1);
  };

  return (
    <div className="bg-transparent min-h-screen pt-28 pb-20 text-gray-200">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-accent text-xs font-bold uppercase tracking-[0.3em] bg-accent/10 px-4 py-2 rounded-full border border-accent/20">
            News Wall
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-neutral-dark mt-6 uppercase tracking-tight">
            Corporate Updates
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto mt-4 text-base md:text-lg">
            Read about our latest structural projects breakthroughs, safety awards milestones, and contracts.
          </p>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col md:flex-row gap-6 justify-between items-center mb-12 bg-white border border-gray-200/80 shadow-sm rounded-2xl p-6">
          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {['Quality Assurance', 'ISO Certified', 'Port Qasim', 'Concreting', 'Safety First', 'New Contract'].map((tag) => (
              <button
                key={tag}
                onClick={() => handleTagSelect(tag)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all border ${
                  selectedTag === tag
                    ? 'bg-accent border-accent text-white shadow-md'
                    : 'bg-white/5 border-gray-200/60 text-gray-500 hover:text-white'
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input
              type="text"
              placeholder="Search news wall..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full pl-10 pr-4 py-2.5 bg-neutral-dark border border-gray-200/60 rounded-lg text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-primary/50 transition-colors"
            />
          </div>
        </div>

        {/* List Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-10 h-10 border-4 border-primary border-t-accent rounded-full animate-spin"></div>
          </div>
        ) : blogs.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            No articles found matching the criteria.
          </div>
        ) : (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogs.map((blog) => (
                <Link
                  to={`/blog/${blog.slug}`}
                  key={blog.id}
                  className="group flex flex-col bg-white border border-gray-200/80 shadow-sm rounded-xl overflow-hidden hover:border-primary/45 transition-all shadow-lg"
                >
                  <div className="relative h-56 w-full overflow-hidden">
                    <img
                      src={getImageUrl(blog.image_path) || 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800'}
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex flex-col justify-between flex-grow">
                    <div>
                      {/* Meta */}
                      <div className="flex items-center gap-4 text-[10px] text-gray-500 font-semibold mb-3">
                        <span className="flex items-center gap-1">
                          <Calendar size={12} className="text-primary-light" />
                          {new Date(blog.created_at).toLocaleDateString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <User size={12} className="text-primary-light" />
                          {blog.author_name}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-neutral-dark group-hover:text-accent transition-colors uppercase tracking-wide leading-tight">
                        {blog.title}
                      </h3>
                      <p className="text-xs text-gray-500 mt-3 leading-relaxed line-clamp-3">
                        {blog.content}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-gray-100 mt-6 pt-4 text-xs font-semibold uppercase tracking-wider text-accent group-hover:translate-x-1 transition-all">
                      <span>Read article</span>
                      <ArrowRight size={14} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-4 mt-16">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 text-xs font-semibold uppercase bg-white border border-gray-200/80 shadow-sm hover:bg-white/10 rounded-lg disabled:opacity-30 disabled:pointer-events-none transition-colors"
                >
                  &larr; Prev
                </button>
                <span className="text-xs text-gray-500 font-semibold">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 text-xs font-semibold uppercase bg-white border border-gray-200/80 shadow-sm hover:bg-white/10 rounded-lg disabled:opacity-30 disabled:pointer-events-none transition-colors"
                >
                  Next &rarr;
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;
