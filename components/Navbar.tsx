"use client";

import React, { useState, useEffect } from 'react';
import Logo from './ui/Logo';
import Link from 'next/link';
import LanguageSelector from './ui/LanguageSelector';
import { useLanguage } from '@/context/LanguageContext';

const Navbar = () => {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'glass py-3 shadow-premium focus:outline-none' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto flex items-center justify-between px-6">
          <Link href="/" className="transition-transform duration-300 hover:scale-[1.02] active:scale-95">
            <Logo />
          </Link>
          
          <div className="hidden items-center gap-8 md:flex">
            <div className="flex items-center gap-10">
              {[
                { label: t('nav.products'), id: 'products' },
                { label: t('nav.about'), id: 'about' }
              ].map((item) => (
                <Link 
                  key={item.id}
                  href={`/#${item.id}`} 
                  className="group relative text-sm font-semibold text-foreground/80 transition-colors hover:text-brand-yellow"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-brand-yellow transition-all duration-300 group-hover:w-full"></span>
                </Link>
              ))}
            </div>
            
            <div className="flex items-center gap-6 border-l border-white/10 pl-6">
              <LanguageSelector />
              <Link 
                href="#contact" 
                className="relative overflow-hidden px-7 py-2.5 rounded-full bg-brand-yellow text-brand-black text-sm font-bold transition-all hover:bg-brand-yellow-light transform hover:-translate-y-0.5 active:translate-y-0 active:scale-95"
              >
                {t('nav.contact')}
              </Link>
            </div>
          </div>

          <button 
            className="md:hidden flex h-10 w-10 items-center justify-center rounded-xl bg-brand-yellow/10 text-brand-yellow transition-colors hover:bg-brand-yellow/20"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <div className={`fixed inset-0 z-[60] transform transition-transform duration-500 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'} md:hidden`}>
        <div className="absolute inset-0 bg-brand-black/95 backdrop-blur-xl flex flex-col items-center justify-center gap-10">
          <button 
            className="absolute top-6 right-6 h-12 w-12 flex items-center justify-center rounded-full bg-white/5 text-white"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
          
          <div className="flex flex-col items-center gap-8 text-center px-6 w-full">
            {[
              { label: t('nav.products'), id: 'products' },
              { label: t('nav.about'), id: 'about' }
            ].map((item) => (
              <Link 
                key={item.id}
                href={`/#${item.id}`} 
                onClick={() => setIsMobileMenuOpen(false)} 
                className="text-3xl font-bold tracking-tight text-white hover:text-brand-yellow transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <Link 
              href="#contact" 
              onClick={() => setIsMobileMenuOpen(false)} 
              className="mt-4 w-full max-w-xs py-5 rounded-2xl bg-brand-yellow text-brand-black text-xl font-extrabold"
            >
              {t('nav.contact')}
            </Link>

            <div className="mt-10 border-t border-white/10 pt-10 w-full flex flex-col items-center gap-4">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">{t('lang.select')}</p>
              <LanguageSelector />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
