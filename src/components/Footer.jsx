import { Link } from 'react-router-dom';
import { Sparkles, ShieldCheck, Mail, MapPin, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-[#132D54] bg-[#061124] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0D9488] to-[#14B8A6] text-white">
                <Sparkles className="h-5 w-5" />
              </div>
              <span className="font-display text-2xl font-bold text-white">
                Smart<span className="text-[#14B8A6]">Stay</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              A transparent, multi-category hotel rating engine and verified traveler review platform built for discerning guests.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-teal-300">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              Weighted SmartScore Analytics
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Platform</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="transition hover:text-[#14B8A6]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/explore" className="transition hover:text-[#14B8A6]">
                  Explore Hotels
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="transition hover:text-[#14B8A6]">
                  Smart Rating &amp; Reviews
                </Link>
              </li>
              <li>
                <Link to="/write-review" className="transition hover:text-[#14B8A6]">
                  Write a Review
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-[#14B8A6]">
                  About SmartStay
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Destinations */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Popular Destinations
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {['Udaipur', 'Goa', 'Manali', 'Bengaluru', 'Mumbai'].map((city) => (
                <li key={city}>
                  <Link
                    to={`/explore?destination=${encodeURIComponent(city)}`}
                    className="inline-flex items-center gap-1 transition hover:text-[#14B8A6]"
                  >
                    {city} Luxury Stays
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Academic / Contact Info */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Platform Architecture
            </h4>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Crafted as an MCA Full-Stack frontend showcase using React, Vite, Tailwind CSS, Recharts, and modular localStorage persistence ready for MongoDB &amp; Express APIs.
            </p>
            <div className="mt-4 space-y-2 text-xs text-slate-400">
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#14B8A6]" />
                Curated Hospitality Network
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#14B8A6]" />
                concierge@smartstay.io
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} SmartStay — Smart Hotel Rating &amp; Review Platform.</p>
          <div className="flex items-center gap-5">
            <Link to="/about" className="hover:text-slate-300">
              Methodology
            </Link>
            <Link to="/dashboard" className="hover:text-slate-300">
              Member Dashboard
            </Link>
            <Link to="/login" className="hover:text-slate-300">
              Account Access
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
