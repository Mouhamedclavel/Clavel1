
import React from 'react';
import { 
  Send, Eye, Github, Linkedin, Facebook, MessageCircle, 
  Monitor, Palette, LineChart, Cloud, Smartphone, Megaphone,
  Rocket, Gem, Zap, ShieldCheck, ExternalLink, Info, LucideProps,
  Lightbulb, LifeBuoy, Laptop, Layers, Cpu, Server
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  const skills = [
    { name: 'Développement Frontend', level: 90 },
    { name: 'Design UI/UX', level: 80 },
    { name: 'Développement Backend', level: 85 },
    { name: 'Base de Données', level: 75 },
  ];

  const services = [
    { icon: <Laptop className="text-gold" />, title: 'Développement Web', desc: 'Création de sites et applications web sur mesure, maintenance et support technique.', tags: ['React', 'Next.js', 'E-commerce'] },
    { icon: <Layers className="text-gold" />, title: 'Design Graphique', desc: 'Création de visuels attrayants, logos, brochures et publications sur les réseaux sociaux.', tags: ['Figma', 'Branding', 'UI/UX'] },
    { icon: <Cpu className="text-gold" />, title: 'Consultation IT', desc: 'Conseils stratégiques pour optimiser votre infrastructure IT et améliorer la performance.', tags: ['Audit', 'Architecture', 'Sécurité'] },
    { icon: <Server className="text-gold" />, title: 'Solutions Cloud', desc: 'Déploiement et gestion de solutions cloud pour garantir sécurité et scalabilité.', tags: ['Supabase', 'Vercel', 'AWS'] },
    { icon: <Smartphone className="text-gold" />, title: 'Développement Mobile', desc: 'Applications mobiles iOS et Android avec une expérience utilisateur optimale.', tags: ['React Native', 'Expo', 'Store'] },
    { icon: <Megaphone className="text-gold" />, title: 'Marketing Digital', desc: 'Stratégies de marketing digital, SEO et gestion de campagnes publicitaires.', tags: ['SEO', 'Google Ads', 'Analytics'] },
  ];

  const valueProps = [
    { title: 'Innovation', desc: 'Solutions modernes avec les dernières technologies', icon: <Lightbulb className="text-amber-400" size={32} /> },
    { title: 'Rapidité', desc: 'Livraison dans les délais avec qualité optimale', icon: <Zap className="text-orange-400" size={32} /> },
    { title: 'Support', desc: 'Accompagnement continu après la livraison', icon: <LifeBuoy className="text-blue-400" size={32} /> },
  ];

  const recentProjects = [
    { title: 'Portfolio Excellence', tag: 'Développement Web', desc: 'Site portfolio moderne avec design responsive, animations avancées et système d\'administration.', icon: <Monitor size={64} /> },
    { title: 'Site E-commerce', tag: 'E-commerce', desc: 'Plateforme e-commerce complète avec panier, paiement et gestion des stocks.', icon: <Layers size={64} /> },
    { title: 'Application Mobile', tag: 'Mobile', desc: 'Application de gestion de tâches avec synchronisation cloud et notifications push.', icon: <Smartphone size={64} /> },
  ];

  return (
    <div className="relative min-h-screen flex flex-col items-center overflow-x-hidden">
      
      {/* 1. SECTION HERO AVEC HALO PULSE */}
      <section className="w-full max-w-7xl mx-auto px-6 py-20 lg:py-32 flex flex-col lg:flex-row items-center justify-between gap-12 relative">
        <div className="flex-1 space-y-8 reveal z-10">
          <div className="space-y-4 animate-in slide-in-from-left duration-1000">
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
              Bonjour, je suis <span className="gold-accent drop-shadow-[0_0_10px_rgba(251,191,36,0.5)]">Mouhamed Clavel KALLA DIELE</span>
            </h1>
            <p className="text-gold text-lg lg:text-xl font-medium max-w-2xl opacity-80">
              Étudiant ingénieur en informatique Génie Logiciel à l'Institut Supérieur de l'Informatique Groupe ISI.
            </p>
          </div>

          <div className="space-y-6 text-gray-300 text-lg leading-relaxed max-w-xl animate-in slide-in-from-left duration-1000 delay-200">
            <div className="space-y-2 font-bold border-l-2 border-gold/30 pl-6">
              <p className="hover:text-gold transition-colors cursor-default">Spécialisé dans le développement web full-stack</p>
              <p className="hover:text-gold transition-colors cursor-default">Passionné par les technologies innovantes</p>
              <p className="hover:text-gold transition-colors cursor-default">Toujours en veille technologique</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-4 animate-in fade-in duration-1000 delay-500">
            <Link to="/contact" className="bg-gold text-black px-8 py-4 rounded-full font-bold flex items-center gap-2 shadow-[0_0_30px_rgba(251,191,36,0.4)] hover:scale-110 hover:shadow-[0_0_50px_rgba(251,191,36,0.6)] transition-all active:scale-95">
              <Send size={18} /> Me Contacter
            </Link>
            <Link to="/projects" className="border-2 border-white/40 text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-white/10 hover:border-white transition-all active:scale-95">
              <Eye size={18} /> Voir mes Projets
            </Link>
          </div>

          <div className="flex gap-4 pt-4 animate-in fade-in duration-1000 delay-700">
            {[
              { icon: <Github size={20} />, url: 'https://github.com/nivernand-clavel-kalla-diele' },
              { icon: <MessageCircle size={20} />, url: 'https://wa.me/221774033498' },
              { icon: <Linkedin size={20} />, url: 'https://www.linkedin.com/in/clavel-nivernand-kalla-diele-b82083348' },
              { icon: <Facebook size={20} />, url: 'https://facebook.com/mouhamedclavelkalla' }
            ].map((soc, i) => (
              <a key={i} href={soc.url} target="_blank" className="p-3.5 bg-[#1e293b] rounded-full text-white/80 hover:bg-gold hover:text-black hover:-translate-y-2 transition-all border border-white/5 shadow-xl">
                {soc.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="relative reveal group" style={{ transitionDelay: '0.2s' }}>
          <div className="relative w-72 h-72 lg:w-[450px] lg:h-[450px] rounded-full overflow-hidden border-8 border-gold/20 z-10 shadow-[0_0_60px_rgba(251,191,36,0.3)] group-hover:scale-105 transition-transform duration-700">
            <img 
              src="https://gebfzxipbhmhahowygzo.supabase.co/storage/v1/object/public/mckalla_assets/ma_photo.jpg" 
              className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-700"
              alt="Mouhamed Clavel KALLA"
            />
          </div>
          <div className="absolute inset-0 bg-gold blur-[100px] opacity-25 rounded-full scale-125 -z-0 animate-pulse"></div>
        </div>
      </section>

      {/* 2. SECTION COMPÉTENCES */}
      <section className="w-full bg-[#0b1224]/50 py-24 border-y border-white/5 reveal">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-5xl font-black tracking-tight uppercase">Mes Compétences</h2>
            <div className="w-20 h-1.5 bg-gold mx-auto rounded-full animate-pulse shadow-[0_0_10px_rgba(251,191,36,0.5)]"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 max-w-6xl mx-auto">
            {skills.map((skill, i) => (
              <div key={i} className="space-y-4 group">
                <div className="flex justify-between items-center font-bold">
                  <span className="text-white/90 text-lg uppercase tracking-wide group-hover:text-gold transition-colors">{skill.name}</span>
                  <span className="gold-accent text-lg">{skill.level}%</span>
                </div>
                <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gold rounded-full transition-all duration-[2000ms] ease-out shadow-[0_0_15px_rgba(251,191,36,0.5)]" 
                    style={{ width: `${skill.level}%`, transitionDelay: `${i * 200}ms` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SECTION SERVICES AVEC VRAIES ICÔNES */}
      <section className="w-full py-24 reveal">
        <div className="max-w-7xl mx-auto px-6 space-y-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <div 
                key={i} 
                className="bg-[#0b1224]/80 border border-white/5 p-10 rounded-[40px] flex flex-col items-center text-center space-y-6 hover:bg-[#0f172a] transition-all duration-500 group hover:border-gold/50 hover:-translate-y-4 shadow-2xl"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="p-6 bg-white/5 rounded-3xl group-hover:bg-gold group-hover:text-black transition-all duration-500 group-hover:scale-110">
                  {React.cloneElement(s.icon as React.ReactElement<LucideProps>, { size: 48 })}
                </div>
                <h3 className="text-2xl font-bold group-hover:text-gold transition-colors">{s.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
                <div className="flex flex-wrap justify-center gap-2 pt-4">
                  {s.tags.map((tag, j) => (
                    <span key={j} className="text-[10px] font-bold px-4 py-1.5 border border-gold/30 text-gold bg-gold/5 rounded-full uppercase tracking-widest group-hover:bg-gold/10 transition-all">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SECTION POURQUOI ME CHOISIR ? AVEC VRAIES ICÔNES */}
      <section className="w-full py-24 bg-[#0b1224]/30 reveal">
        <div className="max-w-7xl mx-auto px-6 space-y-20">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-black flex items-center justify-center gap-4">
              <Gem className="text-gold animate-bounce" /> Pourquoi me choisir ?
            </h2>
            <div className="w-24 h-1 bg-gold mx-auto shadow-[0_0_10px_rgba(251,191,36,0.5)]"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {valueProps.map((val, i) => (
              <div key={i} className="space-y-6 flex flex-col items-center group" style={{ transitionDelay: `${i * 150}ms` }}>
                <div className="p-5 bg-white/5 rounded-2xl group-hover:scale-125 group-hover:bg-white/10 transition-all duration-500 shadow-xl">
                  {val.icon}
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold group-hover:text-gold transition-colors">{val.title}</h3>
                  <p className="text-gray-400 leading-relaxed px-4">{val.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SECTION PROJETS RÉCENTS AVEC VRAIES ICÔNES */}
      <section className="w-full py-24 reveal">
        <div className="max-w-7xl mx-auto px-6 space-y-20">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-black flex items-center justify-center gap-4 uppercase">
              <Rocket className="text-pink-500 animate-pulse" /> Mes Projets Récents
            </h2>
            <div className="w-24 h-1 bg-gold mx-auto shadow-[0_0_10px_rgba(251,191,36,0.3)]"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recentProjects.map((p, i) => (
              <div 
                key={i} 
                className="bg-[#111827] rounded-[32px] overflow-hidden border border-white/5 flex flex-col group hover:border-gold/40 transition-all duration-500 hover:shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <div className="h-56 bg-[#1e293b] flex items-center justify-center group-hover:bg-[#0f172a] transition-all duration-700 relative overflow-hidden">
                  <div className="text-gray-600 opacity-40 group-hover:scale-125 group-hover:text-gold group-hover:opacity-60 transition-all duration-1000">
                    {p.icon}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <div className="p-8 space-y-6 flex-grow flex flex-col">
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-gold group-hover:translate-x-2 transition-transform">{p.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">{p.desc}</p>
                  </div>
                  <div className="pt-4 mt-auto">
                    <span className="text-[10px] font-black px-4 py-2 border border-gold/30 text-gold bg-gold/5 rounded-full uppercase tracking-tighter">
                      {p.tag}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pt-6 border-t border-white/5 mt-4">
                    <button className="flex items-center gap-2 text-[10px] font-black uppercase text-gray-400 hover:text-white transition-all hover:scale-110">
                      <ExternalLink size={14} /> Site
                    </button>
                    <button className="flex items-center gap-2 text-[10px] font-black uppercase text-gray-400 hover:text-white transition-all hover:scale-110">
                      <Info size={14} /> Détails
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center pt-8">
            <Link to="/projects" className="group bg-gold text-black px-10 py-4 rounded-full font-black uppercase tracking-widest text-xs flex items-center gap-2 hover:scale-110 hover:shadow-[0_10px_40px_rgba(251,191,36,0.4)] transition-all">
              <Gem size={16} className="group-hover:rotate-180 transition-transform duration-700" /> Voir tous mes projets
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION CITATION FINALE */}
      <section className="w-full max-w-5xl mx-auto px-6 py-24 reveal border-t border-white/5 mb-10 group">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="w-48 h-48 rounded-[40px] overflow-hidden border-2 border-gold/20 shadow-2xl rotate-3 group-hover:rotate-0 group-hover:scale-110 transition-all duration-700">
            <img 
              src="https://gebfzxipbhmhahowygzo.supabase.co/storage/v1/object/public/mckalla_assets/ma_photo.jpg" 
              className="w-full h-full object-cover"
              alt="Mckalla"
            />
          </div>
          <div className="flex-1 text-center lg:text-left space-y-4">
            <h3 className="text-3xl font-bold italic group-hover:text-gold transition-colors">Mouhamed Clavel <span className="gold-accent">KALLA</span></h3>
            <p className="text-gray-400 max-w-2xl text-lg font-light italic leading-relaxed relative">
              <span className="text-gold text-4xl absolute -top-4 -left-6 opacity-20">"</span>
              L'ingénierie est l'art de transformer des idées complexes en solutions élégantes et fonctionnelles.
              <span className="text-gold text-4xl absolute -bottom-4 -right-2 opacity-20">"</span>
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Hero;
