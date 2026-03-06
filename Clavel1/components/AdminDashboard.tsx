
import React, { useState, useEffect } from 'react';
import { MessageSquare, FileText, BarChart2, Settings, LogOut, CheckCircle, Trash2, Plus, Pencil, Briefcase, Loader2, XCircle, Sun, Moon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.7';

const supabaseUrl = 'https://gebfzxipbhmhahowygzo.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdlYmZ6eGlwYmhtaGFob3d5Z3pvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgyNDI4NzIsImV4cCI6MjA4MzgxODg3Mn0.T8kzeFPOZZBlnIY4yaEEnLzd0K9Z73lXLMgkMaD-Ezo';
const supabase = createClient(supabaseUrl, supabaseKey);

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [currentStatus, setCurrentStatus] = useState(localStorage.getItem('mckalla-status') || 'Disponible pour Freelance');
  const [brightness, setBrightness] = useState(parseFloat(localStorage.getItem('mckalla-brightness') || '1'));
  const [blogPosts, setBlogPosts] = useState<any[]>([]);
  const [pendingReviews, setPendingReviews] = useState<any[]>([]);

  useEffect(() => {
    checkUser();
    fetchData();
  }, []);

  const checkUser = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) navigate('/admin-mckalla');
  };

  const fetchData = async () => {
    setLoading(true);
    const { data: posts } = await supabase.from('posts').select('*').order('created_at', { ascending: false });
    const { data: reviews } = await supabase.from('reviews').select('*').eq('is_approved', false).order('created_at', { ascending: false });
    if (posts) setBlogPosts(posts);
    if (reviews) setPendingReviews(reviews);
    setLoading(false);
  };

  const handleStatusChange = (newStatus: string) => {
    setCurrentStatus(newStatus);
    localStorage.setItem('mckalla-status', newStatus);
    window.dispatchEvent(new Event('mckalla-settings-changed'));
  };

  const handleBrightnessChange = (val: number) => {
    setBrightness(val);
    localStorage.setItem('mckalla-brightness', val.toString());
    window.dispatchEvent(new Event('mckalla-settings-changed'));
  };

  const handleApproveReview = async (id: string, approve: boolean) => {
    if (approve) {
      await supabase.from('reviews').update({ is_approved: true }).eq('id', id);
    } else {
      await supabase.from('reviews').delete().eq('id', id);
    }
    fetchData();
  };

  const deletePost = async (id: string) => {
    if (confirm("Supprimer cet article ?")) {
      await supabase.from('posts').delete().eq('id', id);
      fetchData();
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/admin-mckalla');
  };

  if (loading && activeTab === 'overview') {
    return <div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin text-gold w-12 h-12" /></div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/5 pb-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold italic logo-font">Dashboard <span className="gold-accent">Mckalla</span></h1>
          <p className="text-gray-500 text-sm font-bold uppercase tracking-widest">Panel de contrôle sécurisé</p>
        </div>
        <button onClick={handleLogout} className="flex items-center gap-2 text-red-500 hover:text-red-400 font-bold transition-colors bg-red-500/10 px-4 py-2 rounded-xl border border-red-500/20">
          <LogOut size={18} /> Déconnexion
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { id: 'reviews', label: 'Avis', desc: `${pendingReviews.length} en attente`, icon: <MessageSquare className="text-purple-400" /> },
          { id: 'blog', label: 'Blog', desc: `${blogPosts.length} articles`, icon: <FileText className="text-amber-400" /> },
          { id: 'status', label: 'Configuration', desc: 'Ambiance & Statut', icon: <Settings className="text-emerald-400" /> },
          { id: 'overview', label: 'Système', desc: 'Stats Live', icon: <BarChart2 className="text-pink-400" /> },
        ].map((stat) => (
          <button key={stat.id} onClick={() => setActiveTab(stat.id)} className={`glass p-8 rounded-[32px] transition-all text-left space-y-6 group border-2 ${activeTab === stat.id ? 'border-amber-400/50 bg-white/5' : 'border-transparent hover:border-white/10'}`}>
            <div className="p-4 bg-white/5 rounded-2xl w-fit group-hover:scale-110 transition-transform">{stat.icon}</div>
            <div><h3 className="text-xl font-bold">{stat.label}</h3><p className="text-xs text-gray-500 font-bold uppercase tracking-tighter mt-1">{stat.desc}</p></div>
          </button>
        ))}
      </div>

      <div className="glass glow-border rounded-[40px] p-8 lg:p-12 min-h-[500px]">
        {activeTab === 'status' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 animate-in fade-in slide-in-from-bottom-4">
            <div className="space-y-8">
              <h2 className="text-2xl font-bold flex items-center gap-3"><Sun className="gold-accent" /> Luminosité du Site</h2>
              <div className="glass p-8 rounded-3xl space-y-6">
                <div className="flex justify-between items-center">
                  <Moon size={20} className="opacity-50" />
                  <span className="text-xs font-black uppercase tracking-widest gold-accent">{Math.round(brightness * 100)}%</span>
                  <Sun size={20} className="gold-accent" />
                </div>
                <input 
                  type="range" 
                  min="0.3" 
                  max="1.5" 
                  step="0.05"
                  value={brightness}
                  onChange={(e) => handleBrightnessChange(parseFloat(e.target.value))}
                  className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-amber-400"
                />
                <p className="text-xs text-gray-500 italic">Cet ajustement affecte l'ensemble du rendu visuel pour tous les visiteurs.</p>
              </div>
            </div>

            <div className="space-y-8">
              <h2 className="text-2xl font-bold flex items-center gap-3"><Briefcase className="gold-accent" /> Statut Professionnel</h2>
              <div className="grid grid-cols-1 gap-3">
                {['Disponible pour Freelance', 'En Mission (Indisponible)', 'Ouvert aux opportunités', 'En étude (ISI Group)'].map((s) => (
                  <button key={s} onClick={() => handleStatusChange(s)} className={`p-4 rounded-2xl border-2 transition-all text-left ${currentStatus === s ? 'border-gold bg-gold/10 text-gold' : 'border-white/5 hover:bg-white/5 opacity-50'}`}>
                    <p className="font-bold text-xs uppercase tracking-widest">{s}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
        {activeTab === 'blog' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-2xl font-bold flex items-center gap-3"><FileText className="gold-accent" /> Gestion du Blog</h2>
            <div className="grid gap-4">
              {blogPosts.map(post => (
                <div key={post.id} className="bg-white/5 p-6 rounded-3xl border border-white/5 flex justify-between items-center">
                  <div><span className="text-[10px] font-black uppercase text-gold/60">{post.tag}</span><h4 className="text-lg font-bold">{post.title}</h4></div>
                  <div className="flex gap-2">
                    <button onClick={() => deletePost(post.id)} className="p-3 bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500/20 transition-colors"><Trash2 size={18} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {activeTab === 'reviews' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-2xl font-bold">Modération des Avis</h2>
            <div className="grid gap-6">
              {pendingReviews.length > 0 ? pendingReviews.map(review => (
                <div key={review.id} className="bg-white/5 border border-white/5 p-6 rounded-3xl flex flex-col md:flex-row justify-between items-center gap-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3"><span className="font-bold text-lg">{review.name}</span></div>
                    <p className="text-gray-400 italic">"{review.comment}"</p>
                  </div>
                  <div className="flex gap-3">
                    <button onClick={() => handleApproveReview(review.id, true)} className="bg-emerald-500/10 text-emerald-500 px-6 py-3 rounded-2xl hover:bg-emerald-500 transition-all font-bold text-sm">Approuver</button>
                    <button onClick={() => handleApproveReview(review.id, false)} className="bg-red-500/10 text-red-500 px-6 py-3 rounded-2xl hover:bg-red-500 transition-all font-bold text-sm">Rejeter</button>
                  </div>
                </div>
              )) : <div className="text-center py-20 opacity-30 italic">Aucun avis en attente.</div>}
            </div>
          </div>
        )}
        {activeTab === 'overview' && (
           <div className="flex flex-col items-center justify-center h-full text-center space-y-4 opacity-30">
              <BarChart2 size={64} />
              <p className="font-bold italic">Statistiques de visites en cours d'intégration...</p>
           </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
