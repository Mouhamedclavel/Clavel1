
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, User, Share2, Send, MessageSquare, CheckCircle, Loader2 } from 'lucide-react';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.7';

const supabaseUrl = 'https://gebfzxipbhmhahowygzo.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdlYmZ6eGlwYmhtaGFob3d5Z3pvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgyNDI4NzIsImV4cCI6MjA4MzgxODg3Mn0.T8kzeFPOZZBlnIY4yaEEnLzd0K9Z73lXLMgkMaD-Ezo';
const supabase = createClient(supabaseUrl, supabaseKey);

const BlogPostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [copySuccess, setCopySuccess] = useState(false);

  useEffect(() => {
    fetchPost();
  }, [id]);

  const fetchPost = async () => {
    setLoading(true);
    const { data, error } = await supabase.from('posts').select('*').eq('id', id).single();
    if (!error) setPost(data);
    setLoading(false);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin text-gold w-12 h-12" /></div>;
  if (!post) return <div className="min-h-screen flex items-center justify-center text-red-500">Article non trouvé.</div>;

  return (
    <div className="max-w-4xl mx-auto px-6 py-20 space-y-12">
      {copySuccess && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-gold text-navy-900 px-6 py-3 rounded-full font-bold flex items-center gap-2 shadow-2xl">
          <CheckCircle size={18} /> Lien copié !
        </div>
      )}

      <button onClick={() => navigate('/blog')} className="flex items-center gap-2 text-gold font-bold hover:translate-x-[-5px] transition-transform">
        <ArrowLeft size={20} /> Retour au Blog
      </button>

      <div className="space-y-6">
        <div className="flex items-center gap-4">
           <span className="bg-gold/10 text-gold px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-gold/30">{post.tag}</span>
           <span className="text-gray-500 text-xs font-bold">{new Date(post.created_at).toLocaleDateString()}</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-bold italic logo-font leading-tight">{post.title}</h1>
        
        <div className="flex items-center gap-8 py-6 border-y border-white/5 text-xs font-bold uppercase tracking-widest text-gray-500">
          <span className="flex items-center gap-2"><User size={16} className="gold-accent" /> Mckalla</span>
          <button onClick={handleShare} className="flex items-center gap-2 hover:text-gold transition-colors ml-auto bg-white/5 px-4 py-2 rounded-xl border border-white/5 hover:border-gold/50"><Share2 size={16} /> Partager</button>
        </div>
      </div>

      <div className="prose prose-invert max-w-none">
        <p className="text-gray-300 leading-relaxed text-xl font-light whitespace-pre-line">{post.content}</p>
      </div>
    </div>
  );
};

export default BlogPostDetail;
