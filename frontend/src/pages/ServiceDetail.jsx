import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api';
import { ArrowLeft, HardHat, ShieldCheck, CheckCircle2 } from 'lucide-react';

const ServiceDetail = () => {
  const { slug } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.get(`/services/${slug}`)
      .then((res) => {
        setService(res.data);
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

  if (!service) {
    return (
      <div className="min-h-screen bg-transparent pt-28 pb-20 text-center">
        <h1 className="text-3xl font-bold text-white">Service Not Found</h1>
        <Link to="/services" className="text-accent hover:underline mt-4 inline-block">Back to Services</Link>
      </div>
    );
  }

  return (
    <div className="bg-transparent min-h-screen pt-28 pb-20 text-gray-200">
      <div className="max-w-4xl mx-auto px-6">
        {/* Back Link */}
        <Link to="/services" className="flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors mb-8">
          <ArrowLeft size={16} />
          Back to Capabilities
        </Link>

        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 bg-primary/20 border border-primary/30 rounded-xl flex items-center justify-center text-primary-light">
            <HardHat size={24} />
          </div>
          <span className="text-accent text-xs font-bold uppercase tracking-[0.2em]">Service Division</span>
        </div>

        <h1 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight leading-tight">
          {service.title}
        </h1>

        {/* Content Body */}
        <div className="glass-panel p-8 rounded-2xl border border-gray-200/60 mt-10">
          <div className="prose prose-invert max-w-none text-gray-600 leading-relaxed text-base">
            <p className="font-semibold text-lg text-white mb-6 leading-relaxed">
              {service.summary}
            </p>
            <div className="border-t border-gray-100 pt-6 mt-6 whitespace-pre-line text-sm md:text-base">
              {service.content}
            </div>
          </div>
        </div>

        {/* Standard guidelines snippet */}
        <div className="bg-white border border-gray-200/80 shadow-sm rounded-xl p-6 mt-8 flex gap-4">
          <ShieldCheck size={28} className="text-accent shrink-0" />
          <div>
            <h4 className="font-bold text-white uppercase text-sm tracking-wider">Quality Assurance Compliance</h4>
            <p className="text-xs text-gray-500 mt-1 leading-relaxed">
              All operations within this division comply strictly with ISO 9051:2025 standard practices. We conduct site concrete aggregates audits, slump checks, and tensile test reviews on every high-rise skeleton and sub-base pavement structure.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;
