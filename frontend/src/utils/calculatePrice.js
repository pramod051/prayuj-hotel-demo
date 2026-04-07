import { getNights } from './formatDate';

export const calculatePrice = (checkIn, checkOut, pricePerNight) => {
  const nights = getNights(checkIn, checkOut);
  const roomTotal = nights * pricePerNight;
  const taxes = Math.round(roomTotal * 0.18);
  const serviceFee = Math.round(roomTotal * 0.05);
  const total = roomTotal + taxes + serviceFee;
  return { nights, roomTotal, taxes, serviceFee, total };
};
