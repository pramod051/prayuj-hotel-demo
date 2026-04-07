'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, Edit2, Check, X } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { authService } from '@/services/authService';
import { bookingService } from '@/services/bookingService';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { formatDate, formatCurrency } from '@/utils/formatDate';
import { STATUS_COLORS } from '@/utils/constants';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) setForm({ name: user.name, phone: user.phone || '' });
    bookingService.getUserBookings()
      .then(({ data }) => setBookings(data.bookings || data))
      .catch(() => {});
  }, [user]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await authService.updateProfile(form);
      updateUser(data.user || data);
      setEditing(false);
      toast.success('Profile updated!');
    } catch (err) {
      toast.error(err.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id) => {
    if (!confirm('Cancel this booking?')) return;
    try {
      await bookingService.cancelBooking(id);
      setBookings((b) => b.map((bk) => bk._id === id ? { ...bk, status: 'cancelled' } : bk));
      toast.success('Booking cancelled');
    } catch (err) {
      toast.error(err.message || 'Failed to cancel');
    }
  };

  return (
    <div className="min-h-screen bg-primary pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-serif luxury-heading">My Profile</motion.h1>

        {/* Profile Card */}
        <div className="bg-card-bg border border-border-color rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-accent/20 border-2 border-accent/40 flex items-center justify-center">
                <User size={28} className="text-accent" />
              </div>
              <div>
                <h2 className="text-white text-xl font-semibold">{user?.name}</h2>
                <p className="text-text-muted text-sm capitalize">{user?.role || 'Guest'}</p>
              </div>
            </div>
            {!editing && (
              <Button variant="outline" size="sm" onClick={() => setEditing(true)}>
                <Edit2 size={14} /> Edit
              </Button>
            )}
          </div>

          {editing ? (
            <form onSubmit={handleUpdate} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Full Name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
              <Input label="Phone" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
              <div className="sm:col-span-2 flex gap-3">
                <Button type="submit" loading={loading} size="sm"><Check size={14} /> Save</Button>
                <Button type="button" variant="secondary" size="sm" onClick={() => setEditing(false)}><X size={14} /> Cancel</Button>
              </div>
            </form>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 text-text-secondary">
                <Mail size={16} className="text-accent" /> {user?.email}
              </div>
              <div className="flex items-center gap-3 text-text-secondary">
                <Phone size={16} className="text-accent" /> {user?.phone || 'Not provided'}
              </div>
            </div>
          )}
        </div>

        {/* Bookings */}
        <div>
          <h2 className="text-xl font-serif text-white mb-4">My Bookings</h2>
          {bookings.length === 0 ? (
            <div className="bg-card-bg border border-border-color rounded-xl p-8 text-center text-text-muted">
              No bookings yet. <a href="/rooms" className="text-accent hover:text-accent-light">Browse rooms</a>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border-color text-text-muted text-sm">
                    <th className="text-left py-3 px-4">Room</th>
                    <th className="text-left py-3 px-4">Check-In</th>
                    <th className="text-left py-3 px-4">Check-Out</th>
                    <th className="text-left py-3 px-4">Amount</th>
                    <th className="text-left py-3 px-4">Status</th>
                    <th className="text-left py-3 px-4">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((b) => (
                    <tr key={b._id} className="border-b border-border-color/50 hover:bg-white/2 transition-colors">
                      <td className="py-3 px-4 text-white text-sm">{b.room?.name || 'N/A'}</td>
                      <td className="py-3 px-4 text-text-secondary text-sm">{formatDate(b.checkIn)}</td>
                      <td className="py-3 px-4 text-text-secondary text-sm">{formatDate(b.checkOut)}</td>
                      <td className="py-3 px-4 text-accent font-semibold text-sm">{formatCurrency(b.totalAmount)}</td>
                      <td className="py-3 px-4">
                        <span className={`text-xs px-2 py-1 rounded-full border ${STATUS_COLORS[b.status] || STATUS_COLORS.pending}`}>
                          {b.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        {['pending', 'confirmed'].includes(b.status) && (
                          <button onClick={() => handleCancel(b._id)}
                            className="text-xs text-red-400 hover:text-red-300 transition-colors">Cancel</button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
