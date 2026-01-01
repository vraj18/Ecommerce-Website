import React from 'react';
import { Layers, Globe, Zap, Heart } from 'lucide-react';

const features = [
  {
    icon: <Globe className="w-6 h-6" />,
    title: "Pan-India Network",
    desc: "Connected with over 500+ artisan clusters across 12 states."
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Fast Logistics",
    desc: "Optimized supply chain ensuring delivery 3x faster than traditional sourcing."
  },
  {
    icon: <Layers className="w-6 h-6" />,
    title: "Quality Assurance",
    desc: "3-step quality verification process for every bulk shipment."
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: "Ethical Sourcing",
    desc: "Fair wages and direct payments to our weaver community."
  }
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-surface border-y border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Bridging Tradition with Technology</h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Prime Embroideries is built for the modern fashion entrepreneur. We eliminate the middlemen, opacity, and inefficiencies of the traditional textile market.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((item, idx) => (
                <div key={idx} className="flex flex-col gap-3 p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                    {item.icon}
                  </div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative h-[500px] w-full bg-gray-900 rounded-2xl overflow-hidden border border-white/10">
             <div className="absolute inset-0 bg-gradient-to-tr from-purple-900/40 to-blue-900/40" />
             <img 
               src="https://picsum.photos/800/800?grayscale" 
               alt="Weavers working" 
               className="w-full h-full object-cover opacity-60 mix-blend-overlay hover:scale-105 transition-transform duration-1000"
             />
             <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black via-black/80 to-transparent">
               <div className="text-4xl font-bold text-white mb-2">5M+</div>
               <div className="text-sm text-gray-400 uppercase tracking-wider">Meters of Fabric Sold</div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};