import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Calendar, Users, Search } from 'lucide-react';

export default function SearchBar({
  initialDestination = '',
  initialCheckIn = '',
  initialCheckOut = '',
  initialGuests = 2,
  variant = 'hero',
  onSearch,
}) {
  const navigate = useNavigate();
  const [destination, setDestination] = useState(initialDestination);
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [guests, setGuests] = useState(initialGuests);

  const todayStr = new Date().toISOString().split('T')[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch({ destination: destination.trim(), checkIn, checkOut, guests });
      return;
    }

    const params = new URLSearchParams();
    if (destination.trim()) params.set('destination', destination.trim());
    if (checkIn) params.set('checkIn', checkIn);
    if (checkOut) params.set('checkOut', checkOut);
    if (guests) params.set('guests', String(guests));
    navigate(`/explore?${params.toString()}`);
  };

  const isHero = variant === 'hero';

  return (
    <form
      onSubmit={handleSubmit}
      className={`w-full rounded-2xl border bg-white p-3 shadow-2xl ${
        isHero
          ? 'border-white/30 shadow-[#061124]/30'
          : 'border-[#E7DFD3] shadow-sm'
      }`}
    >
      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-12 md:items-center">
        {/* Destination */}
        <div className="md:col-span-4">
          <label className="flex items-center gap-3 rounded-xl bg-[#FAF8F5] px-3.5 py-2.5 ring-1 ring-[#E7DFD3] focus-within:ring-2 focus-within:ring-[#0D9488]">
            <MapPin className="h-5 w-5 shrink-0 text-[#0D9488]" />
            <div className="w-full text-left">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Destination or Hotel
              </span>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Udaipur, Goa, Manali..."
                list="smartstay-destinations"
                className="w-full bg-transparent text-sm font-semibold text-[#0B1D39] placeholder:font-normal placeholder:text-slate-400 focus:outline-none"
              />
              <datalist id="smartstay-destinations">
                <option value="Udaipur" />
                <option value="Goa" />
                <option value="Bengaluru" />
                <option value="Manali" />
                <option value="Jaipur" />
                <option value="Mumbai" />
                <option value="Kochi" />
                <option value="New Delhi" />
              </datalist>
            </div>
          </label>
        </div>

        {/* Check-in */}
        <div className="md:col-span-3">
          <label className="flex items-center gap-2.5 rounded-xl bg-[#FAF8F5] px-3.5 py-2.5 ring-1 ring-[#E7DFD3] focus-within:ring-2 focus-within:ring-[#0D9488]">
            <Calendar className="h-4 w-4 shrink-0 text-[#0D9488]" />
            <div className="w-full text-left">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Check-in
              </span>
              <input
                type="date"
                min={todayStr}
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full bg-transparent text-sm font-semibold text-[#0B1D39] focus:outline-none"
              />
            </div>
          </label>
        </div>

        {/* Check-out */}
        <div className="md:col-span-3">
          <label className="flex items-center gap-2.5 rounded-xl bg-[#FAF8F5] px-3.5 py-2.5 ring-1 ring-[#E7DFD3] focus-within:ring-2 focus-within:ring-[#0D9488]">
            <Calendar className="h-4 w-4 shrink-0 text-[#0D9488]" />
            <div className="w-full text-left">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Check-out
              </span>
              <input
                type="date"
                min={checkIn || todayStr}
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full bg-transparent text-sm font-semibold text-[#0B1D39] focus:outline-none"
              />
            </div>
          </label>
        </div>

        {/* Guests & Submit */}
        <div className="flex items-center gap-2 md:col-span-2">
          <label className="flex flex-1 items-center gap-2 rounded-xl bg-[#FAF8F5] px-3 py-2.5 ring-1 ring-[#E7DFD3] focus-within:ring-2 focus-within:ring-[#0D9488]">
            <Users className="h-4 w-4 shrink-0 text-[#0D9488]" />
            <div className="w-full text-left">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Guests
              </span>
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full bg-transparent text-sm font-semibold text-[#0B1D39] focus:outline-none"
              >
                {[1, 2, 3, 4, 5, 6].map((num) => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? 'Guest' : 'Guests'}
                  </option>
                ))}
              </select>
            </div>
          </label>
        </div>
      </div>

      <div className="mt-2.5 flex justify-end md:mt-2.5">
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0B1D39] to-[#0D9488] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:opacity-95 md:w-auto"
        >
          <Search className="h-4 w-4" />
          Search Verified Stays
        </button>
      </div>
    </form>
  );
}
