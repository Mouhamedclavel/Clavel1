
import React from 'react';
import { Monitor, Palette, LineChart, Cloud, Smartphone, Megaphone, ArrowUpRight, Check, LucideProps } from 'lucide-react';

const services = [
  {
    icon: <Monitor />,
    title: 'Dév. Fullstack',
    desc: 'Stack moderne : React, TypeScript, Node.js & Supabase. Performance et scalabilité.',
    accent: 'from-amber-400 to-yellow-600'
  },
  {
    icon: <Palette />,
    title: 'Ultra Design',
    desc: 'Interfaces haute-fidélité. Motion design & expériences utilisateur immersives.',
    accent: 'from-blue-400 to-indigo-600'
  },
  {
    icon: <Smartphone />,
    title: 'Apps Mobile',
    desc: 'Applications natives et hybrides optimisées pour tous les terminaux.',
    accent: 'from-emerald-400 to-teal-600'
  }
];

const Services = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-40 space-y-32">
      <div className="reveal flex flex-col md:flex-row items-center justify-between gap-12">
        <h2 className="text-7xl md:text-9xl font-black tracking-tighter leading-none uppercase">
          MES <span className="gold-accent italic logo-font">SKILLS</span>
        </h2>
        <p className="max-w-md text-gray-400 text-xl font-light italic border-l-2 border-gold pl-8">
          Une maîtrise totale du cycle de vie logiciel, du premier pixel à la mise en production.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {services.map((s, i) => (
          <div 
            key={i} 
            className="glow-border p-12 rounded-[50px] reveal group space-y-10 flex flex-col justify-between"
            style={{ transitionDelay: `${i * 0.15}s` }}
          >
            <div className={`p-8 rounded-[30px] bg-gradient-to-br ${s.accent} w-fit group-hover:rotate-[360deg] transition-all duration-700 shadow-2xl text-black`}>
              {/* Fix: Cast to React.ReactElement<LucideProps> to allow the 'size' prop during cloneElement */}
              {React.cloneElement(s.icon as React.ReactElement<LucideProps>, { size: 40 })}
            </div>
            <div className="space-y-6">
              <h3 className="text-4xl font-black tracking-tight group-hover:translate-x-4 transition-transform">{s.title}</h3>
              <p className="text-gray-400 leading-relaxed text-lg font-light">{s.desc}</p>
            </div>
            <div className="flex flex-col gap-3 pt-6 border-t border-white/5">
              <div className="flex items-center gap-2 text-xs font-black uppercase gold-accent">
                <Check size={14} /> Haute Performance
              </div>
              <div className="flex items-center gap-2 text-xs font-black uppercase gold-accent">
                <Check size={14} /> Sécurité Maximale
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;