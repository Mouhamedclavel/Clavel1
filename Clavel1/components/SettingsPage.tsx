
import React, { useState, useEffect } from 'react';
import { 
  Moon, Sun, Globe, Palette, Share2, Facebook, Twitter, Linkedin, Copy, CheckCircle2, MessageCircle, BellRing 
} from 'lucide-react';

const SettingsPage = () => {
  const [copied, setCopied] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [activeTheme, setActiveTheme] = useState('gold');
  const [activeLang, setActiveLang] = useState('FR');
  const [showStatus, setShowStatus] = useState(false);
  const siteUrl = window.location.origin;

  useEffect(() => {
    const savedTheme = localStorage.getItem('mckalla-dark-mode');
    const savedAccent = localStorage.getItem('mckalla-accent') || 'gold';
    const savedLang = localStorage.getItem('mckalla-lang') || 'FR';

    if (savedTheme === 'false') {
      setIsDark(false);
      document.body.classList.add('light-theme');
    }
    setActiveTheme(savedAccent);
    applyAccent(savedAccent);
    setActiveLang(savedLang);

    const qrcodeContainer = document.getElementById("share-qrcode");
    if (qrcodeContainer) {
      qrcodeContainer.innerHTML = "";
      // @ts-ignore
      new QRCode(qrcodeContainer, {
        text: siteUrl,
        width: 160,
        height: 160,
        colorDark : getHexColor(savedAccent),
        colorLight : "transparent",
      });
    }
  }, [siteUrl]);

  const getHexColor = (themeId: string) => {
    const map: Record<string, string> = { gold: '#fbbf24', blue: '#3b82f6', emerald: '#10b981', ruby: '#ef4444' };
    return map[themeId] || '#fbbf24';
  };

  const applyAccent = (themeId: string) => {
    const hex = getHexColor(themeId);
    document.documentElement.style.setProperty('--accent-color', hex);
    document.documentElement.style.setProperty('--accent-glow', `${hex}4D`);
  };

  const toggleTheme = (dark: boolean) => {
    setIsDark(dark);
    if (dark) {
      document.body.classList.remove('light-theme');
      localStorage.setItem('mckalla-dark-mode', 'true');
    } else {
      document.body.classList.add('light-theme');
      localStorage.setItem('mckalla-dark-mode', 'false');
    }
  };

  const handleAccentChange = (id: string) => {
    setActiveTheme(id);
    applyAccent(id);
  };

  const handleSave = () => {
    // Sauvegarde robuste
    localStorage.setItem('mckalla-accent', activeTheme);
    localStorage.setItem('mckalla-lang', activeLang);
    
    // Feedback visuel
    setShowStatus(true);
    
    // Notification sonore/visuelle simulée
    console.log("Configuration Mckalla enregistrée :", { activeTheme, activeLang });
    
    setTimeout(() => {
      setShowStatus(false);
      // Au lieu de reload(), on peut déclencher un événement personnalisé pour notifier les autres composants
      window.dispatchEvent(new Event('mckalla-settings-changed'));
    }, 2000);
  };

  const themes = [
    { id: 'gold', name: 'Or Mckalla', color: 'bg-amber-400' },
    { id: 'blue', name: 'Bleu Royal', color: 'bg-blue-500' },
    { id: 'emerald', name: 'Émeraude', color: 'bg-emerald-500' },
    { id: 'ruby', name: 'Rubis', color: 'bg-red-500' },
  ];

  const languages = [
    { code: 'FR', name: 'Français', sub: 'Mbote / Bonjour' },
    { code: 'EN', name: 'English', sub: 'Hello / Welcome' },
    { code: 'LN', name: 'Lingala', sub: 'Mbote na yo' }
  ];

  const translations: Record<string, any> = {
    FR: { title: "Paramètres", sub: "Configuration Mckalla", visual: "Style Visuel", lang: "Langues", share: "Partage Digital", save: "Valider Configuration" },
    EN: { title: "Settings", sub: "Mckalla Setup", visual: "Visual Style", lang: "Languages", share: "Digital Share", save: "Save Configuration" },
    LN: { title: "Bibongiseli", sub: "Mckalla Bongisa", visual: "Emoniseli", lang: "Minoko", share: "Kabola", save: "Ndima Bongisa" }
  };

  const t = translations[activeLang] || translations['FR'];

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 space-y-12">
      {showStatus && (
        <div className="fixed top-24 right-6 z-[60] glass border-accent p-4 rounded-2xl flex items-center gap-3 shadow-2xl animate-in slide-in-from-right bg-black/80">
          <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center">
            <CheckCircle2 size={20} className="text-navy-900" />
          </div>
          <div>
            <p className="font-bold text-sm">Enregistré</p>
            <p className="text-xs opacity-70 font-bold uppercase tracking-widest">Profil mis à jour</p>
          </div>
        </div>
      )}

      <div className="text-center space-y-4">
        <h1 className="text-5xl font-bold italic logo-font tracking-tight">{t.title}</h1>
        <p className="gold-accent text-lg font-medium tracking-wide">{t.sub}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="space-y-8">
          <div className="glass glow-border p-8 rounded-[40px] space-y-8">
            <h2 className="text-2xl font-bold flex items-center gap-3"><Palette className="gold-accent" size={24} /> {t.visual}</h2>
            <div className="flex gap-4">
              <button onClick={() => toggleTheme(true)} className={`flex-1 p-6 glass rounded-2xl transition-all border-2 ${isDark ? 'border-accent bg-accent-light' : 'border-transparent opacity-40 grayscale'}`}>
                <Moon size={24} className={isDark ? 'gold-accent' : ''} />
              </button>
              <button onClick={() => toggleTheme(false)} className={`flex-1 p-6 glass rounded-2xl transition-all border-2 ${!isDark ? 'border-accent bg-accent-light' : 'border-transparent opacity-40 grayscale'}`}>
                <Sun size={24} className={!isDark ? 'gold-accent' : ''} />
              </button>
            </div>
            <div className="flex gap-5 pt-4 border-t border-white/5 justify-center">
              {themes.map((theme) => (
                <button 
                  key={theme.id} 
                  onClick={() => handleAccentChange(theme.id)} 
                  title={theme.name}
                  className={`w-12 h-12 rounded-full ${theme.color} transition-all hover:scale-125 ${activeTheme === theme.id ? 'ring-4 ring-white/30 scale-110 shadow-lg' : 'opacity-60 hover:opacity-100'}`} 
                />
              ))}
            </div>
          </div>

          <div className="glass glow-border p-8 rounded-[40px] space-y-6">
            <h2 className="text-2xl font-bold flex items-center gap-3"><Globe className="gold-accent" size={24} /> {t.lang}</h2>
            <div className="space-y-3">
              {languages.map((lang) => (
                <button 
                  key={lang.code} 
                  onClick={() => setActiveLang(lang.code)} 
                  className={`w-full flex items-center justify-between p-5 rounded-2xl border transition-all ${activeLang === lang.code ? 'border-accent bg-accent-light' : 'border-white/5 hover:bg-white/5'}`}
                >
                  <div className="text-left"><p className="font-bold">{lang.name}</p><p className="text-[10px] opacity-50 font-bold uppercase tracking-tighter">{lang.sub}</p></div>
                  {activeLang === lang.code && <CheckCircle2 size={22} className="gold-accent" />}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="glass glow-border p-10 rounded-[40px] flex flex-col items-center relative overflow-hidden">
            <h2 className="text-2xl font-bold self-start mb-10 flex items-center gap-3"><Share2 className="gold-accent" size={24} /> {t.share}</h2>
            <div className="bg-white p-4 rounded-3xl mb-8 shadow-2xl">
              <div id="share-qrcode"></div>
            </div>
            <div className="flex gap-4">
               {[Facebook, Twitter, MessageCircle, Linkedin].map((Icon, idx) => (
                 <div key={idx} className="p-4 glass rounded-full hover:bg-accent-light transition-all cursor-pointer border border-white/5 hover:border-accent group">
                   <Icon size={24} className="group-hover:scale-110 transition-transform" />
                 </div>
               ))}
            </div>
          </div>
          <button 
            onClick={handleSave} 
            className="w-full glow-button bg-gold text-navy-900 font-extrabold py-6 rounded-[2rem] text-sm uppercase tracking-[0.2em] shadow-xl active:scale-95 transition-all"
          >
            {t.save}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
