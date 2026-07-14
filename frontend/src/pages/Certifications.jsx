import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import { Award, FileDown, Calendar, ShieldCheck } from 'lucide-react';

const Certifications = () => {
  const [certs, setCerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/certifications')
      .then((res) => {
        setCerts(res.data);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="bg-transparent min-h-screen pt-28 pb-20 text-gray-200">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-accent text-xs font-bold uppercase tracking-[0.3em] bg-accent/10 px-4 py-2 rounded-full border border-accent/20">
            Compliance
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-neutral-dark mt-6 uppercase tracking-tight">
            Licenses & Credentials
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto mt-4 text-base md:text-lg">
            Our registrations validating absolute compliance with national engineering laws and international audit bodies.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-10 h-10 border-4 border-primary border-t-accent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {certs.map((cert) => (
              <div
                key={cert.id}
                className="p-8 glass-panel rounded-2xl border border-gray-200/60 flex flex-col justify-between hover:border-primary/40 transition-all group"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="w-12 h-12 bg-white border border-gray-200/80 shadow-sm rounded-xl flex items-center justify-center text-primary-light group-hover:bg-primary/20 group-hover:border-primary/30 transition-colors shrink-0">
                      <Award size={24} />
                    </div>
                    {cert.pdf_path && (
                      <a
                        href={cert.pdf_path}
                        download
                        className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-accent hover:text-accent-light transition-colors border border-accent/20 bg-accent/5 px-3 py-1.5 rounded-lg"
                      >
                        <FileDown size={14} />
                        Download PDF
                      </a>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-neutral-dark uppercase tracking-wide group-hover:text-accent transition-colors leading-tight">
                    {cert.title}
                  </h3>

                  {/* Certificate parameters */}
                  <div className="flex flex-col gap-2 mt-4 text-xs text-gray-500 pb-4 border-b border-gray-100">
                    <div>
                      <strong className="text-gray-600">License Number:</strong> {cert.certificate_number}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar size={12} className="text-primary-light" />
                      <span>
                        Issued: {new Date(cert.issue_date).toLocaleDateString()}
                        {cert.expiry_date && ` - Expiry: ${new Date(cert.expiry_date).toLocaleDateString()}`}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-gray-500 mt-4 leading-relaxed">
                    {cert.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 flex items-center gap-2 text-xs text-primary-light font-semibold uppercase tracking-wider">
                  <ShieldCheck size={16} />
                  <span>Verified & Active</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Certifications;
