import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Target, Compass, Award, Calendar, BookOpen } from 'lucide-react';
import ceoAvatar from '../assets/ceo_avatar.png';

const About = () => {
  const timelineEvents = [
    { year: '1995', title: 'Company Foundation', desc: 'Established in Rawalpindi specializing in residential civil contracting and small brickwork builds.' },
    { year: '1998', title: 'PEC Licensure', desc: 'Registered with Pakistan Engineering Council, expanding capabilities to road and canal works.' },
    { year: '2002', title: 'Corporate Membership', desc: 'Admitted as a Corporate Lifetime Member to the Chamber of Commerce and Industry.' },
    { year: '2015', title: 'Infrastructure Bidding', desc: 'Successfully bid and constructed major concrete flyovers and expressway links.' },
    { year: '2024', title: 'PGBC Eco-Partner', desc: 'Partnered with Green Building Council to integrate solar energy grid frameworks.' },
    { year: '2025', title: 'ISO 9051:2025 Quality Standard', desc: 'Certified for Quality Management Systems across all civil engineering scopes.' }
  ];

  return (
    <div className="bg-[#f4f7f6] min-h-screen pt-28 pb-20 text-gray-700">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Title */}
        <div className="text-center mb-20">
          <span className="text-accent text-xs font-bold uppercase tracking-[0.3em] bg-accent/10 px-4 py-2 rounded-full border border-accent/20">
            Who We Are
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-neutral-dark mt-6 uppercase tracking-tight">
            Decades of structural trust
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto mt-4 text-base md:text-lg">
            A multi-disciplinary civil engineering firm trusted with Pakistan's premium high-rises and national infrastructure.
          </p>
        </div>

        {/* CEO message */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24 pb-16 border-b border-gray-200/60">
          <div className="lg:col-span-4 bg-gradient-to-tr from-primary-dark to-primary p-8 rounded-2xl border border-gray-200/60 flex flex-col items-center justify-center text-center h-[350px] shadow-lg">
            <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-accent mb-6 shadow-md bg-white/10">
              <img src={ceoAvatar} alt="Engr. M. Al-Baraka" className="w-full h-full object-cover" />
            </div>
            <h3 className="text-xl font-bold text-white uppercase tracking-wide">Engr. M. Al-Baraka</h3>
            <p className="text-xs text-accent-light font-bold uppercase tracking-wider mt-1">Founder & CEO</p>
            <p className="text-[11px] text-white/80 mt-4 italic">"Building with integrity since 1995"</p>
          </div>

          <div className="lg:col-span-8 flex flex-col justify-center">
            <span className="text-accent text-xs font-bold uppercase tracking-[0.2em]">Address from the Founder</span>
            <h2 className="text-2xl md:text-4xl font-bold text-neutral-dark uppercase mt-2 mb-6">CEO Message</h2>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              "Over thirty years ago, Al-Baraka Builders and Associates was founded in Rawalpindi with a simple yet absolute vision: to build structural assets that set benchmarks in durability, engineering precision, and safety. 
            </p>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base mt-4">
              We understand that civil construction is not merely about concrete, steel, and machinery. It is about establishing the framework of our nation's commercial hubs, high-rise living towers, and critical transit expressways. Every project we undertake represents our commitment to safe site practices, raw material testing, and client transparency. 
            </p>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base mt-4">
              Thank you for trusting us with your architectural ambitions. Together, we continue to shape Pakistan's landscape with modern innovation and concrete integrity."
            </p>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {/* Mission */}
          <div className="p-8 glass-panel rounded-2xl flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center text-primary mb-6 shadow-sm">
                <Target size={24} />
              </div>
              <h3 className="text-2xl font-bold text-neutral-dark uppercase tracking-wide">Our Mission</h3>
              <p className="text-sm text-gray-500 mt-4 leading-relaxed">
                To construct robust structural frameworks that set global benchmarks in safety, quality, and environmental sustainability, ensuring absolute peace of mind and long-term asset value for our developer and government partners.
              </p>
            </div>
          </div>

          {/* Vision */}
          <div className="p-8 glass-panel rounded-2xl flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-accent/10 border border-accent/20 rounded-xl flex items-center justify-center text-accent mb-6 shadow-sm">
                <Compass size={24} />
              </div>
              <h3 className="text-2xl font-bold text-neutral-dark uppercase tracking-wide">Our Vision</h3>
              <p className="text-sm text-gray-500 mt-4 leading-relaxed">
                To remain the preferred civil contracting partner in our region, expanding our corporate framework through digital building information modeling (BIM), sustainable grid integrations, and self-compacting concrete technologies.
              </p>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="mb-24">
          <div className="text-center mb-16">
            <span className="text-accent text-xs font-bold uppercase tracking-[0.2em]">Our Pillars</span>
            <h2 className="text-3xl md:text-5xl font-black text-neutral-dark uppercase mt-2">Core Values</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Shield size={24} className="text-accent" />, title: 'Safety First', desc: 'Zero compromise on site protection, PPE compliance, and regular scaffolding audits.' },
              { icon: <Award size={24} className="text-accent" />, title: 'Premium Quality', desc: 'Testing raw concrete aggregate, slump testing, and high-tensile rebar checks.' },
              { icon: <BookOpen size={24} className="text-accent" />, title: 'Absolute Integrity', desc: 'Providing full documentation, invoice matching, and engineering calculations.' },
              { icon: <Compass size={24} className="text-accent" />, title: 'BIM Innovation', desc: 'Leveraging structural wind simulation software before breaking ground.' }
            ].map((value, i) => (
              <div key={i} className="p-6 bg-white border border-gray-200/80 rounded-xl text-center flex flex-col items-center shadow-sm">
                <div className="w-12 h-12 bg-gray-50 border border-gray-100 rounded-lg flex items-center justify-center mb-4 shadow-sm">
                  {value.icon}
                </div>
                <h4 className="font-bold text-neutral-dark uppercase tracking-wide text-sm">{value.title}</h4>
                <p className="text-xs text-gray-500 mt-2 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Growth Timeline */}
        <section>
          <div className="text-center mb-16">
            <span className="text-accent text-xs font-bold uppercase tracking-[0.2em]">Our Journey</span>
            <h2 className="text-3xl md:text-5xl font-black text-neutral-dark uppercase mt-2">Growth Timeline</h2>
          </div>

          <div className="relative border-l-2 border-primary/30 max-w-3xl mx-auto pl-8 flex flex-col gap-12">
            {timelineEvents.map((event, index) => (
              <div key={index} className="relative">
                {/* Timeline Dot */}
                <div className="absolute -left-[41px] top-1.5 w-6 h-6 bg-primary border-4 border-[#f4f7f6] rounded-full flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                </div>
                <div>
                  <span className="text-accent font-black text-lg block">{event.year}</span>
                  <h4 className="font-bold text-neutral-dark uppercase text-base tracking-wide mt-1">{event.title}</h4>
                  <p className="text-sm text-gray-500 mt-2 leading-relaxed">{event.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
