import React from 'react';
import { Instagram, Linkedin, Facebook, MapPin } from 'lucide-react';

export const CTA: React.FC = () => {
  return (
    <section className="py-40 md:py-48 px-6 relative overflow-hidden bg-black/50 border-t border-white/10">
        {/* Background Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/10 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="max-w-5xl mx-auto text-center relative z-10 flex flex-col items-center">
        <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
            Ready to scale your <br/> ethnic wear business?
        </h2>
        <p className="text-xl text-gray-400 mb-12 max-w-2xl leading-relaxed">
            Join 2,000+ retailers sourcing smarter, faster, and better directly from Surat's finest manufacturers.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-24 w-full">
            <button className="px-10 py-4 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-all transform hover:-translate-y-1 shadow-[0_0_20px_rgba(255,255,255,0.2)] w-full sm:w-auto">
                Start Free Trial
            </button>
            <button className="px-10 py-4 border border-white/20 rounded-full hover:bg-white/5 transition-colors backdrop-blur-sm w-full sm:w-auto text-white">
                Contact Sales
            </button>
        </div>

        {/* Address & Socials Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-16" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-12 w-full max-w-4xl px-4">
            <div className="flex flex-col items-center md:items-start text-center md:text-left gap-3">
                <div className="flex items-center gap-2 text-accent mb-1">
                    <MapPin size={18} />
                    <span className="font-semibold uppercase tracking-wider text-xs">Headquarters</span>
                </div>
                <p className="text-gray-300 text-lg font-medium">
                    Prime Embroideries
                </p>
                <p className="text-gray-500 leading-relaxed max-w-xs">
                    B/30-34 Central Park GIDC,<br/>
                    Pandesara, Surat, Gujarat
                </p>
            </div>

            <div className="flex gap-6">
                <a href="#" className="group p-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 transition-all hover:scale-110 duration-300">
                    <Instagram size={24} className="text-gray-400 group-hover:text-pink-500 transition-colors" />
                </a>
                <a href="#" className="group p-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 transition-all hover:scale-110 duration-300">
                    <Linkedin size={24} className="text-gray-400 group-hover:text-blue-500 transition-colors" />
                </a>
                <a href="#" className="group p-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 transition-all hover:scale-110 duration-300">
                    <Facebook size={24} className="text-gray-400 group-hover:text-blue-400 transition-colors" />
                </a>
            </div>
        </div>
      </div>
    </section>
  );
};