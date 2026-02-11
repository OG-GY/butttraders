"use client";

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';

const Contact = () => {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-32 relative bg-brand-black overflow-hidden border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid gap-20 lg:grid-cols-2 items-center">
          <div className="animate-reveal">
            <h2 className="text-4xl font-black text-foreground md:text-6xl mb-8 tracking-tight">{t('contact.title')} <br /><span className="text-gradient-yellow">{t('contact.title_yellow')}</span></h2>
            <p className="text-zinc-500 text-lg mb-12 leading-relaxed font-medium max-w-xl">
              {t('contact.desc')}
            </p>

            <div className="space-y-10">
              {[
                { 
                  title: t('contact.call_title'), 
                  val: "+92 316 4840106", 
                  sub: t('contact.call_sub'),
                  icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                },
                { 
                  title: t('contact.visit_title'), 
                  val: "Attique Town, Burewala, Punjab Pakistan", 
                  sub: t('contact.visit_sub'),
                  icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                },
                { 
                  title: t('contact.whatsapp_title'), 
                  val: "Chat for Catalog & Pricing", 
                  sub: t('contact.whatsapp_sub'),
                  link: "https://wa.me/923164840106",
                  icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>,
                  isWhatsApp: true
                }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-8 group">
                  <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl ${item.isWhatsApp ? 'bg-[#25D366]/10 text-[#25D366]' : 'bg-brand-yellow/10 text-brand-yellow'} group-hover:scale-110 transition-transform duration-300 transition-all border border-brand-yellow/10`}>
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-2xl font-black text-foreground mb-1 group-hover:text-brand-yellow transition-colors">{item.title}</h4>
                    <p className="text-zinc-400 font-bold text-lg">{item.val}</p>
                    {item.link ? (
                      <a href={item.link} className="text-sm text-brand-yellow font-black uppercase tracking-widest underline decoration-2 underline-offset-4">{item.sub}</a>
                    ) : (
                      <p className="text-sm text-zinc-500 font-bold uppercase tracking-widest">{item.sub}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2.5rem] bg-white/[0.02] p-10 backdrop-blur-md shadow-premium border border-white/10 animate-reveal" style={{ animationDelay: '0.2s' }}>
            <h3 className="text-3xl font-black mb-8 tracking-tight">{t('contact.inquiry_title')} <span className="text-brand-yellow">{t('contact.inquiry_yellow')}</span></h3>
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid gap-8 md:grid-cols-2">
                <div className="space-y-3">
                  <label className="text-xs font-black text-zinc-500 uppercase tracking-widest ml-1">{t('contact.label_shop')}</label>
                  <input type="text" className="w-full rounded-[1.25rem] border border-white/10 bg-white/5 p-5 text-white outline-none focus:border-brand-yellow focus:bg-white/[0.08] transition-all placeholder:text-zinc-600 font-medium" placeholder={t('contact.placeholder_shop')} />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black text-zinc-500 uppercase tracking-widest ml-1">{t('contact.label_phone')}</label>
                  <input type="tel" className="w-full rounded-[1.25rem] border border-white/10 bg-white/5 p-5 text-white outline-none focus:border-brand-yellow focus:bg-white/[0.08] transition-all placeholder:text-zinc-600 font-medium" placeholder="03xx xxxxxxx" />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-xs font-black text-zinc-500 uppercase tracking-widest ml-1">{t('contact.label_items')}</label>
                <textarea rows={4} className="w-full rounded-[1.25rem] border border-white/10 bg-white/5 p-5 text-white outline-none focus:border-brand-yellow focus:bg-white/[0.08] transition-all placeholder:text-zinc-600 font-medium resize-none" placeholder={t('contact.placeholder_items')}></textarea>
              </div>
              <button disabled className="w-full rounded-2xl bg-brand-yellow py-5 text-lg font-black text-brand-black opacity-50 cursor-not-allowed transform transition-all active:scale-95">
                {t('contact.btn_submit')}
              </button>
              <p className="text-sm text-center text-zinc-500 font-medium italic">{t('contact.footer_note')}</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
