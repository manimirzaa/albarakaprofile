import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { ArrowRight, HardHat, Building2, Wrench, ShieldAlert, Award } from 'lucide-react';

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/services')
      .then((res) => {
        setServices(res.data);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="bg-transparent min-h-screen pt-28 pb-20 text-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-accent text-xs font-bold uppercase tracking-[0.3em] bg-accent/10 px-4 py-2 rounded-full border border-accent/20">
            Capabilities
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-neutral-dark mt-6 uppercase tracking-tight">
            Engineering Expertise
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto mt-4 text-base md:text-lg">
            From heavy-load concrete foundations to pre-engineered structural steel and mechanical grid integrations.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-10 h-10 border-4 border-primary border-t-accent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                className="p-8 glass-panel rounded-2xl hover:border-primary/50 transition-all group flex flex-col justify-between"
              >
                <div>
                  {/* Service Icon */}
                  <div className="w-12 h-12 bg-white border border-gray-200/80 shadow-sm rounded-xl flex items-center justify-center text-primary-light group-hover:bg-primary/20 group-hover:border-primary/30 transition-colors mb-6">
                    <HardHat size={24} />
                  </div>

                  <h3 className="text-xl font-bold text-neutral-dark group-hover:text-accent transition-colors uppercase tracking-wide">
                    {service.title}
                  </h3>

                  <p className="text-sm text-gray-500 mt-4 leading-relaxed">
                    {service.summary}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-100">
                  <Link
                    to={`/services/${service.slug}`}
                    className="flex items-center gap-2 text-xs font-bold text-accent uppercase tracking-wider group-hover:translate-x-1 transition-all"
                  >
                    View Engineering Details
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Services;
