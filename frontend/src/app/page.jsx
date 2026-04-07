'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Search, Star, Wifi, Utensils, Car, Waves, Shield, Clock, ChevronDown } from 'lucide-react';
import { useBooking } from '@/hooks/useBooking';
import { useRooms } from '@/hooks/useRooms';
import RoomCard from '@/components/room/RoomCard';
import DatePicker from '@/components/booking/DatePicker';

const features = [
  { icon: Wifi, title: 'High-Speed WiFi', desc: 'Complimentary ultra-fast internet throughout the property' },
  { icon: Utensils, title: 'Fine Dining', desc: 'World-class cuisine crafted by award-winning chefs' },
  { icon: Waves, title: 'Infinity Pool', desc: 'Stunning rooftop pool with panoramic city views' },
  { icon: Car, title: 'Valet Parking', desc: 'Complimentary valet service for all guests' },
  { icon: Shield, title: '24/7 Security', desc: 'Round-the-clock security for your peace of mind' },
  { icon: Clock, title: 'Concierge', desc: 'Personal concierge available at your service anytime' },
];

const testimonials = [
  { name: 'Arjun Sharma', role: 'Business Traveler', rating: 5, text: 'Absolutely magnificent! The Presidential Suite exceeded all expectations. The staff was impeccable.' },
  { name: 'Priya Mehta', role: 'Honeymoon Guest', rating: 5, text: 'Our honeymoon at Prayuj was a dream. Every detail was perfect — from the rose petals to the champagne.' },
  { name: 'Rahul Verma', role: 'Family Vacation', rating: 5, text: 'The family suite was spacious and luxurious. Kids loved the pool. We will definitely return!' },
];

export default function HomePage() {
  const router = useRouter();
  const { checkIn, checkOut, setCheckIn, setCheckOut } = useBooking();
  const { rooms, loading } = useRooms({ limit: 3, featured: true });

  return (
    <div className="bg-primary text-text-primary">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920"
            alt="Prayuj Hotel"
            fill className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-white/90" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-accent tracking-[0.4em] uppercase text-sm mb-4">Welcome to</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="text-6xl md:text-8xl font-serif luxury-heading mb-4 leading-tight">
            Prayuj Hotel
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
            className="text-text-secondary text-lg md:text-xl mb-12 max-w-2xl mx-auto">
            Where luxury meets serenity. Experience the finest hospitality in the heart of the city.
          </motion.p>

          {/* Booking Widget */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
            className="glass-card rounded-2xl p-6 max-w-3xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              <div className="md:col-span-2">
                <DatePicker checkIn={checkIn} checkOut={checkOut}
                  onCheckInChange={setCheckIn} onCheckOutChange={setCheckOut} />
              </div>
              <button onClick={() => router.push('/rooms')}
                className="btn-gold flex items-center justify-center gap-2 py-3 rounded w-full">
                <Search size={18} /> Search Rooms
              </button>
            </div>
          </motion.div>
        </div>

        <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-accent">
          <ChevronDown size={28} />
        </motion.div>
      </section>

      {/* Features */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-accent tracking-widest uppercase text-sm mb-3">Our Offerings</p>
            <h2 className="text-4xl md:text-5xl font-serif luxury-heading mb-4">Luxury Amenities</h2>
            <div className="gold-divider max-w-xs mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, desc }, i) => (
              <motion.div key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-card-bg border border-border-color rounded-xl p-6 hover:border-accent/40 transition-colors group">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <Icon size={22} className="text-accent" />
                </div>
                <h3 className="text-text-primary font-semibold mb-2">{title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="py-24 px-4 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-accent tracking-widest uppercase text-sm mb-3">Accommodations</p>
            <h2 className="text-4xl md:text-5xl font-serif luxury-heading mb-4">Featured Rooms</h2>
            <div className="gold-divider max-w-xs mx-auto" />
          </div>
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="card-luxury h-80 animate-pulse bg-card-bg" />
              ))}
            </div>
          ) : rooms.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {rooms.map((room) => <RoomCard key={room._id} room={room} />)}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { _id: '1', name: 'Deluxe King Room', type: 'Deluxe', price: 8500, description: 'Spacious room with king bed, city view, and premium amenities.', amenities: ['wifi', 'ac', 'tv', 'breakfast'], rating: 4.8 },
                { _id: '2', name: 'Executive Suite', type: 'Suite', price: 15000, description: 'Luxurious suite with separate living area and panoramic views.', amenities: ['wifi', 'ac', 'tv', 'minibar'], rating: 4.9 },
                { _id: '3', name: 'Presidential Suite', type: 'Presidential', price: 35000, description: 'The pinnacle of luxury with butler service and private terrace.', amenities: ['wifi', 'ac', 'tv', 'pool'], rating: 5.0 },
              ].map((room) => <RoomCard key={room._id} room={room} />)}
            </div>
          )}
          <div className="text-center mt-12">
            <Link href="/rooms" className="btn-gold inline-flex items-center gap-2 px-8 py-3 rounded">
              View All Rooms
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-accent tracking-widest uppercase text-sm mb-3">Guest Stories</p>
            <h2 className="text-4xl md:text-5xl font-serif luxury-heading mb-4">What Our Guests Say</h2>
            <div className="gold-divider max-w-xs mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.15 }}
                className="bg-card-bg border border-border-color rounded-xl p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => <Star key={j} size={16} className="text-accent fill-accent" />)}
                </div>
                <p className="text-text-secondary text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
                <div>
                  <p className="text-text-primary font-semibold">{t.name}</p>
                  <p className="text-text-muted text-xs">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0">
          <Image src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920" alt="CTA" fill className="object-cover" />
          <div className="absolute inset-0 bg-primary/70" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="text-accent tracking-widest uppercase text-sm mb-3">Limited Availability</p>
            <h2 className="text-4xl md:text-5xl font-serif luxury-heading mb-4">Reserve Your Stay Today</h2>
            <p className="text-text-secondary mb-8">Experience the epitome of luxury. Book now and enjoy exclusive member benefits.</p>
            <Link href="/rooms" className="btn-gold inline-flex items-center gap-2 px-10 py-4 rounded text-lg">
              Book Your Room
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
