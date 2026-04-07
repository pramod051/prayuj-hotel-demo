'use client';
import { Minus, Plus, Users } from 'lucide-react';

function Counter({ label, value, onDecrement, onIncrement, min = 0 }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-border-color last:border-0">
      <span className="text-text-secondary text-sm">{label}</span>
      <div className="flex items-center gap-3">
        <button onClick={onDecrement} disabled={value <= min}
          className="w-8 h-8 rounded-full border border-border-color flex items-center justify-center text-text-secondary hover:border-accent hover:text-accent disabled:opacity-30 transition-colors">
          <Minus size={14} />
        </button>
        <span className="text-white font-semibold w-6 text-center">{value}</span>
        <button onClick={onIncrement}
          className="w-8 h-8 rounded-full border border-border-color flex items-center justify-center text-text-secondary hover:border-accent hover:text-accent transition-colors">
          <Plus size={14} />
        </button>
      </div>
    </div>
  );
}

export default function GuestSelector({ guests, onChange }) {
  const update = (key, val) => onChange({ ...guests, [key]: val });

  return (
    <div>
      <label className="flex items-center gap-2 text-sm font-medium text-text-secondary mb-3">
        <Users size={16} className="text-accent" /> Guests
      </label>
      <div className="bg-secondary border border-border-color rounded-lg px-4">
        <Counter label="Adults" value={guests.adults} min={1}
          onDecrement={() => update('adults', guests.adults - 1)}
          onIncrement={() => update('adults', guests.adults + 1)} />
        <Counter label="Children" value={guests.children} min={0}
          onDecrement={() => update('children', guests.children - 1)}
          onIncrement={() => update('children', guests.children + 1)} />
      </div>
    </div>
  );
}
