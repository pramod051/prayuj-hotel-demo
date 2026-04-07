import { Star, User } from 'lucide-react';
import { formatDate } from '@/utils/formatDate';

function ReviewItem({ review }) {
  return (
    <div className="bg-card-bg border border-border-color rounded-xl p-5">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center">
            <User size={18} className="text-accent" />
          </div>
          <div>
            <p className="text-white font-medium text-sm">{review.user?.name || 'Guest'}</p>
            <p className="text-text-muted text-xs">{formatDate(review.createdAt)}</p>
          </div>
        </div>
        <div className="flex gap-0.5">
          {[1, 2, 3, 4, 5].map((s) => (
            <Star key={s} size={14} className={s <= review.rating ? 'text-accent fill-accent' : 'text-text-muted'} />
          ))}
        </div>
      </div>
      <p className="text-text-secondary text-sm leading-relaxed">{review.comment}</p>
    </div>
  );
}

export default function ReviewList({ reviews = [] }) {
  if (!reviews.length) return (
    <div className="text-center py-8 text-text-muted">No reviews yet. Be the first to review!</div>
  );

  return (
    <div className="space-y-4">
      <h3 className="text-white font-serif text-xl">Guest Reviews ({reviews.length})</h3>
      {reviews.map((r, i) => <ReviewItem key={r._id || i} review={r} />)}
    </div>
  );
}
