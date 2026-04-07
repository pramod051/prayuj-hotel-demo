'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useBooking } from '@/hooks/useBooking';
import { useAuth } from '@/hooks/useAuth';
import DatePicker from '@/components/booking/DatePicker';
import GuestSelector from '@/components/booking/GuestSelector';
import BookingSummary from '@/components/booking/BookingSummary';
import PaymentButton from '@/components/payment/PaymentButton';
import { calculatePrice } from '@/utils/calculatePrice';
import { formatDateInput } from '@/utils/formatDate';
import Image from 'next/image';
import { ROOM_IMAGES } from '@/utils/constants';

export default function BookingPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { selectedRoom, checkIn, checkOut, guests, setCheckIn, setCheckOut, setGuests } = useBooking();

  useEffect(() => {
    if (!user) router.push('/auth/login?redirect=/booking');
    if (!selectedRoom) router.push('/rooms');
  }, [user, selectedRoom]);

  if (!selectedRoom) return null;

  const { total } = calculatePrice(checkIn, checkOut, selectedRoom.price);
  const imgSrc = selectedRoom.images?.[0] || ROOM_IMAGES[selectedRoom.type] || ROOM_IMAGES.Standard;

  const bookingData = {
    room: selectedRoom._id,
    checkIn: formatDateInput(checkIn),
    checkOut: formatDateInput(checkOut),
    guests,
    totalAmount: total,
  };

  return (
    <div className="min-h-screen bg-primary pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-serif luxury-heading mb-8">Complete Your Booking</h1>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Form */}
            <div className="lg:col-span-3 space-y-6">
              {/* Room Preview */}
              <div className="bg-card-bg border border-border-color rounded-xl overflow-hidden flex gap-4 p-4">
                <div className="relative w-28 h-20 rounded-lg overflow-hidden shrink-0">
                  <Image src={imgSrc} alt={selectedRoom.name} fill className="object-cover" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">{selectedRoom.name}</h3>
                  <p className="text-text-muted text-sm">{selectedRoom.type}</p>
                </div>
              </div>

              {/* Dates */}
              <div className="bg-card-bg border border-border-color rounded-xl p-6 space-y-4">
                <h3 className="text-white font-semibold">Select Dates</h3>
                <DatePicker checkIn={checkIn} checkOut={checkOut}
                  onCheckInChange={setCheckIn} onCheckOutChange={setCheckOut} />
              </div>

              {/* Guests */}
              <div className="bg-card-bg border border-border-color rounded-xl p-6">
                <h3 className="text-white font-semibold mb-4">Guests</h3>
                <GuestSelector guests={guests} onChange={setGuests} />
              </div>

              {/* Guest Info */}
              <div className="bg-card-bg border border-border-color rounded-xl p-6 space-y-3">
                <h3 className="text-white font-semibold">Guest Information</h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div><p className="text-text-muted">Name</p><p className="text-white">{user?.name}</p></div>
                  <div><p className="text-text-muted">Email</p><p className="text-white">{user?.email}</p></div>
                  <div><p className="text-text-muted">Phone</p><p className="text-white">{user?.phone || 'N/A'}</p></div>
                </div>
              </div>
            </div>

            {/* Summary + Payment */}
            <div className="lg:col-span-2 space-y-4">
              <BookingSummary room={selectedRoom} checkIn={checkIn} checkOut={checkOut} guests={guests} />
              {checkIn && checkOut && total > 0 && (
                <PaymentButton bookingData={bookingData} amount={total} />
              )}
              {(!checkIn || !checkOut) && (
                <p className="text-text-muted text-sm text-center">Please select check-in and check-out dates to proceed.</p>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
