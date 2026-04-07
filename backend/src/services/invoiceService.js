const generateInvoice = require('../utils/generateInvoice');
const sendEmail = require('../utils/sendEmail');

const sendInvoice = async (user, booking, room) => {
  const pdfBuffer = await generateInvoice(booking, user, room);

  await sendEmail({
    to: user.email,
    subject: `Invoice - Booking ${booking._id} | Prayuj Hotel`,
    html: `<p>Dear ${user.name}, please find your invoice attached.</p>`,
    attachments: [
      {
        filename: `invoice-${booking._id}.pdf`,
        content: pdfBuffer,
        contentType: 'application/pdf',
      },
    ],
  });
};

module.exports = { sendInvoice };
