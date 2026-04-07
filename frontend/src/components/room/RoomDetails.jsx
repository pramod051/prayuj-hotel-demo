'use client';
import { Wifi, Wind, Tv, Wine, Waves, Coffee, Car, Bell, Bath, Star, Users, Maximize } from 'lucide-react';
import { formatCurrency } from '@/utils/formatDate';

const iconMap = {
  wifi: Wifi, ac: Wind, tv: Tv, minibar: Wine, pool: Waves,
  breakfast: Coffee, parking: Car, roomservice: Bell, bathtub: Bath,
};

export default function RoomDetails({ room }) {
  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-start justify-between gap-4 mb-3">
          <h1 className="text-3xl md:text-4xl font-serif text-white">{room.name}</h1>
          <span className="bg-accent text-primary text-sm font-bold px-4 py-1.5 rounded-full shrink-0">{room.type}</span>
        </div>
        {room.rating && (
          <div className="flex items-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} className={i < Math.round(room.rating) ? 'text-accent fill-accent' : 'text-text-muted'} />
            ))}
            <span className="text-text-secondary text-sm ml-1">({room.reviewCount || 0} reviews)</span>
          </div>
        )}
        <p className="text-text-secondary leading-relaxed">{room.description}</p>
      </div>

      <div className="gold-divider" />

      {/* Room Info */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { icon: Maximize, label: 'Room Size', value: room.size ? `${room.size} sq ft` : '450 sq ft' },
          { icon: Users, label: 'Max Guests', value: `${room.maxGuests || 2} Guests` },
          { icon: Star, label: 'Rating', value: room.rating ? `${room.rating}/5` : 'N/A' },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="bg-card-bg border border-border-color rounded-lg p-4 text-center">
            <Icon size={20} className="text-accent mx-auto mb-2" />
            <p className="text-text-muted text-xs">{label}</p>
            <p className="text-white font-semibold text-sm">{value}</p>
          </div>
        ))}
      </div>

      {/* Amenities */}
      {room.amenities?.length > 0 && (
        <div>
          <h3 className="text-white font-serif text-xl mb-4">Amenities</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {room.amenities.map((a) => {
              const Icon = iconMap[a] || Wifi;
              return (
                <div key={a} className="flex items-center gap-3 bg-card-bg border border-border-color rounded-lg px-4 py-3">
                  <Icon size={18} className="text-accent" />
                  <span className="text-text-secondary text-sm capitalize">{a.replace(/([A-Z])/g, ' $1')}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Pricing */}
      <div className="bg-card-bg border border-accent/30 rounded-xl p-6">
        <h3 className="text-white font-serif text-xl mb-4">Pricing</h3>
        <div className="flex items-end gap-2">
          <span className="text-4xl font-bold text-accent">{formatCurrency(room.price)}</span>
          <span className="text-text-muted mb-1">per night</span>
        </div>
        <p className="text-text-muted text-sm mt-2">+ 18% GST + 5% service fee</p>
      </div>
    </div>
  );
}
