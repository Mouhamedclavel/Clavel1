
import React, { useState } from 'react';
import { Clock, MessageSquare, ChevronRight, ChevronLeft, Mail, BellRing, Loader2, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const posts = [
  { id: 1, tag: 'Débutant', date: '15 Déc 2024', title: 'Mon premier article', desc: 'Découvrez mes débuts en développement web et les défis que j\'ai rencontrés...', readTime: '5 min', comments: 12 },
  { id: 2, tag: 'Tutoriel', date: '10 Déc 2024', title: 'Créer un portfolio moderne avec HTML/CSS', desc: 'Guide complet pour créer un portfolio professionnel from scratch. Nous aborderons...', readTime: '8 min', comments: 8 },
  { id: 3, tag: 'Technologie', date: '5 Déc 2024', title: 'Les tendances web 2024', desc: 'Exploration des nouvelles technologies et frameworks qui révolutionnent le web...', readTime: '6 min', comments: 15 },
  { id: 4, tag: 'Carrière', date: '1 Déc 2024', title: 'Devenir développeur freelance', desc: 'Conseils pratiques pour lancer sa carrière de développeur indépendant. Gestion des clients...', readTime: '7 min', comments: 10 }
];

const Blog = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  
  const lang = localStorage.getItem('mckalla-lang') || 'FR';
  
  const translations: any = {
    FR: { 
      title: "Mon Blog", 
      sub: "Partages, tutoriels et actualités tech", 
      btn: "Lire l'article",
      prev: "Précédent",
      next: "Suivant",
      stayInformed: "Restez informé",
      newsletterSub: "Recevez mes derniers articles et tutoriels directement dans votre boîte mail.",
      emailPlaceholder: "Votre email",
      subscribe: "S'abonner",
      noSpam: "Pas de spam, désabonnement à tout moment.",
      thanks: "Merci pour votre inscription !"
    },
    EN: { 
      title: "My Blog", 
      sub: "Shares, tutorials and tech news", 
      btn: "Read article",
      prev: "Previous",
      next: "Next",
      stayInformed: "Stay informed",
      newsletterSub: "Receive my latest articles and tutorials directly in your mailbox.",
      emailPlaceholder: "Your email",
      subscribe: "Subscribe",
      noSpam: "No spam, unsubscribe at any time.",
      thanks: "Thanks for subscribing!"
    },
    LN: { 
      title: "Blog na ngai", 
      sub: "Sango ya sika ya technologie", 
      btn: "Tanga",
      prev: "Simba",
      next: "Landa",
      stayInformed: "Yeba sango",
      newsletterSub: "Zwa sango na biso nionso na email na yo.",
      emailPlaceholder: "Email na yo",
      subscribe: "Komisa nkombo",
      noSpam: "Toko tinda ba sango ya pamba pamba te.",
      thanks: "Matondo mingi !"
    }
  };

  const t = translations[lang] || translations['FR'];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubscribing(true);
    setTimeout(() => {
      setIsSubscribing(false);
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 space-y-20">
      <div className="text-center space-y-4">
        <h1 className="text-6xl font-bold italic logo-font">{t.title}</h1>
        <p className="gold-accent text-lg font-medium tracking-widest uppercase">{t.sub}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {posts.map(post => (
          <div key={post.id} className="glass rounded-[32px] p-8 glow-border space-y-6 group transition-all duration-500">
            <div className="flex justify-between items-center">
              <span className="text-gold border border-gold/30 bg-gold/5 text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full">
                {post.tag}
              </span>
              <span className="text-gray-500 text-xs font-medium">{post.date}</span>
            </div>
            <h3 className="text-2xl font-bold group-hover:text-gold transition-colors">{post.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">{post.desc}</p>
            <div className="flex gap-6 text-[10px] text-gray-500 font-bold uppercase tracking-wider pt-4 border-t border-white/5">
              <span className="flex items-center gap-2"><Clock size={14} className="gold-accent" /> {post.readTime}</span>
              <span className="flex items-center gap-2"><MessageSquare size={14} className="gold-accent" /> {post.comments}</span>
            </div>
            <button 
              onClick={() => navigate(`/blog/${post.id}`)}
              className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] border border-white/10 px-8 py-3 rounded-2xl hover:bg-gold hover:text-navy-900 transition-all shadow-lg active:scale-95"
            >
              {t.btn} <ChevronRight size={16} />
            </button>
          </div>
        ))}
      </div>

      {/* Pagination Functional */}
      <div className="flex justify-center items-center gap-2 pt-10">
        <button 
          onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
          className="px-6 py-3 rounded-xl glass border border-white/5 text-gray-500 font-bold text-sm hover:text-white transition-all disabled:opacity-20 active:scale-95"
          disabled={currentPage === 1}
        >
          {t.prev}
        </button>
        {[1, 2, 3].map(num => (
          <button 
            key={num}
            onClick={() => setCurrentPage(num)}
            className={`w-12 h-12 rounded-xl font-bold flex items-center justify-center transition-all active:scale-90 ${
              currentPage === num 
              ? 'bg-gold text-navy-900 shadow-lg shadow-gold/20' 
              : 'glass border border-white/5 text-gray-400 hover:bg-white/5'
            }`}
          >
            {num}
          </button>
        ))}
        <button 
          onClick={() => setCurrentPage(prev => Math.min(3, prev + 1))}
          className="px-6 py-3 rounded-xl glass border border-white/5 text-gray-400 font-bold text-sm hover:text-white transition-all disabled:opacity-20 active:scale-95"
          disabled={currentPage === 3}
        >
          {t.next}
        </button>
      </div>

      {/* Newsletter Section Functional */}
      <div className="pt-20">
        <div className="glass bg-[#0d152a] rounded-[40px] p-12 lg:p-20 border border-white/5 relative overflow-hidden text-center space-y-8">
          <div className="flex justify-center items-center gap-3">
             <div className="w-6 h-6 bg-gold rounded-sm"></div>
             <h2 className="text-4xl font-bold">{t.stayInformed}</h2>
          </div>
          
          <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
            {t.newsletterSub}
          </p>

          <form onSubmit={handleSubscribe} className="max-w-2xl mx-auto flex flex-col md:flex-row gap-4 pt-4">
            <div className="flex-grow relative group">
              <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-gold transition-colors" size={20} />
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.emailPlaceholder}
                className="w-full bg-[#1a233a] border border-white/10 rounded-2xl pl-14 pr-4 py-5 focus:outline-none focus:border-gold transition-all text-white placeholder:text-gray-600"
              />
            </div>
            <button 
              type="submit"
              disabled={isSubscribing || subscribed}
              className="bg-gold text-navy-900 px-10 py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs hover:brightness-110 transition-all shadow-xl shadow-gold/20 active:scale-95 whitespace-nowrap flex items-center justify-center gap-2"
            >
              {isSubscribing ? <Loader2 className="animate-spin" size={16} /> : subscribed ? <CheckCircle size={16} /> : t.subscribe}
            </button>
          </form>

          {subscribed && <p className="text-emerald-400 font-bold animate-bounce">{t.thanks}</p>}

          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest pt-4">
            {t.noSpam}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Blog;
