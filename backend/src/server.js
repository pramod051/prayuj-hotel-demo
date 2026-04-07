require('dotenv').config();
const http = require('http');
const app = require('./app');
const connectDB = require('./config/db');
const { initSocket } = require('./sockets/socket');
const startReminderJob = require('./jobs/reminderJob');
const startCleanupJob = require('./jobs/cleanupJob');
const logger = require('./utils/logger');

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

initSocket(server);

connectDB().then(() => {
  startReminderJob();
  startCleanupJob();

  server.listen(PORT, () => {
    logger.info(`Prayuj Hotel server running on port ${PORT}`);
  });
});

process.on('unhandledRejection', (err) => {
  logger.error(`Unhandled Rejection: ${err.message}`);
  server.close(() => process.exit(1));
});
