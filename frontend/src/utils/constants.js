export const ROOM_TYPES = ['Standard', 'Deluxe', 'Suite', 'Presidential', 'Penthouse'];

export const AMENITIES = [
  { id: 'wifi', label: 'Free WiFi', icon: 'Wifi' },
  { id: 'ac', label: 'Air Conditioning', icon: 'Wind' },
  { id: 'tv', label: 'Smart TV', icon: 'Tv' },
  { id: 'minibar', label: 'Mini Bar', icon: 'Wine' },
  { id: 'pool', label: 'Pool Access', icon: 'Waves' },
  { id: 'gym', label: 'Gym Access', icon: 'Dumbbell' },
  { id: 'spa', label: 'Spa Access', icon: 'Sparkles' },
  { id: 'breakfast', label: 'Breakfast Included', icon: 'Coffee' },
  { id: 'parking', label: 'Free Parking', icon: 'Car' },
  { id: 'roomservice', label: 'Room Service', icon: 'Bell' },
  { id: 'bathtub', label: 'Bathtub', icon: 'Bath' },
  { id: 'balcony', label: 'Balcony', icon: 'Building' },
];

export const BOOKING_STATUSES = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  CHECKED_IN: 'checked_in',
  CHECKED_OUT: 'checked_out',
  CANCELLED: 'cancelled',
};

export const STATUS_COLORS = {
  pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  confirmed: 'bg-green-500/20 text-green-400 border-green-500/30',
  checked_in: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  checked_out: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
  cancelled: 'bg-red-500/20 text-red-400 border-red-500/30',
};

export const ROOM_IMAGES = {
  Standard: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800',
  Deluxe: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800',
  Suite: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
  Presidential: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
  Penthouse: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800',
};
