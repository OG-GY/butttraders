import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section className="relative flex min-h-screen items-center pt-0 overflow-hidden lg:max-h-screen">
      {/* Background Decorative Elements - Removed Glows */}
      <div className="absolute inset-0 -z-10 bg-brand-black"></div>
      
      <div className="container mx-auto px-6 relative">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/5 bg-zinc-900 px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider text-brand-yellow mb-6 animate-reveal">
              <span className="flex h-1.5 w-1.5 rounded-full bg-brand-yellow"></span>
              {t('hero.badge')}
            </div>
            
            <h1 className="mb-6 max-w-2xl text-4xl font-black leading-[1.1] text-foreground md:text-6xl lg:text-7xl tracking-tight animate-reveal" style={{ animationDelay: '0.1s' }}>
              {t('hero.title_part1')} <span className="text-gradient-yellow">{t('hero.title_gradient')}</span> {t('hero.title_part2')}
            </h1>
            
            <p className="mb-10 max-w-xl mx-auto lg:mx-0 text-base text-zinc-400 md:text-lg font-medium leading-relaxed animate-reveal" style={{ animationDelay: '0.2s' }}>
              {t('hero.desc').split(/(Chichawatni|Pakpattan|Vehari|چیچہ وطنی|پاکپتن|وہاڑی)/g).map((part, i) => 
                ['Chichawatni', 'Pakpattan', 'Vehari', 'چیچہ وطنی', 'پاکپتن', 'وہاڑی'].includes(part) 
                  ? <span key={i} className="text-brand-yellow font-black">{part}</span> 
                  : part
              )}
            </p>
            
            <div className="flex flex-col gap-4 sm:flex-row justify-center lg:justify-start animate-reveal" style={{ animationDelay: '0.3s' }}>
              <a 
                href="#contact" 
                className="group flex items-center justify-center gap-2 rounded-full bg-brand-yellow px-8 py-4 text-base font-black text-brand-black transition-all hover:bg-brand-yellow-light transform hover:-translate-y-1 active:scale-95 shadow-lg"
              >
                {t('hero.cta_contact')}
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-1"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </a>
              <a 
                href="#products" 
                className="flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-4 text-base font-bold text-zinc-300 transition-all hover:bg-white/10 transform hover:-translate-y-1 active:scale-95"
              >
                {t('hero.cta_products')}
              </a>
            </div>

            <div className="mt-10 flex flex-wrap justify-center lg:justify-start gap-8 md:gap-12 animate-reveal" style={{ animationDelay: '0.4s' }}>
              {[
                { label: t('hero.stat.products'), value: "1K+" },
                { label: t('hero.stat.clients'), value: "500+" },
                { label: t('hero.stat.delivery'), value: "24h" }
              ].map((stat, i) => (
                <div key={i} className="relative pl-6 group">
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-10 bg-white/10 rounded-full group-hover:bg-brand-yellow transition-colors"></div>
                  <div className="text-3xl md:text-4xl font-black text-white mb-1 tracking-tight group-hover:text-brand-yellow transition-colors">{stat.value}</div>
                  <div className="text-[10px] text-zinc-500 font-extrabold uppercase tracking-[0.2em] leading-none">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual Element - Responsive Showcase */}
          <div className="flex-1 relative w-full max-w-xl animate-reveal lg:block hidden" style={{ animationDelay: '0.5s' }}>
            <div className="relative aspect-square">
              {/* Abstract Multi-layered Glass Element - Removed Glows & Shadows */}
              <div className="absolute inset-0 rounded-[2.5rem] border border-white/10 bg-zinc-900/40 backdrop-blur-xl overflow-hidden shadow-2xl">
                 {/* Content inside the showcase card */}
                 <div className="absolute inset-0 flex flex-col items-center justify-center p-8 space-y-8">
                    <div className="relative w-28 h-28 transform hover:scale-105 transition-transform duration-500">
                      <Image 
                        src="/BM Logo.png" 
                        alt="Logo Visual" 
                        fill 
                        className="object-contain"
                      />
                    </div>
                    
                    <div className="space-y-4 w-full px-10">
                      <div className="h-1.5 w-3/4 mx-auto bg-white/5 rounded-full"></div>
                      <div className="h-1.5 w-1/2 mx-auto bg-white/5 rounded-full"></div>
                      <div className="grid grid-cols-2 gap-3 pt-4">
                        <div className="h-12 rounded-2xl bg-white/[0.03] border border-white/5"></div>
                        <div className="h-12 rounded-2xl bg-white/[0.03] border border-white/5"></div>
                      </div>
                    </div>
                 </div>
              </div>
              
              {/* Floating feature badges - Removed Glows */}
              <div className="absolute -right-6 top-1/4 bg-zinc-900/80 border border-white/10 backdrop-blur-md p-4 rounded-2xl shadow-xl animate-float" style={{ animationDelay: '1s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-zinc-800 flex items-center justify-center text-brand-yellow border border-white/5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-zinc-500 leading-none mb-1 uppercase tracking-tight">Quality</div>
                    <div className="text-sm font-black text-white leading-none">Verified</div>
                  </div>
                </div>
              </div>

              <div className="absolute -left-6 bottom-1/4 bg-zinc-900/80 border border-white/10 backdrop-blur-md p-4 rounded-2xl shadow-xl animate-float" style={{ animationDelay: '3s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-zinc-800 flex items-center justify-center text-brand-yellow border border-white/5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-zinc-500 leading-none mb-1 uppercase tracking-tight">Delivery</div>
                    <div className="text-sm font-black text-white leading-none">Fast & Safe</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Subtle Scroll Hint */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 opacity-10 animate-bounce">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline></svg>
      </div>
    </section>
  );
};

export default Hero;
