import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  LayoutGrid,
  List,
  SlidersHorizontal,
  X,
  ArrowUpDown,
} from 'lucide-react';
import HotelCard from '../components/HotelCard';
import FilterSidebar from '../components/FilterSidebar';
import SkeletonCard from '../components/SkeletonCard';
import EmptyState from '../components/EmptyState';
import { useHotels } from '../context/HotelContext';

export default function ExploreHotelsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { hotels } = useHotels();

  const initialDest = searchParams.get('destination') || '';
  const initialSort = searchParams.get('sort') || 'rating';

  const [searchQuery, setSearchQuery] = useState(initialDest);
  const [maxPrice, setMaxPrice] = useState(450);
  const [minRating, setMinRating] = useState(0);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [sortBy, setSortBy] = useState(initialSort);
  const [viewMode, setViewMode] = useState('grid');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Sync URL destination query param if user clicks destination link while on Explore
  useEffect(() => {
    const destParam = searchParams.get('destination') || '';
    const sortParam = searchParams.get('sort');
    setSearchQuery(destParam);
    if (sortParam) setSortBy(sortParam);
  }, [searchParams]);

  // Brief shimmer skeleton feedback when filtering/searching
  const triggerBriefSkeleton = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 220);
  };

  const handleToggleCategory = (category) => {
    triggerBriefSkeleton();
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    );
  };

  const handleToggleAmenity = (amenity) => {
    triggerBriefSkeleton();
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]
    );
  };

  const handleResetFilters = () => {
    triggerBriefSkeleton();
    setSearchQuery('');
    setMaxPrice(450);
    setMinRating(0);
    setSelectedCategories([]);
    setSelectedAmenities([]);
    setSortBy('rating');
    setSearchParams({});
  };

  const activeFilterCount =
    (searchQuery.trim() ? 1 : 0) +
    (maxPrice < 450 ? 1 : 0) +
    (minRating > 0 ? 1 : 0) +
    selectedCategories.length +
    selectedAmenities.length;

  const filteredHotels = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matched = hotels.filter((hotel) => {
      const matchesSearch =
        !q ||
        hotel.name.toLowerCase().includes(q) ||
        hotel.city.toLowerCase().includes(q) ||
        hotel.location.toLowerCase().includes(q) ||
        hotel.category.toLowerCase().includes(q);

      const matchesPrice = hotel.pricePerNight <= maxPrice;
      const matchesRating = hotel.rating >= minRating;
      const matchesCategory =
        selectedCategories.length === 0 || selectedCategories.includes(hotel.category);
      const matchesAmenities =
        selectedAmenities.length === 0 ||
        selectedAmenities.every((am) => hotel.amenities.includes(am));

      return (
        matchesSearch &&
        matchesPrice &&
        matchesRating &&
        matchesCategory &&
        matchesAmenities
      );
    });

    return [...matched].sort((a, b) => {
      if (sortBy === 'price') return a.pricePerNight - b.pricePerNight;
      if (sortBy === 'reviews') return b.reviewCount - a.reviewCount;
      // 'rating' -> sort by SmartScore & rating
      return b.smartScore - a.smartScore || b.rating - a.rating;
    });
  }, [
    hotels,
    searchQuery,
    maxPrice,
    minRating,
    selectedCategories,
    selectedAmenities,
    sortBy,
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Page Header & Search */}
      <div className="rounded-3xl bg-[#0B1D39] px-6 py-8 text-white shadow-lg sm:px-10">
        <span className="text-xs font-bold uppercase tracking-widest text-[#14B8A6]">
          Discover &amp; Compare
        </span>
        <h1 className="mt-1.5 font-display text-3xl font-bold sm:text-4xl">
          Explore Verified Hotels
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-slate-300">
          Filter properties by category, amenities, nightly budget, and verified SmartScore ratings.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by city, hotel name, or category (e.g., Udaipur, Resort)..."
              className="w-full rounded-xl bg-white py-3 pl-11 pr-10 text-sm font-medium text-[#0B1D39] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#14B8A6]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-[#0B1D39]"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-5 py-3 text-sm font-bold text-white lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Desktop Sidebar */}
        <div className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-24">
            <FilterSidebar
              maxPrice={maxPrice}
              onMaxPriceChange={(v) => {
                triggerBriefSkeleton();
                setMaxPrice(v);
              }}
              minRating={minRating}
              onMinRatingChange={(v) => {
                triggerBriefSkeleton();
                setMinRating(v);
              }}
              selectedCategories={selectedCategories}
              onToggleCategory={handleToggleCategory}
              selectedAmenities={selectedAmenities}
              onToggleAmenity={handleToggleAmenity}
              onReset={handleResetFilters}
              activeCount={activeFilterCount}
            />
          </div>
        </div>

        {/* Results Column */}
        <div className="lg:col-span-9">
          {/* Toolbar */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E7DFD3] bg-white px-5 py-3.5 shadow-sm">
            <p className="text-sm font-semibold text-[#0B1D39]">
              Showing <span className="font-extrabold text-[#0D9488]">{filteredHotels.length}</span>{' '}
              {filteredHotels.length === 1 ? 'property' : 'properties'}
              {searchQuery.trim() && (
                <span className="font-normal text-slate-500"> for “{searchQuery.trim()}”</span>
              )}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              {/* Sort Select */}
              <label className="flex items-center gap-2 rounded-xl bg-[#FAF8F5] px-3 py-2 text-xs font-semibold text-[#0B1D39] ring-1 ring-[#E7DFD3]">
                <ArrowUpDown className="h-3.5 w-3.5 text-[#0D9488]" />
                <span>Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => {
                    triggerBriefSkeleton();
                    setSortBy(e.target.value);
                  }}
                  className="bg-transparent font-bold text-[#0B1D39] focus:outline-none"
                >
                  <option value="rating">Highest Rated</option>
                  <option value="price">Lowest Price</option>
                  <option value="reviews">Most Reviewed</option>
                </select>
              </label>

              {/* View Toggle */}
              <div className="inline-flex rounded-xl bg-[#FAF8F5] p-1 ring-1 ring-[#E7DFD3]">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
                  className={`rounded-lg p-1.5 transition ${
                    viewMode === 'grid'
                      ? 'bg-[#0B1D39] text-white shadow-sm'
                      : 'text-slate-500 hover:text-[#0B1D39]'
                  }`}
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-label="List view"
                  className={`rounded-lg p-1.5 transition ${
                    viewMode === 'list'
                      ? 'bg-[#0B1D39] text-white shadow-sm'
                      : 'text-slate-500 hover:text-[#0B1D39]'
                  }`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Hotel Grid / List */}
          {isLoading ? (
            <div
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3'
                  : 'space-y-5'
              }
            >
              {[1, 2, 3, 4].map((n) => (
                <SkeletonCard key={n} view={viewMode} />
              ))}
            </div>
          ) : filteredHotels.length === 0 ? (
            <EmptyState
              title="No stays match your active filters"
              description="Try widening your price ceiling, lowering the minimum rating, or clearing amenity filters."
              actionLabel="Reset All Filters"
              onAction={handleResetFilters}
            />
          ) : (
            <div
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3'
                  : 'space-y-5'
              }
            >
              {filteredHotels.map((hotel) => (
                <HotelCard key={hotel.id} hotel={hotel} view={viewMode} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#061124]/60 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileFilterOpen(false)}
        >
          <div
            className="h-full w-full max-w-xs overflow-y-auto bg-[#FAF8F5] p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="font-bold text-[#0B1D39]">Filter Hotels</span>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="rounded-lg bg-white p-1.5 text-[#0B1D39] shadow-sm"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <FilterSidebar
              maxPrice={maxPrice}
              onMaxPriceChange={setMaxPrice}
              minRating={minRating}
              onMinRatingChange={setMinRating}
              selectedCategories={selectedCategories}
              onToggleCategory={handleToggleCategory}
              selectedAmenities={selectedAmenities}
              onToggleAmenity={handleToggleAmenity}
              onReset={handleResetFilters}
              activeCount={activeFilterCount}
            />
            <button
              type="button"
              onClick={() => setMobileFilterOpen(false)}
              className="mt-4 w-full rounded-xl bg-[#0B1D39] py-3 text-sm font-bold text-white"
            >
              Show {filteredHotels.length} Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
