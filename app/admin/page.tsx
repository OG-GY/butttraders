"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/app/lib/supabase';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
    } else {
      router.push('/admin/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-brand-black flex items-center justify-center p-6 text-white font-sans">
      <div className="w-full max-w-md">
        <div className="text-center mb-10 animate-reveal">
          <div className="inline-flex items-center justify-center h-20 w-20 rounded-3xl bg-brand-yellow text-brand-black text-4xl font-black mb-6 shadow-xl shadow-brand-yellow/10">
            B
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">Admin Portal</h1>
          <p className="text-zinc-500 mt-2 font-medium">Please sign in to manage your stock</p>
        </div>

        <div className="rounded-[2.5rem] bg-white/[0.02] border border-white/10 p-10 backdrop-blur-md shadow-premium animate-reveal" style={{ animationDelay: '0.1s' }}>
          <form className="space-y-6" onSubmit={handleLogin}>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-2xl border border-white/10 bg-white/5 p-5 text-white outline-none focus:border-brand-yellow focus:bg-white/[0.08] transition-all placeholder:text-zinc-700 font-medium" 
                placeholder="admin@butttraders.com" 
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Admin Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-2xl border border-white/10 bg-white/5 p-5 text-white outline-none focus:border-brand-yellow focus:bg-white/[0.08] transition-all placeholder:text-zinc-700 font-medium" 
                placeholder="••••••••" 
              />
            </div>

            {error && <p className="text-red-500 text-xs font-bold text-center bg-red-500/10 py-3 rounded-xl border border-red-500/20">{error}</p>}

            <button 
              disabled={loading}
              className="w-full rounded-2xl bg-brand-yellow py-5 text-lg font-black text-brand-black hover:bg-brand-yellow-light transition-all active:scale-95 shadow-lg shadow-brand-yellow/10 uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>
        </div>

        <p className="text-center mt-10 text-zinc-600 text-sm font-medium animate-reveal" style={{ animationDelay: '0.2s' }}>
          Authorized access only. Back to <a href="/" className="text-brand-yellow hover:underline decoration-2 underline-offset-4">Butt Traders</a>
        </p>
      </div>
    </div>
  );
}
