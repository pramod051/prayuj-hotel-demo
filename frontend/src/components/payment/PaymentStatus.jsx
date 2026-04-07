'use client';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle } from 'lucide-react';
import Link from 'next/link';
import Button from '@/components/ui/Button';

export default function PaymentStatus({ status, bookingId, message }) {
  const isSuccess = status === 'success';

  return (
    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
      className="text-center py-12 px-6">
      <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 ${isSuccess ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
        {isSuccess
          ? <CheckCircle size={40} className="text-green-400" />
          : <XCircle size={40} className="text-red-400" />}
      </div>
      <h2 className="text-2xl font-serif text-white mb-2">{isSuccess ? 'Payment Successful!' : 'Payment Failed'}</h2>
      <p className="text-text-secondary mb-8">{message || (isSuccess ? 'Your booking is confirmed.' : 'Something went wrong.')}</p>
      {isSuccess && bookingId && (
        <p className="text-text-muted text-sm mb-6">Booking ID: <span className="text-accent">{bookingId}</span></p>
      )}
      <div className="flex gap-4 justify-center">
        {isSuccess ? (
          <Link href="/profile"><Button>View My Bookings</Button></Link>
        ) : (
          <Link href="/booking"><Button variant="outline">Try Again</Button></Link>
        )}
        <Link href="/"><Button variant="secondary">Go Home</Button></Link>
      </div>
    </motion.div>
  );
}
