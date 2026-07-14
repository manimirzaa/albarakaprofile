import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowRight } from 'lucide-react';
import Logo from './Logo';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0d1117] text-white relative overflow-hidden">
      {/* Top accent line */}
      <div className="h-1 bg-gradient-to-r from-accent via-[#e83a41] to-[#063a24]" />

      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '48px 48px'
        }}
      />

      {/* ── CTA Banner ── */}
      <div className="relative border-b border-white/5 py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="text-[11px] font-black text-accent uppercase tracking-[0.3em] mb-3">Start a Conversation</p>
            <h3 className="font-display font-black uppercase text-white text-3xl md:text-4xl leading-tight">
              Have a Project in Mind?
            </h3>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              to="/contact"
              className="flex items-center gap-2 px-6 py-3.5 bg-accent hover:bg-accent-light text-white font-bold text-xs uppercase tracking-widest rounded-md transition-all shadow-lg shadow-accent/20"
            >
              Inquiry Builder <ArrowRight size={14} />
            </Link>
            <a
              href="https://wa.me/923318444336"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3.5 border border-white/15 hover:border-white/40 text-white/80 hover:text-white font-bold text-xs uppercase tracking-widest rounded-md transition-all"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* ── Main Footer Grid ── */}
      <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

        {/* Brand Column */}
        <div className="lg:col-span-1">
          <Link to="/" className="block mb-5">
            <Logo className="h-14" />
          </Link>
          <p className="text-sm text-white/40 leading-relaxed">
            Pakistan's trusted civil construction partner since 1995. Delivering infrastructure,
            high-rises, and engineering excellence with PEC Category CA certification.
          </p>
          <div className="flex items-center gap-4 mt-6">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook"
              className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
              className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter/X"
              className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-white/50 mb-6">
            Navigation
          </h4>
          <ul className="flex flex-col gap-3">
            {[
              { to: '/about', label: 'Company Profile' },
              { to: '/services', label: 'Services' },
              { to: '/projects', label: 'Project Portfolio' },
              { to: '/certifications', label: 'Certifications' },
              { to: '/machinery', label: 'Our Machinery' },
              { to: '/team', label: 'Leadership Team' },
              { to: '/careers', label: 'Careers' },
            ].map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className="text-sm text-white/40 hover:text-white transition-colors link-underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Sectors */}
        <div>
          <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-white/50 mb-6">
            Sectors
          </h4>
          <ul className="flex flex-col gap-3">
            {[
              { to: '/projects?category=residential', label: 'Residential High-Rises' },
              { to: '/projects?category=commercial', label: 'Commercial Plazas' },
              { to: '/projects?category=infrastructure', label: 'Civil Infrastructure' },
              { to: '/projects?category=industrial', label: 'Industrial Warehouses' },
              { to: '/projects?category=government', label: 'Government Contracts' },
            ].map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className="text-sm text-white/40 hover:text-white transition-colors link-underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-white/50 mb-6">
            Headquarters
          </h4>
          <ul className="flex flex-col gap-5">
            <li className="flex gap-3">
              <MapPin size={16} className="text-accent shrink-0 mt-0.5" />
              <span className="text-sm text-white/40 leading-relaxed">
                102, First Floor, Al Baraka Plaza,<br />
                Sector G-11 Markaz, Islamabad, Pakistan
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={15} className="text-accent shrink-0" />
              <a href="tel:03318444336" className="text-sm text-white/40 hover:text-white transition-colors">
                0331 8444 336
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={15} className="text-accent shrink-0" />
              <a href="mailto:info@albaraka-associates.com" className="text-sm text-white/40 hover:text-white transition-colors">
                info@albaraka-associates.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div className="relative border-t border-white/5 py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[12px] text-white/25">
          <p>© {year} Al-Baraka Associates. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white/60 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/60 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
