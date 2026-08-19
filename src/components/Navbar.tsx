import { UserCircle, LogOut } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Briefcase, Landmark, CalendarDays, Building2, ShieldCheck, FileText, Camera, Megaphone, MapPin, Map, MessageCircle, Trees , CalendarCheck, Sparkles } from 'lucide-react';
import { LogoCoatOfArms } from './LogoCoatOfArms';
import { ModernIcon } from './ModernIcon';
import {
  Home,
  MapPinned,
  Bot,
  Menu,
  X,
  ScrollText,
  Store,
  Images,
  Newspaper,
  UsersRound,
  PhoneCall,
  HeartHandshake
} from 'lucide-react';

interface NavbarProps {
  onOpenAIConcierge: () => void;
  onOpenAdminModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenAIConcierge,
  onOpenAdminModal,
}) => {

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when path changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

    const navLinks = [
    { path: '/', label: 'Inicio', icon: Building2 },
    { path: '/comercios', label: 'Comercios', icon: Store },
    { path: '/galeria', label: 'Galería', icon: Camera },
    { path: '/noticias', label: 'Noticias', icon: Newspaper },
    { path: '/nosotros', label: 'Quiénes Somos', icon: Landmark },
    { path: '/servicios', label: 'Servicios', icon: HeartHandshake },
    { path: '/transparencia', label: 'Transparencia', icon: Briefcase },
    { path: '/contacto', label: 'Contacto', icon: PhoneCall },
    { path: '/ubicacion', label: 'Ubicación', icon: MapPinned },
  ];

  const isLinkActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-stone-950/90 backdrop-blur-xl border-b border-stone-800/80 shadow-2xl py-2.5'
          : 'bg-stone-950/50 backdrop-blur-md border-b border-stone-800/40 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 text-left group focus:outline-none"
        >
          <LogoCoatOfArms size="sm" />
          <div>
            <div className="font-serif text-lg font-bold text-stone-100 tracking-tight leading-none group-hover:text-amber-300 transition-colors">
              Villas de Granada
            </div>
            <div className="text-[11px] text-stone-400 font-light flex items-center gap-1.5 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Engativá, Bogotá</span>
            </div>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden xl:flex items-center gap-1 bg-stone-900/60 p-1.5 rounded-full border border-stone-800/80 backdrop-blur-md">
          {navLinks.map((link) => {
            const active = isLinkActive(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 flex items-center gap-1.5 ${
                  active
                    ? 'text-amber-300 bg-amber-500/15 border border-amber-500/30 shadow-sm'
                    : 'text-stone-300 hover:text-stone-100 hover:bg-stone-800/50'
                }`}
              >
                <span>{link.label}</span>
                {active && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-amber-400 rounded-full shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
                )}
              </Link>
            );
          })}
        </nav>

                        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-2">
          <Link
            to="/servicios/reserva"
            className="px-4 py-1.5 rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-semibold text-xs shadow-md shadow-amber-500/10 flex items-center gap-1.5 transition-all"
          >
            <CalendarCheck className="w-3.5 h-3.5" />
            <span>Reservar Salón</span>
          </Link>
          
          <button
            onClick={onOpenAIConcierge}
            className="px-4 py-1.5 rounded-full bg-stone-800/80 hover:bg-stone-700/80 text-stone-100 border border-amber-500/30 hover:border-amber-500/50 text-xs font-medium flex items-center gap-1.5 transition-all shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>AI Concierge</span>
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="xl:hidden p-2 rounded-xl bg-stone-900 text-stone-200 border border-stone-800 focus:outline-none"
          aria-label="Abrir menú"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-stone-950/95 backdrop-blur-2xl border-b border-stone-800 p-4 space-y-3 mt-2 shadow-2xl animate-fadeIn">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isLinkActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2.5 rounded-xl text-xs font-medium flex items-center gap-2 transition-all ${
                    active
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      : 'bg-stone-900/80 text-stone-300 hover:bg-stone-800'
                  }`}
                >
                  <ModernIcon icon={Icon} size="sm" withBackground={false} className="text-amber-400" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>

                              <div className="pt-2 border-t border-stone-800/80 grid grid-cols-2 gap-2">
            <Link
              to="/ubicacion"
              className="py-2.5 rounded-xl text-xs font-medium bg-stone-900 text-stone-200 border border-stone-800 flex items-center justify-center gap-1.5"
            >
              <MapPinned className="w-3.5 h-3.5 text-amber-400" />
              <span>Mapa</span>
            </Link>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAIConcierge();
              }}
              className="py-2.5 rounded-xl text-xs font-medium bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center justify-center gap-1.5"
            >
              <Bot className="w-3.5 h-3.5 text-amber-400" />
              <span>AI Bot</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
