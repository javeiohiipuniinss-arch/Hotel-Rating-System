import { createContext, useContext, useState } from 'react';
import { storage } from '../utils/storage';

const AuthContext = createContext(null);

const SEED_USERS = [
  {
    id: 'user-demo-1',
    fullName: 'Aarav Mehta',
    email: 'aarav@smartstay.io',
    password: 'password123',
    location: 'Mumbai, India',
    bio: 'Design-conscious traveler exploring boutique heritage palaces and coastal resorts.',
    joinedDate: '2025-09-14',
  },
];

const sanitizeUser = (user) => {
  if (!user) return null;
  const { password: _omitted, ...safeUser } = user;
  return safeUser;
};

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => storage.getCurrentUser());

  /**
   * Mock login against localStorage users.
   * Separated cleanly so an Express/JWT auth endpoint can replace this later.
   */
  const login = (email, password) => {
    const users = storage.getUsers(SEED_USERS);
    const matched = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );

    if (!matched) {
      return { ok: false, error: 'Invalid email or password. Try aarav@smartstay.io / password123.' };
    }

    const safe = sanitizeUser(matched);
    storage.saveCurrentUser(safe);
    setCurrentUser(safe);
    return { ok: true, user: safe };
  };

  /**
   * Mock registration stored in localStorage.
   */
  const register = ({ fullName, email, password, location = 'New Delhi, India' }) => {
    const users = storage.getUsers(SEED_USERS);
    const exists = users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase());

    if (exists) {
      return { ok: false, error: 'An account with this email already exists.' };
    }

    const newUser = {
      id: `user-${Date.now()}`,
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      password,
      location,
      bio: 'Verified SmartStay reviewer exploring curated stays worldwide.',
      joinedDate: new Date().toISOString().slice(0, 10),
    };

    const updatedUsers = [...users, newUser];
    storage.saveUsers(updatedUsers);

    const safe = sanitizeUser(newUser);
    storage.saveCurrentUser(safe);
    setCurrentUser(safe);
    return { ok: true, user: safe };
  };

  const updateProfile = (updates) => {
    if (!currentUser) return { ok: false, error: 'Not signed in.' };

    const users = storage.getUsers(SEED_USERS);
    const updatedUsers = users.map((u) =>
      u.id === currentUser.id
        ? {
            ...u,
            fullName: updates.fullName?.trim() || u.fullName,
            location: updates.location?.trim() || u.location,
            bio: updates.bio?.trim() ?? u.bio,
          }
        : u
    );
    storage.saveUsers(updatedUsers);

    const updatedSafe = {
      ...currentUser,
      fullName: updates.fullName?.trim() || currentUser.fullName,
      location: updates.location?.trim() || currentUser.location,
      bio: updates.bio?.trim() ?? currentUser.bio,
    };
    storage.saveCurrentUser(updatedSafe);
    setCurrentUser(updatedSafe);
    return { ok: true, user: updatedSafe };
  };

  const logout = () => {
    storage.saveCurrentUser(null);
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthenticated: Boolean(currentUser),
        login,
        register,
        updateProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
