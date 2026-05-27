"use client";

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Clock, Calendar, Shield, CreditCard, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function DashboardOverview() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        // Fetch profile
        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single();
        if (!error && data) {
          setProfile(data);
        }
      }
      setLoading(false);
    };
    loadProfile();
  }, []);

  if (loading) return <div className="animate-pulse flex h-32 w-full bg-[#111] rounded-2xl"></div>;

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div>
        <h1 className="text-3xl font-heading font-bold text-white mb-2">
          Welcome back, {profile?.full_name || 'Driver'}
        </h1>
        <p className="text-gray-400">Manage your seamless ride experiences from here.</p>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 rounded-2xl bg-gradient-to-br from-[#111] to-[#0a0a0a] border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform duration-500">
            <Calendar className="w-16 h-16 text-white" />
          </div>
          <p className="text-sm font-medium text-gray-400 mb-1">Active Bookings</p>
          <p className="text-4xl font-bold text-white mt-2">0</p>
        </div>

        <div className="p-6 rounded-2xl bg-gradient-to-br from-[#111] to-[#0a0a0a] border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform duration-500">
            <Clock className="w-16 h-16 text-white" />
          </div>
          <p className="text-sm font-medium text-gray-400 mb-1">Past Trips</p>
          <p className="text-4xl font-bold text-white mt-2">0</p>
        </div>

        <div className="p-6 rounded-2xl bg-gradient-to-br from-[#111] to-[#0a0a0a] border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform duration-500">
            <CreditCard className="w-16 h-16 text-white" />
          </div>
          <p className="text-sm font-medium text-gray-400 mb-1">Total Spent</p>
          <p className="text-4xl font-bold text-white mt-2">₹0</p>
        </div>
        
        <div className="p-6 rounded-2xl bg-gradient-to-br from-[#111] to-[#0a0a0a] border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 flex items-center justify-center">
            <Shield className="w-16 h-16 text-white" />
          </div>
          <p className="text-sm font-medium text-gray-400 mb-1">Account Status</p>
          <p className="text-xl font-bold mt-2 text-green-500 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            Verified
          </p>
        </div>
      </div>

      {/* Recent Activity */}
      <h2 className="text-xl font-heading font-semibold text-white mt-12 mb-6">Recent Activity</h2>
      
      <div className="bg-[#111] rounded-2xl border border-white/5 p-8 text-center">
         <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
            <Calendar className="w-8 h-8 text-gray-400" />
         </div>
         <h3 className="text-lg font-medium text-white mb-2">No upcomming journeys</h3>
         <p className="text-gray-400 max-w-sm mx-auto mb-6">Looks like you haven't booked anything yet. Explore our luxury fleet and hit the road.</p>
         <Link href="/#fleet-section" className="inline-flex h-12 items-center justify-center rounded-lg bg-white px-8 text-sm font-medium text-black transition-colors hover:bg-gray-200">
            Browse our Fleet <ArrowRight className="ml-2 h-4 w-4" />
         </Link>
      </div>
    </div>
  );
}
