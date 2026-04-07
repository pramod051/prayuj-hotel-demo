'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { bookingService } from '@/services/bookingService';
import { formatDate, formatCurrency } from '@/utils/formatDate';
import { BOOKING_STATUSES, STATUS_COLORS } from '@/utils/constants';
import toast from 'react-hot-toast';

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const params = filter ? { status: filter } : {};
      const { data } = await bookingService.getAllBookings(params);
      setBookings(data.bookings || data);
    } catch { toast.error('Failed to load bookings'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchBookings(); }, [filter]);

  const handleStatusChange = async (id, status) => {
    try {
      await bookingService.updateBookingStatus(id, status);
      setBookings((b) => b.map((bk) => bk._id === id ? { ...bk, status } : bk));
      toast.success('Status updated');
    } catch (err) { toast.error(err.message || 'Update failed'); }
  };

  return (
    <div className="min-h-screen bg-primary pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between flex-wrap gap-4">
          <h1 className="text-3xl font-serif luxury-heading">All Bookings</h1>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}
            className="bg-secondary border border-border-color text-white rounded px-4 py-2 focus:outline-none focus:border-accent">
            <option value="">All Statuses</option>
            {Object.values(BOOKING_STATUSES).map((s) => (
              <option key={s} value={s}>{s.replace('_', ' ')}</option>
            ))}
          </select>
        </motion.div>

        <div className="bg-card-bg border border-border-color rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border-color text-text-muted text-xs uppercase">
                  <th className="text-left py-3 px-4">Guest</th>
                  <th className="text-left py-3 px-4">Room</th>
                  <th className="text-left py-3 px-4">Check-In</th>
                  <th className="text-left py-3 px-4">Check-Out</th>
                  <th className="text-left py-3 px-4">Amount</th>
                  <th className="text-left py-3 px-4">Status</th>
                  <th className="text-left py-3 px-4">Update</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={7} className="text-center py-8 text-text-muted">Loading...</td></tr>
                ) : bookings.length === 0 ? (
                  <tr><td colSpan={7} className="text-center py-8 text-text-muted">No bookings found</td></tr>
                ) : bookings.map((b) => (
                  <tr key={b._id} className="border-b border-border-color/50 hover:bg-white/2 transition-colors">
                    <td className="py-3 px-4">
                      <p className="text-white text-sm">{b.user?.name || 'Guest'}</p>
                      <p className="text-text-muted text-xs">{b.user?.email}</p>
                    </td>
                    <td className="py-3 px-4 text-text-secondary text-sm">{b.room?.name || 'N/A'}</td>
                    <td className="py-3 px-4 text-text-secondary text-sm">{formatDate(b.checkIn)}</td>
                    <td className="py-3 px-4 text-text-secondary text-sm">{formatDate(b.checkOut)}</td>
                    <td className="py-3 px-4 text-accent font-semibold text-sm">{formatCurrency(b.totalAmount)}</td>
                    <td className="py-3 px-4">
                      <span className={`text-xs px-2 py-1 rounded-full border ${STATUS_COLORS[b.status] || STATUS_COLORS.pending}`}>
                        {b.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <select value={b.status} onChange={(e) => handleStatusChange(b._id, e.target.value)}
                        className="bg-secondary border border-border-color text-white text-xs rounded px-2 py-1 focus:outline-none focus:border-accent">
                        {Object.values(BOOKING_STATUSES).map((s) => (
                          <option key={s} value={s}>{s.replace('_', ' ')}</option>
                        ))}
                      </select>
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
