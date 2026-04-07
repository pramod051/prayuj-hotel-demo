const calculatePrice = (checkIn, checkOut, pricePerNight) => {
  const msPerDay = 1000 * 60 * 60 * 24;
  const nights = Math.ceil((new Date(checkOut) - new Date(checkIn)) / msPerDay);
  if (nights <= 0) throw new Error('Check-out must be after check-in');
  return nights * pricePerNight;
};

module.exports = calculatePrice;
