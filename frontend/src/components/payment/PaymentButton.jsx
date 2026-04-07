'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import Button from '@/components/ui/Button';
import { paymentService } from '@/services/paymentService';
import { bookingService } from '@/services/bookingService';
import { RAZORPAY_KEY } from '@/config/env';
import { useAuth } from '@/hooks/useAuth';

const loadRazorpay = () =>
  new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

export default function PaymentButton({ bookingData, amount, onSuccess }) {
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const router = useRouter();

  const handlePayment = async () => {
    setLoading(true);
    try {
      const loaded = await loadRazorpay();
      if (!loaded) { toast.error('Payment gateway failed to load'); return; }

      const { data: booking } = await bookingService.createBooking(bookingData);
      const { data: order } = await paymentService.createOrder({ bookingId: booking._id, amount });

      const options = {
        key: RAZORPAY_KEY,
        amount: order.amount,
        currency: 'INR',
        name: 'Prayuj Hotel',
        description: `Booking #${booking._id}`,
        order_id: order.razorpayOrderId,
        prefill: { name: user?.name, email: user?.email, contact: user?.phone },
        theme: { color: '#c9a84c' },
        handler: async (response) => {
          try {
            await paymentService.verifyPayment({ ...response, bookingId: booking._id });
            toast.success('Payment successful!');
            if (onSuccess) onSuccess(booking._id);
            else router.push(`/booking/success?bookingId=${booking._id}`);
          } catch {
            router.push('/booking/failed');
          }
        },
        modal: { ondismiss: () => setLoading(false) },
      };

      new window.Razorpay(options).open();
    } catch (err) {
      toast.error(err.message || 'Payment failed');
      setLoading(false);
    }
  };

  return (
    <Button onClick={handlePayment} loading={loading} size="lg" className="w-full">
      Pay & Confirm Booking
    </Button>
  );
}
