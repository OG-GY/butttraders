"use client";

import React, { ReactNode, useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { supabase } from '@/app/lib/supabase';

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isAuthed, setIsAuthed] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);

  // Auth guard
  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        setIsAuthed(true);
      } else if (pathname !== '/admin') {
        router.replace('/admin');
      }
      setCheckingAuth(false);
    };

    checkSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        setIsAuthed(true);
      } else {
        setIsAuthed(false);
        if (pathname !== '/admin') {
          router.replace('/admin');
        }
      }
    });

    return () => subscription.unsubscribe();
  }, [pathname, router]);

  // Responsive sidebar
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (mobile) setIsCollapsed(true);
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.replace('/admin');
  };

  // Login page — render without sidebar
  if (pathname === '/admin') {
    return <>{children}</>;
  }

  // Auth loading state
  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-brand-black flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-brand-yellow flex items-center justify-center text-brand-black font-black text-2xl animate-pulse">B</div>
          <p className="text-zinc-500 text-sm font-bold uppercase tracking-widest">Verifying session...</p>
        </div>
      </div>
    );
  }

  // Not authed — don't render admin content
  if (!isAuthed) {
    return null;
  }

  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
    )},
    { name: 'Categories', path: '/admin/categories', icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
    )},
    { name: 'Products', path: '/admin/products', icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>
    )},
  ];

  return (
    <div className="min-h-screen bg-brand-black flex overflow-hidden font-sans">
      {/* Sidebar */}
      <aside 
        className={`bg-zinc-900 border-r border-white/5 flex flex-col h-screen transition-all duration-300 ease-in-out relative z-30 ${
          isCollapsed ? 'w-24' : 'w-72'
        }`}
      >
        {/* Toggle Button - Hidden on Mobile */}
        {!isMobile && (
          <button 
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="absolute -right-3 top-10 h-6 w-6 rounded-full bg-brand-yellow flex items-center justify-center text-brand-black shadow-lg shadow-brand-yellow/20 z-50 hover:scale-110 transition-transform"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-300 ${isCollapsed ? 'rotate-180' : ''}`}>
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>
        )}

        <div className={`p-6 pb-12 flex items-center ${isCollapsed ? 'justify-center' : 'gap-4'} border-b border-white/5 mx-2 mt-4 mb-8 transition-all`}>
          <div className="h-10 w-10 shrink-0 rounded-xl bg-brand-yellow flex items-center justify-center text-brand-black font-black text-xl">B</div>
          {!isCollapsed && <span className="text-xl font-black text-white tracking-tight truncate">Admin Hub</span>}
        </div>

        <nav className="flex-1 px-3 space-y-2 overflow-y-auto overflow-x-hidden">
          {navItems.map((item) => (
            <Link 
              key={item.path} 
              href={item.path}
              title={isCollapsed ? item.name : ''}
              className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-4 px-6'} py-4 rounded-2xl transition-all font-bold group relative ${
                pathname === item.path 
                ? 'bg-brand-yellow text-brand-black shadow-lg shadow-brand-yellow/10' 
                : 'text-zinc-500 hover:text-white hover:bg-white/5'
              }`}
            >
              <div className="shrink-0">{item.icon}</div>
              {!isCollapsed && <span className="truncate">{item.name}</span>}
              {isCollapsed && (
                <div className="absolute left-full ml-4 px-3 py-2 bg-zinc-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 shadow-xl border border-white/5">
                  {item.name}
                </div>
              )}
            </Link>
          ))}
        </nav>

        <div className={`p-6 border-t border-white/5 m-2 transition-all ${isCollapsed ? 'flex justify-center' : ''}`}>
          <button onClick={handleLogout} className="flex items-center gap-4 text-zinc-600 hover:text-white transition-colors font-bold text-sm group relative w-full">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
            {!isCollapsed && <span>Logout</span>}
            {isCollapsed && (
              <div className="absolute left-full ml-4 px-3 py-2 bg-zinc-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 border border-white/5">
                Logout
              </div>
            )}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto h-screen bg-brand-black relative">
        <div className="max-w-7xl mx-auto p-4 md:p-10 pt-16">
          {children}
        </div>
      </main>
    </div>
  );
}
