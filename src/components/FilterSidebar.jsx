import { SlidersHorizontal, RotateCcw, Star } from 'lucide-react';
import { ALL_AMENITIES, HOTEL_CATEGORIES } from '../data/hotelsData';

export default function FilterSidebar({
  maxPrice,
  onMaxPriceChange,
  minRating,
  onMinRatingChange,
  selectedCategories,
  onToggleCategory,
  selectedAmenities,
  onToggleAmenity,
  onReset,
  activeCount = 0,
}) {
  return (
    <aside className="rounded-2xl border border-[#E7DFD3] bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between border-b border-[#F3EFE8] pb-4">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-[#0D9488]" />
          <h2 className="text-base font-bold text-[#0B1D39]">Smart Filters</h2>
          {activeCount > 0 && (
            <span className="rounded-full bg-[#0D9488] px-2 py-0.5 text-[11px] font-bold text-white">
              {activeCount}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D9488] transition hover:text-[#0B1D39]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      {/* Price Range */}
      <div className="border-b border-[#F3EFE8] py-5">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Max Price / Night
          </h3>
          <span className="text-sm font-extrabold text-[#0B1D39]">${maxPrice}</span>
        </div>
        <input
          type="range"
          min={70}
          max={450}
          step={10}
          value={maxPrice}
          onChange={(e) => onMaxPriceChange(Number(e.target.value))}
          className="mt-3 w-full accent-[#0D9488]"
        />
        <div className="mt-1 flex justify-between text-[11px] font-medium text-slate-400">
          <span>$70</span>
          <span>$250</span>
          <span>$450</span>
        </div>
      </div>

      {/* Minimum Rating */}
      <div className="border-b border-[#F3EFE8] py-5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Minimum Rating
        </h3>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {[
            { label: 'Any Rating', value: 0 },
            { label: '3.5+ Stars', value: 3.5 },
            { label: '4.0+ Stars', value: 4.0 },
            { label: '4.5+ Stars', value: 4.5 },
          ].map((opt) => {
            const active = minRating === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onMinRatingChange(opt.value)}
                className={`flex items-center justify-center gap-1 rounded-xl px-2.5 py-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#0B1D39] text-white shadow-sm'
                    : 'bg-[#FAF8F5] text-[#0B1D39] ring-1 ring-[#E7DFD3] hover:bg-[#F3EFE8]'
                }`}
              >
                {opt.value > 0 && <Star className="h-3 w-3 fill-amber-400 text-amber-400" />}
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Hotel Category */}
      <div className="border-b border-[#F3EFE8] py-5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Hotel Category
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {HOTEL_CATEGORIES.map((category) => {
            const active = selectedCategories.includes(category);
            return (
              <button
                key={category}
                type="button"
                onClick={() => onToggleCategory(category)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#0D9488] text-white shadow-sm'
                    : 'bg-[#FAF8F5] text-[#0B1D39] ring-1 ring-[#E7DFD3] hover:bg-[#F3EFE8]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Amenities */}
      <div className="pt-5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Amenities
        </h3>
        <div className="mt-3 space-y-2.5">
          {ALL_AMENITIES.map((amenity) => {
            const checked = selectedAmenities.includes(amenity);
            return (
              <label
                key={amenity}
                className="flex cursor-pointer items-center justify-between rounded-xl px-2 py-1 text-sm transition hover:bg-[#FAF8F5]"
              >
                <span className="font-medium text-[#0B1D39]">{amenity}</span>
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggleAmenity(amenity)}
                  className="h-4 w-4 rounded border-[#CBD5E1] accent-[#0D9488]"
                />
              </label>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
