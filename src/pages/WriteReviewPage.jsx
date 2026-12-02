import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Sparkles, Send, ShieldCheck } from 'lucide-react';
import RatingStars from '../components/RatingStars';
import { useHotels } from '../context/HotelContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { RATING_CATEGORIES, computeReviewSmartScore } from '../utils/smartRating';

export default function WriteReviewPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { hotels, addReview } = useHotels();
  const { currentUser } = useAuth();
  const { showToast } = useToast();

  const [hotelId, setHotelId] = useState(
    searchParams.get('hotelId') || hotels[0]?.id || ''
  );
  const [reviewerName, setReviewerName] = useState(currentUser?.fullName || '');
  const [overall, setOverall] = useState(5);
  const [categories, setCategories] = useState({
    cleanliness: 5,
    service: 5,
    location: 5,
    facilities: 4,
    value: 5,
  });
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [errors, setErrors] = useState({});

  const selectedHotel = hotels.find((h) => h.id === hotelId);
  const liveSmartScore = computeReviewSmartScore({ overall, categories });

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!hotelId) nextErrors.hotelId = 'Please choose a hotel.';
    if (!currentUser && !reviewerName.trim()) {
      nextErrors.reviewerName = 'Please provide your name.';
    }
    if (title.trim().length < 5) {
      nextErrors.title = 'Review title must be at least 5 characters.';
    }
    if (comment.trim().length < 20) {
      nextErrors.comment = 'Please write at least 20 characters about your stay.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const authorName = currentUser?.fullName || reviewerName.trim();
    const initials = authorName
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    addReview({
      hotelId,
      userId: currentUser?.id || `guest-${Date.now()}`,
      userName: authorName,
      userAvatar: initials || 'GS',
      overall,
      categories,
      title: title.trim(),
      comment: comment.trim(),
    });

    showToast('Review submitted! Hotel SmartScore updated.', 'success');
    navigate(`/hotels/${hotelId}`);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-[#E7DFD3] bg-white p-6 shadow-lg sm:p-10">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#F3EFE8] pb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-[#0D9488]">
              <Sparkles className="h-3.5 w-3.5" />
              Contribute to SmartStay
            </span>
            <h1 className="mt-2 font-display text-3xl font-bold text-[#0B1D39]">
              Write a Verified Stay Review
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Score all five hospitality categories to compute an accurate SmartScore contribution.
            </p>
          </div>

          <div className="rounded-2xl bg-[#0B1D39] px-5 py-3 text-white shadow-md">
            <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-teal-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              Live SmartScore
            </span>
            <div className="text-2xl font-extrabold">{liveSmartScore.toFixed(1)} / 5.0</div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          {/* Hotel Dropdown + Preview */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-12">
            <div className="sm:col-span-7">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                Select Property
              </label>
              <select
                value={hotelId}
                onChange={(e) => setHotelId(e.target.value)}
                className="mt-2 w-full rounded-xl border border-[#E7DFD3] bg-[#FAF8F5] px-4 py-3 text-sm font-semibold text-[#0B1D39] focus:border-[#0D9488] focus:outline-none"
              >
                {hotels.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.name} — {h.location}
                  </option>
                ))}
              </select>
            </div>

            {selectedHotel && (
              <div className="flex items-center gap-3 rounded-2xl border border-[#E7DFD3] bg-[#FAF8F5] p-3 sm:col-span-5">
                <img
                  src={selectedHotel.images[0]}
                  alt={selectedHotel.name}
                  className="h-14 w-16 rounded-xl object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-[#0B1D39]">
                    {selectedHotel.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    Current SmartScore: {selectedHotel.smartScore.toFixed(1)}
                  </p>
                </div>
              </div>
            )}
          </div>

          {!currentUser && (
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                Guest Name
              </label>
              <input
                type="text"
                value={reviewerName}
                onChange={(e) => setReviewerName(e.target.value)}
                placeholder="Enter your full name"
                className="mt-2 w-full rounded-xl border border-[#E7DFD3] bg-[#FAF8F5] px-4 py-3 text-sm text-[#0B1D39] focus:border-[#0D9488] focus:outline-none"
              />
              {errors.reviewerName && (
                <p className="mt-1 text-xs text-red-600">{errors.reviewerName}</p>
              )}
            </div>
          )}

          {/* Overall Rating */}
          <div className="rounded-2xl bg-[#FAF8F5] p-5 ring-1 ring-[#E7DFD3]">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              Overall Experience Rating
            </label>
            <div className="mt-2.5 flex items-center gap-4">
              <RatingStars rating={overall} interactive size="lg" onChange={setOverall} showValue />
              <span className="text-xs font-semibold text-slate-500">
                Click stars to set overall score
              </span>
            </div>
          </div>

          {/* 5 Category Ratings */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              Detailed Category Breakdown
            </label>
            <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {RATING_CATEGORIES.map((cat) => (
                <div
                  key={cat.key}
                  className="flex items-center justify-between rounded-2xl border border-[#E7DFD3] bg-white px-4 py-3"
                >
                  <div>
                    <span className="block text-sm font-bold text-[#0B1D39]">{cat.label}</span>
                    <span className="text-[11px] text-slate-400">
                      Weight: {Math.round(cat.weight * 100)}%
                    </span>
                  </div>
                  <RatingStars
                    rating={categories[cat.key]}
                    interactive
                    size="sm"
                    onChange={(val) =>
                      setCategories((prev) => ({ ...prev, [cat.key]: val }))
                    }
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Review Title */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              Review Headline
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Serene courtyard views and spotless suites"
              className="mt-2 w-full rounded-xl border border-[#E7DFD3] bg-[#FAF8F5] px-4 py-3 text-sm text-[#0B1D39] focus:border-[#0D9488] focus:outline-none"
            />
            {errors.title && <p className="mt-1 text-xs text-red-600">{errors.title}</p>}
          </div>

          {/* Review Body */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              Your Detailed Review
            </label>
            <textarea
              rows={5}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Describe room hygiene, staff warmth, convenience of location, facilities, and value for money..."
              className="mt-2 w-full rounded-xl border border-[#E7DFD3] bg-[#FAF8F5] px-4 py-3 text-sm text-[#0B1D39] focus:border-[#0D9488] focus:outline-none"
            />
            {errors.comment && <p className="mt-1 text-xs text-red-600">{errors.comment}</p>}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="rounded-xl border border-[#E7DFD3] px-5 py-3 text-sm font-semibold text-[#0B1D39] hover:bg-[#FAF8F5]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-7 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#0B1D39]"
            >
              <Send className="h-4 w-4" />
              Submit Review
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
