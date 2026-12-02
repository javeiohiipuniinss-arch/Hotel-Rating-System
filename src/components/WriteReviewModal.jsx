import { useState } from 'react';
import { X, Sparkles, Send } from 'lucide-react';
import RatingStars from './RatingStars';
import { useHotels } from '../context/HotelContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { RATING_CATEGORIES, computeReviewSmartScore } from '../utils/smartRating';

export default function WriteReviewModal({ isOpen, onClose, defaultHotelId = '' }) {
  const { hotels, addReview } = useHotels();
  const { currentUser } = useAuth();
  const { showToast } = useToast();

  const [hotelId, setHotelId] = useState(defaultHotelId || hotels[0]?.id || '');
  const [overall, setOverall] = useState(5);
  const [categories, setCategories] = useState({
    cleanliness: 5,
    service: 5,
    location: 5,
    facilities: 4,
    value: 5,
  });
  const [reviewerName, setReviewerName] = useState(currentUser?.fullName || '');
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [errors, setErrors] = useState({});

  if (!isOpen) return null;

  const previewSmartScore = computeReviewSmartScore({ overall, categories });

  const handleCategoryChange = (key, val) => {
    setCategories((prev) => ({ ...prev, [key]: val }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!hotelId) nextErrors.hotelId = 'Please select a hotel.';
    if (!currentUser && !reviewerName.trim()) {
      nextErrors.reviewerName = 'Please enter your name.';
    }
    if (title.trim().length < 5) {
      nextErrors.title = 'Please enter a descriptive review title (at least 5 characters).';
    }
    if (comment.trim().length < 20) {
      nextErrors.comment = 'Please share a bit more detail (at least 20 characters).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const authorName = currentUser?.fullName || reviewerName.trim();
    const initials = authorName
      .split(' ')
      .map((n) => n[0])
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

    showToast('Review published! SmartScore & hotel analytics updated.', 'success');
    setTitle('');
    setComment('');
    setErrors({});
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061124]/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#E7DFD3] bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-[#F3EFE8] pb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D9488]">
              <Sparkles className="h-3.5 w-3.5" />
              SmartStay Review Engine
            </span>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#0B1D39]">
              Share Your Stay Experience
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-slate-400 transition hover:bg-[#FAF8F5] hover:text-[#0B1D39]"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-5">
          {/* Hotel Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              Select Hotel
            </label>
            <select
              value={hotelId}
              onChange={(e) => setHotelId(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#E7DFD3] bg-[#FAF8F5] px-4 py-2.5 text-sm font-semibold text-[#0B1D39] focus:border-[#0D9488] focus:outline-none"
            >
              {hotels.map((h) => (
                <option key={h.id} value={h.id}>
                  {h.name} ({h.location})
                </option>
              ))}
            </select>
            {errors.hotelId && <p className="mt-1 text-xs text-red-600">{errors.hotelId}</p>}
          </div>

          {!currentUser && (
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                Your Name
              </label>
              <input
                type="text"
                value={reviewerName}
                onChange={(e) => setReviewerName(e.target.value)}
                placeholder="e.g., Riya Sharma"
                className="mt-1.5 w-full rounded-xl border border-[#E7DFD3] bg-[#FAF8F5] px-4 py-2.5 text-sm text-[#0B1D39] focus:border-[#0D9488] focus:outline-none"
              />
              {errors.reviewerName && (
                <p className="mt-1 text-xs text-red-600">{errors.reviewerName}</p>
              )}
            </div>
          )}

          {/* Overall + Live SmartScore */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#FAF8F5] p-4 ring-1 ring-[#E7DFD3]">
            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                Overall Rating
              </span>
              <div className="mt-1.5">
                <RatingStars rating={overall} interactive size="lg" onChange={setOverall} showValue />
              </div>
            </div>
            <div className="rounded-xl bg-[#0B1D39] px-4 py-2.5 text-white">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-teal-300">
                Calculated SmartScore
              </span>
              <span className="text-xl font-extrabold">{previewSmartScore.toFixed(1)} / 5.0</span>
            </div>
          </div>

          {/* 5 Category Ratings */}
          <div>
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              Category Ratings
            </span>
            <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {RATING_CATEGORIES.map((cat) => (
                <div
                  key={cat.key}
                  className="flex items-center justify-between rounded-xl border border-[#E7DFD3] bg-white px-3.5 py-2.5"
                >
                  <span className="text-xs font-semibold text-[#0B1D39]">{cat.label}</span>
                  <RatingStars
                    rating={categories[cat.key]}
                    interactive
                    size="sm"
                    onChange={(val) => handleCategoryChange(cat.key, val)}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Title & Comment */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              Review Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Summarize your stay in one crisp headline..."
              className="mt-1.5 w-full rounded-xl border border-[#E7DFD3] bg-[#FAF8F5] px-4 py-2.5 text-sm text-[#0B1D39] focus:border-[#0D9488] focus:outline-none"
            />
            {errors.title && <p className="mt-1 text-xs text-red-600">{errors.title}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              Detailed Review
            </label>
            <textarea
              rows={4}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Tell travelers about room cleanliness, staff responsiveness, neighborhood access, and overall value..."
              className="mt-1.5 w-full rounded-xl border border-[#E7DFD3] bg-[#FAF8F5] px-4 py-2.5 text-sm text-[#0B1D39] focus:border-[#0D9488] focus:outline-none"
            />
            {errors.comment && <p className="mt-1 text-xs text-red-600">{errors.comment}</p>}
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#E7DFD3] px-5 py-2.5 text-sm font-semibold text-[#0B1D39] hover:bg-[#FAF8F5]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-6 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-[#0B1D39]"
            >
              <Send className="h-4 w-4" />
              Publish Review
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
