import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api, { getImageUrl } from '../utils/api';
import ImageComparison from '../components/ImageComparison';
import {
  ArrowRight, Shield, Award, Users, HardHat, CheckCircle2,
  Building2, Zap, Globe, ChevronDown
} from 'lucide-react';

/* ─── ANIMATED COUNTER HOOK ───────────────────────────────── */
function useCounter(target, duration = 2000) {
  const [value, setValue] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const steps = 80;
    const stepTime = duration / steps;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      setValue(Math.round((target / steps) * step));
      if (step >= steps) { setValue(target); clearInterval(timer); }
    }, stepTime);
    return () => clearInterval(timer);
  }, [target, duration]);

  return value;
}

/* ─── STAT CARD ───────────────────────────────────────────── */
const StatCard = ({ value, suffix, label, delay }) => {
  const count = useCounter(value, 1800);
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="text-center px-4"
    >
      <div className="stat-number text-6xl md:text-7xl font-display font-black text-white leading-none">
        {count}{suffix}
      </div>
      <div className="mt-3 text-[11px] font-bold uppercase tracking-[0.2em] text-white/50">
        {label}
      </div>
    </motion.div>
  );
};

/* ─── STRENGTH CARD ───────────────────────────────────────── */
const StrengthItem = ({ icon, title, desc, index }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="flex gap-4 items-start group"
  >
    <div className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:border-accent transition-all duration-300">
      <div className="text-accent group-hover:text-white transition-colors">{icon}</div>
    </div>
    <div>
      <h4 className="font-bold text-[#0d1117] text-sm uppercase tracking-wide">{title}</h4>
      <p className="text-xs text-gray-500 mt-1 leading-relaxed">{desc}</p>
    </div>
  </motion.div>
);

/* ─── PROJECT CARD ────────────────────────────────────────── */
const ProjectCard = ({ project, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.12 }}
  >
    <Link
      to={`/projects/${project.slug}`}
      className="group relative flex flex-col bg-white rounded-2xl overflow-hidden card-lift border border-gray-100 shadow-sm"
    >
      <div className="relative h-56 overflow-hidden bg-gray-100">
        <img
          src={getImageUrl(project.featured_image?.image_path) || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800'}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-107 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        <div className="absolute bottom-4 left-4">
          <span className="inline-block bg-accent text-white text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-sm">
            {project.categories?.[0]?.name || 'Civil'}
          </span>
        </div>
      </div>
      <div className="p-5 flex flex-col gap-2 flex-grow">
        <h3 className="text-base font-bold text-[#0d1117] group-hover:text-accent transition-colors uppercase tracking-wide leading-snug line-clamp-2">
          {project.title}
        </h3>
        <p className="text-xs text-gray-400 font-medium">{project.location}</p>
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
          <span className="text-[11px] text-gray-400 font-semibold uppercase tracking-wider">{project.completion_year}</span>
          <span className="text-accent text-xs font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
            View Details <ArrowRight size={12} />
          </span>
        </div>
      </div>
    </Link>
  </motion.div>
);

/* ─── SERVICE CARD ────────────────────────────────────────── */
const ServiceCard = ({ service, index }) => {
  const icons = [Building2, Zap, Globe, HardHat];
  const Icon = icons[index % icons.length];
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative"
    >
      <Link to={`/services/${service.slug}`} className="block">
        <div className="relative overflow-hidden bg-white rounded-2xl border border-gray-100 p-8 card-lift shadow-sm h-full flex flex-col">
          {/* Number watermark */}
          <span className="absolute top-4 right-6 font-display text-[64px] font-black text-gray-50 leading-none select-none group-hover:text-accent/5 transition-colors">
            {String(index + 1).padStart(2, '0')}
          </span>

          <div className="w-14 h-14 rounded-2xl bg-[#063a24] flex items-center justify-center mb-6 group-hover:bg-accent transition-colors duration-300 shadow-lg shadow-[#063a24]/20">
            <Icon size={26} className="text-white" />
          </div>
          <h3 className="text-lg font-bold text-[#0d1117] group-hover:text-accent transition-colors uppercase tracking-wide leading-snug">
            {service.title}
          </h3>
          <div className="w-8 h-0.5 bg-accent mt-3 mb-4 group-hover:w-14 transition-all duration-300" />
          <p className="text-sm text-gray-500 leading-relaxed flex-grow">
            {service.summary}
          </p>
          <span className="flex items-center gap-1.5 text-[11px] font-black text-accent uppercase tracking-widest mt-6 group-hover:gap-3 transition-all">
            Learn More <ArrowRight size={12} />
          </span>
        </div>
      </Link>
    </motion.div>
  );
};

/* ═══════════════════════════════════════════════════════════ */
/*  MAIN HOME COMPONENT                                        */
/* ═══════════════════════════════════════════════════════════ */
const Home = () => {
  const [featuredProjects, setFeaturedProjects] = useState([]);
  const [services, setServices] = useState([]);

  useEffect(() => {
    api.get('/projects?featured=1').then(res => setFeaturedProjects(res.data.data || [])).catch(() => {});
    api.get('/services').then(res => setServices(res.data.slice(0, 3))).catch(() => {});
  }, []);

  const fallbackProjects = [
    { id: 1, slug: 'blue-area-plaza', title: 'Blue Area Commercial Plaza', location: 'Islamabad', completion_year: '2023', categories: [{ name: 'Commercial' }] },
    { id: 2, slug: 'dha-tower', title: 'DHA Phase II Residential Tower', location: 'Lahore', completion_year: '2022', categories: [{ name: 'Residential' }] },
    { id: 3, slug: 'motorway-overpass', title: 'M-2 Motorway Overpass Expansion', location: 'Punjab', completion_year: '2021', categories: [{ name: 'Infrastructure' }] },
  ];

  const fallbackServices = [
    { id: 1, slug: 'civil-construction', title: 'Civil Construction', summary: 'From foundation to finish — high-rise towers, commercial hubs, and housing societies delivered with precision.' },
    { id: 2, slug: 'infrastructure', title: 'Infrastructure & Bridges', summary: 'Expressways, flyovers, underpasses, and canal headworks constructed for MES, NHA, and federal authorities.' },
    { id: 3, slug: 'pre-engineered', title: 'Pre-Engineered Buildings', summary: 'Industrial warehouses, factories, and logistics parks designed for rapid deployment and structural efficiency.' },
  ];

  const displayProjects = featuredProjects.length ? featuredProjects : fallbackProjects;
  const displayServices = services.length ? services : fallbackServices;

  return (
    <div className="bg-[#f8faf9]">

      {/* ══════════════════════════════════════════════════════ */}
      {/* 1. HERO SECTION                                        */}
      {/* ══════════════════════════════════════════════════════ */}
      <section className="relative min-h-[92vh] flex flex-col items-center justify-center overflow-hidden">

        {/* Background video */}
        <div className="absolute inset-0 z-0">
          <video autoPlay loop muted playsInline className="w-full h-full object-cover">
            <source src="https://assets.mixkit.co/videos/preview/mixkit-crane-at-a-construction-site-under-a-blue-sky-41481-large.mp4" type="video/mp4" />
          </video>
          {/* Dark layered overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />
          <div className="absolute inset-0 bg-[#063a24]/30 mix-blend-multiply" />
          {/* Animated grid */}
          <div className="absolute inset-0 hero-grid opacity-40" />
        </div>

        {/* Bottom fade into page */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#f8faf9] to-transparent z-10" />

        {/* Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3 mb-8"
          >
            <div className="w-7 h-px bg-accent" />
            <span className="text-accent/90 text-[11px] font-black uppercase tracking-[0.3em]">
              Trusted Civil Contractors — Est. 1995
            </span>
            <div className="w-7 h-px bg-accent" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="font-display font-black uppercase leading-[0.9] text-white"
            style={{ fontSize: 'clamp(52px, 10vw, 112px)', letterSpacing: '-0.01em' }}
          >
            Building Pakistan's
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-[#e83a41] to-accent-dark">
              Future
            </span>{' '}
            <span className="text-white">With</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70">
              Precision
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-white/60 max-w-2xl mx-auto mt-8 text-base md:text-lg leading-relaxed font-light"
          >
            Al-Baraka Associates delivers premium infrastructure, high-rise skyscrapers,
            and pre-engineered structures with unlimited PEC budget capacity — trusted
            by MES, NHA, and Pakistan's top developers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12"
          >
            <Link to="/projects" className="btn-primary">
              Explore Projects <ArrowRight size={16} />
            </Link>
            <Link to="/contact" className="btn-outline">
              Request Consultation
            </Link>
          </motion.div>

          {/* Accreditation badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex items-center justify-center gap-6 mt-14 flex-wrap"
          >
            {['PEC Category CA', 'ISO 9051:2025', 'MES Registered', 'NHA Approved'].map((badge) => (
              <div key={badge} className="flex items-center gap-2 text-white/40 text-[11px] font-semibold uppercase tracking-widest">
                <CheckCircle2 size={13} className="text-accent/60" />
                {badge}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/30"
        >
          <span className="text-[9px] uppercase tracking-[0.3em] font-bold">Scroll</span>
          <ChevronDown size={18} className="animate-bounce" />
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════ */}
      {/* 2. STATISTICS BAND                                     */}
      {/* ══════════════════════════════════════════════════════ */}
      <section className="relative stripe-accent bg-[#0d1117] py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-x divide-white/10">
            <StatCard value={31} suffix="+" label="Years of Experience" delay={0} />
            <StatCard value={45} suffix="+" label="Completed Projects" delay={0.1} />
            <StatCard value={25} suffix="+" label="Registered Engineers" delay={0.2} />
            <StatCard value={120} suffix="+" label="Satisfied Partners" delay={0.3} />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════ */}
      {/* 3. WHY AL-BARAKA                                       */}
      {/* ══════════════════════════════════════════════════════ */}
      <section className="py-28 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left: copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="section-label">Why Al-Baraka</span>
              <h2
                className="font-display font-black uppercase leading-tight mt-4 text-[#0d1117]"
                style={{ fontSize: 'clamp(36px, 5vw, 56px)' }}
              >
                Decades of Structural
                <br />
                Trust &amp; Precision
              </h2>
              <div className="divider" />
              <p className="text-gray-500 leading-relaxed text-sm md:text-[15px] max-w-lg">
                Since our founding in 1995 in Rawalpindi, Al-Baraka Associates has earned
                Category CA (Unlimited Budget) status from the Pakistan Engineering Council.
                We are contracted directly by Military Engineering Services (MES), NHA, and
                top residential developers across the country.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
              <StrengthItem index={0} icon={<Shield size={18} />} title="ISO 9051:2025 Certified" desc="Material testing trace logs on every project" />
              <StrengthItem index={1} icon={<Award size={18} />} title="PEC Category CA" desc="Unlimited budget bidding capacity" />
              <StrengthItem index={2} icon={<Users size={18} />} title="In-House Workforce" desc="Trained surveyors & heavy machinery" />
              <StrengthItem index={3} icon={<HardHat size={18} />} title="Safety Audited Sites" desc="Zero accident workplace record" />
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-10"
            >
              <Link to="/about" className="btn-primary inline-flex">
                Our Full Story <ArrowRight size={15} />
              </Link>
            </motion.div>
          </div>

          {/* Right: image comparison */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl overflow-hidden shadow-2xl shadow-black/10 border border-gray-100"
          >
            <div className="bg-gray-800 px-5 py-3 flex items-center gap-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
              <span className="ml-2 text-[11px] text-white/40 font-mono uppercase tracking-widest">
                Before / After — Project Progress
              </span>
            </div>
            <ImageComparison
              beforeImage="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=900"
              afterImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=900"
            />
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════ */}
      {/* 4. SERVICES                                            */}
      {/* ══════════════════════════════════════════════════════ */}
      <section className="py-24 bg-[#0d1117] relative overflow-hidden">
        {/* Background texture */}
        <div className="absolute inset-0 hero-grid opacity-20" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="section-label text-accent/80">
                <span className="w-7 h-px bg-accent/80 inline-block" /> What We Build
              </span>
              <h2
                className="font-display font-black uppercase text-white mt-4 leading-tight"
                style={{ fontSize: 'clamp(32px, 5vw, 52px)' }}
              >
                Core Service Lines
              </h2>
            </div>
            <Link to="/services" className="flex items-center gap-2 text-accent text-xs font-black uppercase tracking-widest hover:gap-4 transition-all pb-1 border-b border-accent/30 hover:border-accent self-end">
              All Services <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {displayServices.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════ */}
      {/* 5. FEATURED PROJECTS                                   */}
      {/* ══════════════════════════════════════════════════════ */}
      <section className="py-28 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="section-label">Our Portfolio</span>
            <h2
              className="font-display font-black uppercase text-[#0d1117] mt-4 leading-tight"
              style={{ fontSize: 'clamp(32px, 5vw, 52px)' }}
            >
              Featured Developments
            </h2>
          </div>
          <Link to="/projects" className="flex items-center gap-2 text-accent text-xs font-black uppercase tracking-widest hover:gap-4 transition-all pb-1 border-b border-accent/30 hover:border-accent self-end">
            Full Portfolio <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════ */}
      {/* 6. TESTIMONIAL / CERTIFICATIONS STRIP                  */}
      {/* ══════════════════════════════════════════════════════ */}
      <section className="py-16 bg-[#f0f4f2] border-t border-b border-gray-200/60">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-[11px] font-bold uppercase tracking-[0.3em] text-gray-400 mb-10">
            Accredited & Registered With
          </p>
          <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16">
            {[
              'Pakistan Engineering Council',
              'Military Engineering Services',
              'National Highway Authority',
              'Islamabad Chamber of Commerce',
              'Green Building Council (PGBC)',
            ].map((org) => (
              <div key={org} className="flex items-center gap-2.5">
                <div className="w-2 h-2 rounded-full bg-accent animate-pulse-dot" />
                <span className="text-[13px] font-semibold text-gray-400 uppercase tracking-wider whitespace-nowrap">
                  {org}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════ */}
      {/* 7. CTA SECTION                                         */}
      {/* ══════════════════════════════════════════════════════ */}
      <section className="relative py-32 overflow-hidden bg-[#063a24]">
        {/* Texture */}
        <div className="absolute inset-0 hero-grid opacity-20" />
        {/* Glow */}
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-white/5 blur-3xl" />
        {/* Red accent line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent via-accent-light to-accent-dark" />

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block text-accent/80 text-[11px] font-black uppercase tracking-[0.3em] mb-6">
              Start a Project
            </span>
            <h2
              className="font-display font-black uppercase text-white leading-tight"
              style={{ fontSize: 'clamp(36px, 6vw, 68px)' }}
            >
              Ready to Design &amp;
              <br />
              Build Your Next
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-[#e83a41]">
                Structural Asset?
              </span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto mt-6 text-sm md:text-base leading-relaxed">
              Outline your engineering footprint and budget requirements in our interactive
              Inquiry Builder, or schedule a formal review with our chief planners.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
              <Link to="/contact" className="btn-primary">
                Open Inquiry Builder <ArrowRight size={16} />
              </Link>
              <a
                href="https://wa.me/923318444336"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                WhatsApp Hotline
              </a>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default Home;
