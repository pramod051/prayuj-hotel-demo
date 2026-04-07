'use client';
import { formatDate, formatCurrency } from '@/utils/formatDate';
import { calculatePrice } from '@/utils/calculatePrice';
import { BedDouble, Calendar, Users } from 'lucide-react';

export default function BookingSummary({ room, checkIn, checkOut, guests }) {
  if (!room) return null;
  const { nights, roomTotal, taxes, serviceFee, total } = calculatePrice(checkIn, checkOut, room.price);

  return (
    <div className="bg-card-bg border border-accent/30 rounded-xl p-6 space-y-5">
      <h3 className="text-white font-serif text-xl">Booking Summary</h3>
      <div className="gold-divider !my-0" />

      <div className="space-y-3">
        <div className="flex items-start gap-3">
          <BedDouble size={18} className="text-accent mt-0.5" />
          <div>
            <p className="text-white font-medium">{room.name}</p>
            <p className="text-text-muted text-sm">{room.type}</p>
          </div>
        </div>
        {checkIn && checkOut && (
          <div className="flex items-center gap-3">
            <Calendar size={18} className="text-accent" />
            <p className="text-text-secondary text-sm">{formatDate(checkIn)} → {formatDate(checkOut)}</p>
          </div>
        )}
        <div className="flex items-center gap-3">
          <Users size={18} className="text-accent" />
          <p className="text-text-secondary text-sm">{guests.adults} Adults, {guests.children} Children</p>
        </div>
      </div>

      {nights > 0 && (
        <>
          <div className="gold-divider !my-0" />
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-text-secondary">
              <span>{formatCurrency(room.price)} × {nights} night{nights > 1 ? 's' : ''}</span>
              <span>{formatCurrency(roomTotal)}</span>
            </div>
            <div className="flex justify-between text-text-secondary">
              <span>GST (18%)</span>
              <span>{formatCurrency(taxes)}</span>
            </div>
            <div className="flex justify-between text-text-secondary">
              <span>Service Fee (5%)</span>
              <span>{formatCurrency(serviceFee)}</span>
            </div>
          </div>
          <div className="gold-divider !my-0" />
          <div className="flex justify-between items-center">
            <span className="text-white font-semibold">Total</span>
            <span className="text-accent text-2xl font-bold">{formatCurrency(total)}</span>
          </div>
        </>
      )}
    </div>
  );
}
