'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { paymentService } from '@/services/paymentService';
import { formatDate, formatCurrency } from '@/utils/formatDate';

const PAYMENT_STATUS_COLORS = {
  success: 'bg-green-500/20 text-green-400 border-green-500/30',
  failed: 'bg-red-500/20 text-red-400 border-red-500/30',
  pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  refunded: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
};

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    const params = filter ? { status: filter } : {};
    paymentService.getPayments(params)
      .then(({ data }) => setPayments(data.payments || data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [filter]);

  const total = payments.filter((p) => p.status === 'success').reduce((s, p) => s + (p.amount || 0), 0);

  return (
    <div className="min-h-screen bg-primary pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-serif luxury-heading">Payments</h1>
            <p className="text-text-muted text-sm mt-1">Total collected: <span className="text-accent font-semibold">{formatCurrency(total)}</span></p>
          </div>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}
            className="bg-secondary border border-border-color text-white rounded px-4 py-2 focus:outline-none focus:border-accent">
            <option value="">All Statuses</option>
            {['success', 'failed', 'pending', 'refunded'].map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </motion.div>

        <div className="bg-card-bg border border-border-color rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border-color text-text-muted text-xs uppercase">
                  <th className="text-left py-3 px-4">Payment ID</th>
                  <th className="text-left py-3 px-4">Guest</th>
                  <th className="text-left py-3 px-4">Booking</th>
                  <th className="text-left py-3 px-4">Amount</th>
                  <th className="text-left py-3 px-4">Method</th>
                  <th className="text-left py-3 px-4">Date</th>
                  <th className="text-left py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={7} className="text-center py-8 text-text-muted">Loading...</td></tr>
                ) : payments.length === 0 ? (
                  <tr><td colSpan={7} className="text-center py-8 text-text-muted">No payments found</td></tr>
                ) : payments.map((p) => (
                  <tr key={p._id} className="border-b border-border-color/50 hover:bg-white/2 transition-colors">
                    <td className="py-3 px-4 text-text-muted text-xs font-mono">{p.razorpayPaymentId || p._id?.slice(-8)}</td>
                    <td className="py-3 px-4 text-white text-sm">{p.user?.name || p.booking?.user?.name || 'Guest'}</td>
                    <td className="py-3 px-4 text-text-muted text-xs font-mono">{p.booking?._id?.slice(-8) || 'N/A'}</td>
                    <td className="py-3 px-4 text-accent font-bold">{formatCurrency(p.amount)}</td>
                    <td className="py-3 px-4 text-text-secondary text-sm capitalize">{p.method || 'Razorpay'}</td>
                    <td className="py-3 px-4 text-text-secondary text-sm">{formatDate(p.createdAt)}</td>
                    <td className="py-3 px-4">
                      <span className={`text-xs px-2 py-1 rounded-full border ${PAYMENT_STATUS_COLORS[p.status] || PAYMENT_STATUS_COLORS.pending}`}>
                        {p.status}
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
