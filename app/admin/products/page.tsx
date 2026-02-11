"use client";

import React, { useState, useEffect, useRef } from 'react';
import { supabase } from '@/app/lib/supabase';

interface Product {
  id: string;
  name: string;
  price: number;
  moq: number;
  features: string[];
  image_url: string | null;
  status: string;
  category_id: string;
  categories?: { title: string };
}

interface Category {
  id: string;
  title: string;
}

export default function AdminProducts() {
  const [isAdding, setIsAdding] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);

  // Form state
  const [name, setName] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [price, setPrice] = useState('');
  const [moq, setMoq] = useState('');
  const [features, setFeatures] = useState('');
  const [status, setStatus] = useState('In Stock');

  const fetchProducts = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('products')
      .select('*, categories(title)')
      .order('created_at', { ascending: false });
    
    if (!error && data) setProducts(data);
    setLoading(false);
  };

  const fetchCategories = async () => {
    const { data } = await supabase.from('categories').select('id, title').order('title');
    if (data) setCategories(data);
  };

  useEffect(() => { fetchProducts(); fetchCategories(); }, []);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    
    let imageUrl: string | null = null;

    // Upload image if selected
    if (imageFile) {
      const ext = imageFile.name.split('.').pop();
      const fileName = `products/${Date.now()}_${Math.random().toString(36).substring(7)}.${ext}`;
      const { error: uploadError } = await supabase.storage
        .from('product-images')
        .upload(fileName, imageFile);

      if (uploadError) {
        alert('Image upload failed: ' + uploadError.message);
        setSaving(false);
        return;
      }

      const { data: { publicUrl } } = supabase.storage
        .from('product-images')
        .getPublicUrl(fileName);
      
      imageUrl = publicUrl;
    }

    const { error } = await supabase.from('products').insert({
      name,
      category_id: categoryId,
      price: parseFloat(price) || 0,
      moq: parseInt(moq) || 1,
      features: features.split('\n').filter(f => f.trim()),
      image_url: imageUrl,
      status,
    });

    if (!error) {
      resetForm();
      setIsAdding(false);
      fetchProducts();
    } else {
      alert('Error: ' + error.message);
    }
    setSaving(false);
  };

  const handleDelete = async (id: string, productName: string) => {
    if (!confirm(`Delete "${productName}"? This cannot be undone.`)) return;
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (!error) fetchProducts();
    else alert('Error: ' + error.message);
  };

  const resetForm = () => {
    setName(''); setCategoryId(''); setPrice(''); setMoq('');
    setFeatures(''); setStatus('In Stock'); setImageFile(null); setImagePreview(null);
  };

  return (
    <div className="animate-reveal">
      <header className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tight mb-2">Manage Products</h1>
          <p className="text-zinc-500 font-medium">Add, edit, or remove products from your catalog.</p>
        </div>
        <button 
          onClick={() => { setIsAdding(!isAdding); if (isAdding) resetForm(); }}
          className="flex items-center gap-3 bg-brand-yellow px-8 py-4 rounded-2xl text-brand-black font-black uppercase tracking-widest text-sm hover:bg-brand-yellow-light transition-all active:scale-95 shadow-lg shadow-brand-yellow/10"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          {isAdding ? 'Back to List' : 'Add New Product'}
        </button>
      </header>

      {isAdding ? (
        <div className="bg-zinc-900 border border-white/5 p-10 rounded-[2.5rem] max-w-4xl animate-reveal">
          <h2 className="text-2xl font-black text-white mb-10 tracking-tight">Product Details</h2>
          <form className="space-y-8" onSubmit={handleCreate}>
            <div className="grid gap-8 md:grid-cols-2">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em] ml-1">Product Title</label>
                <input type="text" value={name} onChange={e => setName(e.target.value)} required className="w-full rounded-2xl border border-white/10 bg-white/5 p-5 text-white outline-none focus:border-brand-yellow transition-all font-medium" placeholder="Ex: Premium Wirelessbuds V5" />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em] ml-1">Category</label>
                <select value={categoryId} onChange={e => setCategoryId(e.target.value)} required className="w-full rounded-2xl border border-white/10 bg-white/5 p-5 text-white outline-none focus:border-brand-yellow transition-all font-medium appearance-none">
                  <option value="">Select Category</option>
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.title}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em] ml-1">Price (Rs.)</label>
                <input type="number" value={price} onChange={e => setPrice(e.target.value)} required className="w-full rounded-2xl border border-white/10 bg-white/5 p-5 text-white outline-none focus:border-brand-yellow transition-all font-medium" placeholder="0" />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em] ml-1">MOQ (Pieces)</label>
                <input type="number" value={moq} onChange={e => setMoq(e.target.value)} required className="w-full rounded-2xl border border-white/10 bg-white/5 p-5 text-white outline-none focus:border-brand-yellow transition-all font-medium" placeholder="10" />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em] ml-1">Status</label>
                <select value={status} onChange={e => setStatus(e.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/5 p-5 text-white outline-none focus:border-brand-yellow transition-all font-medium appearance-none">
                  <option>In Stock</option>
                  <option>Low Stock</option>
                  <option>Out of Stock</option>
                </select>
              </div>
            </div>

            {/* Image Upload */}
            <div className="space-y-3">
              <label className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em] ml-1">Product Image</label>
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="w-full rounded-2xl border-2 border-dashed border-white/10 bg-white/[0.02] p-8 text-center cursor-pointer hover:border-brand-yellow/30 transition-all"
              >
                {imagePreview ? (
                  <img src={imagePreview} alt="Preview" className="max-h-48 mx-auto rounded-xl object-cover" />
                ) : (
                  <div className="flex flex-col items-center gap-3 text-zinc-600">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                    <span className="text-xs font-bold uppercase tracking-widest">Click to upload image</span>
                  </div>
                )}
              </div>
              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em] ml-1">Features (One per line)</label>
              <textarea rows={4} value={features} onChange={e => setFeatures(e.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/5 p-5 text-white outline-none focus:border-brand-yellow transition-all font-medium resize-none" placeholder={"Feature 1\nFeature 2\nFeature 3"}></textarea>
            </div>

            <div className="flex gap-4 pt-4">
               <button disabled={saving} className="flex-1 rounded-2xl bg-brand-yellow py-5 text-base font-black text-brand-black hover:bg-brand-yellow-light transition-all uppercase tracking-widest disabled:opacity-50">
                {saving ? 'Saving...' : 'Save Product'}
               </button>
               <button type="button" onClick={() => { setIsAdding(false); resetForm(); }} className="px-10 rounded-2xl border border-white/10 text-zinc-500 font-bold hover:text-white hover:bg-white/5 transition-all uppercase text-[10px] tracking-widest">Cancel</button>
            </div>
          </form>
        </div>
      ) : loading ? (
        <div className="bg-zinc-900 border border-white/5 rounded-[2.5rem] p-10">
          <div className="space-y-6">
            {[1,2,3].map(i => (
              <div key={i} className="h-16 bg-zinc-800 rounded-2xl animate-pulse"></div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-zinc-900 border border-white/5 rounded-[2.5rem] overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5 bg-white/[0.01]">
                  <th className="px-8 py-6 text-left text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em]">Product</th>
                  <th className="px-8 py-6 text-left text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em]">Category</th>
                  <th className="px-8 py-6 text-left text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em]">Price</th>
                  <th className="px-8 py-6 text-left text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em]">MOQ</th>
                  <th className="px-8 py-6 text-left text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em]">Status</th>
                  <th className="px-8 py-6 text-right text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em]">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        {product.image_url && (
                          <img src={product.image_url} alt={product.name} className="h-10 w-10 rounded-xl object-cover border border-white/10" />
                        )}
                        <div className="font-black text-white group-hover:text-brand-yellow transition-colors">{product.name}</div>
                      </div>
                    </td>
                    <td className="px-8 py-6 font-medium text-zinc-500">{product.categories?.title || '—'}</td>
                    <td className="px-8 py-6 font-black text-zinc-300">Rs. {product.price?.toLocaleString()}</td>
                    <td className="px-8 py-6 font-medium text-zinc-500">{product.moq} Pcs</td>
                    <td className="px-8 py-6">
                      <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                        product.status === 'Low Stock' ? 'bg-orange-500/10 text-orange-500 border border-orange-500/20' 
                        : product.status === 'Out of Stock' ? 'bg-red-500/10 text-red-500 border border-red-500/20'
                        : 'bg-green-500/10 text-green-500 border border-green-500/20'
                      }`}>
                        {product.status}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                         <button onClick={() => handleDelete(product.id, product.name)} className="h-9 w-9 rounded-xl bg-red-500/10 flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-all border border-red-500/10">
                           <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                         </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {products.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-8 py-20 text-center text-zinc-600 font-bold">
                      No products yet. Click &quot;Add New Product&quot; to get started.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
