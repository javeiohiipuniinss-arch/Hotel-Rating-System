import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { Sparkles, ShieldCheck, TrendingUp, Info } from 'lucide-react';
import RatingStars from './RatingStars';
import AnimatedCounter from './AnimatedCounter';

export default function RatingBreakdown({ analytics, hotelName }) {
  if (!analytics) return null;

  const {
    overallRating,
    smartScore,
    smartIndex,
    tierLabel,
    totalReviews,
    categoryScores,
    distribution,
    sentimentStats,
  } = analytics;

  const sentimentChartData = [
    { name: 'Positive (4–5★)', value: sentimentStats.positiveCount, color: '#0D9488' },
    { name: 'Neutral (3★)', value: sentimentStats.neutralCount, color: '#D97706' },
    { name: 'Critical (1–2★)', value: sentimentStats.negativeCount, color: '#EF4444' },
  ].filter((d) => d.value > 0);

  return (
    <section className="rounded-3xl border border-[#E7DFD3] bg-white p-6 shadow-sm sm:p-8">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#F3EFE8] pb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-[#0D9488]">
            <Sparkles className="h-3.5 w-3.5" />
            Smart Rating Engine
          </span>
          <h2 className="mt-2.5 font-display text-2xl font-bold text-[#0B1D39] sm:text-3xl">
            Multi-Category Rating Analytics{hotelName ? ` — ${hotelName}` : ''}
          </h2>
          <p className="mt-1.5 flex items-center gap-2 text-sm text-slate-600">
            <Info className="h-4 w-4 shrink-0 text-[#0D9488]" />
            Our Smart Rating Engine analyzes multiple review categories to provide a more balanced hotel rating.
          </p>
        </div>

        {/* SmartScore Badge */}
        <div className="flex items-center gap-4 rounded-2xl bg-gradient-to-br from-[#0B1D39] to-[#132D54] px-5 py-4 text-white shadow-lg">
          <div>
            <span className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-teal-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              SmartScore
            </span>
            <div className="mt-0.5 flex items-baseline gap-1.5">
              <span className="text-3xl font-extrabold">
                <AnimatedCounter value={smartScore} decimals={1} />
              </span>
              <span className="text-xs text-slate-300">/ 5.0</span>
            </div>
            <span className="mt-0.5 block text-[11px] font-medium text-slate-300">
              {tierLabel} • Index {smartIndex}/100
            </span>
          </div>
          <div className="h-12 w-px bg-white/15" />
          <div className="text-right">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-300">
              Overall Avg
            </span>
            <span className="text-2xl font-bold text-[#14B8A6]">
              {overallRating.toFixed(1)}
            </span>
            <div className="mt-0.5">
              <RatingStars rating={overallRating} size="xs" />
            </div>
          </div>
        </div>
      </div>

      {/* Category Scores + Distribution + Sentiment */}
      <div className="mt-7 grid grid-cols-1 gap-7 lg:grid-cols-12">
        {/* 5 Category Breakdown */}
        <div className="lg:col-span-5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#0B1D39]">
              Weighted Category Scores
            </h3>
            <span className="text-xs font-medium text-slate-500">
              Based on {totalReviews} {totalReviews === 1 ? 'review' : 'reviews'}
            </span>
          </div>

          <div className="mt-4 space-y-4">
            {categoryScores.map((cat) => {
              const pct = Math.round((cat.score / 5) * 100);
              return (
                <div key={cat.key}>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[#0B1D39]">{cat.label}</span>
                      <span className="rounded-md bg-[#FAF8F5] px-1.5 py-0.5 text-[10px] font-bold text-slate-500 ring-1 ring-[#E7DFD3]">
                        {Math.round(cat.weight * 100)}% weight
                      </span>
                    </div>
                    <span className="font-bold text-[#0B1D39]">{cat.score.toFixed(1)} / 5</span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#F3EFE8]">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: cat.color,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Rating Distribution BarChart */}
        <div className="rounded-2xl border border-[#F3EFE8] bg-[#FAF8F5]/70 p-5 lg:col-span-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#0B1D39]">
              Rating Distribution
            </h3>
            <TrendingUp className="h-4 w-4 text-[#0D9488]" />
          </div>
          <div className="mt-4 h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={distribution}
                layout="vertical"
                margin={{ top: 0, right: 16, left: -12, bottom: 0 }}
              >
                <XAxis type="number" hide />
                <YAxis
                  type="category"
                  dataKey="label"
                  tick={{ fill: '#0B1D39', fontSize: 12, fontWeight: 600 }}
                  axisLine={false}
                  tickLine={false}
                  width={56}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(13, 148, 136, 0.08)' }}
                  formatter={(value, _name, item) => [
                    `${value} reviews (${item.payload.percentage}%)`,
                    'Count',
                  ]}
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #E7DFD3',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="count" fill="#0D9488" radius={[0, 8, 8, 0]} barSize={18} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Positive vs Negative Review Statistics */}
        <div className="rounded-2xl border border-[#F3EFE8] bg-[#FAF8F5]/70 p-5 lg:col-span-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#0B1D39]">
            Review Sentiment Split
          </h3>

          {totalReviews > 0 ? (
            <>
              <div className="mt-2 h-40 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={sentimentChartData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={38}
                      outerRadius={60}
                      paddingAngle={4}
                    >
                      {sentimentChartData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        borderRadius: '12px',
                        border: '1px solid #E7DFD3',
                        fontSize: '12px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-2 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 font-semibold text-[#0B1D39]">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#0D9488]" />
                    Positive (4–5★)
                  </span>
                  <span className="font-bold text-[#0D9488]">
                    {sentimentStats.positivePct}% ({sentimentStats.positiveCount})
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 font-semibold text-[#0B1D39]">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#D97706]" />
                    Neutral (3★)
                  </span>
                  <span className="font-bold text-amber-600">
                    {sentimentStats.neutralPct}% ({sentimentStats.neutralCount})
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 font-semibold text-[#0B1D39]">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]" />
                    Negative (1–2★)
                  </span>
                  <span className="font-bold text-red-600">
                    {sentimentStats.negativePct}% ({sentimentStats.negativeCount})
                  </span>
                </div>
              </div>
            </>
          ) : (
            <p className="mt-8 text-center text-xs text-slate-500">
              Submit the first review to generate sentiment analytics.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
