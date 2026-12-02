/**
 * LocalStorage Persistence Layer (Backend-Ready Abstraction)
 * ----------------------------------------------------------
 * Centralizes all client-side persistence so that replacing these methods
 * with async Express + MongoDB API calls later requires minimal refactoring.
 */

const KEYS = {
  REVIEWS: 'smartstay_reviews_v1',
  HELPFUL_VOTES: 'smartstay_helpful_votes_v1',
  FAVOURITES: 'smartstay_favourites_v1',
  USERS: 'smartstay_users_v1',
  CURRENT_USER: 'smartstay_current_user_v1',
};

const safeParse = (raw, fallback) => {
  try {
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export const storage = {
  // --- Reviews ---
  getReviews(seedReviews = []) {
    const raw = localStorage.getItem(KEYS.REVIEWS);
    if (!raw) {
      localStorage.setItem(KEYS.REVIEWS, JSON.stringify(seedReviews));
      return seedReviews;
    }
    return safeParse(raw, seedReviews);
  },

  saveReviews(reviews) {
    localStorage.setItem(KEYS.REVIEWS, JSON.stringify(reviews));
  },

  // --- Helpful Votes (tracks which review IDs the current browser/user voted helpful) ---
  getHelpfulVotes() {
    return safeParse(localStorage.getItem(KEYS.HELPFUL_VOTES), []);
  },

  saveHelpfulVotes(voteIds) {
    localStorage.setItem(KEYS.HELPFUL_VOTES, JSON.stringify(voteIds));
  },

  // --- Favourite Hotels ---
  getFavourites() {
    return safeParse(localStorage.getItem(KEYS.FAVOURITES), ['hotel-1', 'hotel-3']);
  },

  saveFavourites(hotelIds) {
    localStorage.setItem(KEYS.FAVOURITES, JSON.stringify(hotelIds));
  },

  // --- Mock Auth (Users & Session) ---
  getUsers(seedUsers = []) {
    const raw = localStorage.getItem(KEYS.USERS);
    if (!raw) {
      localStorage.setItem(KEYS.USERS, JSON.stringify(seedUsers));
      return seedUsers;
    }
    return safeParse(raw, seedUsers);
  },

  saveUsers(users) {
    localStorage.setItem(KEYS.USERS, JSON.stringify(users));
  },

  getCurrentUser() {
    return safeParse(localStorage.getItem(KEYS.CURRENT_USER), null);
  },

  saveCurrentUser(user) {
    if (!user) {
      localStorage.removeItem(KEYS.CURRENT_USER);
    } else {
      localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(user));
    }
  },
};
