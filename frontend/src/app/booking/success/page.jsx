'use client';
import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { CheckCircle, Download, Calendar, BedDouble, Users } from 'lucide-react';
import Link from 'next/link';
import { bookingService } from '@/services/bookingService';
import { formatDate, formatCurrency } from '@/utils/formatDate';
import Button from '@/components/ui/Button';
import { useBooking } from '@/hooks/useBooking';

function BookingSuccessContent() {
  const searchParams = useSearchParams();
  const bookingId = searchParams.get('bookingId');
  const [booking, setBooking] = useState(null);
  const { clearBooking } = useBooking();

  useEffect(() => {
    clearBooking();
    if (bookingId) {
      bookingService.getBookingById(bookingId)
        .then(({ data }) => setBooking(data.booking || data))
        .catch(() => {});
    }
  }, [bookingId]);

  return (
    <div className="glass-card rounded-2xl p-8 text-center">
      <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
        <CheckCircle size={40} className="text-green-400" />
      </div>
      <h1 className="text-3xl font-serif luxury-heading mb-2">Booking Confirmed!</h1>
      <p className="text-text-secondary mb-6">Your reservation has been successfully placed.</p>

      {booking && (
        <div className="bg-secondary border border-border-color rounded-xl p-5 text-left space-y-3 mb-6">
          <div className="flex items-center gap-3">
            <BedDouble size={18} className="text-accent" />
            <div>
              <p className="text-text-muted text-xs">Room</p>
              <p className="text-white text-sm">{booking.room?.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Calendar size={18} className="text-accent" />
            <div>
              <p className="text-text-muted text-xs">Dates</p>
              <p className="text-white text-sm">{formatDate(booking.checkIn)} → {formatDate(booking.checkOut)}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Users size={18} className="text-accent" />
            <div>
              <p className="text-text-muted text-xs">Guests</p>
              <p className="text-white text-sm">{booking.guests?.adults} Adults, {booking.guests?.children} Children</p>
            </div>
          </div>
          <div className="gold-divider !my-2" />
          <div className="flex justify-between">
            <span className="text-text-muted text-sm">Total Paid</span>
            <span className="text-accent font-bold">{formatCurrency(booking.totalAmount)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-muted text-sm">Booking ID</span>
            <span className="text-white text-xs font-mono">{booking._id}</span>
          </div>
        </div>
      )}

      <div className="flex gap-3 justify-center">
        <Link href="/profile"><Button>My Bookings</Button></Link>
        <Button variant="outline" onClick={() => window.print()}>
          <Download size={16} /> Invoice
        </Button>
      </div>
    </div>
  );
}

export default function BookingSuccessPage() {
  return (
    <div className="min-h-screen bg-primary pt-24 pb-16 flex items-center justify-center px-4">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg">
        <Suspense fallback={<div className="glass-card rounded-2xl p-8 text-center text-text-muted">Loading...</div>}>
          <BookingSuccessContent />
        </Suspense>
      </motion.div>
    </div>
  );
}
