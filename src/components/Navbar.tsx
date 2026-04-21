"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';
import Link from 'next/link';

const NAV_LINKS = [
  'About us', 
  'Services', 
  'Advertising', 
  'Fleetease.ai', 
  'Franchise', 
  'Contact'
];

const ThemeToggle = ({ isDark, onToggle }: { isDark: boolean; onToggle: (d: boolean) => void }) => (
  <div className="flex items-center bg-zinc-100 dark:bg-white/5 rounded-full p-1 border border-zinc-200 dark:border-white/10">
    <button 
      onClick={() => onToggle(false)} 
      className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${!isDark ? 'bg-white text-black shadow-md' : 'text-zinc-500 hover:text-white'}`}
      aria-label="Switch to light mode"
    >
      <Sun size={12} />
    </button>
    <button 
      onClick={() => onToggle(true)} 
      className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${isDark ? 'bg-[#00D28F] text-black shadow-md' : 'text-zinc-400 hover:text-black'}`}
      aria-label="Switch to dark mode"
    >
      <Moon size={12} />
    </button>
  </div>
);

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);

  // Theme synchronization logic
  const syncTheme = useCallback(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);

    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, [syncTheme]);

  const handleThemeChange = (toDark: boolean) => {
    const root = document.documentElement;
    if (toDark) {
      root.classList.add('dark');
      document.body.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      document.body.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-300 ${
      isScrolled 
        ? isDark ? 'bg-zinc-950/90 py-4 shadow-2xl backdrop-blur-md' : 'bg-white/90 py-4 shadow-xl backdrop-blur-md border-b border-zinc-100'
        : 'bg-transparent py-6'
    }`}>
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center">
          {/* Brand Identity */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-[#00D28F] rounded-full flex items-center justify-center shadow-lg transition-transform group-hover:rotate-6">
                <span className="text-black font-bold text-xs italic">ZYPP</span>
            </div>
            <div className="flex flex-col -space-y-1">
                <span className={`text-xl font-bold tracking-tight transition-colors ${
                    !isScrolled ? 'text-white' : isDark ? 'text-white' : 'text-zinc-900'
                }`}>ZYPP</span>
                <span className={`text-[9px] font-medium tracking-wider transition-colors ${
                    !isScrolled ? 'text-white/70' : 'text-zinc-500'
                }`}>ELECTRIC</span>
            </div>
          </Link>
          
          {/* Navigation Items */}
          <div className="hidden lg:flex items-center space-x-10">
            {NAV_LINKS.map((item) => (
               <Link key={item} href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} className={`text-[13px] font-medium transition-colors hover:text-[#00D28F] ${
                 !isScrolled ? 'text-white/90' : isDark ? 'text-zinc-200' : 'text-zinc-600'
               }`}>
                 {item}
               </Link>
            ))}
            <button className="flex items-center text-[#00D28F] font-bold text-[13px] hover:brightness-110 transition-all">
                Evolve 3.0
                <span className="ml-2 w-1.5 h-1.5 bg-[#00D28F] rounded-full animate-pulse shadow-[0_0_8px_#00D28F]" />
            </button>
          </div>

          {/* Actions & Utilities */}
          <div className="hidden md:flex items-center space-x-6">
            <button className="bg-[#00D28F] text-black px-8 py-2.5 rounded-full font-bold text-[13px] hover:shadow-lg hover:shadow-emerald-500/20 active:scale-95 transition-all">
              Get the app
            </button>
            <ThemeToggle isDark={isDark} onToggle={handleThemeChange} />
          </div>

          {/* Hamburger Menu Toggle */}
          <div className="lg:hidden text-zinc-900">
             <button onClick={() => setIsMenuOpen(!isMenuOpen)} className={`p-2 transition-colors ${
                 !isScrolled ? 'text-white' : isDark ? 'text-white' : 'text-zinc-900'
             }`}>
                 {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
             </button>
          </div>
        </div>
      </div>

      {/* Global Mobile Overlay */}
      <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
                initial={{ opacity: 0, x: '100%' }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: '100%' }}
                className={`lg:hidden fixed inset-0 z-[70] py-24 px-10 flex flex-col space-y-6 ${isDark ? 'bg-zinc-950 text-white' : 'bg-white text-zinc-900'}`}
            >
               <button onClick={() => setIsMenuOpen(false)} className="absolute top-6 right-8 p-2 text-[var(--text-secondary)]" aria-label="Close menu">
                    <X size={28} />
               </button>
              {NAV_LINKS.map(link => (
                  <Link key={link} href="#" onClick={() => setIsMenuOpen(false)} className={`font-bold text-3xl tracking-tight leading-tight border-b pb-4 ${isDark ? 'border-white/5 text-white' : 'border-zinc-100 text-zinc-900'}`}>
                    {link}
                  </Link>
              ))}
              <div className="pt-10 space-y-8 text-center">
                <button className="w-full bg-[#00D28F] text-black py-4 rounded-3xl font-bold text-lg shadow-xl shadow-emerald-500/10">
                    Get the app
                </button>
                <div className="flex justify-center">
                    <ThemeToggle isDark={isDark} onToggle={handleThemeChange} />
                </div>
              </div>
            </motion.div>
          )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
