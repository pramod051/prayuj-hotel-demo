'use client';
import { createContext, useState, useCallback } from 'react';

export const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [checkIn, setCheckIn] = useState(null);
  const [checkOut, setCheckOut] = useState(null);
  const [guests, setGuests] = useState({ adults: 1, children: 0 });

  const initBooking = useCallback((room, dates = {}) => {
    setSelectedRoom(room);
    if (dates.checkIn) setCheckIn(dates.checkIn);
    if (dates.checkOut) setCheckOut(dates.checkOut);
  }, []);

  const clearBooking = useCallback(() => {
    setSelectedRoom(null);
    setCheckIn(null);
    setCheckOut(null);
    setGuests({ adults: 1, children: 0 });
  }, []);

  return (
    <BookingContext.Provider value={{
      selectedRoom, checkIn, checkOut, guests,
      setSelectedRoom, setCheckIn, setCheckOut, setGuests,
      initBooking, clearBooking,
    }}>
      {children}
    </BookingContext.Provider>
  );
}
