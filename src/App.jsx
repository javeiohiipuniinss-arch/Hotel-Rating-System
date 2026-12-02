import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { HotelProvider } from './context/HotelContext';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import ExploreHotelsPage from './pages/ExploreHotelsPage';
import HotelDetailsPage from './pages/HotelDetailsPage';
import ReviewsPage from './pages/ReviewsPage';
import WriteReviewPage from './pages/WriteReviewPage';
import AboutPage from './pages/AboutPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <HotelProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<MainLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/explore" element={<ExploreHotelsPage />} />
                <Route path="/hotels/:id" element={<HotelDetailsPage />} />
                <Route path="/reviews" element={<ReviewsPage />} />
                <Route path="/write-review" element={<WriteReviewPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </HotelProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
