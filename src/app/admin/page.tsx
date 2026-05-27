"use client";

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { ArrowUpRight, Copy, MapPin, Truck, ChevronRight } from 'lucide-react';

export default function AdminDashboard() {
  const [revenue, setRevenue] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminData = async () => {
      // Fetch Monthly Revenue Summary View
      const { data: revData } = await supabase
        .from('admin_revenue_summary')
        .select('*')
        .limit(6);
        
      if (revData) setRevenue(revData);

      // Fetch Recent Bookings View
      const { data: bkgData, error } = await supabase
        .from('admin_booking_summary')
        .select('*')
        .order('id', { ascending: false })
        .limit(20);
        
      if (bkgData) setBookings(bkgData);
      if (error) console.error("Error fetching bookings:", error.message);

      setLoading(false);
    };

    fetchAdminData();
  }, []);

  if (loading) return (
    <div className="space-y-6 animate-pulse">
      <div className="h-40 w-full bg-[#111] rounded-2xl"></div>
      <div className="h-96 w-full bg-[#111] rounded-2xl"></div>
    </div>
  );

  return (
    <div className="space-y-8 animate-fade-in-up">
      <header className="flex items-end justify-between">
        <div>
          <h1 className="text-4xl font-heading font-black text-white tracking-tight">Operations Center</h1>
          <p className="text-gray-400 font-medium tracking-wide mt-2">Real-time metrics and garage logistics overview.</p>
        </div>
      </header>

      {/* Top Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-[#0a0a0a] border border-white/10 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-6">
            <p className="text-sm font-bold tracking-widest text-gray-500 uppercase">Total Revenue (MTD)</p>
            <span className="flex items-center text-xs font-bold text-green-500 bg-green-500/10 px-2 py-1 rounded-full"><ArrowUpRight className="w-3 h-3 mr-1" /> 12.5%</span>
          </div>
          <h3 className="text-5xl font-black text-white">₹{revenue.length ? revenue[0].total_revenue : '0'}</h3>
        </div>

        <div className="p-6 rounded-2xl bg-[#0a0a0a] border border-white/10 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-6">
            <p className="text-sm font-bold tracking-widest text-gray-500 uppercase">Active Dispatch</p>
            <span className="flex items-center text-xs font-bold text-white bg-white/10 px-2 py-1 rounded-full animate-pulse-soft">Live</span>
          </div>
          <div className="flex items-center justify-between">
            <h3 className="text-5xl font-black text-white">12</h3>
            <div className="w-12 h-12 bg-[#1a1a1a] rounded-full flex items-center justify-center">
               <Truck className="w-6 h-6 text-gray-400" />
            </div>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-primary border border-primary-foreground/10 flex flex-col justify-between relative overflow-hidden text-primary-foreground group cursor-pointer hover:bg-white/90 transition-colors">
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none"></div>
          <p className="text-sm font-bold tracking-widest uppercase relative z-10 text-gray-400 group-hover:text-gray-600 transition-colors">Pending Confirmations</p>
          <div className="flex items-center justify-between relative z-10 mt-6">
            <h3 className="text-5xl font-black">4</h3>
            <div className="w-12 h-12 rounded-full border border-gray-500 group-hover:border-gray-800 flex items-center justify-center transition-colors">
              <ChevronRight className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>

      {/* Bookings Table View */}
      <div className="rounded-2xl border border-white/10 bg-[#0a0a0a] overflow-hidden">
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <h2 className="text-xl font-bold font-heading text-white">Latest Assignments</h2>
          <button className="text-sm font-semibold text-gray-400 hover:text-white transition-colors">View All Directory</button>
        </div>
        
        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#111]">
                <th className="px-6 py-4 text-xs tracking-widest font-bold uppercase text-gray-600 border-b border-white/5 whitespace-nowrap">Rel Number</th>
                <th className="px-6 py-4 text-xs tracking-widest font-bold uppercase text-gray-600 border-b border-white/5">Customer Info</th>
                <th className="px-6 py-4 text-xs tracking-widest font-bold uppercase text-gray-600 border-b border-white/5">Vehicle Allocated</th>
                <th className="px-6 py-4 text-xs tracking-widest font-bold uppercase text-gray-600 border-b border-white/5">Status</th>
                <th className="px-6 py-4 text-xs tracking-widest font-bold uppercase text-gray-600 border-b border-white/5">Financials</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {!bookings.length && (
                 <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-gray-500 font-medium">No live assignments deployed on the grid.</td>
                 </tr>
              )}
              {bookings.map((b, idx) => (
                <tr key={idx} className="hover:bg-[#111] transition-colors cursor-pointer">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm text-gray-300">{b.booking_ref}</span>
                      <button className="text-gray-600 hover:text-white transition-colors"><Copy className="w-3 h-3" /></button>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-white">{b.customer_name}</div>
                    <div className="text-xs text-gray-500 mt-1">{b.customer_phone}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-bold text-white uppercase tracking-wider">{b.vehicle_name}</div>
                    <div className="text-xs text-gray-500 mt-1">{b.rental_mode === 'self_drive' ? 'Self Drive' : 'Chauffeur Equipped'}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider
                      ${b.status === 'active' ? 'bg-blue-500/10 text-blue-500 border border-blue-500/20' : ''}
                      ${b.status === 'confirmed' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : ''}
                      ${b.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20' : ''}
                      ${b.status === 'completed' ? 'bg-gray-500/10 text-gray-400 border border-gray-500/20' : ''}
                    `}>
                      {b.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-mono font-medium text-sm text-gray-300">
                    ₹{b.total_amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
