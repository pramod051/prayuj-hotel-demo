'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BedDouble, BookOpen, DollarSign, Users, TrendingUp } from 'lucide-react';
import { bookingService } from '@/services/bookingService';
import { formatDate, formatCurrency } from '@/utils/formatDate';
import { STATUS_COLORS } from '@/utils/constants';
import Link from 'next/link';

export default function AdminDashboard() {
  const [bookings, setBookings] = useState([]);
  const [stats, setStats] = useState({ total: 0, revenue: 0, rooms: 0, users: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    bookingService.getAllBookings({ limit: 10 })
      .then(({ data }) => {
        const all = data.bookings || data;
        setBookings(all.slice(0, 8));
        const revenue = all.reduce((s, b) => s + (b.totalAmount || 0), 0);
        setStats({ total: data.total || all.length, revenue, rooms: data.totalRooms || 0, users: data.totalUsers || 0 });
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const statCards = [
    { icon: BookOpen, label: 'Total Bookings', value: stats.total, color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { icon: DollarSign, label: 'Total Revenue', value: formatCurrency(stats.revenue), color: 'text-accent', bg: 'bg-accent/10' },
    { icon: BedDouble, label: 'Total Rooms', value: stats.rooms, color: 'text-green-400', bg: 'bg-green-500/10' },
    { icon: Users, label: 'Total Users', value: stats.users, color: 'text-purple-400', bg: 'bg-purple-500/10' },
  ];

  return (
    <div className="min-h-screen bg-primary pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between">
          <h1 className="text-3xl font-serif luxury-heading">Admin Dashboard</h1>
          <div className="flex gap-3">
            <Link href="/admin/rooms" className="btn-gold text-sm px-4 py-2 rounded">Manage Rooms</Link>
            <Link href="/admin/bookings" className="text-sm px-4 py-2 rounded border border-border-color text-text-secondary hover:border-accent hover:text-accent transition-colors">Bookings</Link>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map(({ icon: Icon, label, value, color, bg }, i) => (
            <motion.div key={label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="bg-card-bg border border-border-color rounded-xl p-5">
              <div className={`w-10 h-10 rounded-lg ${bg} flex items-center justify-center mb-3`}>
                <Icon size={20} className={color} />
              </div>
              <p className="text-text-muted text-sm">{label}</p>
              <p className={`text-2xl font-bold mt-1 ${color}`}>{loading ? '...' : value}</p>
            </motion.div>
          ))}
        </div>

        {/* Charts Placeholder */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-card-bg border border-border-color rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp size={18} className="text-accent" />
              <h3 className="text-white font-semibold">Revenue Overview</h3>
            </div>
            <div className="h-40 flex items-end gap-2">
              {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                <div key={i} className="flex-1 bg-accent/20 rounded-t hover:bg-accent/40 transition-colors"
                  style={{ height: `${h}%` }} />
              ))}
            </div>
            <div className="flex justify-between mt-2 text-text-muted text-xs">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => <span key={d}>{d}</span>)}
            </div>
          </div>
          <div className="bg-card-bg border border-border-color rounded-xl p-6">
            <h3 className="text-white font-semibold mb-4">Booking Status</h3>
            <div className="space-y-3">
              {[['Confirmed', 45, 'bg-green-500'], ['Pending', 25, 'bg-yellow-500'], ['Cancelled', 15, 'bg-red-500'], ['Checked Out', 15, 'bg-gray-500']].map(([label, pct, color]) => (
                <div key={label}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-text-secondary">{label}</span>
                    <span className="text-white">{pct}%</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div className={`h-full ${color} rounded-full`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Bookings */}
        <div className="bg-card-bg border border-border-color rounded-xl overflow-hidden">
          <div className="p-5 border-b border-border-color flex items-center justify-between">
            <h3 className="text-white font-semibold">Recent Bookings</h3>
            <Link href="/admin/bookings" className="text-accent text-sm hover:text-accent-light">View all</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border-color text-text-muted text-xs uppercase">
                  <th className="text-left py-3 px-4">Guest</th>
                  <th className="text-left py-3 px-4">Room</th>
                  <th className="text-left py-3 px-4">Check-In</th>
                  <th className="text-left py-3 px-4">Amount</th>
                  <th className="text-left py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={5} className="text-center py-8 text-text-muted">Loading...</td></tr>
                ) : bookings.length === 0 ? (
                  <tr><td colSpan={5} className="text-center py-8 text-text-muted">No bookings yet</td></tr>
                ) : bookings.map((b) => (
                  <tr key={b._id} className="border-b border-border-color/50 hover:bg-white/2 transition-colors">
                    <td className="py-3 px-4 text-white text-sm">{b.user?.name || 'Guest'}</td>
                    <td className="py-3 px-4 text-text-secondary text-sm">{b.room?.name || 'N/A'}</td>
                    <td className="py-3 px-4 text-text-secondary text-sm">{formatDate(b.checkIn)}</td>
                    <td className="py-3 px-4 text-accent font-semibold text-sm">{formatCurrency(b.totalAmount)}</td>
                    <td className="py-3 px-4">
                      <span className={`text-xs px-2 py-1 rounded-full border ${STATUS_COLORS[b.status] || STATUS_COLORS.pending}`}>
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
