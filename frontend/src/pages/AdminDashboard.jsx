import React, { useEffect, useState } from 'react';
import api, { getImageUrl } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Hammer, FolderHeart, FileSpreadsheet, Settings, ShieldCheck, Mail, FileDown, Plus, Trash2, Calendar, Eye, Trash } from 'lucide-react';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [analytics, setAnalytics] = useState(null);
  const [loadingAnalytics, setLoadingAnalytics] = useState(true);

  // Tab data lists
  const [projects, setProjects] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [applications, setApplications] = useState([]);
  const [settings, setSettings] = useState({});

  // CRUD & actions state
  const [showCreateProject, setShowCreateProject] = useState(false);
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    client: '',
    location: '',
    completion_year: '2026',
    budget: '',
    scope: '',
    technologies: '',
    status: 'draft',
    categories: ['1'] // Default Residential
  });
  const [projectImages, setProjectImages] = useState(null);
  
  // Settings edit state
  const [editSettings, setEditSettings] = useState({});

  const fetchAnalytics = () => {
    setLoadingAnalytics(true);
    api.get('/admin/analytics')
      .then((res) => {
        setAnalytics(res.data);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoadingAnalytics(false));
  };

  const fetchProjects = () => {
    api.get('/admin/projects').then((res) => {
      setProjects(res.data.data || []);
    });
  };

  const fetchInquiries = () => {
    api.get('/admin/inquiries').then((res) => {
      setInquiries(res.data || []);
    });
  };

  const fetchApplications = () => {
    api.get('/admin/applications').then((res) => {
      setApplications(res.data || []);
    });
  };

  const fetchSettings = () => {
    api.get('/settings').then((res) => {
      setSettings(res.data || {});
      setEditSettings(res.data || {});
    });
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  useEffect(() => {
    if (activeTab === 'overview') fetchAnalytics();
    if (activeTab === 'projects') fetchProjects();
    if (activeTab === 'inquiries') fetchInquiries();
    if (activeTab === 'applications') fetchApplications();
    if (activeTab === 'settings') fetchSettings();
  }, [activeTab]);

  // Project Creation Submit
  const handleProjectCreate = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('title', newProject.title);
    data.append('description', newProject.description);
    data.append('client', newProject.client);
    data.append('location', newProject.location);
    data.append('completion_year', newProject.completion_year);
    data.append('budget', newProject.budget);
    data.append('scope', newProject.scope);
    data.append('status', newProject.status);
    
    // Split technologies comma array
    const techArray = newProject.technologies.split(',').map(t => t.trim()).filter(Boolean);
    techArray.forEach((t, i) => {
      data.append(`technologies[${i}]`, t);
    });

    // Categories
    newProject.categories.forEach((cat, i) => {
      data.append(`categories[${i}]`, cat);
    });

    // Images
    if (projectImages) {
      for (let i = 0; i < projectImages.length; i++) {
        data.append('images[]', projectImages[i]);
      }
    }

    try {
      await api.post('/projects', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setShowCreateProject(false);
      setNewProject({
        title: '', description: '', client: '', location: '',
        completion_year: '2026', budget: '', scope: '',
        technologies: '', status: 'draft', categories: ['1']
      });
      setProjectImages(null);
      fetchProjects();
      alert('Project created successfully.');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create project');
    }
  };

  const handleProjectDelete = async (id) => {
    if (!window.confirm('Delete this project forever?')) return;
    try {
      await api.delete(`/projects/${id}`);
      fetchProjects();
    } catch (err) {
      alert('Failed to delete project');
    }
  };

  const handleInquiryStatusChange = async (id, status) => {
    try {
      await api.put(`/admin/inquiries/${id}/status`, { status });
      fetchInquiries();
    } catch (err) {
      alert('Failed to update inquiry status');
    }
  };

  const handleApplicationStatusChange = async (id, status) => {
    try {
      await api.put(`/admin/applications/${id}/status`, { status });
      fetchApplications();
    } catch (err) {
      alert('Failed to update candidate status');
    }
  };

  const handleSettingsUpdate = async (e) => {
    e.preventDefault();
    try {
      await api.put('/settings', { settings: editSettings });
      fetchSettings();
      alert('Settings updated successfully.');
    } catch (err) {
      alert('Failed to save settings.');
    }
  };

  return (
    <div className="bg-transparent min-h-screen pt-28 pb-20 text-gray-800">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sidebar Nav */}
        <div className="lg:col-span-3 flex flex-col gap-4 bg-white border border-gray-200/80 shadow-sm rounded-2xl p-6 shadow-lg">
          <div className="pb-4 border-b border-gray-100 mb-2">
            <span className="text-accent text-[10px] font-black uppercase tracking-widest block">Session Panel</span>
            <h3 className="font-heading font-bold text-neutral-dark text-base mt-0.5">{user?.name}</h3>
            <span className="text-xs text-gray-500 capitalize">{user?.roles?.[0]?.replace('_', ' ') || 'Editor'}</span>
          </div>

          {[
            { id: 'overview', label: 'Analytics Summary', icon: <LayoutDashboard size={18} /> },
            { id: 'projects', label: 'Projects Manager', icon: <Hammer size={18} /> },
            { id: 'inquiries', label: 'Inquiries Box', icon: <Mail size={18} /> },
            { id: 'applications', label: 'Job Applications', icon: <FileSpreadsheet size={18} /> },
            { id: 'settings', label: 'Global Settings', icon: <Settings size={18} /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-transparent text-gray-500 hover:text-white hover:bg-white/5'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dashboard Work Area */}
        <div className="lg:col-span-9 bg-white border border-gray-200/80 shadow-sm rounded-2xl p-8 shadow-lg min-h-[500px]">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div>
              <h2 className="font-heading font-black text-neutral-dark text-2xl uppercase tracking-wide mb-8">
                Analytics Summary
              </h2>
              {loadingAnalytics ? (
                <div className="flex justify-center items-center py-20">
                  <div className="w-10 h-10 border-4 border-primary border-t-accent rounded-full animate-spin"></div>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {[
                    { label: 'Total Projects', val: analytics.projects_count },
                    { label: 'Unread Inquiries', val: analytics.inquiries_unread, highlight: true },
                    { label: 'Pending Candidates', val: analytics.applications_pending, highlight: true },
                    { label: 'Fleet Assets', val: analytics.machinery_count }
                  ].map((card, i) => (
                    <div key={i} className="p-6 bg-white border border-gray-200/80 shadow-sm rounded-xl text-center shadow">
                      <span className="text-[10px] uppercase font-bold text-gray-500 block tracking-widest">{card.label}</span>
                      <span className={`text-4xl font-black mt-3 block ${card.highlight ? 'text-accent' : 'text-neutral-dark'}`}>
                        {card.val}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: PROJECTS */}
          {activeTab === 'projects' && (
            <div>
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
                <h2 className="font-heading font-black text-neutral-dark text-2xl uppercase tracking-wide">
                  Projects Manager
                </h2>
                <button
                  onClick={() => setShowCreateProject(!showCreateProject)}
                  className="flex items-center gap-1.5 px-4 py-2 bg-primary hover:bg-primary-light text-neutral-dark font-bold text-xs uppercase tracking-wider rounded-lg shadow cursor-pointer"
                >
                  <Plus size={16} />
                  Add Project
                </button>
              </div>

              {/* Create project form panel */}
              {showCreateProject && (
                <form onSubmit={handleProjectCreate} className="p-6 bg-white border border-gray-200/80 shadow-sm rounded-xl mb-8 flex flex-col gap-4">
                  <h3 className="font-heading font-bold text-neutral-dark uppercase text-base tracking-wide border-b border-gray-100 pb-2 mb-2">
                    New Project Scopes
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Project Title *</label>
                      <input
                        type="text"
                        required
                        value={newProject.title}
                        onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                        placeholder="e.g. Grand Al-Baraka Heights"
                        className="w-full px-4 py-2 bg-white border border-gray-200/80 shadow-sm rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-primary/50"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Client *</label>
                      <input
                        type="text"
                        required
                        value={newProject.client}
                        onChange={(e) => setNewProject({ ...newProject, client: e.target.value })}
                        placeholder="e.g. DHA Islamabad"
                        className="w-full px-4 py-2 bg-white border border-gray-200/80 shadow-sm rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-primary/50"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Site Location *</label>
                      <input
                        type="text"
                        required
                        value={newProject.location}
                        onChange={(e) => setNewProject({ ...newProject, location: e.target.value })}
                        placeholder="e.g. F-11, Islamabad"
                        className="w-full px-4 py-2 bg-white border border-gray-200/80 shadow-sm rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-primary/50"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Completion Year *</label>
                      <input
                        type="text"
                        required
                        value={newProject.completion_year}
                        onChange={(e) => setNewProject({ ...newProject, completion_year: e.target.value })}
                        placeholder="e.g. 2026"
                        className="w-full px-4 py-2 bg-white border border-gray-200/80 shadow-sm rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-primary/50"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Budget ($ Millions)</label>
                      <input
                        type="text"
                        value={newProject.budget}
                        onChange={(e) => setNewProject({ ...newProject, budget: e.target.value })}
                        placeholder="e.g. 15.5"
                        className="w-full px-4 py-2 bg-white border border-gray-200/80 shadow-sm rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-primary/50"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Sectors / Categories *</label>
                      <select
                        multiple
                        required
                        value={newProject.categories}
                        onChange={(e) => setNewProject({ ...newProject, categories: Array.from(e.target.selectedOptions, o => o.value) })}
                        className="w-full px-4 py-2 bg-white border border-gray-200/80 shadow-sm rounded-lg text-sm text-gray-800 focus:outline-none focus:border-primary/50 h-24"
                      >
                        <option value="1">Residential</option>
                        <option value="2">Commercial</option>
                        <option value="3">Infrastructure</option>
                        <option value="4">Industrial</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Publication Status *</label>
                      <select
                        value={newProject.status}
                        onChange={(e) => setNewProject({ ...newProject, status: e.target.value })}
                        className="w-full px-4 py-2.5 bg-white border border-gray-200/80 shadow-sm rounded-lg text-sm text-gray-800 focus:outline-none focus:border-primary/50"
                      >
                        <option value="draft">Draft (hidden from public)</option>
                        <option value="public">Public (visible on portfolio)</option>
                        <option value="featured">Featured (homepage slider)</option>
                        <option value="hidden">Hidden (restricted military projects)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Project Description *</label>
                    <textarea
                      required
                      rows={3}
                      value={newProject.description}
                      onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                      placeholder="Write structural layout details..."
                      className="w-full px-4 py-2 bg-white border border-gray-200/80 shadow-sm rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-primary/50"
                    ></textarea>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Scope of Work *</label>
                    <textarea
                      required
                      rows={2}
                      value={newProject.scope}
                      onChange={(e) => setNewProject({ ...newProject, scope: e.target.value })}
                      placeholder="Specify drilling pile details, aggregate tons, rebar layouts..."
                      className="w-full px-4 py-2 bg-white border border-gray-200/80 shadow-sm rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-primary/50"
                    ></textarea>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">
                      Technologies (comma-separated values)
                    </label>
                    <input
                      type="text"
                      value={newProject.technologies}
                      onChange={(e) => setNewProject({ ...newProject, technologies: e.target.value })}
                      placeholder="e.g. Zone 4 Earthquake Core, VRF HVAC, Smart Elevators"
                      className="w-full px-4 py-2 bg-white border border-gray-200/80 shadow-sm rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-primary/50"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">
                      Upload Project Photos (first photo is marked featured)
                    </label>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={(e) => setProjectImages(e.target.files)}
                      className="w-full px-4 py-1.5 bg-white border border-gray-200/80 shadow-sm rounded-lg text-xs text-gray-500 file:mr-4 file:py-1 file:px-3 file:rounded file:border-0 file:text-[10px] file:font-black file:uppercase file:bg-primary file:text-white file:cursor-pointer"
                    />
                  </div>

                  <div className="flex justify-end gap-3 mt-4">
                    <button
                      type="button"
                      onClick={() => setShowCreateProject(false)}
                      className="px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-gray-200/60 rounded-lg text-xs font-bold uppercase tracking-wider cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-accent hover:bg-accent-light text-neutral-dark font-bold text-xs uppercase tracking-wider rounded-lg shadow cursor-pointer"
                    >
                      Create Project
                    </button>
                  </div>
                </form>
              )}

              {/* Projects List table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-gray-500">
                  <thead className="text-[10px] uppercase font-bold text-gray-500 bg-white/5 border-b border-gray-200/60">
                    <tr>
                      <th className="px-4 py-4">Image</th>
                      <th className="px-6 py-4">Title</th>
                      <th className="px-6 py-4">Client</th>
                      <th className="px-6 py-4">Location</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {projects.map((project) => (
                      <tr key={project.id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="px-4 py-3">
                          <div className="w-16 h-12 rounded-lg overflow-hidden bg-gray-100 border border-gray-200 shrink-0">
                            {project.featured_image?.image_path ? (
                              <img
                                src={getImageUrl(project.featured_image.image_path)}
                                alt={project.title}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-gray-300 text-[10px] font-bold uppercase">No img</div>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 font-semibold text-neutral-dark whitespace-nowrap">{project.title}</td>
                        <td className="px-6 py-4 text-gray-600">{project.client}</td>
                        <td className="px-6 py-4 text-gray-600">{project.location}</td>
                        <td className="px-6 py-4 capitalize">
                          <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded border ${
                            project.status === 'hidden' ? 'bg-accent/15 border-accent/20 text-accent' : 'bg-primary/20 border-primary/30 text-primary-light'
                          }`}>
                            {project.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => handleProjectDelete(project.id)}
                            className="text-gray-500 hover:text-accent transition-colors"
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: INQUIRIES */}
          {activeTab === 'inquiries' && (
            <div>
              <h2 className="font-heading font-black text-neutral-dark text-2xl uppercase tracking-wide mb-8 pb-4 border-b border-gray-100">
                Inquiries Box
              </h2>
              <div className="flex flex-col gap-6">
                {inquiries.length === 0 ? (
                  <div className="text-center py-20 text-gray-500">No project inquiries found.</div>
                ) : (
                  inquiries.map((inq) => (
                    <div key={inq.id} className="p-6 bg-white border border-gray-200/80 shadow-sm rounded-xl flex flex-col gap-4 shadow">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-bold text-neutral-dark text-base">{inq.name}</h3>
                          <span className="text-xs text-gray-500 mt-0.5 block">{inq.email} | {inq.phone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <select
                            value={inq.status}
                            onChange={(e) => handleInquiryStatusChange(inq.id, e.target.value)}
                            className="px-3 py-1 bg-white border border-gray-200/80 shadow-sm rounded-md text-xs text-gray-600 focus:outline-none"
                          >
                            <option value="unread">Unread</option>
                            <option value="read">Reviewed (Read)</option>
                            <option value="archived">Archived</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs bg-white/5 border border-gray-100 p-4 rounded-lg">
                        <div><strong className="text-gray-500 uppercase tracking-widest block text-[9px]">Sect. Type</strong> {inq.project_type}</div>
                        <div><strong className="text-gray-500 uppercase tracking-widest block text-[9px]">Footprint</strong> {inq.project_scale || 'N/A'}</div>
                        <div><strong className="text-gray-500 uppercase tracking-widest block text-[9px]">Budget Bracket</strong> {inq.budget_tier}</div>
                        <div>
                          <strong className="text-gray-500 uppercase tracking-widest block text-[9px]">RFP File</strong> 
                          {inq.attachment_path ? (
                            <a href={inq.attachment_path} download className="text-accent hover:underline flex items-center gap-1 font-bold mt-0.5">
                              <FileDown size={14} /> Download
                            </a>
                          ) : 'No attachment'}
                        </div>
                      </div>

                      {inq.message && (
                        <div className="text-xs text-gray-500 leading-relaxed border-t border-gray-100 pt-4">
                          <strong className="text-gray-600 uppercase tracking-widest block text-[9px] mb-1">Project Brief</strong>
                          {inq.message}
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 4: APPLICATIONS */}
          {activeTab === 'applications' && (
            <div>
              <h2 className="font-heading font-black text-neutral-dark text-2xl uppercase tracking-wide mb-8 pb-4 border-b border-gray-100">
                Job Applications
              </h2>
              <div className="flex flex-col gap-6">
                {applications.length === 0 ? (
                  <div className="text-center py-20 text-gray-500">No applications received.</div>
                ) : (
                  applications.map((app) => (
                    <div key={app.id} className="p-6 bg-white border border-gray-200/80 shadow-sm rounded-xl flex flex-col gap-4 shadow">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-bold text-neutral-dark text-base">{app.name}</h3>
                          <span className="text-xs text-accent font-bold uppercase tracking-wider mt-1 block">
                            Applied For: {app.career?.title || 'Open Vacancy'}
                          </span>
                          <span className="text-xs text-gray-500 mt-1 block">{app.email} | {app.phone}</span>
                        </div>
                        <div>
                          <select
                            value={app.status}
                            onChange={(e) => handleApplicationStatusChange(app.id, e.target.value)}
                            className="px-3 py-1 bg-white border border-gray-200/80 shadow-sm rounded-md text-xs text-gray-600 focus:outline-none"
                          >
                            <option value="pending">Pending</option>
                            <option value="reviewed">Reviewed</option>
                            <option value="shortlisted">Shortlisted</option>
                            <option value="rejected">Rejected</option>
                          </select>
                        </div>
                      </div>

                      <div className="flex justify-between items-center bg-white/5 border border-gray-100 px-4 py-3 rounded-lg text-xs">
                        <span className="text-gray-500">Attached Resume:</span>
                        <a href={app.resume_path} download className="text-primary-light hover:underline flex items-center gap-1 font-bold">
                          <FileDown size={14} />
                          Download Candidate Resume PDF
                        </a>
                      </div>

                      {app.cover_letter && (
                        <div className="text-xs text-gray-500 leading-relaxed border-t border-gray-100 pt-4">
                          <strong className="text-gray-600 uppercase tracking-widest block text-[9px] mb-1">Cover Letter</strong>
                          {app.cover_letter}
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 5: SETTINGS */}
          {activeTab === 'settings' && (
            <div>
              <h2 className="font-heading font-black text-neutral-dark text-2xl uppercase tracking-wide mb-8 pb-4 border-b border-gray-100">
                Global Settings
              </h2>
              <form onSubmit={handleSettingsUpdate} className="flex flex-col gap-5 max-w-xl">
                {[
                  { key: 'contact_phone', label: 'Primary Hotline' },
                  { key: 'contact_email', label: 'Primary Contact Email' },
                  { key: 'hq_address', label: 'Headquarters Address' },
                  { key: 'whatsapp_number', label: 'WhatsApp Number' },
                  { key: 'experience_years', label: 'Years of Experience Count' },
                  { key: 'completed_projects_count', label: 'Completed Projects Count' },
                  { key: 'engineers_count', label: 'Engineers Count' }
                ].map((input) => (
                  <div key={input.key}>
                    <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">
                      {input.label}
                    </label>
                    <input
                      type="text"
                      value={editSettings[input.key] || ''}
                      onChange={(e) => setEditSettings({ ...editSettings, [input.key]: e.target.value })}
                      className="w-full px-4 py-2.5 bg-white border border-gray-200/80 shadow-sm rounded-lg text-sm text-gray-800 focus:outline-none focus:border-primary/50"
                    />
                  </div>
                ))}

                <button
                  type="submit"
                  className="w-full py-3 bg-accent hover:bg-accent-light text-neutral-dark font-bold text-xs uppercase tracking-wider rounded-lg shadow-lg hover:shadow-accent/25 transition-all cursor-pointer mt-4"
                >
                  Save Settings
                </button>
              </form>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
