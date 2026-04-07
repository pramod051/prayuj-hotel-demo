const PDFDocument = require('pdfkit');

const generateInvoice = (booking, user, room) => {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ margin: 50 });
    const buffers = [];

    doc.on('data', (chunk) => buffers.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(buffers)));
    doc.on('error', reject);

    doc.fontSize(20).text('Prayuj Hotel - Invoice', { align: 'center' });
    doc.moveDown();
    doc.fontSize(12).text(`Invoice Date: ${new Date().toDateString()}`);
    doc.text(`Booking ID: ${booking._id}`);
    doc.moveDown();
    doc.text(`Guest: ${user.name}`);
    doc.text(`Email: ${user.email}`);
    doc.moveDown();
    doc.text(`Room: ${room.name} (${room.type})`);
    doc.text(`Check-In: ${new Date(booking.checkIn).toDateString()}`);
    doc.text(`Check-Out: ${new Date(booking.checkOut).toDateString()}`);
    doc.text(`Guests: ${booking.guests}`);
    doc.moveDown();
    doc.fontSize(14).text(`Total Amount: ₹${booking.totalPrice}`, { bold: true });
    doc.text(`Payment Status: ${booking.paymentStatus}`);

    doc.end();
  });
};

module.exports = generateInvoice;
