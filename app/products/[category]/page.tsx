"use client";

import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import LanguageSelector from '@/components/ui/LanguageSelector';
import { supabase } from '@/app/lib/supabase';

interface Product {
  id: string;
  name: string;
  price: number;
  moq: number;
  features: string[];
  image_url: string | null;
  status: string;
}

const CategoryPage = () => {
  const { t } = useLanguage();
  const params = useParams();
  const categorySlug = params.category as string;
  
  const [products, setProducts] = useState<Product[]>([]);
  const [categoryTitle, setCategoryTitle] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      // Get category by slug
      const { data: category } = await supabase
        .from('categories')
        .select('*')
        .eq('slug', categorySlug)
        .single();
      
      if (category) {
        setCategoryTitle(category.title);

        // Get products for this category
        const { data: prods } = await supabase
          .from('products')
          .select('*')
          .eq('category_id', category.id)
          .order('created_at');
        
        if (prods) setProducts(prods);
      } else {
        // Fallback: format slug to title
        setCategoryTitle(categorySlug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '));
      }
      setLoading(false);
    };

    fetchData();
  }, [categorySlug]);

  return (
    <main className="min-h-screen bg-brand-black">
      <Navbar />
      
      <div className="pt-22 pb-20">
        <div className="container mx-auto px-6">
          <div className="mb-16 animate-reveal flex flex-col md:flex-row md:items-end justify-between gap-8" style={{ animationDelay: '0.1s' }}>
            <div className="max-w-2xl">
              <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight mb-4 uppercase">
                {categoryTitle} <span className="text-brand-yellow">{t('cat.collection')}</span>
              </h1>
              <p className="text-zinc-500 text-lg font-medium border-l-2 border-brand-yellow/30 pl-6">
                {t('cat.tagline_start')} {categoryTitle.toLowerCase()}. 
                {t('cat.tagline_end')}
              </p>
            </div>
            
            <div className="flex items-center gap-3 py-2 px-5 rounded-2xl bg-white/[0.03] border border-white/5 h-fit">
              <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">{t('lang.select')}</span>
              <LanguageSelector />
            </div>
          </div>

          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {[1,2,3,4].map(i => (
                <div key={i} className="rounded-2xl bg-zinc-900/40 border border-white/5 animate-pulse">
                  <div className="aspect-square bg-zinc-800"></div>
                  <div className="p-5 space-y-3">
                    <div className="h-5 w-3/4 bg-zinc-800 rounded-xl"></div>
                    <div className="h-4 w-1/2 bg-zinc-800 rounded-xl"></div>
                    <div className="h-10 w-full bg-zinc-800 rounded-xl mt-4"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : products.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product, i) => (
                <div 
                  key={product.id}
                  className="group relative overflow-hidden rounded-2xl bg-zinc-900/40 border border-white/5 backdrop-blur-md transition-all duration-300 hover:border-brand-yellow/30 hover:bg-zinc-900/60 animate-reveal"
                  style={{ animationDelay: `${0.2 + (i * 0.1)}s` }}
                >
                  <div className="aspect-square bg-zinc-800 flex items-center justify-center border-b border-white/5 relative bg-gradient-to-br from-zinc-800 to-zinc-900/50 overflow-hidden">
                    {product.image_url ? (
                      <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="flex flex-col items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-700"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                        <span className="text-[9px] text-zinc-700 font-black uppercase tracking-wider">No Image</span>
                      </div>
                    )}
                    
                    <div className="absolute top-3 right-3 bg-brand-yellow/10 border border-brand-yellow/20 px-2.5 py-1 rounded-full backdrop-blur-md">
                      <span className="text-[8px] font-black text-brand-yellow uppercase tracking-wider">Wholesale</span>
                    </div>
                  </div>
                  
                  <div className="p-5">
                    <h3 className="text-lg font-black text-white mb-2 group-hover:text-brand-yellow transition-colors leading-tight line-clamp-2 min-h-[3rem]">
                      {product.name}
                    </h3>
                    
                    <div className="flex items-center justify-between mb-4 pb-4 border-b border-white/10">
                      <div className="flex flex-col">
                        <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-widest mb-0.5">{t('cat.price')}</span>
                        <span className="text-lg font-black text-brand-yellow">Rs. {product.price?.toLocaleString()}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-widest mb-0.5 block">{t('cat.min_qty')}</span>
                        <span className="text-xs text-zinc-300 font-black tracking-tight">{product.moq} Pieces</span>
                      </div>
                    </div>

                    {product.features && product.features.length > 0 && (
                      <div className="space-y-2.5 mb-6">
                        <p className="text-[9px] text-zinc-600 font-black uppercase tracking-widest">{t('cat.specs')}</p>
                        <ul className="space-y-1.5">
                          {product.features.slice(0, 3).map((feature: string, idx: number) => (
                            <li key={idx} className="flex items-center gap-2 text-[11px] text-zinc-400 font-medium truncate">
                               <div className="h-1 w-1 rounded-full bg-brand-yellow/30"></div>
                               {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <a 
                      href={`https://wa.me/923164840106?text=I am interested in ${product.name} (Wholesale)`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-yellow py-3 text-[11px] font-black text-brand-black transition-all hover:bg-brand-yellow-light uppercase tracking-widest"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l2.27-2.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                      {t('cat.btn_inquiry')}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-32 text-center animate-reveal">
              <div className="w-20 h-20 bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-8 border border-white/5">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-600"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
              </div>
              <p className="text-zinc-500 text-xl font-medium">{t('cat.empty_title')}</p>
              <Link href="/#products" className="inline-block mt-10 text-brand-yellow font-black hover:underline underline-offset-8 tracking-tight uppercase text-sm">{t('cat.empty_btn')}</Link>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  );
};

export default CategoryPage;
