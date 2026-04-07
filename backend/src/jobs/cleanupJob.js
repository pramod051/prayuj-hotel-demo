const cron = require('node-cron');
const Booking = require('../models/bookingModel');
const logger = require('../utils/logger');

// Runs every hour — cancels pending bookings older than 24 hours
const startCleanupJob = () => {
  cron.schedule('0 * * * *', async () => {
    logger.info('Running cleanup job for expired pending bookings...');
    try {
      const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000);
      const result = await Booking.updateMany(
        { status: 'pending', createdAt: { $lt: cutoff } },
        { status: 'cancelled' }
      );
      logger.info(`Cleanup: cancelled ${result.modifiedCount} expired pending bookings`);
    } catch (err) {
      logger.error(`Cleanup job error: ${err.message}`);
    }
  });
};

module.exports = startCleanupJob;
