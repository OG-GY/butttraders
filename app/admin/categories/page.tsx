"use client";

import React, { useState, useEffect } from 'react';
import { supabase } from '@/app/lib/supabase';

interface Category {
  id: string;
  title: string;
  slug: string;
  description: string;
  icon: string;
  product_count?: number;
}

export default function AdminCategories() {
  const [isAdding, setIsAdding] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Form state
  const [title, setTitle] = useState('');
  const [icon, setIcon] = useState('');
  const [description, setDescription] = useState('');

  const fetchCategories = async () => {
    setLoading(true);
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

  useEffect(() => { fetchCategories(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const slug = title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    
    const { error } = await supabase.from('categories').insert({
      title,
      slug,
      description,
      icon: icon || '📦',
    });

    if (!error) {
      setTitle(''); setIcon(''); setDescription('');
      setIsAdding(false);
      fetchCategories();
    } else {
      alert('Error: ' + error.message);
    }
    setSaving(false);
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Delete "${name}" and all its products? This cannot be undone.`)) return;
    const { error } = await supabase.from('categories').delete().eq('id', id);
    if (!error) fetchCategories();
    else alert('Error: ' + error.message);
  };

  return (
    <div className="animate-reveal">
      <header className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tight mb-2">Category Hub</h1>
          <p className="text-zinc-500 font-medium">Manage how products are grouped on the home page.</p>
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center gap-3 bg-brand-yellow px-8 py-4 rounded-2xl text-brand-black font-black uppercase tracking-widest text-sm hover:bg-brand-yellow-light transition-all active:scale-95 shadow-lg shadow-brand-yellow/10"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          {isAdding ? 'Back to List' : 'Create New Category'}
        </button>
      </header>

      {isAdding ? (
        <div className="bg-zinc-900 border border-white/5 p-10 rounded-[2.5rem] max-w-2xl animate-reveal">
          <h2 className="text-2xl font-black text-white mb-10 tracking-tight">New Category</h2>
          <form className="space-y-8" onSubmit={handleCreate}>
            <div className="grid gap-8 md:grid-cols-2">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em] ml-1">Category Title</label>
                <input type="text" value={title} onChange={e => setTitle(e.target.value)} required className="w-full rounded-2xl border border-white/10 bg-white/5 p-5 text-white outline-none focus:border-brand-yellow transition-all font-medium" placeholder="Ex: Audio Gear" />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em] ml-1">Icon (Emoji)</label>
                <input type="text" value={icon} onChange={e => setIcon(e.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/5 p-5 text-white outline-none focus:border-brand-yellow transition-all font-medium text-center text-2xl" placeholder="🎧" />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em] ml-1">Short Description</label>
              <textarea rows={3} value={description} onChange={e => setDescription(e.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/5 p-5 text-white outline-none focus:border-brand-yellow transition-all font-medium resize-none" placeholder="Wired and wireless headphones & earphones..."></textarea>
            </div>

            <div className="flex gap-4 pt-4">
               <button disabled={saving} className="flex-1 rounded-2xl bg-brand-yellow py-5 text-base font-black text-brand-black hover:bg-brand-yellow-light transition-all uppercase tracking-widest shadow-lg shadow-brand-yellow/10 disabled:opacity-50">
                {saving ? 'Saving...' : 'Publish Category'}
               </button>
               <button type="button" onClick={() => setIsAdding(false)} className="px-10 rounded-2xl border border-white/10 text-zinc-500 font-bold hover:text-white hover:bg-white/5 transition-all uppercase text-[10px] tracking-widest">Cancel</button>
            </div>
          </form>
        </div>
      ) : loading ? (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[1,2,3].map(i => (
            <div key={i} className="bg-zinc-900 border border-white/5 p-8 rounded-[2.5rem] animate-pulse">
              <div className="h-16 w-16 rounded-2xl bg-zinc-800 mb-8"></div>
              <div className="h-6 w-40 bg-zinc-800 rounded-xl mb-4"></div>
              <div className="h-4 w-24 bg-zinc-800 rounded-xl"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <div key={cat.id} className="bg-zinc-900 border border-white/5 p-8 rounded-[2.5rem] relative group hover:border-brand-yellow/30 transition-all">
              <div className="flex items-start justify-between mb-8">
                <div className="h-16 w-16 rounded-2xl bg-brand-yellow/10 border border-brand-yellow/10 flex items-center justify-center text-4xl group-hover:scale-110 transition-transform">
                  {cat.icon}
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                   <button onClick={() => handleDelete(cat.id, cat.title)} className="h-10 w-10 rounded-xl bg-red-500/10 border border-red-500/10 flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-all">
                     <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                   </button>
                </div>
              </div>
              <h3 className="text-2xl font-black text-white mb-2 group-hover:text-brand-yellow transition-colors">{cat.title}</h3>
              <div className="flex items-center gap-4 text-zinc-500 text-[10px] font-black uppercase tracking-widest mt-6 pt-6 border-t border-white/5">
                <span>{cat.slug}</span>
                <span className="h-1 w-1 rounded-full bg-zinc-800"></span>
                <span className="text-brand-yellow">{cat.product_count || 0} Products</span>
              </div>
            </div>
          ))}
          {categories.length === 0 && (
            <div className="col-span-full py-20 text-center text-zinc-600 font-bold">
              No categories yet. Click &quot;Create New Category&quot; to add one.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
