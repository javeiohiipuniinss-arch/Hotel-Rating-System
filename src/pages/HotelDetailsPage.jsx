import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  MapPin,
  Heart,
  PenSquare,
  CheckCircle2,
  ArrowLeft,
  Wifi,
  Waves,
  Utensils,
  Car,
  Dumbbell,
  Sparkles,
  Plane,
  Navigation,
  ShieldCheck,
  Expand,
  X,
} from 'lucide-react';
import RatingStars from '../components/RatingStars';
import RatingBreakdown from '../components/RatingBreakdown';
import ReviewCard from '../components/ReviewCard';
import WriteReviewModal from '../components/WriteReviewModal';
import EmptyState from '../components/EmptyState';
import { useHotels } from '../context/HotelContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const AMENITY_ICON_MAP = {
  'Wi-Fi': Wifi,
  Pool: Waves,
  Restaurant: Utensils,
  Parking: Car,
  Gym: Dumbbell,
  Spa: Sparkles,
  'Airport Shuttle': Plane,
};

export default function HotelDetailsPage() {
  const { id } = useParams();
  const {
    getHotelById,
    getReviewsForHotel,
    helpfulVotes,
    toggleHelpfulVote,
    deleteReview,
    isFavourite,
    toggleFavourite,
  } = useHotels();
  const { currentUser } = useAuth();
  const { showToast } = useToast();

  const hotel = getHotelById(id);
  const hotelReviews = getReviewsForHotel(id);

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [reviewSort, setReviewSort] = useState('recent');
  const [nights, setNights] = useState(2);

  const sortedReviews = useMemo(() => {
    return [...hotelReviews].sort((a, b) => {
      if (reviewSort === 'helpful') return (b.helpfulCount || 0) - (a.helpfulCount || 0);
      if (reviewSort === 'highest') return b.overall - a.overall;
      return new Date(b.date) - new Date(a.date);
    });
  }, [hotelReviews, reviewSort]);

  if (!hotel) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16">
        <EmptyState
          title="Hotel not found"
          description="The property you are looking for may have moved or been removed."
          actionLabel="Browse All Hotels"
          onAction={() => (window.location.href = '/explore')}
        />
      </div>
    );
  }

  const saved = isFavourite(hotel.id);

  const handleToggleFav = () => {
    const added = toggleFavourite(hotel.id);
    showToast(
      added ? `${hotel.name} added to saved stays.` : `${hotel.name} removed from saved stays.`,
      added ? 'success' : 'info'
    );
  };

  const handleHelpful = (reviewId) => {
    const voted = toggleHelpfulVote(reviewId);
    showToast(voted ? 'Marked review as helpful!' : 'Removed helpful vote.', 'info');
  };

  const handleDeleteReview = (reviewId) => {
    deleteReview(reviewId);
    showToast('Your review was deleted.', 'info');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/explore"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1D39] transition hover:text-[#0D9488]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Explore Hotels
        </Link>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleToggleFav}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-bold transition ${
              saved
                ? 'border-rose-200 bg-rose-50 text-rose-600'
                : 'border-[#E7DFD3] bg-white text-[#0B1D39] hover:border-[#0D9488]'
            }`}
          >
            <Heart className={`h-4 w-4 ${saved ? 'fill-rose-500 text-rose-500' : ''}`} />
            {saved ? 'Saved in Wishlist' : 'Save Hotel'}
          </button>

          <button
            type="button"
            onClick={() => setReviewModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#0B1D39]"
          >
            <PenSquare className="h-4 w-4" />
            Write a Review
          </button>
        </div>
      </div>

      {/* Header Card + Image Gallery */}
      <div className="overflow-hidden rounded-3xl border border-[#E7DFD3] bg-white p-5 shadow-sm sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-[#0B1D39] px-3 py-1 text-xs font-bold text-white">
                {hotel.category}
              </span>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#0D9488]">
                <MapPin className="h-4 w-4" />
                {hotel.location}
              </span>
            </div>
            <h1 className="mt-2 font-display text-3xl font-bold text-[#0B1D39] sm:text-4xl">
              {hotel.name}
            </h1>
            <div className="mt-2.5 flex flex-wrap items-center gap-3">
              <RatingStars rating={hotel.rating} size="md" showValue />
              <span className="text-sm text-slate-500">
                ({hotel.reviewCount} verified {hotel.reviewCount === 1 ? 'review' : 'reviews'})
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-[#0D9488]">
                <ShieldCheck className="h-3.5 w-3.5" />
                SmartScore {hotel.smartScore.toFixed(1)} / 5.0
              </span>
            </div>
          </div>

          <div className="text-left sm:text-right">
            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
              Nightly Rate
            </span>
            <span className="text-3xl font-extrabold text-[#0B1D39]">${hotel.pricePerNight}</span>
            <span className="text-sm text-slate-500"> / night</span>
          </div>
        </div>

        {/* Gallery */}
        <div className="mt-6 grid grid-cols-1 gap-3 lg:grid-cols-12">
          <div className="relative h-72 overflow-hidden rounded-2xl sm:h-[420px] lg:col-span-9">
            <img
              src={hotel.images[activeImageIdx] || hotel.images[0]}
              alt={`${hotel.name} view ${activeImageIdx + 1}`}
              className="h-full w-full object-cover"
            />
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-xl bg-[#0B1D39]/85 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-[#0D9488]"
            >
              <Expand className="h-3.5 w-3.5" />
              Expand Photo
            </button>
          </div>

          <div className="grid grid-cols-4 gap-3 lg:col-span-3 lg:grid-cols-1">
            {hotel.images.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveImageIdx(idx)}
                className={`relative h-20 overflow-hidden rounded-xl border-2 transition lg:h-[96px] ${
                  activeImageIdx === idx
                    ? 'border-[#0D9488] ring-2 ring-[#0D9488]/30'
                    : 'border-transparent opacity-75 hover:opacity-100'
                }`}
              >
                <img
                  src={img}
                  alt={`${hotel.name} thumbnail ${idx + 1}`}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Overview, Amenities & Stay Estimator */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          {/* Description */}
          <div className="rounded-3xl border border-[#E7DFD3] bg-white p-6 shadow-sm sm:p-8">
            <h2 className="font-display text-2xl font-bold text-[#0B1D39]">About This Property</h2>
            <p className="mt-3 leading-relaxed text-slate-600">{hotel.description}</p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {hotel.highlights.map((hl) => (
                <div
                  key={hl}
                  className="flex items-start gap-2.5 rounded-2xl bg-[#FAF8F5] p-3.5 ring-1 ring-[#E7DFD3]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                  <span className="text-xs font-medium leading-snug text-[#0B1D39]">{hl}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Amenities & Facilities */}
          <div className="rounded-3xl border border-[#E7DFD3] bg-white p-6 shadow-sm sm:p-8">
            <h2 className="font-display text-2xl font-bold text-[#0B1D39]">
              Amenities &amp; Facilities
            </h2>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {hotel.amenities.map((amenity) => {
                const Icon = AMENITY_ICON_MAP[amenity] || Sparkles;
                return (
                  <div
                    key={amenity}
                    className="flex items-center gap-3 rounded-2xl border border-[#E7DFD3] bg-[#FAF8F5] px-4 py-3"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#0D9488] shadow-sm">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="text-xs font-bold text-[#0B1D39]">{amenity}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Sidebar: Stay Estimator + Location Card */}
        <div className="space-y-6 lg:col-span-4">
          <div className="rounded-3xl border border-[#E7DFD3] bg-white p-6 shadow-sm">
            <h3 className="text-base font-bold text-[#0B1D39]">Stay Cost Estimator</h3>
            <p className="mt-1 text-xs text-slate-500">
              Preview estimated stay pricing before planning your trip.
            </p>

            <div className="mt-4 rounded-2xl bg-[#FAF8F5] p-4 ring-1 ring-[#E7DFD3]">
              <div className="flex items-center justify-between text-xs font-semibold text-[#0B1D39]">
                <span>Number of Nights</span>
                <select
                  value={nights}
                  onChange={(e) => setNights(Number(e.target.value))}
                  className="rounded-lg border border-[#E7DFD3] bg-white px-2.5 py-1 font-bold"
                >
                  {[1, 2, 3, 4, 5, 7, 10].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'Night' : 'Nights'}
                    </option>
                  ))}
                </select>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-[#E7DFD3] pt-3 text-sm">
                <span className="text-slate-600">
                  ${hotel.pricePerNight} × {nights} nights
                </span>
                <span className="text-lg font-extrabold text-[#0B1D39]">
                  ${hotel.pricePerNight * nights}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setReviewModalOpen(true)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B1D39] py-3 text-sm font-bold text-white transition hover:bg-[#0D9488]"
            >
              <PenSquare className="h-4 w-4" />
              Rate &amp; Review This Stay
            </button>
          </div>

          {/* Location Section */}
          <div className="rounded-3xl border border-[#E7DFD3] bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#0B1D39]">Location &amp; Surroundings</h3>
              <Navigation className="h-4 w-4 text-[#0D9488]" />
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">{hotel.address}</p>

            <div className="mt-4 rounded-2xl bg-gradient-to-br from-[#0B1D39] to-[#132D54] p-4 text-white">
              <span className="text-[10px] font-bold uppercase tracking-wider text-teal-300">
                Geo Coordinates
              </span>
              <p className="mt-0.5 text-sm font-semibold">{hotel.coordinates}</p>
              <div className="mt-3 space-y-1.5 border-t border-white/10 pt-3">
                {hotel.nearbyLandmarks.map((lm) => (
                  <p key={lm} className="flex items-center gap-2 text-xs text-slate-200">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#14B8A6]" />
                    {lm}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SMART RATING ENGINE ANALYTICS */}
      <div className="mt-10">
        <RatingBreakdown analytics={hotel.analytics} hotelName={hotel.name} />
      </div>

      {/* GUEST REVIEWS SECTION */}
      <section className="mt-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#0B1D39] sm:text-3xl">
              Guest Reviews ({sortedReviews.length})
            </h2>
            <p className="text-sm text-slate-500">
              Authentic multi-category feedback stored persistently in your browser.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={reviewSort}
              onChange={(e) => setReviewSort(e.target.value)}
              className="rounded-xl border border-[#E7DFD3] bg-white px-3.5 py-2 text-xs font-bold text-[#0B1D39] focus:outline-none"
            >
              <option value="recent">Most Recent</option>
              <option value="helpful">Most Helpful</option>
              <option value="highest">Highest Rated</option>
            </select>

            <button
              type="button"
              onClick={() => setReviewModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0B1D39] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#0D9488]"
            >
              <PenSquare className="h-3.5 w-3.5" />
              Write a Review
            </button>
          </div>
        </div>

        {sortedReviews.length === 0 ? (
          <EmptyState
            title="No reviews yet for this property"
            description="Be the first traveler to score its cleanliness, service, location, facilities, and value."
            actionLabel="Write the First Review"
            onAction={() => setReviewModalOpen(true)}
          />
        ) : (
          <div className="space-y-4">
            {sortedReviews.map((review) => (
              <ReviewCard
                key={review.id}
                review={review}
                isHelpful={helpfulVotes.includes(review.id)}
                onToggleHelpful={handleHelpful}
                canDelete={currentUser && review.userId === currentUser.id}
                onDelete={handleDeleteReview}
              />
            ))}
          </div>
        )}
      </section>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute right-5 top-5 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25"
            aria-label="Close lightbox"
          >
            <X className="h-6 w-6" />
          </button>
          <img
            src={hotel.images[activeImageIdx] || hotel.images[0]}
            alt={hotel.name}
            className="max-h-[86vh] max-w-5xl rounded-2xl object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* Write Review Modal */}
      <WriteReviewModal
        isOpen={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        defaultHotelId={hotel.id}
      />
    </div>
  );
}
