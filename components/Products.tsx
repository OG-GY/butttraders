import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import LanguageSelector from './ui/LanguageSelector';
import { supabase } from '@/app/lib/supabase';

interface Category {
  id: string;
  title: string;
  slug: string;
  description: string;
  icon: string;
  product_count: number;
}

const Products = () => {
  const { t } = useLanguage();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      const { data, error } = await supabase
        .from('categories')
        .select('*, products(count)')
        .order('created_at');
      
      if (!error && data) {
        setCategories(data.map((cat: any) => ({
          ...cat,
          product_count: cat.products?.[0]?.count || 0
        })));
      }
      setLoading(false);
    };

    fetchCategories();
  }, []);

  return (
    <section id="products" className="py-24 relative bg-brand-black">
      <div className="container mx-auto px-6">
        <div className="mb-20 flex flex-col items-center text-center animate-reveal">
          <div className="mb-6 flex flex-col items-center gap-4">
             <h2 className="text-4xl font-black text-foreground md:text-6xl tracking-tight">{t('products.title')} <span className="text-brand-yellow">{t('products.title_yellow')}</span></h2>
             <div className="flex items-center gap-3 py-1 px-4 rounded-full bg-white/[0.03] border border-white/5">
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">{t('lang.select')}</span>
                <LanguageSelector />
             </div>
          </div>
          <p className="text-zinc-500 max-w-2xl mx-auto text-lg font-medium">{t('products.desc')}</p>
        </div>

        {loading ? (
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="rounded-[2rem] bg-white/[0.02] p-10 border border-white/5 animate-pulse">
                <div className="h-20 w-20 bg-zinc-800 rounded-2xl mb-8"></div>
                <div className="h-6 w-40 bg-zinc-800 rounded-xl mb-4"></div>
                <div className="h-4 w-full bg-zinc-800 rounded-xl mb-2"></div>
                <div className="h-4 w-3/4 bg-zinc-800 rounded-xl"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3 animate-reveal" style={{ animationDelay: '0.1s' }}>
            {categories.map((cat, i) => (
              <Link 
                key={cat.id} 
                href={`/products/${cat.slug}`}
                className="group relative block rounded-[2rem] bg-white/[0.02] p-10 backdrop-blur-sm border border-white/5 shadow-premium transition-all hover:bg-white/[0.04] hover:-translate-y-2"
              >
                <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-brand-yellow/10 text-5xl group-hover:scale-110 transition-all duration-300 border border-brand-yellow/10">
                  {cat.icon}
                </div>
                <h3 className="mb-4 text-2xl font-black text-foreground group-hover:text-brand-yellow transition-colors">{cat.title}</h3>
                <p className="mb-8 text-zinc-500 leading-relaxed font-medium">{cat.description}</p>
                <div className="flex items-center justify-between border-t border-white/5 pt-6">
                  <span className="text-base font-black text-brand-yellow tracking-tight">{cat.product_count} Products</span>
                  <span className="rounded-full bg-brand-yellow/10 px-4 py-1.5 text-[10px] font-black text-brand-yellow uppercase tracking-widest border border-brand-yellow/20">{t('products.view_all')}</span>
                </div>
              </Link>
            ))}
          </div>
        )}

        <div className="mt-24 text-center animate-reveal" style={{ animationDelay: '0.2s' }}>
          <p className="text-2xl font-black text-foreground mb-10 tracking-tight">{t('products.custom_order')}</p>
          <a 
            href="https://wa.me/923164840106" 
            className="inline-flex items-center gap-3 rounded-full bg-[#25D366] px-10 py-5 text-xl font-black text-white transition-all hover:scale-105 hover:shadow-[#25D366]/20 hover:shadow-2xl active:scale-95 shadow-lg"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.289.173-1.413z"/></svg>
            {t('products.whatsapp_cta')}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Products;
