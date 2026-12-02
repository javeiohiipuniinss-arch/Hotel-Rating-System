import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function MainLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-[#0B1D39]">
      <Navbar />
      <main className="flex-1 animate-fade-up" key={pathname}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
