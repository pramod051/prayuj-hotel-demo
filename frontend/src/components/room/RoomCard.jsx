'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Wifi, Wind, Tv, Coffee, Star } from 'lucide-react';
import { formatCurrency } from '@/utils/formatDate';
import { ROOM_IMAGES } from '@/utils/constants';

const iconMap = { wifi: Wifi, ac: Wind, tv: Tv, breakfast: Coffee };

export default function RoomCard({ room }) {
  const imgSrc = room.images?.[0] || ROOM_IMAGES[room.type] || ROOM_IMAGES.Standard;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className="card-luxury group hover:border-accent/40 transition-all duration-300 hover:shadow-gold"
    >
      <div className="relative h-56 overflow-hidden">
        <Image src={imgSrc} alt={room.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <span className="absolute top-3 left-3 bg-accent text-primary text-xs font-bold px-3 py-1 rounded-full tracking-wider uppercase">
          {room.type}
        </span>
        {room.rating && (
          <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-full">
            <Star size={12} className="text-accent fill-accent" />
            <span className="text-white text-xs">{room.rating}</span>
          </div>
        )}
      </div>

      <div className="p-5">
        <h3 className="text-white font-serif text-xl mb-1">{room.name}</h3>
        <p className="text-text-muted text-sm mb-4 line-clamp-2">{room.description}</p>

        <div className="flex gap-3 mb-5">
          {(room.amenities || []).slice(0, 4).map((a) => {
            const Icon = iconMap[a] || Wifi;
            return <Icon key={a} size={16} className="text-accent" title={a} />;
          })}
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-accent text-2xl font-bold">{formatCurrency(room.price)}</span>
            <span className="text-text-muted text-sm"> / night</span>
          </div>
          <Link href={`/rooms/${room._id}`}
            className="btn-gold text-sm px-5 py-2 rounded">
            Book Now
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
