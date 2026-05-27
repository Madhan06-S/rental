"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { User } from '@supabase/supabase-js';
import Link from 'next/link';
import { Calendar, CreditCard, LogOut, Settings, User as UserIcon, Home, Compass } from 'lucide-react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push('/login');
      } else {
        setUser(session.user);
      }
      setLoading(false);
    };
    fetchUser();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-t-2 border-r-2 border-white animate-spin"></div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background flex w-full flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-white/10 bg-[#0a0a0a] flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-white/5">
          <Link href="/" className="font-heading font-bold text-xl text-white">
            RideCovai
          </Link>
        </div>
        
        <nav className="flex-1 px-4 py-8 space-y-2">
          <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-lg bg-white/5 text-white font-medium hover:bg-white/10 transition-colors">
            <Home className="w-5 h-5" /> Overview
          </Link>
          <Link href="/dashboard/bookings" className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 font-medium hover:bg-white/5 hover:text-white transition-colors">
            <Calendar className="w-5 h-5" /> My Bookings
          </Link>
          <Link href="/#fleet-section" className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 font-medium hover:bg-white/5 hover:text-white transition-colors">
            <Compass className="w-5 h-5" /> Browse Fleet
          </Link>
          <Link href="/dashboard/payments" className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 font-medium hover:bg-white/5 hover:text-white transition-colors">
            <CreditCard className="w-5 h-5" /> Payment History
          </Link>
          <Link href="/dashboard/settings" className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 font-medium hover:bg-white/5 hover:text-white transition-colors">
            <Settings className="w-5 h-5" /> Settings
          </Link>
        </nav>

        <div className="p-4 border-t border-white/5">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-red-500/10 text-red-500 font-medium hover:bg-red-500/20 transition-colors"
          >
            <LogOut className="w-5 h-5" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-x-hidden flex flex-col">
         <header className="h-16 flex items-center justify-between px-8 border-b border-white/10 bg-[#0a0a0a]">
            <div></div>
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-gray-400">{user.email}</span>
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                <UserIcon className="w-5 h-5 text-gray-300" />
              </div>
            </div>
         </header>
         <div className="flex-1 overflow-y-auto p-4 md:p-8">
            {children}
         </div>
      </main>
    </div>
  );
}
