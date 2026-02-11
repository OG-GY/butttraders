"use client";

import React, { useState, useEffect } from 'react';
import { supabase } from '@/app/lib/supabase';

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalCategories: 0,
    lowStock: 0,
  });
  const [recentProducts, setRecentProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      const [productsRes, categoriesRes, lowStockRes, recentRes] = await Promise.all([
        supabase.from('products').select('*', { count: 'exact', head: true }),
        supabase.from('categories').select('*', { count: 'exact', head: true }),
        supabase.from('products').select('*', { count: 'exact', head: true }).eq('status', 'Low Stock'),
        supabase.from('products').select('*, categories(title)').order('created_at', { ascending: false }).limit(5),
      ]);

      setStats({
        totalProducts: productsRes.count || 0,
        totalCategories: categoriesRes.count || 0,
        lowStock: lowStockRes.count || 0,
      });

      if (recentRes.data) setRecentProducts(recentRes.data);
      setLoading(false);
    };

    fetchStats();
  }, []);

  const statCards = [
    { label: 'Total Products', value: stats.totalProducts.toString(), icon: '⚡' },
    { label: 'Categories', value: stats.totalCategories.toString(), icon: '📂' },
    { label: 'Low Stock Items', value: stats.lowStock.toString(), icon: '⚠️' },
  ];

  return (
    <div className="animate-reveal">
      <header className="mb-12">
        <h1 className="text-4xl font-black text-white tracking-tight mb-2">Welcome Back, Admin</h1>
        <p className="text-zinc-500 font-medium">Here&apos;s an overview of your wholesale shop.</p>
      </header>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
        {statCards.map((stat, i) => (
          <div key={i} className={`bg-zinc-900 border border-white/5 p-8 rounded-[2rem] hover:border-brand-yellow/20 transition-all group ${loading ? 'animate-pulse' : ''}`}>
            <div className="h-12 w-12 rounded-2xl bg-brand-yellow/10 flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">
              {stat.icon}
            </div>
            <div className="text-zinc-500 text-xs font-black uppercase tracking-widest mb-1">{stat.label}</div>
            <div className="text-3xl font-black text-white mb-2">{loading ? '—' : stat.value}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 bg-zinc-900 border border-white/5 p-10 rounded-[2.5rem]">
          <h2 className="text-xl font-black text-white mb-8">Recently Added Products</h2>
          <div className="space-y-6 text-sm">
            {loading ? (
              [1,2,3].map(i => <div key={i} className="h-14 bg-zinc-800 rounded-2xl animate-pulse"></div>)
            ) : recentProducts.length > 0 ? (
              recentProducts.map((product, i) => (
                <div key={i} className="flex items-center gap-6 p-4 rounded-2xl bg-white/[0.02] border border-white/5 group hover:bg-white/[0.04] transition-all">
                  <div className="h-2 w-2 rounded-full bg-brand-yellow"></div>
                  <div className="flex-1">
                    <span className="text-white font-black">{product.name}</span>
                    <span className="mx-2 text-zinc-600">•</span>
                    <span className="text-zinc-400 font-medium">{product.categories?.title || 'Uncategorized'}</span>
                  </div>
                  <div className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">
                    Rs. {product.price?.toLocaleString()}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-zinc-600 text-center py-8 font-bold">No products added yet.</p>
            )}
          </div>
        </div>

        <div className="bg-brand-yellow rounded-[2.5rem] p-10 flex flex-col justify-between">
          <div>
            <h2 className="text-xl font-black text-brand-black mb-4">Stock Alert</h2>
            <p className="text-brand-black/70 font-medium text-sm leading-relaxed">
              {stats.lowStock > 0
                ? `${stats.lowStock} item${stats.lowStock > 1 ? 's' : ''} running low on stock. Consider updating your wholesale inventory soon.`
                : 'All items are well stocked. Your inventory is healthy!'
              }
            </p>
          </div>
          <a href="/admin/products" className="block w-full bg-brand-black text-brand-yellow py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-zinc-800 transition-all mt-8 text-center">
            Manage Stock
          </a>
        </div>
      </div>
    </div>
  );
}
