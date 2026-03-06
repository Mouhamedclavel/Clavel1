
import React, { useState } from 'react';
import { Lock, User, Key, ArrowRight, AlertCircle, Loader2, UserPlus, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.7';

const supabaseUrl = 'https://gebfzxipbhmhahowygzo.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdlYmZ6eGlwYmhtaGFob3d5Z3pvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgyNDI4NzIsImV4cCI6MjA4MzgxODg3Mn0.T8kzeFPOZZBlnIY4yaEEnLzd0K9Z73lXLMgkMaD-Ezo';
const supabase = createClient(supabaseUrl, supabaseKey);

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSignUp, setIsSignUp] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      if (isSignUp) {
        // Mode Inscription pour créer le compte
        const { data, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
        });
        if (signUpError) throw signUpError;
        setSuccess("Compte créé ! Vérifiez vos emails (spam inclus) pour confirmer l'inscription.");
      } else {
        // Mode Connexion normal
        const { data, error: authError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (authError) throw authError;
        if (data.user) navigate('/dashboard');
      }
    } catch (err: any) {
      setError(err.message || "Erreur d'authentification.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-20 flex flex-col items-center min-h-[80vh] justify-center">
      <div className="glass p-12 rounded-[40px] w-full space-y-8 relative overflow-hidden border border-white/5 shadow-2xl">
        <div className="absolute top-0 left-0 w-full h-1 bg-gold"></div>
        <div className="text-center space-y-4">
          <div className="w-24 h-24 glass rounded-3xl mx-auto flex items-center justify-center border border-white/10 shadow-2xl relative group">
            <div className="absolute inset-0 bg-gold blur-2xl opacity-10 group-hover:opacity-30 transition-opacity"></div>
            {isSignUp ? <UserPlus size={48} className="gold-accent relative z-10" /> : <Lock size={48} className="gold-accent relative z-10" />}
          </div>
          <h2 className="text-4xl font-bold italic logo-font tracking-tight">
            {isSignUp ? "Créer " : "Espace "}<span className="gold-accent">{isSignUp ? "Accès" : "Admin"}</span>
          </h2>
          <p className="text-gray-400 text-sm font-medium uppercase tracking-[0.2em]">Sécurité Mckalla</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 p-4 rounded-2xl flex items-center gap-3 text-red-500 animate-in fade-in slide-in-from-top-2">
            <AlertCircle size={20} />
            <p className="text-sm font-bold">{error}</p>
          </div>
        )}

        {success && (
          <div className="bg-emerald-500/10 border border-emerald-500/50 p-4 rounded-2xl flex items-center gap-3 text-emerald-500 animate-in fade-in slide-in-from-top-2">
            <CheckCircle size={20} />
            <p className="text-sm font-bold">{success}</p>
          </div>
        )}

        <form onSubmit={handleAuth} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-extrabold text-gray-500 uppercase tracking-widest ml-1">Email</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:outline-none focus:border-amber-400 transition-all text-white"
              placeholder="votre@email.com"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-extrabold text-gray-500 uppercase tracking-widest ml-1">Mot de Passe</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:outline-none focus:border-amber-400 transition-all text-white"
              placeholder="••••••••"
            />
          </div>
          <button type="submit" disabled={loading} className="w-full bg-gold text-black font-black py-6 rounded-[2rem] hover:bg-amber-500 transition-all flex items-center justify-center gap-3 text-sm uppercase tracking-[0.3em] shadow-xl disabled:opacity-50">
            {loading ? <Loader2 className="animate-spin" /> : <>{isSignUp ? "Créer mon compte" : "Se connecter"} <ArrowRight size={20} /></>}
          </button>
        </form>

        <div className="text-center pt-4 border-t border-white/5">
          <button onClick={() => setIsSignUp(!isSignUp)} className="text-xs font-bold text-gray-500 hover:text-gold transition-colors uppercase tracking-widest">
            {isSignUp ? "Déjà un compte ? Se connecter" : "Première fois ? Créer mon accès Admin"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
