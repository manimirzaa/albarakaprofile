import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import { Briefcase, MapPin, Calendar, DollarSign, FileText, CheckCircle2, X } from 'lucide-react';

const Careers = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Application form state
  const [activeJob, setActiveJob] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    cover_letter: '',
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [submitStatus, setSubmitStatus] = useState(null); // 'submitting', 'success', 'error'
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    api.get('/careers')
      .then((res) => {
        setJobs(res.data);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setResumeFile(e.target.files[0]);
  };

  const handleApplySubmit = async (e) => {
    e.preventDefault();
    if (!activeJob) return;

    setSubmitStatus('submitting');
    setErrorMessage('');

    const postData = new FormData();
    postData.append('name', formData.name);
    postData.append('email', formData.email);
    postData.append('phone', formData.phone);
    postData.append('cover_letter', formData.cover_letter);
    if (resumeFile) {
      postData.append('resume', resumeFile);
    }

    try {
      await api.post(`/careers/${activeJob.id}/apply`, postData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setSubmitStatus('success');
      // Reset form
      setFormData({ name: '', email: '', phone: '', cover_letter: '' });
      setResumeFile(null);
    } catch (err) {
      setSubmitStatus('error');
      setErrorMessage(err.message || 'Failed to submit application. Please check form constraints.');
    }
  };

  return (
    <div className="bg-transparent min-h-screen pt-28 pb-20 text-gray-800">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-accent text-xs font-bold uppercase tracking-[0.3em] bg-accent/10 px-4 py-2 rounded-full border border-accent/20">
            Open Vacancies
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-neutral-dark mt-6 uppercase tracking-tight">
            Build Your Career
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto mt-4 text-base md:text-lg">
            Join our core planning division, high-rise site crews, or structural engineering department.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-10 h-10 border-4 border-primary border-t-accent rounded-full animate-spin"></div>
          </div>
        ) : jobs.length === 0 ? (
          <div className="text-center py-20 text-gray-500 bg-white border border-gray-200/80 shadow-sm rounded-2xl p-8">
            No active career openings at this time. Please check back later.
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="p-8 glass-panel rounded-2xl border border-gray-200/60 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:border-primary/30 transition-all group"
              >
                <div>
                  <div className="flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-wider mb-2">
                    <Briefcase size={14} />
                    <span>{job.department}</span>
                  </div>
                  <h3 className="text-xl font-bold text-neutral-dark uppercase tracking-wide group-hover:text-accent transition-colors leading-tight">
                    {job.title}
                  </h3>
                  
                  {/* Job Metadata */}
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-4 text-xs text-gray-500">
                    <span className="flex items-center gap-1.5">
                      <MapPin size={14} className="text-primary-light" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1.5 uppercase font-bold text-[10px] bg-white/5 px-2 py-0.5 rounded border border-gray-100">
                      {job.type.replace('_', ' ')}
                    </span>
                    {job.salary_range && (
                      <span className="flex items-center gap-1">
                        <DollarSign size={14} className="text-primary-light" />
                        Salary: {job.salary_range}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => setActiveJob(job)}
                  className="px-6 py-3 bg-primary hover:bg-primary-light text-neutral-dark font-bold text-xs uppercase tracking-wider rounded-lg shadow transition-colors shrink-0 cursor-pointer"
                >
                  View Details & Apply
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Application / Job Details Modal */}
      {activeJob && (
        <div className="fixed inset-0 bg-white/95 backdrop-blur-sm z-[100] flex items-center justify-center p-6 overflow-y-auto">
          <div className="bg-white border border-gray-200/80 shadow-sm rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-8 relative flex flex-col gap-6">
            <button
              onClick={() => {
                setActiveJob(null);
                setSubmitStatus(null);
                setErrorMessage('');
              }}
              className="absolute top-6 right-6 text-gray-500 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>

            {/* Modal Header */}
            <div>
              <span className="text-accent text-[10px] font-black uppercase tracking-widest">{activeJob.department} Division</span>
              <h2 className="text-2xl md:text-3xl font-black text-white uppercase mt-1 leading-tight">{activeJob.title}</h2>
              <div className="flex gap-4 mt-2 text-xs text-gray-500">
                <span>Location: {activeJob.location}</span>
                <span>Type: {activeJob.type.replace('_', ' ')}</span>
              </div>
            </div>

            {/* Success screen */}
            {submitStatus === 'success' ? (
              <div className="text-center py-8">
                <CheckCircle2 size={56} className="text-primary-light mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white uppercase">Application Submitted</h3>
                <p className="text-sm text-gray-500 mt-2 max-w-sm mx-auto">
                  Thank you. Your resume has been uploaded successfully. Our personnel managers will review your profile.
                </p>
                <button
                  onClick={() => {
                    setActiveJob(null);
                    setSubmitStatus(null);
                  }}
                  className="mt-6 px-6 py-2.5 bg-white border border-gray-200/80 shadow-sm hover:bg-white/10 text-white rounded-lg text-xs font-bold uppercase tracking-wider"
                >
                  Close Window
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-6">
                {/* Description */}
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-primary-light font-bold mb-2">Job Description</h4>
                  <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">{activeJob.description}</p>
                </div>

                {/* Requirements */}
                {activeJob.requirements && activeJob.requirements.length > 0 && (
                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-primary-light font-bold mb-2">Requirements</h4>
                    <ul className="list-disc list-inside text-sm text-gray-600 flex flex-col gap-1 pl-1">
                      {activeJob.requirements.map((req, i) => (
                        <li key={i}>{req}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Apply Form */}
                <form onSubmit={handleApplySubmit} className="border-t border-gray-100 pt-6 mt-4">
                  <h3 className="font-heading font-bold text-neutral-dark uppercase text-lg tracking-wide mb-4">Apply Online</h3>
                  
                  {submitStatus === 'error' && (
                    <div className="mb-4 p-3 bg-accent/20 border border-accent/30 text-accent text-xs rounded-lg">
                      {errorMessage}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="w-full px-4 py-2.5 bg-white border border-gray-200/80 shadow-sm rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-primary/50 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="johndoe@email.com"
                        className="w-full px-4 py-2.5 bg-white border border-gray-200/80 shadow-sm rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-primary/50 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+92 300 1234567"
                        className="w-full px-4 py-2.5 bg-white border border-gray-200/80 shadow-sm rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-primary/50 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Attach Resume PDF *</label>
                      <input
                        type="file"
                        required
                        accept=".pdf"
                        onChange={handleFileChange}
                        className="w-full px-4 py-1.5 bg-white border border-gray-200/80 shadow-sm rounded-lg text-xs text-gray-500 file:mr-4 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-[10px] file:font-black file:uppercase file:tracking-wider file:bg-primary file:text-white file:cursor-pointer hover:file:bg-primary-light"
                      />
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Short Cover Letter</label>
                    <textarea
                      name="cover_letter"
                      rows={3}
                      value={formData.cover_letter}
                      onChange={handleInputChange}
                      placeholder="Outline your engineering background, key certifications, or software experience..."
                      className="w-full px-4 py-2.5 bg-white border border-gray-200/80 shadow-sm rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-primary/50 transition-colors"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={submitStatus === 'submitting'}
                    className="w-full py-3 bg-accent hover:bg-accent-light disabled:bg-accent/40 text-neutral-dark font-bold text-xs uppercase tracking-wider rounded-lg shadow-lg hover:shadow-accent/25 transition-all cursor-pointer"
                  >
                    {submitStatus === 'submitting' ? 'Uploading Application...' : 'Submit Application'}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Careers;
