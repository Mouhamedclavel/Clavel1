
import React, { useState, useEffect } from 'react';
import { Star, CheckCircle, Loader2, Download, Facebook, Linkedin, Github, MessageCircle, Globe, Send, Mail, Phone, UserPlus, ExternalLink } from 'lucide-react';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.7';

const supabaseUrl = 'https://gebfzxipbhmhahowygzo.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdlYmZ6eGlwYmhtaGFob3d5Z3pvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgyNDI4NzIsImV4cCI6MjA4MzgxODg3Mn0.T8kzeFPOZZBlnIY4yaEEnLzd0K9Z73lXLMgkMaD-Ezo';
const supabase = createClient(supabaseUrl, supabaseKey);

const Contact = () => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [approvedReviews, setApprovedReviews] = useState<any[]>([]);

  // Ton lien Google Drive mis à jour
  const CV_DRIVE_URL = "https://drive.google.com/file/d/1Q68g7xJWcGpgDQvwrXljXh5EQuJCA_nS/view?usp=sharing";

  useEffect(() => { fetchReviews(); }, []);

  const fetchReviews = async () => {
    const { data } = await supabase.from('reviews').select('*').eq('is_approved', true).order('created_at', { ascending: false });
    if (data) setApprovedReviews(data);
  };

  const generateVCard = () => {
    const vcard = `BEGIN:VCARD
VERSION:3.0
FN:Mouhamed Clavel KALLA DIELE
ORG:Mckalla Tech
TITLE:Ingénieur Fullstack
TEL;TYPE=CELL:+221774033498
EMAIL:contact@mckalla.com
URL:https://mckalla.com
NOTE:Étudiant Ingénieur ISI Group
END:VCARD`;
    
    const blob = new Blob([vcard], { type: 'text/vcard' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Mouhamed_Clavel_Kalla.vcf');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSubmitReview = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (rating === 0) return;
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const { error } = await supabase.from('reviews').insert([{
      name: formData.get('name'),
      role: formData.get('email'),
      comment: formData.get('comment'),
      rating: rating,
      is_approved: false
    }]);
    if (!error) {
      setIsSubmitted(true);
      (e.target as HTMLFormElement).reset();
      setRating(0);
      setTimeout(() => setIsSubmitted(false), 5000);
    }
    setIsSubmitting(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 space-y-24">
      <div className="text-center space-y-4 reveal">
        <h1 className="text-6xl font-black italic logo-font tracking-tight">Espace <span className="gold-accent">Contact</span></h1>
        <p className="text-gray-500 font-bold uppercase tracking-[0.4em] text-[10px]">L'excellence dans chaque collaboration</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        <div className="glass p-10 rounded-[40px] border border-white/5 space-y-8 flex flex-col items-center reveal relative overflow-hidden group">
          <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="p-5 bg-gold/10 rounded-full text-gold relative z-10 group-hover:scale-110 transition-transform">
            <Download size={40} />
          </div>
          <h3 className="text-xl font-bold gold-accent relative z-10">Ressources</h3>
          <div className="w-full space-y-3 relative z-10">
            <a 
              href={CV_DRIVE_URL} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full py-4 bg-gold text-black text-center rounded-2xl font-black text-[10px] uppercase tracking-widest hover:brightness-110 hover:-translate-y-1 transition-all shadow-lg active:scale-95"
            >
              <ExternalLink size={16} /> Consulter mon CV
            </a>
            <button 
              onClick={generateVCard}
              className="flex items-center justify-center gap-2 w-full py-4 border border-white/20 text-white text-center rounded-2xl font-bold text-[10px] uppercase tracking-widest hover:bg-white/5 hover:border-white transition-all active:scale-95"
            >
              <UserPlus size={14} className="gold-accent" /> Ajouter aux Contacts (.vcf)
            </button>
          </div>
          <div className="w-full pt-8 border-t border-white/10 space-y-4 relative z-10">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 text-center mb-4">Contact Direct</p>
            <a href="tel:+221774033498" className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-gold/50 hover:bg-gold/5 transition-all group/item">
              <div className="p-3 bg-gold/10 rounded-xl text-gold group-hover/item:scale-110 transition-transform"><Phone size={18} /></div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-gray-500 uppercase">Téléphone</span>
                <span className="text-sm font-bold text-white group-hover/item:text-gold transition-colors">+221 77 403 34 98</span>
              </div>
            </a>
            <a href="mailto:contact@mckalla.com" className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-gold/50 hover:bg-gold/5 transition-all group/item">
              <div className="p-3 bg-gold/10 rounded-xl text-gold group-hover/item:scale-110 transition-transform"><Mail size={18} /></div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-gray-500 uppercase">Email</span>
                <span className="text-sm font-bold text-white group-hover/item:text-gold transition-colors">contact@mckalla.com</span>
              </div>
            </a>
          </div>
        </div>

        <div className="glass p-10 rounded-[40px] border border-white/10 space-y-8 reveal bg-white/[0.01] hover:bg-white/[0.03] transition-colors">
          <div className="text-center"><h3 className="text-xl font-bold gold-accent mb-6 italic">Évaluer mon travail</h3></div>
          {isSubmitted ? (
             <div className="text-center py-10 animate-in zoom-in">
                <CheckCircle className="text-emerald-500 mx-auto w-16 h-16 mb-4" />
                <p className="font-bold">Message envoyé avec succès !</p>
                <p className="text-xs text-gray-500 mt-2">Votre avis sera visible après modération.</p>
             </div>
          ) : (
            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div className="space-y-4">
                <input name="name" type="text" required placeholder="Nom complet" className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 outline-none focus:border-gold transition-all text-sm" />
                <input name="email" type="email" required placeholder="Email professionnel" className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 outline-none focus:border-gold transition-all text-sm" />
                <textarea name="comment" required placeholder="Votre retour d'expérience..." rows={4} className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 outline-none resize-none focus:border-gold transition-all text-sm" />
              </div>
              <div className="flex flex-col items-center gap-2 py-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Note globale</span>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button key={s} type="button" onClick={() => setRating(s)} onMouseEnter={() => setHoverRating(s)} onMouseLeave={() => setHoverRating(0)} className="hover:scale-125 transition-transform">
                      <Star size={24} className={`${(hoverRating || rating) >= s ? 'fill-gold text-gold drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]' : 'text-gray-800'}`} />
                    </button>
                  ))}
                </div>
              </div>
              <button disabled={isSubmitting} className="w-full bg-emerald-600 text-white py-5 rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-emerald-500 shadow-xl shadow-emerald-900/20 active:scale-95 transition-all">
                {isSubmitting ? <Loader2 className="animate-spin" /> : <><Send size={16} /> Soumettre l'avis</>}
              </button>
            </form>
          )}
        </div>

        <div className="glass p-10 rounded-[40px] border border-white/5 space-y-8 flex flex-col items-center reveal group hover:border-gold/20 transition-all">
          <div className="p-5 bg-blue-500/10 rounded-full text-blue-400 group-hover:scale-110 transition-transform"><Globe size={40} /></div>
          <h3 className="text-xl font-bold gold-accent italic">Réseaux</h3>
          <div className="w-full space-y-3">
            {[
              { label: 'LinkedIn', icon: <Linkedin size={18} />, color: '#0077B5', url: 'https://www.linkedin.com/in/clavel-nivernand-kalla-diele-b82083348' },
              { label: 'WhatsApp', icon: <MessageCircle size={18} />, color: '#25D366', url: 'https://wa.me/221774033498' },
              { label: 'GitHub', icon: <Github size={18} />, color: '#24292e', url: 'https://github.com/nivernand-clavel-kalla-diele' },
              { label: 'Facebook', icon: <Facebook size={18} />, color: '#1877F2', url: 'https://facebook.com/mouhamedclavelkalla' }
            ].map((soc, i) => (
              <a key={i} href={soc.url} target="_blank" className="flex items-center justify-center gap-3 w-full py-4 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all hover:scale-[1.05] hover:shadow-2xl active:scale-95" style={{ backgroundColor: soc.color }}>
                {soc.icon} {soc.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
