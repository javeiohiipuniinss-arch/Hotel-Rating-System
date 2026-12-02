export default function SkeletonCard({ view = 'grid' }) {
  if (view === 'list') {
    return (
      <div className="flex flex-col overflow-hidden rounded-2xl border border-[#E7DFD3] bg-white sm:flex-row">
        <div className="skeleton-shimmer h-52 w-full sm:h-auto sm:w-64 shrink-0" />
        <div className="flex flex-1 flex-col justify-between p-5">
          <div className="space-y-3">
            <div className="skeleton-shimmer h-4 w-24 rounded-full" />
            <div className="skeleton-shimmer h-6 w-2/3 rounded-lg" />
            <div className="skeleton-shimmer h-4 w-1/2 rounded-lg" />
            <div className="skeleton-shimmer h-12 w-full rounded-lg" />
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-[#F3EFE8] pt-4">
            <div className="skeleton-shimmer h-7 w-24 rounded-lg" />
            <div className="skeleton-shimmer h-9 w-28 rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E7DFD3] bg-white">
      <div className="skeleton-shimmer h-56 w-full" />
      <div className="space-y-3 p-5">
        <div className="flex items-center justify-between">
          <div className="skeleton-shimmer h-5 w-20 rounded-full" />
          <div className="skeleton-shimmer h-5 w-16 rounded-full" />
        </div>
        <div className="skeleton-shimmer h-6 w-3/4 rounded-lg" />
        <div className="skeleton-shimmer h-4 w-1/2 rounded-lg" />
        <div className="flex gap-2 pt-1">
          <div className="skeleton-shimmer h-6 w-14 rounded-md" />
          <div className="skeleton-shimmer h-6 w-14 rounded-md" />
          <div className="skeleton-shimmer h-6 w-14 rounded-md" />
        </div>
        <div className="flex items-center justify-between border-t border-[#F3EFE8] pt-4">
          <div className="skeleton-shimmer h-7 w-24 rounded-lg" />
          <div className="skeleton-shimmer h-9 w-24 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
