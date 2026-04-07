import { Inter } from 'next/font/google';
import '@/styles/globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { BookingProvider } from '@/context/BookingContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Toaster } from 'react-hot-toast';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Prayuj Hotel & Resort — Luxury Redefined',
  description: 'Experience unparalleled luxury at Prayuj Hotel. Book your perfect stay today.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <BookingProvider>
            <Navbar />
            <main className="min-h-screen">{children}</main>
            <Footer />
            <Toaster
              position="top-right"
              toastOptions={{
                style: { background: '#ffffff', color: '#1a1a2e', border: '1px solid #e8e0d0' },
                success: { iconTheme: { primary: '#c9a84c', secondary: '#ffffff' } },
              }}
            />
          </BookingProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
