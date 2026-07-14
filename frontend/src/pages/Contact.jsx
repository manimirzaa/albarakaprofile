import React, { useState } from 'react';
import api from '../utils/api';
import { MapPin, Phone, Mail, Clock, CheckCircle2, ChevronRight, ChevronLeft, Send, Upload } from 'lucide-react';

const Contact = () => {
  // Wizard steps: 0, 1, 2
  const [step, setStep] = useState(0);
  
  // Inquiry details
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    project_type: 'Residential',
    project_scale: '',
    budget_tier: '$5M - $15 Million',
    message: ''
  });
  const [attachment, setAttachment] = useState(null);
  
  // Submit states
  const [submitStatus, setSubmitStatus] = useState(null); // 'submitting', 'success', 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleProjectTypeSelect = (type) => {
    setFormData({ ...formData, project_type: type });
  };

  const handleFileChange = (e) => {
    setAttachment(e.target.files[0]);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus('submitting');
    setErrorMessage('');

    const postData = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      postData.append(key, value);
    });
    if (attachment) {
      postData.append('attachment', attachment);
    }

    try {
      await api.post('/inquiries', postData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setSubmitStatus('success');
    } catch (err) {
      setSubmitStatus('error');
      setErrorMessage(err.message || 'Failed to submit inquiry. Please check your network connection.');
    }
  };

  return (
    <div className="bg-transparent min-h-screen pt-28 pb-20 text-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-accent text-xs font-bold uppercase tracking-[0.3em] bg-accent/10 px-4 py-2 rounded-full border border-accent/20">
            Start a Partnership
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-neutral-dark mt-6 uppercase tracking-tight">
            Connect with Us
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto mt-4 text-base md:text-lg">
            Complete the Project Inquiry Builder wizard to outline your civil construction project parameters.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left panel: Info & Vector Map */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="p-8 bg-white border border-gray-200/80 shadow-sm rounded-2xl flex flex-col gap-6 shadow-lg">
              <h2 className="font-heading font-bold text-white uppercase text-xl tracking-wider pb-3 border-b border-gray-100">
                Headquarters
              </h2>

              <div className="flex flex-col gap-5 text-sm text-gray-600">
                {/* Address */}
                <div className="flex gap-4">
                  <MapPin className="text-primary shrink-0" size={20} />
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-500 block tracking-wider">Office Address</span>
                    <span className="mt-1 block leading-relaxed">
                      102, First Floor, Al Baraka Plaza, Sector G-11 Markaz, Islamabad, Pakistan
                    </span>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4">
                  <Mail className="text-primary shrink-0" size={20} />
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-500 block tracking-wider">Email Coordinates</span>
                    <span className="mt-1 block">info@albaraka-associates.com</span>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-4">
                  <Phone className="text-primary shrink-0" size={20} />
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-500 block tracking-wider">Planning Hotlines</span>
                    <a href="tel:03318444336" className="mt-1 block hover:text-accent transition-colors">03318444336</a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-4">
                  <Clock className="text-primary shrink-0" size={20} />
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-500 block tracking-wider">Working Hours</span>
                    <span className="mt-1 block leading-relaxed text-xs">
                      Monday - Friday: 9:00 AM - 6:00 PM <br />
                      Saturday: 9:00 AM - 2:00 PM
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated office vector map pinpoint */}
            <div className="h-64 bg-white border border-gray-200/80 shadow-sm rounded-2xl relative overflow-hidden flex items-center justify-center p-6 shadow-inner">
              {/* Abstract Street Grids lines */}
              <div className="absolute top-1/3 left-0 w-full h-0.5 bg-white/5"></div>
              <div className="absolute top-2/3 left-0 w-full h-0.5 bg-white/5"></div>
              <div className="absolute top-0 left-1/3 w-0.5 h-full bg-white/5"></div>
              <div className="absolute top-0 left-2/3 w-0.5 h-full bg-white/5"></div>
              
              <div className="relative z-10 flex flex-col items-center gap-3">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white border-2 border-accent animate-pulse">
                  <MapPin size={24} />
                </div>
                <div className="px-4 py-2 bg-white border border-gray-200/80 shadow-sm rounded-xl text-center shadow-lg">
                  <h4 className="font-heading font-black text-white text-xs uppercase">Al Baraka Plaza</h4>
                  <p className="text-[10px] text-gray-500 mt-1 uppercase tracking-wider">Sector G-11 Markaz, Islamabad</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right panel: Step Wizard Inquiry Builder */}
          <div className="lg:col-span-7 p-8 glass-panel border border-gray-200/60 rounded-2xl shadow-2xl relative">
            <h2 className="font-heading font-bold text-neutral-dark uppercase text-2xl tracking-wide mb-1">
              Project Inquiry Builder
            </h2>
            <p className="text-xs text-gray-500 mb-8">
              Complete these 3 steps to generate your civil consultation request.
            </p>

            {/* Step Indicators */}
            <div className="flex items-center gap-3 mb-8">
              {[1, 2, 3].map((node, idx) => (
                <div key={node} className="flex-grow flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs border ${
                    step === idx
                      ? 'bg-accent border-accent text-white shadow-md'
                      : step > idx
                      ? 'bg-primary border-primary text-white'
                      : 'bg-white/5 border-gray-200/60 text-gray-500'
                  }`}>
                    {node}
                  </div>
                  {idx < 2 && <div className={`flex-grow h-0.5 ${step > idx ? 'bg-primary' : 'bg-white/5'}`}></div>}
                </div>
              ))}
            </div>

            {/* Success screen */}
            {submitStatus === 'success' ? (
              <div className="text-center py-10">
                <CheckCircle2 size={56} className="text-primary-light mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white uppercase">Inquiry Plan Generated</h3>
                <p className="text-sm text-gray-500 mt-2 max-w-sm mx-auto leading-relaxed">
                  Thank you. Our planning division will review your structural parameters and contact you within 24 business hours.
                </p>
                <div className="bg-white/5 border border-dashed border-white/15 p-4 rounded-xl max-w-xs mx-auto mt-6 text-left text-xs text-gray-500 flex flex-col gap-2">
                  <div><strong>Category:</strong> {formData.project_type}</div>
                  {formData.project_scale && <div><strong>Footprint:</strong> {formData.project_scale}</div>}
                  <div><strong>Budget Bracket:</strong> {formData.budget_tier}</div>
                </div>
                <button
                  onClick={() => {
                    setStep(0);
                    setSubmitStatus(null);
                    setFormData({
                      name: '', email: '', phone: '', company: '',
                      project_type: 'Residential', project_scale: '',
                      budget_tier: '$5M - $15 Million', message: ''
                    });
                    setAttachment(null);
                  }}
                  className="mt-8 px-6 py-2.5 bg-accent hover:bg-accent-light text-white rounded-lg text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Build Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="flex flex-col gap-6">
                
                {submitStatus === 'error' && (
                  <div className="p-3 bg-accent/20 border border-accent/30 text-accent text-xs rounded-lg">
                    {errorMessage}
                  </div>
                )}

                {/* STEP 1: PROJECT TYPE */}
                {step === 0 && (
                  <div className="animate-fade-in">
                    <h3 className="font-bold text-white uppercase text-sm tracking-wider mb-6">
                      1. What kind of project are we building?
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {['Residential', 'Commercial', 'Infrastructure', 'Industrial', 'Renovation', 'Other'].map((type) => (
                        <div
                          key={type}
                          onClick={() => handleProjectTypeSelect(type)}
                          className={`p-4 rounded-xl border cursor-pointer flex flex-col items-center gap-2.5 transition-all text-center ${
                            formData.project_type === type
                              ? 'bg-primary/20 border-primary shadow-md'
                              : 'bg-white/5 border-gray-200/60 hover:border-white/20'
                          }`}
                        >
                          <span className="text-lg">🏗️</span>
                          <span className="text-xs font-bold uppercase tracking-wider text-gray-600">
                            {type}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* STEP 2: SCALE & BUDGET */}
                {step === 1 && (
                  <div className="animate-fade-in flex flex-col gap-5">
                    <h3 className="font-bold text-white uppercase text-sm tracking-wider">
                      2. Define project scope parameters
                    </h3>

                    <div>
                      <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">
                        Estimated Footprint / Scale
                      </label>
                      <input
                        type="text"
                        name="project_scale"
                        value={formData.project_scale}
                        onChange={handleInputChange}
                        placeholder="e.g. 50,000 sq ft, 14 Floors, 1.8km span..."
                        className="w-full px-4 py-2.5 bg-white border border-gray-200/80 shadow-sm rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-primary/50 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">
                        Estimated Budget Bracket
                      </label>
                      <select
                        name="budget_tier"
                        value={formData.budget_tier}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 bg-white border border-gray-200/80 shadow-sm rounded-lg text-sm text-gray-800 focus:outline-none focus:border-primary/50 transition-colors"
                      >
                        <option value="Under $5 Million">Under $5 Million</option>
                        <option value="$5M - $15 Million">$5M - $15 Million</option>
                        <option value="$15M - $30 Million">$15M - $30 Million</option>
                        <option value="Over $30 Million">Over $30 Million / Megaproject</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* STEP 3: CONTACT DETAILS */}
                {step === 2 && (
                  <div className="animate-fade-in flex flex-col gap-4">
                    <h3 className="font-bold text-white uppercase text-sm tracking-wider">
                      3. Contact credentials & project brief
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                        <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Company Name</label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          placeholder="e.g. Apex Developments"
                          className="w-full px-4 py-2.5 bg-white border border-gray-200/80 shadow-sm rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-primary/50 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Attach RFP / Blueprints</label>
                      <input
                        type="file"
                        accept=".pdf,.zip,.doc,.docx"
                        onChange={handleFileChange}
                        className="w-full px-4 py-1.5 bg-white border border-gray-200/80 shadow-sm rounded-lg text-xs text-gray-500 file:mr-4 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-[10px] file:font-black file:uppercase file:tracking-wider file:bg-primary file:text-white file:cursor-pointer hover:file:bg-primary-light"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Project Brief / Guidelines</label>
                      <textarea
                        name="message"
                        rows={3}
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Detail geological parameters, seismic concrete core requests, or timeline guidelines..."
                        className="w-full px-4 py-2.5 bg-white border border-gray-200/80 shadow-sm rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-primary/50 transition-colors"
                      ></textarea>
                    </div>
                  </div>
                )}

                {/* Wizard navigation */}
                <div className="flex items-center justify-between border-t border-gray-100 pt-6 mt-4">
                  <button
                    type="button"
                    onClick={() => setStep((s) => Math.max(0, s - 1))}
                    className={`flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-500 hover:text-white transition-colors cursor-pointer ${
                      step === 0 ? 'invisible' : ''
                    }`}
                  >
                    <ChevronLeft size={16} />
                    Back
                  </button>

                  {step < 2 ? (
                    <button
                      type="button"
                      onClick={() => setStep((s) => Math.min(2, s + 1))}
                      className="flex items-center gap-1.5 px-6 py-2.5 bg-primary hover:bg-primary-light text-neutral-dark font-bold text-xs uppercase tracking-wider rounded-lg shadow-md cursor-pointer"
                    >
                      Next Step
                      <ChevronRight size={16} />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={submitStatus === 'submitting'}
                      className="flex items-center gap-2 px-8 py-3 bg-accent hover:bg-accent-light disabled:bg-accent/40 text-neutral-dark font-bold text-xs uppercase tracking-wider rounded-lg shadow-lg hover:shadow-accent/25 transition-all cursor-pointer"
                    >
                      {submitStatus === 'submitting' ? 'Submitting...' : 'Submit Inquiry'}
                      <Send size={14} />
                    </button>
                  )}
                </div>

              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
