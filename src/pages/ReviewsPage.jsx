import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import { Sparkles, PenSquare, Filter } from 'lucide-react';
import ReviewCard from '../components/ReviewCard';
import EmptyState from '../components/EmptyState';
import { useHotels } from '../context/HotelContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function ReviewsPage() {
  const { hotels, reviews, helpfulVotes, toggleHelpfulVote, deleteReview } = useHotels();
  const { currentUser } = useAuth();
  const { showToast } = useToast();

  const [selectedHotelId, setSelectedHotelId] = useState('all');
  const [minStars, setMinStars] = useState(0);

  const hotelNameMap = useMemo(() => {
    const map = {};
    hotels.forEach((h) => {
      map[h.id] = h.name;
    });
    return map;
  }, [hotels]);

  const chartData = useMemo(() => {
    return hotels.map((h) => ({
      name: h.name.split(' ').slice(0, 2).join(' '),
      SmartScore: h.smartScore,
      Overall: h.rating,
    }));
  }, [hotels]);

  const filteredReviews = useMemo(() => {
    return [...reviews]
      .filter((r) => (selectedHotelId === 'all' ? true : r.hotelId === selectedHotelId))
      .filter((r) => r.overall >= minStars)
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [reviews, selectedHotelId, minStars]);

  const handleHelpful = (reviewId) => {
    const voted = toggleHelpfulVote(reviewId);
    showToast(voted ? 'Marked review as helpful!' : 'Helpful vote removed.', 'info');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[#0B1D39] px-6 py-8 text-white shadow-lg sm:px-10">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#14B8A6]">
            <Sparkles className="h-3.5 w-3.5" />
            Smart Rating Engine Insights
          </span>
          <h1 className="mt-1.5 font-display text-3xl font-bold sm:text-4xl">
            Community Reviews &amp; SmartScores
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-300">
            Compare weighted SmartScores across properties and explore transparent traveler feedback.
          </p>
        </div>

        <Link
          to="/write-review"
          className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#14B8A6]"
        >
          <PenSquare className="h-4 w-4" />
          Write a Review
        </Link>
      </div>

      {/* Platform Comparison Chart */}
      <div className="mt-8 rounded-3xl border border-[#E7DFD3] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#0B1D39]">
              SmartScore vs. Overall Rating Across Properties
            </h2>
            <p className="text-xs text-slate-500">
              Our Smart Rating Engine analyzes multiple review categories to provide a more balanced hotel rating.
            </p>
          </div>
          <span className="rounded-full bg-[#FAF8F5] px-3 py-1 text-xs font-bold text-[#0D9488] ring-1 ring-[#E7DFD3]">
            Live Updates Enabled
          </span>
        </div>

        <div className="mt-6 h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 16, left: -16, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3EFE8" />
              <XAxis
                dataKey="name"
                tick={{ fill: '#0B1D39', fontSize: 12, fontWeight: 600 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[0, 5]}
                tick={{ fill: '#64748B', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: '12px',
                  border: '1px solid #E7DFD3',
                  fontSize: '12px',
                }}
              />
              <Bar dataKey="SmartScore" fill="#0D9488" radius={[6, 6, 0, 0]} />
              <Bar dataKey="Overall" fill="#0B1D39" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E7DFD3] bg-white px-5 py-4 shadow-sm">
        <div className="flex items-center gap-2 text-sm font-bold text-[#0B1D39]">
          <Filter className="h-4 w-4 text-[#0D9488]" />
          Filter Feed ({filteredReviews.length} reviews)
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={selectedHotelId}
            onChange={(e) => setSelectedHotelId(e.target.value)}
            className="rounded-xl border border-[#E7DFD3] bg-[#FAF8F5] px-3.5 py-2 text-xs font-semibold text-[#0B1D39] focus:outline-none"
          >
            <option value="all">All Hotels</option>
            {hotels.map((h) => (
              <option key={h.id} value={h.id}>
                {h.name}
              </option>
            ))}
          </select>

          <select
            value={minStars}
            onChange={(e) => setMinStars(Number(e.target.value))}
            className="rounded-xl border border-[#E7DFD3] bg-[#FAF8F5] px-3.5 py-2 text-xs font-semibold text-[#0B1D39] focus:outline-none"
          >
            <option value={0}>All Ratings</option>
            <option value={5}>5 Stars Only</option>
            <option value={4}>4+ Stars</option>
            <option value={3}>3+ Stars</option>
          </select>
        </div>
      </div>

      {/* Reviews Grid */}
      <div className="mt-6 space-y-4">
        {filteredReviews.length === 0 ? (
          <EmptyState
            title="No reviews match this filter"
            description="Try selecting All Hotels or lowering the minimum star filter."
            actionLabel="Reset Review Filters"
            onAction={() => {
              setSelectedHotelId('all');
              setMinStars(0);
            }}
          />
        ) : (
          filteredReviews.map((review) => (
            <ReviewCard
              key={review.id}
              review={review}
              hotelName={hotelNameMap[review.hotelId]}
              isHelpful={helpfulVotes.includes(review.id)}
              onToggleHelpful={handleHelpful}
              canDelete={currentUser && review.userId === currentUser.id}
              onDelete={(id) => {
                deleteReview(id);
                showToast('Review deleted.', 'info');
              }}
            />
          ))
        )}
      </div>
    </div>
  );
}
