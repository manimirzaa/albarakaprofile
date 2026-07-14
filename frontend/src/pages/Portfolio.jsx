import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api, { getImageUrl } from '../utils/api';
import { Search, ArrowRight, MapPin } from 'lucide-react';

const Portfolio = () => {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || '';

  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    // Fetch categories
    api.get('/settings').then(() => {
      // Just a trigger. Let's fetch categories for projects
      setCategories([
        { id: '1', slug: 'residential', name: 'Residential' },
        { id: '2', slug: 'commercial', name: 'Commercial' },
        { id: '3', slug: 'infrastructure', name: 'Infrastructure' },
        { id: '4', slug: 'industrial', name: 'Industrial' }
      ]);
    });
  }, []);

  useEffect(() => {
    setLoading(true);
    let url = `/projects?page=${currentPage}&per_page=6`;
    if (selectedCategory) {
      url += `&category=${selectedCategory}`;
    }
    if (searchQuery) {
      url += `&search=${searchQuery}`;
    }

    api.get(url)
      .then((res) => {
        setProjects(res.data.data || []);
        setTotalPages(res.data.last_page || 1);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [selectedCategory, searchQuery, currentPage]);

  const handleCategorySelect = (slug) => {
    setSelectedCategory(slug);
    setCurrentPage(1);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div className="bg-transparent min-h-screen pt-28 pb-20 text-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-accent text-xs font-bold uppercase tracking-[0.3em] bg-accent/10 px-4 py-2 rounded-full border border-accent/20">
            Our Work
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-neutral-dark mt-6 uppercase tracking-tight">
            Project Portfolio
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto mt-4 text-base md:text-lg">
            Browse our completed high-rises, commercial developments, and government infrastructure projects.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-col md:flex-row gap-6 justify-between items-center mb-12 bg-white border border-gray-200/80 shadow-sm rounded-2xl p-6">
          {/* Categories select */}
          <div className="flex flex-wrap gap-2 justify-center">
            <button
              onClick={() => handleCategorySelect('')}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all border ${
                selectedCategory === ''
                  ? 'bg-accent border-accent text-white shadow-lg'
                  : 'bg-white/5 border-gray-200/60 text-gray-500 hover:text-white'
              }`}
            >
              All Sectors
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategorySelect(cat.slug)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all border ${
                  selectedCategory === cat.slug
                    ? 'bg-accent border-accent text-white shadow-lg'
                    : 'bg-white/5 border-gray-200/60 text-gray-500 hover:text-white'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input
              type="text"
              placeholder="Search by title or location..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full pl-10 pr-4 py-2.5 bg-neutral-dark border border-gray-200/60 rounded-lg text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-primary/50 transition-colors"
            />
          </div>
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-10 h-10 border-4 border-primary border-t-accent rounded-full animate-spin"></div>
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            No projects found matching the criteria.
          </div>
        ) : (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <Link
                  to={`/projects/${project.slug}`}
                  key={project.id}
                  className="group flex flex-col bg-white border border-gray-200/80 shadow-sm rounded-xl overflow-hidden hover:border-primary/45 transition-all shadow-lg"
                >
                  <div className="relative h-60 w-full overflow-hidden">
                    <img
                      src={getImageUrl(project.featured_image?.image_path) || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800'}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded">
                      {project.categories?.[0]?.name || 'Civil'}
                    </div>
                  </div>
                  <div className="p-6 flex flex-col justify-between flex-grow">
                    <div>
                      <h3 className="text-lg font-bold text-neutral-dark group-hover:text-accent transition-colors uppercase tracking-wide leading-tight">
                        {project.title}
                      </h3>
                      <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-2">
                        <MapPin size={12} className="text-primary-light" />
                        <span>{project.location}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between border-t border-gray-100 mt-6 pt-4 text-xs font-semibold uppercase tracking-wider text-steel-gray">
                      <span>Completed: {project.completion_year}</span>
                      <span className="text-accent flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                        Explore details
                        <ArrowRight size={12} />
                      </span>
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

export default Portfolio;
