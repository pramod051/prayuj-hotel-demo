const sendEmail = require('../utils/sendEmail');
const sendWhatsApp = require('../utils/sendWhatsApp');

const sendBookingConfirmation = async (user, booking, room) => {
  const html = `
    <h2>Booking Confirmed - Prayuj Hotel</h2>
    <p>Dear ${user.name},</p>
    <p>Your booking for <strong>${room.name}</strong> has been confirmed.</p>
    <ul>
      <li>Check-In: ${new Date(booking.checkIn).toDateString()}</li>
      <li>Check-Out: ${new Date(booking.checkOut).toDateString()}</li>
      <li>Guests: ${booking.guests}</li>
      <li>Total: ₹${booking.totalPrice}</li>
    </ul>
    <p>Thank you for choosing Prayuj Hotel!</p>
  `;

  await sendEmail({ to: user.email, subject: 'Booking Confirmed - Prayuj Hotel', html });

  if (user.phone) {
    const msg = `Prayuj Hotel: Booking confirmed for ${room.name}. Check-in: ${new Date(booking.checkIn).toDateString()}. Total: ₹${booking.totalPrice}`;
    await sendWhatsApp(user.phone, msg).catch(() => {});
  }
};

const sendBookingReminder = async (user, booking, room) => {
  const html = `
    <h2>Reminder - Check-In Tomorrow</h2>
    <p>Dear ${user.name}, your check-in at Prayuj Hotel is tomorrow.</p>
    <p>Room: ${room.name} | Date: ${new Date(booking.checkIn).toDateString()}</p>
  `;
  await sendEmail({ to: user.email, subject: 'Check-In Reminder - Prayuj Hotel', html });
};

module.exports = { sendBookingConfirmation, sendBookingReminder };
