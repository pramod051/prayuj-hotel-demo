'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { roomService } from '@/services/roomService';
import RoomCard from '@/components/room/RoomCard';
import { ROOM_TYPES } from '@/utils/constants';

export default function RoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const params = {};
        if (selectedType) params.type = selectedType;
        if (maxPrice) params.maxPrice = maxPrice;
        if (search) params.search = search;
        const { data } = await roomService.getRooms(params);
        setRooms(data.rooms || data);
      } catch {
        setRooms([]);
      } finally {
        setLoading(false);
      }
    };
    const t = setTimeout(fetch, 300);
    return () => clearTimeout(t);
  }, [search, selectedType, maxPrice]);

  const clearFilters = () => { setSearch(''); setSelectedType(''); setMaxPrice(''); };

  return (
    <div className="min-h-screen bg-primary pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <p className="text-accent tracking-widest uppercase text-sm mb-3">Our Collection</p>
          <h1 className="text-4xl md:text-5xl font-serif luxury-heading mb-4">Luxury Rooms & Suites</h1>
          <div className="gold-divider max-w-xs mx-auto" />
        </motion.div>

        {/* Filters */}
        <div className="bg-card-bg border border-border-color rounded-xl p-4 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
              <input value={search} onChange={(e) => setSearch(e.target.value)}
                placeholder="Search rooms..."
                className="w-full bg-secondary border border-border-color text-white placeholder-text-muted rounded px-4 py-2.5 pl-10 focus:outline-none focus:border-accent" />
            </div>
            <button onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2.5 border border-border-color rounded text-text-secondary hover:border-accent hover:text-accent transition-colors">
              <SlidersHorizontal size={18} /> Filters
            </button>
            {(selectedType || maxPrice) && (
              <button onClick={clearFilters} className="flex items-center gap-2 px-4 py-2.5 text-red-400 hover:text-red-300 transition-colors">
                <X size={16} /> Clear
              </button>
            )}
          </div>

          {showFilters && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 pt-4 border-t border-border-color">
              <div>
                <label className="block text-sm text-text-secondary mb-1.5">Room Type</label>
                <select value={selectedType} onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full bg-secondary border border-border-color text-white rounded px-4 py-2.5 focus:outline-none focus:border-accent">
                  <option value="">All Types</option>
                  {ROOM_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm text-text-secondary mb-1.5">Max Price (₹/night)</label>
                <input type="number" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)}
                  placeholder="e.g. 20000"
                  className="w-full bg-secondary border border-border-color text-white placeholder-text-muted rounded px-4 py-2.5 focus:outline-none focus:border-accent" />
              </div>
            </motion.div>
          )}
        </div>

        {/* Results */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => <div key={i} className="card-luxury h-80 animate-pulse" />)}
          </div>
        ) : rooms.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-text-muted text-lg">No rooms found matching your criteria.</p>
            <button onClick={clearFilters} className="mt-4 text-accent hover:text-accent-light">Clear filters</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rooms.map((room) => <RoomCard key={room._id} room={room} />)}
          </div>
        )}
      </div>
    </div>
  );
}
