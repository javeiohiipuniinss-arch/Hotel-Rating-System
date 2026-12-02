import { Link } from 'react-router-dom';
import {
  Heart,
  MapPin,
  Wifi,
  Waves,
  Utensils,
  Car,
  Dumbbell,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import RatingStars from './RatingStars';
import { useHotels } from '../context/HotelContext';
import { useToast } from '../context/ToastContext';

const AMENITY_ICONS = {
  'Wi-Fi': Wifi,
  Pool: Waves,
  Restaurant: Utensils,
  Parking: Car,
  Gym: Dumbbell,
  Spa: Sparkles,
};

export default function HotelCard({ hotel, view = 'grid' }) {
  const { isFavourite, toggleFavourite } = useHotels();
  const { showToast } = useToast();
  const saved = isFavourite(hotel.id);

  const handleFavouriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleFavourite(hotel.id);
    showToast(
      added
        ? `${hotel.name} saved to your favourites.`
        : `${hotel.name} removed from favourites.`,
      added ? 'success' : 'info'
    );
  };

  if (view === 'list') {
    return (
      <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E7DFD3] bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0D9488]/50 hover:shadow-xl sm:flex-row">
        <Link
          to={`/hotels/${hotel.id}`}
          className="relative h-56 w-full shrink-0 overflow-hidden sm:h-auto sm:w-72"
        >
          <img
            src={hotel.images[0]}
            alt={hotel.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-[#0B1D39]/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
            {hotel.category}
          </div>
          <button
            type="button"
            onClick={handleFavouriteClick}
            aria-label={saved ? 'Remove from favourites' : 'Save to favourites'}
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#0B1D39] shadow-md backdrop-blur-sm transition hover:scale-110"
          >
            <Heart
              className={`h-4 w-4 transition ${
                saved ? 'fill-rose-500 text-rose-500' : 'text-[#0B1D39]'
              }`}
            />
          </button>
        </Link>

        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="flex items-center gap-1 text-xs font-semibold text-[#0D9488]">
                  <MapPin className="h-3.5 w-3.5" />
                  {hotel.location}
                </p>
                <Link to={`/hotels/${hotel.id}`}>
                  <h3 className="mt-1 text-xl font-bold text-[#0B1D39] transition group-hover:text-[#0D9488]">
                    {hotel.name}
                  </h3>
                </Link>
              </div>

              <div className="flex items-center gap-2 rounded-xl bg-[#FAF8F5] px-3 py-1.5 ring-1 ring-[#E7DFD3]">
                <ShieldCheck className="h-4 w-4 text-[#0D9488]" />
                <div className="text-right leading-tight">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    SmartScore
                  </span>
                  <span className="text-sm font-extrabold text-[#0B1D39]">
                    {hotel.smartScore.toFixed(1)} / 5
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-2.5 flex items-center gap-2.5">
              <RatingStars rating={hotel.rating} size="sm" showValue />
              <span className="text-xs font-medium text-slate-500">
                ({hotel.reviewCount} {hotel.reviewCount === 1 ? 'review' : 'reviews'})
              </span>
            </div>

            <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-600">
              {hotel.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {hotel.amenities.slice(0, 5).map((amenity) => {
                const Icon = AMENITY_ICONS[amenity] || Sparkles;
                return (
                  <span
                    key={amenity}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#FAF8F5] px-2.5 py-1 text-xs font-medium text-[#0B1D39] ring-1 ring-[#E7DFD3]"
                  >
                    <Icon className="h-3.5 w-3.5 text-[#0D9488]" />
                    {amenity}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#F3EFE8] pt-4">
            <div>
              <span className="text-2xl font-extrabold text-[#0B1D39]">
                ${hotel.pricePerNight}
              </span>
              <span className="text-xs font-medium text-slate-500"> / night</span>
            </div>

            <Link
              to={`/hotels/${hotel.id}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0B1D39] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0D9488]"
            >
              Inspect Stay &amp; Ratings
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  // Grid View Card
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E7DFD3] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0D9488]/50 hover:shadow-xl">
      <Link to={`/hotels/${hotel.id}`} className="relative h-56 overflow-hidden">
        <img
          src={hotel.images[0]}
          alt={hotel.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#061124]/65 to-transparent" />
        <span className="absolute left-3.5 top-3.5 rounded-full bg-[#0B1D39]/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
          {hotel.category}
        </span>

        <button
          type="button"
          onClick={handleFavouriteClick}
          aria-label={saved ? 'Remove from favourites' : 'Save to favourites'}
          className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#0B1D39] shadow-md backdrop-blur-sm transition hover:scale-110"
        >
          <Heart
            className={`h-4 w-4 transition ${
              saved ? 'fill-rose-500 text-rose-500' : 'text-[#0B1D39]'
            }`}
          />
        </button>

        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white">
          <span className="flex items-center gap-1 text-xs font-semibold drop-shadow">
            <MapPin className="h-3.5 w-3.5 text-[#14B8A6]" />
            {hotel.location}
          </span>
          <span className="inline-flex items-center gap-1 rounded-lg bg-[#0D9488] px-2.5 py-0.5 text-xs font-bold shadow">
            SmartScore {hotel.smartScore.toFixed(1)}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <Link to={`/hotels/${hotel.id}`}>
            <h3 className="text-lg font-bold text-[#0B1D39] transition group-hover:text-[#0D9488]">
              {hotel.name}
            </h3>
          </Link>

          <div className="mt-2 flex items-center justify-between">
            <RatingStars rating={hotel.rating} size="sm" showValue />
            <span className="text-xs font-medium text-slate-500">
              {hotel.reviewCount} {hotel.reviewCount === 1 ? 'review' : 'reviews'}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {hotel.amenities.slice(0, 4).map((amenity) => {
              const Icon = AMENITY_ICONS[amenity] || Sparkles;
              return (
                <span
                  key={amenity}
                  className="inline-flex items-center gap-1 rounded-md bg-[#FAF8F5] px-2 py-1 text-[11px] font-medium text-slate-700 ring-1 ring-[#E7DFD3]"
                >
                  <Icon className="h-3 w-3 text-[#0D9488]" />
                  {amenity}
                </span>
              );
            })}
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#F3EFE8] pt-4">
          <div>
            <span className="text-xl font-extrabold text-[#0B1D39]">${hotel.pricePerNight}</span>
            <span className="text-xs text-slate-500"> / night</span>
          </div>
          <Link
            to={`/hotels/${hotel.id}`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1D39] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#0D9488]"
          >
            View Details
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
