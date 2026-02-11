"use client";

import React, { useState, useEffect } from 'react';
import Logo from './ui/Logo';

const Footer = () => {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-brand-black py-16 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center justify-between gap-12 md:flex-row">
          <Logo />
          
          <div className="flex gap-10 text-sm font-bold text-zinc-500">
            <a href="#products" className="hover:text-brand-yellow transition-colors tracking-widest uppercase text-xs">Products</a>
            <a href="#about" className="hover:text-brand-yellow transition-colors tracking-widest uppercase text-xs">About</a>
            <a href="#contact" className="hover:text-brand-yellow transition-colors tracking-widest uppercase text-xs">Contact</a>
          </div>

          <div className="flex flex-col items-center md:items-end gap-2">
            <p className="text-sm text-zinc-500 font-medium">
              © {year ?? ""} <span className="text-white">Butt Traders</span>. All Rights Reserved.
            </p>
            <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-[0.2em]">Premium Wholesale Hub</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
