'use client';
import { useState } from 'react';
import { Star } from 'lucide-react';
import Button from '@/components/ui/Button';
import api from '@/services/api';
import toast from 'react-hot-toast';

export default function ReviewForm({ roomId, onReviewAdded }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!rating) { toast.error('Please select a rating'); return; }
    setLoading(true);
    try {
      const { data } = await api.post(`/rooms/${roomId}/reviews`, { rating, comment });
      toast.success('Review submitted!');
      setRating(0); setComment('');
      if (onReviewAdded) onReviewAdded(data);
    } catch (err) {
      toast.error(err.message || 'Failed to submit review');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-card-bg border border-border-color rounded-xl p-6 space-y-4">
      <h3 className="text-white font-serif text-xl">Write a Review</h3>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((s) => (
          <button key={s} type="button" onClick={() => setRating(s)}
            onMouseEnter={() => setHover(s)} onMouseLeave={() => setHover(0)}>
            <Star size={28} className={`transition-colors ${s <= (hover || rating) ? 'text-accent fill-accent' : 'text-text-muted'}`} />
          </button>
        ))}
      </div>
      <textarea value={comment} onChange={(e) => setComment(e.target.value)}
        placeholder="Share your experience..."
        rows={4}
        className="w-full bg-secondary border border-border-color text-white placeholder-text-muted rounded px-4 py-3 focus:outline-none focus:border-accent resize-none" />
      <Button type="submit" loading={loading}>Submit Review</Button>
    </form>
  );
}
