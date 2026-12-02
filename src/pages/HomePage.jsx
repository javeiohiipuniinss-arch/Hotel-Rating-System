import { Link } from 'react-router-dom';
import {
  Sparkles,
  ShieldCheck,
  BarChart3,
  Award,
  ArrowRight,
  MapPin,
  Quote,
  CheckCircle2,
  Sliders,
} from 'lucide-react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  Tooltip,
} from 'recharts';
import SearchBar from '../components/SearchBar';
import HotelCard from '../components/HotelCard';
import RatingStars from '../components/RatingStars';
import AnimatedCounter from '../components/AnimatedCounter';
import { useHotels } from '../context/HotelContext';
import {
  HERO_IMAGE,
  POPULAR_DESTINATIONS,
  TESTIMONIALS,
} from '../data/hotelsData';
import { RATING_CATEGORIES } from '../utils/smartRating';

export default function HomePage() {
  const { hotels, reviews } = useHotels();

  const featuredHotels = hotels.filter((h) => h.featured).slice(0, 4);
  const topRatedHotels = [...hotels]
    .sort((a, b) => b.smartScore - a.smartScore)
    .slice(0, 3);

  const sampleRadarData = topRatedHotels[0]
    ? topRatedHotels[0].analytics.categoryScores.map((c) => ({
        category: c.label.replace(' for Money', ''),
        score: c.score,
        fullMark: 5,
      }))
    : [];

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#061124]">
        <img
          src={HERO_IMAGE}
          alt="Luxury coastal infinity pool hotel at twilight"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#061124]/80 via-[#0B1D39]/70 to-[#061124]/95" />

        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-500/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-teal-200 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#14B8A6]" />
              Smart Hotel Rating Engine &amp; Review Platform
            </span>

            <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Find Your Stay. <span className="text-[#14B8A6]">Trust Every Review.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              SmartStay moves beyond generic star averages. Our transparent Smart Rating Engine weighs cleanliness, staff service, location, facilities, and real value so every booking decision is grounded in clarity.
            </p>
          </div>

          {/* Interactive Search Bar */}
          <div className="mx-auto mt-10 max-w-5xl">
            <SearchBar variant="hero" />
          </div>

          {/* Trust Metrics Strip */}
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { label: 'Curated Properties', value: hotels.length, suffix: '+' },
              { label: 'Verified Guest Reviews', value: reviews.length, suffix: '+' },
              { label: 'Rating Dimensions', value: 5, suffix: '' },
              { label: 'Transparent Scoring', value: 100, suffix: '%' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-center backdrop-blur-md"
              >
                <div className="text-2xl font-extrabold text-white">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-0.5 text-xs font-medium text-slate-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR DESTINATIONS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">
              Curated Regions
            </span>
            <h2 className="mt-1.5 font-display text-3xl font-bold text-[#0B1D39] sm:text-4xl">
              Popular Destinations
            </h2>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0D9488] transition hover:text-[#0B1D39]"
          >
            View All Destinations
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {POPULAR_DESTINATIONS.map((dest) => (
            <Link
              key={dest.city}
              to={`/explore?destination=${encodeURIComponent(dest.city)}`}
              className="group relative h-72 overflow-hidden rounded-2xl shadow-md"
            >
              <img
                src={dest.image}
                alt={`${dest.city} luxury stays`}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061124]/90 via-[#061124]/30 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold backdrop-blur-sm">
                  <MapPin className="h-3 w-3 text-[#14B8A6]" />
                  {dest.staysCount} Verified Stays
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold">{dest.city}</h3>
                <p className="text-xs text-slate-200">{dest.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED HOTELS */}
      <section className="border-y border-[#E7DFD3] bg-[#F3EFE8]/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">
                Handpicked Collection
              </span>
              <h2 className="mt-1.5 font-display text-3xl font-bold text-[#0B1D39] sm:text-4xl">
                Featured Hotels
              </h2>
            </div>
            <Link
              to="/explore"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0B1D39] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0D9488]"
            >
              Explore All Hotels
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredHotels.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} />
            ))}
          </div>
        </div>
      </section>

      {/* HOW SMARTSTAY RATING ENGINE WORKS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-[#0B1D39] p-7 text-white shadow-2xl sm:p-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D9488]/20 px-3.5 py-1 text-xs font-bold text-[#14B8A6]">
                <BarChart3 className="h-3.5 w-3.5" />
                Transparent Rating Architecture
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
                How SmartStay’s Smart Rating Engine Works
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Our Smart Rating Engine analyzes multiple review categories to provide a more balanced hotel rating. Instead of relying on one vague star count, every guest review scores five core hospitality pillars with clear, auditable weights.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {RATING_CATEGORIES.map((cat) => (
                  <div
                    key={cat.key}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3"
                  >
                    <span className="flex items-center gap-2 text-sm font-semibold">
                      <CheckCircle2 className="h-4 w-4 text-[#14B8A6]" />
                      {cat.label}
                    </span>
                    <span className="rounded-lg bg-[#0D9488]/25 px-2.5 py-0.5 text-xs font-bold text-teal-200">
                      {Math.round(cat.weight * 100)}%
                    </span>
                  </div>
                ))}
                <div className="flex items-center justify-between rounded-xl border border-teal-400/25 bg-teal-500/10 px-4 py-3">
                  <span className="flex items-center gap-2 text-sm font-semibold text-teal-200">
                    <Sliders className="h-4 w-4" />
                    ML Sentiment Ready
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-teal-300">
                    Extensible
                  </span>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/reviews"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#14B8A6]"
                >
                  Explore Rating Analytics
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Read Methodology
                </Link>
              </div>
            </div>

            {/* Live Recharts Radar Preview */}
            <div className="rounded-2xl border border-white/10 bg-[#061124]/80 p-5 lg:col-span-5">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-teal-300">
                    Live Top-Stay Profile
                  </span>
                  <h3 className="text-lg font-bold text-white">
                    {topRatedHotels[0]?.name}
                  </h3>
                </div>
                <span className="rounded-xl bg-[#0D9488] px-3 py-1 text-sm font-extrabold text-white">
                  {topRatedHotels[0]?.smartScore.toFixed(1)}
                </span>
              </div>

              <div className="mt-2 h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={sampleRadarData}>
                    <PolarGrid stroke="rgba(255,255,255,0.16)" />
                    <PolarAngleAxis
                      dataKey="category"
                      tick={{ fill: '#CBD5E1', fontSize: 11, fontWeight: 600 }}
                    />
                    <Radar
                      name="Category Score"
                      dataKey="score"
                      stroke="#14B8A6"
                      fill="#0D9488"
                      fillOpacity={0.45}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0B1D39',
                        border: '1px solid rgba(255,255,255,0.15)',
                        borderRadius: '12px',
                        color: '#fff',
                        fontSize: '12px',
                      }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              <p className="text-center text-xs text-slate-400">
                Scores update dynamically whenever a new review is submitted.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TOP-RATED HOTELS */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#0D9488]">
              <Award className="h-4 w-4" />
              Highest SmartScore Rankings
            </span>
            <h2 className="mt-1.5 font-display text-3xl font-bold text-[#0B1D39] sm:text-4xl">
              Top-Rated Hotels
            </h2>
          </div>
          <Link
            to="/explore?sort=rating"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0D9488] hover:text-[#0B1D39]"
          >
            See Full Leaderboard
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {topRatedHotels.map((hotel, idx) => (
            <Link
              key={hotel.id}
              to={`/hotels/${hotel.id}`}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#E7DFD3] bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-[#0D9488] hover:shadow-xl"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={hotel.images[0]}
                  alt={hotel.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-[#0B1D39]/90 px-3 py-1 text-xs font-bold text-white">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#14B8A6]" />
                  #{idx + 1} SmartScore
                </div>
                <div className="absolute bottom-3 right-3 rounded-xl bg-white/95 px-3 py-1.5 text-center shadow-md">
                  <span className="block text-[10px] font-bold uppercase text-slate-500">
                    Score
                  </span>
                  <span className="text-lg font-extrabold text-[#0D9488]">
                    {hotel.smartScore.toFixed(1)}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-xs font-semibold text-[#0D9488]">{hotel.location}</p>
                  <h3 className="mt-1 text-lg font-bold text-[#0B1D39] group-hover:text-[#0D9488]">
                    {hotel.name}
                  </h3>
                  <div className="mt-2 flex items-center gap-2">
                    <RatingStars rating={hotel.rating} size="sm" showValue />
                    <span className="text-xs text-slate-500">({hotel.reviewCount} reviews)</span>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#F3EFE8] pt-3.5 text-sm">
                  <span className="font-bold text-[#0B1D39]">
                    ${hotel.pricePerNight}
                    <span className="font-normal text-slate-500"> / night</span>
                  </span>
                  <span className="font-semibold text-[#0D9488]">
                    {hotel.analytics.sentimentStats.positivePct}% Positive
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CUSTOMER TESTIMONIALS */}
      <section className="border-t border-[#E7DFD3] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">
              Traveler Voices
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#0B1D39] sm:text-4xl">
              Why Guests Trust SmartStay
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E7DFD3] bg-[#FAF8F5] p-6 shadow-sm"
              >
                <div>
                  <Quote className="h-7 w-7 text-[#0D9488]/40" />
                  <p className="mt-3 text-sm leading-relaxed text-[#0B1D39]">“{t.quote}”</p>
                </div>
                <div className="mt-6 flex items-center gap-3 border-t border-[#E7DFD3] pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0B1D39] text-xs font-bold text-white">
                    {t.avatar}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0B1D39]">{t.name}</h4>
                    <p className="text-xs text-slate-500">{t.stay}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
