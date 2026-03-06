
import React, { useState, useEffect } from 'react';
import { ExternalLink, Info } from 'lucide-react';

const projects = [
  {
    id: 'p1',
    title: 'Portfolio Excellence',
    desc: 'Site portfolio haut de gamme avec design sombre et accents dorés.',
    tag: 'Front-End',
    link: 'https://github.com/mckalla',
    typeColor: 'text-blue-400 border-blue-400/30 bg-blue-400/5'
  },
  {
    id: 'p2',
    title: 'Dashboard Supabase',
    desc: 'Système d\'administration complet avec authentification et gestion de base de données.',
    tag: 'Back-End',
    link: 'https://github.com/mckalla',
    typeColor: 'text-purple-400 border-purple-400/30 bg-purple-400/5'
  },
  {
    id: 'p3',
    title: 'Mckalla Mobile App',
    desc: 'Application mobile de gestion de services avec interface épurée.',
    tag: 'Mobile',
    link: 'https://github.com/mckalla',
    typeColor: 'text-emerald-400 border-emerald-400/30 bg-emerald-400/5'
  },
  {
    id: 'p4',
    title: 'Système IoT Domotique',
    desc: 'Contrôle à distance d\'équipements via une interface web temps réel.',
    tag: 'IoT',
    link: 'https://github.com/mckalla',
    typeColor: 'text-red-400 border-red-400/30 bg-red-400/5'
  }
];

const Projects = () => {
  const [lang, setLang] = useState(localStorage.getItem('mckalla-lang') || 'FR');

  useEffect(() => {
    const handleSettingsChange = () => {
      setLang(localStorage.getItem('mckalla-lang') || 'FR');
    };
    window.addEventListener('mckalla-settings-changed', handleSettingsChange);
    return () => window.removeEventListener('mckalla-settings-changed', handleSettingsChange);
  }, []);

  const handleViewSite = (link: string) => {
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  const handleDetails = (id: string, title: string) => {
    alert(`Détails du projet "${title}" : \n\nCette section affichera prochainement une description technique complète, les technos utilisées et les défis relevés.`);
  };

  const translations: any = {
    FR: { title: "Mes Projets Récents", view: "Voir Site", details: "Détails" },
    EN: { title: "My Recent Projects", view: "View Site", details: "Details" },
    LN: { title: "Misala na ngai ya sika", view: "Tala", details: "Keba" }
  };

  const t = translations[lang] || translations['FR'];

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 animate-in fade-in duration-700">
      <div className="text-center mb-20 space-y-4">
        <h1 className="text-5xl lg:text-6xl font-bold italic logo-font tracking-tight">
          {t.title.split(' ')[0]} <span className="gold-accent underline underline-offset-[12px] decoration-gold/30">{t.title.split(' ').slice(1).join(' ')}</span>
        </h1>
        <p className="text-gray-500 font-bold uppercase tracking-[0.4em] text-[10px]">Conception & Développement</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {projects.map((p, i) => (
          <div key={i} className="glass glow-border rounded-[40px] overflow-hidden group border border-white/5 flex flex-col h-full">
            <div className="h-60 bg-gradient-to-br from-slate-900 via-navy-900 to-black flex flex-col items-center justify-center relative overflow-hidden shrink-0">
              <div className="absolute inset-0 bg-accent-glow opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <span className="logo-font text-5xl italic font-bold opacity-5 group-hover:opacity-30 group-hover:scale-125 transition-all duration-1000 select-none pointer-events-none">Mckalla</span>
              <div className="absolute top-6 left-6">
                 <span className={`text-[10px] font-black px-4 py-2 rounded-xl border ${p.typeColor} uppercase tracking-widest bg-black/40 backdrop-blur-md shadow-2xl`}>
                   {p.tag}
                 </span>
              </div>
            </div>
            <div className="p-8 space-y-4 bg-card-bg flex-grow flex flex-col">
              <h3 className="text-2xl font-bold group-hover:text-gold transition-colors duration-300">{p.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed flex-grow">{p.desc}</p>
              <div className="flex justify-between items-center pt-8 border-t border-white/5 mt-auto">
                <button 
                  onClick={() => handleViewSite(p.link)}
                  className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-gold transition-all active:scale-90"
                >
                  <ExternalLink size={16} className="text-gold" /> {t.view}
                </button>
                <button 
                  onClick={() => handleDetails(p.id, p.title)}
                  className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-gold transition-all active:scale-90"
                >
                  <Info size={16} className="text-gold" /> {t.details}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
