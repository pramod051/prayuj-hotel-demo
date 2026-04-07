'use client';
import ReactDatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { Calendar } from 'lucide-react';

export default function DatePicker({ checkIn, checkOut, onCheckInChange, onCheckOutChange }) {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-1.5">Check-In</label>
        <div className="relative">
          <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-accent z-10 pointer-events-none" />
          <ReactDatePicker
            selected={checkIn}
            onChange={onCheckInChange}
            selectsStart
            startDate={checkIn}
            endDate={checkOut}
            minDate={new Date()}
            placeholderText="Select check-in"
            className="w-full bg-secondary border border-border-color text-white placeholder-text-muted rounded px-4 py-3 pl-9 focus:outline-none focus:border-accent"
            dateFormat="dd MMM yyyy"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-1.5">Check-Out</label>
        <div className="relative">
          <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-accent z-10 pointer-events-none" />
          <ReactDatePicker
            selected={checkOut}
            onChange={onCheckOutChange}
            selectsEnd
            startDate={checkIn}
            endDate={checkOut}
            minDate={checkIn || tomorrow}
            placeholderText="Select check-out"
            className="w-full bg-secondary border border-border-color text-white placeholder-text-muted rounded px-4 py-3 pl-9 focus:outline-none focus:border-accent"
            dateFormat="dd MMM yyyy"
          />
        </div>
      </div>
    </div>
  );
}
