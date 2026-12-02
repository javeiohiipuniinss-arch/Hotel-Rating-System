import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Edit3,
  Check,
  X,
  PenSquare,
  Heart,
  MessageSquareQuote,
  LogIn,
  Calendar,
} from 'lucide-react';
import DashboardStats from '../components/DashboardStats';
import HotelCard from '../components/HotelCard';
import ReviewCard from '../components/ReviewCard';
import EmptyState from '../components/EmptyState';
import { useAuth } from '../context/AuthContext';
import { useHotels } from '../context/HotelContext';
import { useToast } from '../context/ToastContext';

export default function DashboardPage() {
  const { currentUser, isAuthenticated, updateProfile, login } = useAuth();
  const { hotels, reviews, favourites, helpfulVotes, toggleHelpfulVote, deleteReview } =
    useHotels();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [editingProfile, setEditingProfile] = useState(false);
  const [fullName, setFullName] = useState(currentUser?.fullName || '');
  const [location, setLocation] = useState(currentUser?.location || '');
  const [bio, setBio] = useState(currentUser?.bio || '');

  const hotelNameMap = useMemo(() => {
    const map = {};
    hotels.forEach((h) => {
      map[h.id] = h.name;
    });
    return map;
  }, [hotels]);

  const savedHotels = useMemo(
    () => hotels.filter((h) => favourites.includes(h.id)),
    [hotels, favourites]
  );

  const userReviews = useMemo(() => {
    if (!currentUser) return [];
    return reviews
      .filter((r) => r.userId === currentUser.id)
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [reviews, currentUser]);

  const avgRatingGiven = useMemo(() => {
    if (userReviews.length === 0) return 0;
    const sum = userReviews.reduce((acc, r) => acc + Number(r.overall || 0), 0);
    return sum / userReviews.length;
  }, [userReviews]);

  const helpfulEarned = useMemo(
    () => userReviews.reduce((acc, r) => acc + Number(r.helpfulCount || 0), 0),
    [userReviews]
  );

  const handleOpenEdit = () => {
    setFullName(currentUser.fullName || '');
    setLocation(currentUser.location || '');
    setBio(currentUser.bio || '');
    setEditingProfile(true);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      showToast('Name must be at least 2 characters.', 'error');
      return;
    }
    updateProfile({ fullName, location, bio });
    setEditingProfile(false);
    showToast('Profile updated successfully!', 'success');
  };

  const handleQuickDemoSignIn = () => {
    const res = login('aarav@smartstay.io', 'password123');
    if (res.ok) {
      showToast(`Signed in as ${res.user.fullName}`, 'success');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <div className="rounded-3xl border border-[#E7DFD3] bg-white p-8 text-center shadow-lg sm:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FAF8F5] text-[#0D9488] ring-1 ring-[#E7DFD3]">
            <LogIn className="h-8 w-8" />
          </div>
          <h1 className="mt-5 font-display text-3xl font-bold text-[#0B1D39]">
            Sign In to Access Your Dashboard
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
            View your submitted reviews, average rating stats, and saved hotels wishlist. You currently have{' '}
            <span className="font-bold text-[#0D9488]">{savedHotels.length}</span> saved hotels on this device.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/login"
              className="rounded-xl bg-[#0B1D39] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#0D9488]"
            >
              Go to Login
            </Link>
            <button
              type="button"
              onClick={handleQuickDemoSignIn}
              className="rounded-xl border border-[#0D9488] bg-teal-50 px-6 py-3 text-sm font-bold text-[#0D9488] transition hover:bg-[#0D9488] hover:text-white"
            >
              One-Click Demo Sign In
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* User Profile Banner */}
      <div className="rounded-3xl bg-[#0B1D39] p-6 text-white shadow-xl sm:p-9">
        {!editingProfile ? (
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="flex flex-wrap items-center gap-5">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0D9488] to-[#14B8A6] text-2xl font-extrabold text-white shadow-lg">
                {currentUser.fullName?.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <h1 className="font-display text-3xl font-bold">{currentUser.fullName}</h1>
                <p className="text-sm text-teal-300">{currentUser.email}</p>
                <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#14B8A6]" />
                    {currentUser.location || 'India'}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-[#14B8A6]" />
                    Member since {currentUser.joinedDate || '2026'}
                  </span>
                </div>
                {currentUser.bio && (
                  <p className="mt-2.5 max-w-xl text-sm text-slate-200">{currentUser.bio}</p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleOpenEdit}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/20"
              >
                <Edit3 className="h-4 w-4" />
                Edit Profile
              </button>
              <Link
                to="/write-review"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#14B8A6]"
              >
                <PenSquare className="h-4 w-4" />
                Write Review
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold">Edit Profile</h2>
              <button
                type="button"
                onClick={() => setEditingProfile(false)}
                className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold uppercase text-teal-300">
                  Full Name
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="mt-1 w-full rounded-xl bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#14B8A6]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-teal-300">
                  Location
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="mt-1 w-full rounded-xl bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#14B8A6]"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-teal-300">Bio</label>
              <textarea
                rows={2}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="mt-1 w-full rounded-xl bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#14B8A6]"
              />
            </div>
            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setEditingProfile(false)}
                className="rounded-xl border border-white/20 px-4 py-2 text-xs font-bold text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D9488] px-5 py-2 text-xs font-bold text-white hover:bg-[#14B8A6]"
              >
                <Check className="h-4 w-4" />
                Save Changes
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Dashboard Stats */}
      <div className="mt-8">
        <DashboardStats
          totalReviews={userReviews.length}
          averageRating={avgRatingGiven}
          savedCount={savedHotels.length}
          helpfulVotes={helpfulEarned}
        />
      </div>

      {/* Saved / Favourite Hotels */}
      <section className="mt-10">
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Heart className="h-5 w-5 text-rose-500" />
            <h2 className="font-display text-2xl font-bold text-[#0B1D39]">
              Saved &amp; Favourite Hotels ({savedHotels.length})
            </h2>
          </div>
          <Link to="/explore" className="text-sm font-bold text-[#0D9488] hover:underline">
            Explore More
          </Link>
        </div>

        {savedHotels.length === 0 ? (
          <EmptyState
            icon={Heart}
            title="No saved hotels yet"
            description="Tap the heart icon on any hotel card to build your personal luxury shortlist."
            actionLabel="Discover Stays"
            onAction={() => navigate('/explore')}
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {savedHotels.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} />
            ))}
          </div>
        )}
      </section>

      {/* User's Recent Reviews */}
      <section className="mt-12">
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <MessageSquareQuote className="h-5 w-5 text-[#0D9488]" />
            <h2 className="font-display text-2xl font-bold text-[#0B1D39]">
              Your Recent Reviews ({userReviews.length})
            </h2>
          </div>
          <Link
            to="/write-review"
            className="text-sm font-bold text-[#0D9488] hover:underline"
          >
            + Add New Review
          </Link>
        </div>

        {userReviews.length === 0 ? (
          <EmptyState
            icon={MessageSquareQuote}
            title="You haven’t submitted a review yet"
            description="Share your experience across our five SmartScore categories to help fellow travelers."
            actionLabel="Write Your First Review"
            onAction={() => navigate('/write-review')}
          />
        ) : (
          <div className="space-y-4">
            {userReviews.map((review) => (
              <ReviewCard
                key={review.id}
                review={review}
                hotelName={hotelNameMap[review.hotelId]}
                isHelpful={helpfulVotes.includes(review.id)}
                onToggleHelpful={(id) => {
                  toggleHelpfulVote(id);
                }}
                canDelete
                onDelete={(id) => {
                  deleteReview(id);
                  showToast('Review deleted from your history.', 'info');
                }}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
