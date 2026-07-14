import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Award, Calendar, HelpCircle } from 'lucide-react';

const MascotWidget = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    {
      to: '/projects',
      icon: <Calendar size={16} className="text-primary" />,
      label: 'Explore Projects',
    },
    {
      to: '/certifications',
      icon: <Award size={16} className="text-primary" />,
      label: 'View Certifications',
    },
    {
      to: '/contact',
      icon: <FileText size={16} className="text-primary" />,
      label: 'Inquiry Planner',
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 font-sans">
      {/* Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="bg-neutral-dark/95 backdrop-blur-md border border-gray-200/60 rounded-xl p-4 shadow-2xl w-60 flex flex-col gap-2"
          >
            <div className="text-xs font-bold uppercase tracking-wider text-steel-gray mb-1 pb-1 border-b border-gray-100">
              Quick Shortcuts
            </div>
            {menuItems.map((item, index) => (
              <Link
                key={index}
                to={item.to}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 bg-white/5 hover:bg-primary/20 hover:border-primary/30 border border-transparent rounded-lg text-sm text-gray-200 transition-all font-medium group"
              >
                <div className="p-1.5 bg-white/5 rounded-md group-hover:bg-primary-light/20 transition-colors">
                  {item.icon}
                </div>
                <span>{item.label}</span>
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 bg-gradient-to-tr from-primary-light to-primary rounded-full flex items-center justify-center shadow-xl shadow-primary/20 border border-gray-200/60 cursor-pointer relative group"
        aria-label="Toggle Builder Helper"
      >
        {/* Animated Helmet Logo inside */}
        <svg className="w-10 h-10 mascot-helmet" viewBox="0 0 100 100">
          {/* Helmet Dome */}
          <path d="M20,60 C20,25 80,25 80,60 Z" fill="#F4B400" />
          {/* Helmet Visor/Brim */}
          <path d="M10,60 L90,60 C90,60 92,65 85,65 L15,65 C8,65 10,60 10,60 Z" fill="#DB9A00" />
          {/* Top ridge/crest */}
          <path d="M46,30 C46,20 54,20 54,30 L54,58 L46,58 Z" fill="#FFC933" />
          {/* Cute Mascot Eyes */}
          <circle cx="40" cy="48" r="4" fill="#1C1C1C" />
          <circle cx="60" cy="48" r="4" fill="#1C1C1C" />
          <circle cx="39" cy="47" r="1.2" fill="#FFFFFF" />
          <circle cx="59" cy="47" r="1.2" fill="#FFFFFF" />
          {/* Happy Mouth */}
          <path d="M46,53 Q50,56 54,53" fill="none" stroke="#1C1C1C" stroke-width="2" stroke-linecap="round" />
          {/* Blush dots */}
          <circle cx="34" cy="52" r="3" fill="#FF7B7B" opacity="0.6" />
          <circle cx="66" cy="52" r="3" fill="#FF7B7B" opacity="0.6" />
        </svg>

        {/* Hover Tooltip */}
        <div className="absolute right-16 top-1/2 -translate-y-1/2 bg-neutral-dark border border-gray-200/60 px-3 py-1.5 rounded-lg text-xs font-semibold text-gray-200 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity shadow-md whitespace-nowrap">
          Quick Help!
        </div>
      </motion.button>
    </div>
  );
};

export default MascotWidget;
