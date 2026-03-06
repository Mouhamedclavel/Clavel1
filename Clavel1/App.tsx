
import React from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Github, Linkedin, Facebook, Cpu, Phone, Mail } from 'lucide-react';

// Components
import Hero from './components/Hero';
import Services from './components/Services';
import Projects from './components/Projects';
import Blog from './components/Blog';
import BlogPostDetail from './components/BlogPostDetail';
import Contact from './components/Contact';
import AdminDashboard from './components/AdminDashboard';
import Login from './components/Login';
import SettingsPage from './components/SettingsPage';

const Navbar = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 w-full z-50 glass border-b border-white/5 px-6 py-4 flex justify-between items-center transition-colors duration-500">
      <Link to="/" className="text-xl font-bold flex items-center gap-2 group">
        <div className="relative">
          <Cpu className="gold-accent w-8 h-8 group-hover:rotate-12 transition-transform duration-300" />
          <div className="absolute inset-0 bg-amber-400 blur-lg opacity-20 group-hover:opacity-40 transition-opacity"></div>
        </div>
        <div className="flex flex-col md:flex-row md:gap-2 leading-none">
          <span className="text-current opacity-90">Mouhamed Clavel</span>
          <span className="gold-accent uppercase tracking-tighter">Kalla</span>
        </div>
      </Link>
      <div className="hidden md:flex items-center gap-8">
        {[
          { name: 'Accueil', path: '/' },
          { name: 'Services', path: '/services' },
          { name: 'Blog', path: '/blog' },
          { name: 'Contact', path: '/contact' },
          { name: 'Paramètres', path: '/settings' }
        ].map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`text-sm font-semibold transition-all hover:text-amber-400 relative py-1 ${
              isActive(item.path) ? 'text-amber-400' : 'opacity-70'
            }`}
          >
            {item.name}
            {isActive(item.path) && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-amber-400 rounded-full animate-in fade-in zoom-in duration-300"></span>
            )}
          </Link>
        ))}
      </div>
    </nav>
  );
};

const Footer = () => (
  <footer className="py-10 px-6 border-t border-white/5 bg-[#0b1224] mt-20">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
      <p className="text-xs text-gray-400 font-medium">
        © 2024 Mouhamed Clavel KALLA. Tous droits réservés.
      </p>
      <p className="text-xs text-gray-400 font-medium">
        Développé par <span className="gold-accent">ingénieur Mouhamed Clavel KALLA</span>
      </p>
    </div>
  </footer>
);

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col transition-colors duration-500">
        <Navbar />
        <main className="flex-grow pt-24">
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/services" element={<Services />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogPostDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/admin-mckalla" element={<Login />} />
            <Route path="/dashboard" element={<AdminDashboard />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
