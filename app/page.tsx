"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import LanguageSelector from "@/components/ui/LanguageSelector";
import { useLanguage } from "@/context/LanguageContext";

export default function Home() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <div id="about" className="py-32 relative overflow-hidden bg-brand-black border-t border-white/5">
        
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-20">
            <div className="flex-1">
              <div className="relative group">
                
                <div className="rounded-[2.5rem] border border-white/10 bg-white/[0.02] p-10 backdrop-blur-sm shadow-premium transition-all hover:bg-white/[0.04]">
                  <div className="flex items-center justify-between mb-8 group-hover:border-brand-yellow/30 border-b border-white/5 pb-6 transition-colors">
                    <h3 className="text-3xl font-black tracking-tight">{t('about.title_part1')} <span className="text-brand-yellow">{t('about.title_yellow')}</span></h3>
                    <div className="flex items-center gap-2 py-1 px-3 rounded-xl bg-white/5 border border-white/10">
                      <span className="text-[9px] font-black uppercase tracking-widest text-zinc-600">{t('lang.select')}</span>
                      <LanguageSelector />
                    </div>
                  </div>
                  <p className="text-zinc-400 leading-relaxed mb-8 text-lg font-medium">
                    {t('about.desc1')}
                  </p>
                  <p className="text-zinc-400 leading-relaxed text-lg font-medium">
                    {t('about.desc2')}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flex-1 space-y-10">
              <h2 className="text-4xl font-black md:text-6xl tracking-tight leading-tight">{t('about.why_title')} <br/><span className="text-gradient-yellow">{t('about.why_yellow')}</span></h2>
              
              <ul className="space-y-8">
                {[
                  { title: t('about.reason1_title'), desc: t('about.reason1_desc') },
                  { title: t('about.reason2_title'), desc: t('about.reason2_desc') },
                  { title: t('about.reason3_title'), desc: t('about.reason3_desc') }
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-5 group">
                    <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-yellow text-brand-black group-hover:scale-110 transition-transform">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    </div>
                    <div>
                      <h4 className="text-xl font-black mb-1 group-hover:text-brand-yellow transition-colors">{item.title}</h4>
                      <p className="text-zinc-500 font-medium leading-relaxed">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Products />
      <Contact />
      <Footer />
    </main>
  );
}

