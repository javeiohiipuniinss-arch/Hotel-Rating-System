import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { HOTELS_DATA } from '../data/hotelsData';
import { REVIEWS_SEED } from '../data/reviewsSeed';
import { calculateHotelAnalytics } from '../utils/smartRating';
import { storage } from '../utils/storage';

const HotelContext = createContext(null);

export function HotelProvider({ children }) {
  const [reviews, setReviews] = useState(() => storage.getReviews(REVIEWS_SEED));
  const [helpfulVotes, setHelpfulVotes] = useState(() => storage.getHelpfulVotes());
  const [favourites, setFavourites] = useState(() => storage.getFavourites());

  // Enrich every hotel dynamically from current reviews using the Smart Rating Engine
  const hotels = useMemo(() => {
    return HOTELS_DATA.map((hotel) => {
      const hotelReviews = reviews.filter((r) => r.hotelId === hotel.id);
      const analytics = calculateHotelAnalytics(hotelReviews);
      return {
        ...hotel,
        analytics,
        rating: analytics.overallRating,
        smartScore: analytics.smartScore,
        smartIndex: analytics.smartIndex,
        reviewCount: analytics.totalReviews,
      };
    });
  }, [reviews]);

  const getHotelById = useCallback(
    (id) => hotels.find((h) => h.id === id) || null,
    [hotels]
  );

  const getReviewsForHotel = useCallback(
    (hotelId) =>
      reviews
        .filter((r) => r.hotelId === hotelId)
        .sort((a, b) => new Date(b.date) - new Date(a.date)),
    [reviews]
  );

  const addReview = useCallback((newReviewPayload) => {
    const newReview = {
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      helpfulCount: 0,
      ...newReviewPayload,
    };

    setReviews((prev) => {
      const next = [newReview, ...prev];
      storage.saveReviews(next);
      return next;
    });

    return newReview;
  }, []);

  const deleteReview = useCallback((reviewId) => {
    setReviews((prev) => {
      const next = prev.filter((r) => r.id !== reviewId);
      storage.saveReviews(next);
      return next;
    });
  }, []);

  const toggleHelpfulVote = useCallback(
    (reviewId) => {
      const alreadyVoted = helpfulVotes.includes(reviewId);
      const nextVotes = alreadyVoted
        ? helpfulVotes.filter((id) => id !== reviewId)
        : [...helpfulVotes, reviewId];

      setHelpfulVotes(nextVotes);
      storage.saveHelpfulVotes(nextVotes);

      setReviews((prev) => {
        const next = prev.map((r) =>
          r.id === reviewId
            ? {
                ...r,
                helpfulCount: Math.max(0, (r.helpfulCount || 0) + (alreadyVoted ? -1 : 1)),
              }
            : r
        );
        storage.saveReviews(next);
        return next;
      });

      return !alreadyVoted;
    },
    [helpfulVotes]
  );

  const toggleFavourite = useCallback(
    (hotelId) => {
      let added = false;
      setFavourites((prev) => {
        const exists = prev.includes(hotelId);
        added = !exists;
        const next = exists ? prev.filter((id) => id !== hotelId) : [...prev, hotelId];
        storage.saveFavourites(next);
        return next;
      });
      return added;
    },
    []
  );

  const isFavourite = useCallback(
    (hotelId) => favourites.includes(hotelId),
    [favourites]
  );

  return (
    <HotelContext.Provider
      value={{
        hotels,
        reviews,
        helpfulVotes,
        favourites,
        getHotelById,
        getReviewsForHotel,
        addReview,
        deleteReview,
        toggleHelpfulVote,
        toggleFavourite,
        isFavourite,
      }}
    >
      {children}
    </HotelContext.Provider>
  );
}

export function useHotels() {
  const ctx = useContext(HotelContext);
  if (!ctx) throw new Error('useHotels must be used within HotelProvider');
  return ctx;
}
