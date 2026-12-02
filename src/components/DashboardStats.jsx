import { MessageSquareQuote, Star, Heart, ThumbsUp } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';

export default function DashboardStats({
  totalReviews = 0,
  averageRating = 0,
  savedCount = 0,
  helpfulVotes = 0,
}) {
  const cards = [
    {
      label: 'Reviews Submitted',
      value: totalReviews,
      decimals: 0,
      icon: MessageSquareQuote,
      accent: 'bg-teal-50 text-[#0D9488]',
      note: 'Verified guest contributions',
    },
    {
      label: 'Avg. Rating Given',
      value: averageRating,
      decimals: 1,
      suffix: ' / 5',
      icon: Star,
      accent: 'bg-amber-50 text-amber-600',
      note: 'Across your reviewed stays',
    },
    {
      label: 'Saved Hotels',
      value: savedCount,
      decimals: 0,
      icon: Heart,
      accent: 'bg-rose-50 text-rose-600',
      note: 'Curated wishlist properties',
    },
    {
      label: 'Helpful Votes Earned',
      value: helpfulVotes,
      decimals: 0,
      icon: ThumbsUp,
      accent: 'bg-slate-100 text-[#0B1D39]',
      note: 'Travelers helped by you',
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="rounded-2xl border border-[#E7DFD3] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {card.label}
              </span>
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.accent}`}>
                <Icon className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-3 text-3xl font-extrabold text-[#0B1D39]">
              <AnimatedCounter
                value={card.value}
                decimals={card.decimals}
                suffix={card.suffix || ''}
              />
            </div>
            <p className="mt-1 text-xs text-slate-500">{card.note}</p>
          </div>
        );
      })}
    </div>
  );
}
