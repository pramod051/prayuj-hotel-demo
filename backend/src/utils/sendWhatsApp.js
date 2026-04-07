const client = require('../config/whatsapp');

const sendWhatsApp = async (to, body) => {
  await client.messages.create({
    from: process.env.TWILIO_WHATSAPP_FROM,
    to: `whatsapp:${to}`,
    body,
  });
};

module.exports = sendWhatsApp;
