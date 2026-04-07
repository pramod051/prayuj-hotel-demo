const cron = require('node-cron');
const Booking = require('../models/bookingModel');
const { sendBookingReminder } = require('../services/notificationService');
const logger = require('../utils/logger');

// Runs every day at 9 AM
const startReminderJob = () => {
  cron.schedule('0 9 * * *', async () => {
    logger.info('Running booking reminder job...');
    try {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const start = new Date(tomorrow.setHours(0, 0, 0, 0));
      const end = new Date(tomorrow.setHours(23, 59, 59, 999));

      const bookings = await Booking.find({
        status: 'confirmed',
        checkIn: { $gte: start, $lte: end },
      }).populate('user').populate('room');

      for (const booking of bookings) {
        await sendBookingReminder(booking.user, booking, booking.room).catch((e) =>
          logger.error(`Reminder failed for booking ${booking._id}: ${e.message}`)
        );
      }
      logger.info(`Reminders sent for ${bookings.length} bookings`);
    } catch (err) {
      logger.error(`Reminder job error: ${err.message}`);
    }
  });
};

module.exports = startReminderJob;
