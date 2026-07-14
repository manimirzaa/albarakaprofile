import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import { Truck, CheckCircle2, AlertTriangle, Hammer } from 'lucide-react';

const Machinery = () => {
  const [machinery, setMachinery] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(true);

  const categories = [
    { slug: '', label: 'All Equipment' },
    { slug: 'earth_moving', label: 'Earth Moving' },
    { slug: 'road_equipment', label: 'Road Work' },
    { slug: 'concrete_equipment', label: 'Concrete' },
    { slug: 'heavy_machinery', label: 'Heavy Lift' }
  ];

  useEffect(() => {
    setLoading(true);
    let url = '/machinery';
    if (selectedCategory) {
      url += `?category=${selectedCategory}`;
    }
    api.get(url)
      .then((res) => {
        setMachinery(res.data);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [selectedCategory]);

  return (
    <div className="bg-transparent min-h-screen pt-28 pb-20 text-gray-200">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-accent text-xs font-bold uppercase tracking-[0.3em] bg-accent/10 px-4 py-2 rounded-full border border-accent/20">
            Assets
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-neutral-dark mt-6 uppercase tracking-tight">
            Machinery & Fleet
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto mt-4 text-base md:text-lg">
            Our company-owned mechanical assets and heavy fleet, ensuring full control over the supply chain and construction schedule.
          </p>
        </div>

        {/* Category selector */}
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {categories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => setSelectedCategory(cat.slug)}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all border ${
                selectedCategory === cat.slug
                  ? 'bg-accent border-accent text-white shadow-lg'
                  : 'bg-white/5 border-gray-200/60 text-gray-500 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* List Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-10 h-10 border-4 border-primary border-t-accent rounded-full animate-spin"></div>
          </div>
        ) : machinery.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            No machinery items registered in this category.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {machinery.map((item) => (
              <div
                key={item.id}
                className="p-6 bg-white border border-gray-200/80 shadow-sm rounded-2xl flex flex-col md:flex-row gap-6 hover:border-primary/30 transition-all shadow-lg group"
              >
                {/* Photo Placeholder/Photo */}
                <div className="w-full md:w-40 h-40 bg-neutral-dark rounded-xl overflow-hidden shrink-0 border border-gray-100 flex items-center justify-center relative">
                  {item.photo_path ? (
                    <img src={item.photo_path} alt={item.name} className="w-full h-full object-cover" />
                  ) : (
                    <Truck size={36} className="text-primary-light/40 group-hover:scale-105 transition-transform" />
                  )}
                  <span className="absolute top-2 left-2 bg-neutral-dark/80 px-2 py-0.5 rounded text-[9px] font-black text-gray-600 uppercase tracking-widest border border-gray-100">
                    Qty: {item.quantity}
                  </span>
                </div>

                {/* Specs and Details */}
                <div className="flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="font-bold text-neutral-dark text-lg uppercase tracking-wide group-hover:text-accent transition-colors leading-tight">
                        {item.name}
                      </h3>
                      <span className={`text-[10px] uppercase font-extrabold flex items-center gap-1 ${
                        item.status === 'active' ? 'text-primary-light' : 'text-accent'
                      }`}>
                        {item.status === 'active' ? <CheckCircle2 size={12} /> : <AlertTriangle size={12} />}
                        {item.status}
                      </span>
                    </div>

                    {/* Spec Key Value pairs */}
                    {item.specifications && Object.keys(item.specifications).length > 0 && (
                      <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 mt-4 text-[11px] text-gray-500 border-t border-gray-100 pt-3">
                        {Object.entries(item.specifications).map(([key, val]) => (
                          <div key={key}>
                            <span className="text-gray-500 font-medium block">{key}:</span>
                            <span className="text-gray-600 font-semibold">{val}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 text-[9px] font-black uppercase text-steel-gray mt-6 tracking-widest">
                    <Hammer size={12} />
                    <span>Category: {item.category.replace('_', ' ')}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Machinery;
