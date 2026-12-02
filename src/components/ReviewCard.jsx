import { ThumbsUp, Calendar, CheckCircle2, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import RatingStars from './RatingStars';
import { computeReviewSmartScore } from '../utils/smartRating';

export default function ReviewCard({
  review,
  hotelName,
  isHelpful = false,
  onToggleHelpful,
  canDelete = false,
  onDelete,
}) {
  const smartScore = computeReviewSmartScore(review);

  const formattedDate = new Date(review.date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <article className="rounded-2xl border border-[#E7DFD3] bg-white p-5 shadow-sm transition-all hover:border-[#0D9488]/40 hover:shadow-md">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0B1D39] to-[#0D9488] text-sm font-bold text-white shadow-sm">
            {review.userAvatar || review.userName?.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="font-semibold text-[#0B1D39]">{review.userName}</h4>
              <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2 py-0.5 text-[11px] font-semibold text-[#0D9488]">
                <CheckCircle2 className="h-3 w-3" />
                Verified Stay
              </span>
            </div>
            <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {formattedDate}
              </span>
              {hotelName && (
                <>
                  <span>•</span>
                  <Link
                    to={`/hotels/${review.hotelId}`}
                    className="font-semibold text-[#0D9488] hover:underline"
                  >
                    {hotelName}
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <RatingStars rating={review.overall} size="sm" showValue />
            <p className="mt-0.5 text-[11px] font-medium text-slate-500">
              SmartScore <span className="font-bold text-[#0D9488]">{smartScore.toFixed(1)}</span>
            </p>
          </div>
        </div>
      </div>

      <h5 className="mt-4 text-base font-bold text-[#0B1D39]">{review.title}</h5>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{review.comment}</p>

      {/* Category mini pills */}
      {review.categories && (
        <div className="mt-4 flex flex-wrap gap-2">
          {[
            ['Cleanliness', review.categories.cleanliness],
            ['Service', review.categories.service],
            ['Location', review.categories.location],
            ['Facilities', review.categories.facilities],
            ['Value', review.categories.value],
          ].map(([label, score]) => (
            <span
              key={label}
              className="rounded-lg bg-[#FAF8F5] px-2.5 py-1 text-xs font-medium text-[#0B1D39] ring-1 ring-[#E7DFD3]"
            >
              {label}: <span className="font-bold text-[#0D9488]">{score}/5</span>
            </span>
          ))}
        </div>
      )}

      <div className="mt-4 flex items-center justify-between border-t border-[#F3EFE8] pt-3.5">
        <button
          type="button"
          onClick={() => onToggleHelpful?.(review.id)}
          className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
            isHelpful
              ? 'bg-[#0D9488] text-white shadow-sm'
              : 'bg-[#FAF8F5] text-[#0B1D39] ring-1 ring-[#E7DFD3] hover:bg-[#F3EFE8]'
          }`}
        >
          <ThumbsUp className="h-3.5 w-3.5" />
          {isHelpful ? 'Marked Helpful' : 'Helpful'} ({review.helpfulCount ?? 0})
        </button>

        {canDelete && (
          <button
            type="button"
            onClick={() => onDelete?.(review.id)}
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-50"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete Review
          </button>
        )}
      </div>
    </article>
  );
}
