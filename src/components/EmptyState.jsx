import { SearchX } from 'lucide-react';

export default function EmptyState({
  icon: Icon = SearchX,
  title = 'No matches found',
  description = 'Try adjusting your filters or search criteria to discover more stays.',
  actionLabel,
  onAction,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#D6CEC2] bg-white/80 px-6 py-14 text-center shadow-sm">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FAF8F5] text-[#0D9488] ring-1 ring-[#E7DFD3]">
        <Icon className="h-7 w-7" />
      </div>
      <h3 className="text-lg font-bold text-[#0B1D39]">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-slate-600">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#0B1D39] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#132D54]"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
