'use client';
import PaymentStatus from '@/components/payment/PaymentStatus';

export default function BookingFailedPage() {
  return (
    <div className="min-h-screen bg-primary pt-24 pb-16 flex items-center justify-center px-4">
      <div className="w-full max-w-md glass-card rounded-2xl">
        <PaymentStatus status="failed" message="Your payment could not be processed. Please try again." />
      </div>
    </div>
  );
}
