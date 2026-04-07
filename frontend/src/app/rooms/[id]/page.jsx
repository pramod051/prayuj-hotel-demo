'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { roomService } from '@/services/roomService';
import RoomGallery from '@/components/room/RoomGallery';
import RoomDetails from '@/components/room/RoomDetails';
import ReviewForm from '@/components/review/ReviewForm';
import ReviewList from '@/components/review/ReviewList';
import DatePicker from '@/components/booking/DatePicker';
import GuestSelector from '@/components/booking/GuestSelector';
import BookingSummary from '@/components/booking/BookingSummary';
import Button from '@/components/ui/Button';
import { useBooking } from '@/hooks/useBooking';
import { useAuth } from '@/hooks/useAuth';
import toast from 'react-hot-toast';

export default function RoomDetailPage({ params }) {
  const router = useRouter();
  const { user } = useAuth();
  const { checkIn, checkOut, guests, setCheckIn, setCheckOut, setGuests, initBooking } = useBooking();
  const [room, setRoom] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    roomService.getRoomById(params.id)
      .then(({ data }) => { setRoom(data.room || data); setReviews(data.reviews || []); })
      .catch(() => toast.error('Room not found'))
      .finally(() => setLoading(false));
  }, [params.id]);

  const handleBook = () => {
    if (!user) { router.push('/auth/login?redirect=/booking'); return; }
    if (!checkIn || !checkOut) { toast.error('Please select dates'); return; }
    initBooking(room, { checkIn, checkOut });
    router.push('/booking');
  };

  if (loading) return (
    <div className="min-h-screen bg-primary pt-24 flex items-center justify-center">
      <div className="w-12 h-12 border-2 border-accent border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!room) return (
    <div className="min-h-screen bg-primary pt-24 flex items-center justify-center">
      <p className="text-text-muted">Room not found.</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-primary pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Details */}
          <div className="lg:col-span-2 space-y-8">
            <RoomGallery images={room.images} roomType={room.type} />
            <RoomDetails room={room} />
            <div className="gold-divider" />
            <ReviewList reviews={reviews} />
            {user && <ReviewForm roomId={room._id} onReviewAdded={(r) => setReviews((prev) => [r, ...prev])} />}
          </div>

          {/* Right: Booking Widget */}
          <div className="space-y-4">
            <div className="sticky top-24 space-y-4">
              <div className="bg-card-bg border border-border-color rounded-xl p-6 space-y-4">
                <h3 className="text-white font-serif text-xl">Reserve This Room</h3>
                <DatePicker checkIn={checkIn} checkOut={checkOut}
                  onCheckInChange={setCheckIn} onCheckOutChange={setCheckOut} />
                <GuestSelector guests={guests} onChange={setGuests} />
                <Button onClick={handleBook} className="w-full" size="lg">Book Now</Button>
              </div>
              <BookingSummary room={room} checkIn={checkIn} checkOut={checkOut} guests={guests} />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
