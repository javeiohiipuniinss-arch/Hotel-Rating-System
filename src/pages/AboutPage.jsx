import { Link } from 'react-router-dom';
import {
  Sparkles,
  ShieldCheck,
  Database,
  Layers,
  Cpu,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { RATING_CATEGORIES } from '../utils/smartRating';
import hotelLobbyImg from '../assets/hotel-lobby.jpg';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Intro Hero */}
      <div className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl border border-[#E7DFD3] bg-white p-7 shadow-lg lg:grid-cols-12 lg:p-12">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3.5 py-1 text-xs font-bold text-[#0D9488]">
            <Sparkles className="h-3.5 w-3.5" />
            About SmartStay
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold text-[#0B1D39] sm:text-4xl lg:text-5xl">
            Bringing Transparency to Every Hotel Rating.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            SmartStay is a modern hotel discovery and review platform built as an MCA academic showcase. Our Smart Rating Engine analyzes multiple review categories to provide a more balanced hotel rating rather than hiding strengths and weaknesses inside a single uncalibrated average.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/explore"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0B1D39] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0D9488]"
            >
              Explore Properties
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/reviews"
              className="inline-flex items-center gap-2 rounded-xl border border-[#E7DFD3] bg-[#FAF8F5] px-5 py-3 text-sm font-bold text-[#0B1D39] transition hover:border-[#0D9488]"
            >
              Inspect Live Analytics
            </Link>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl lg:col-span-5">
          <img
            src={hotelLobbyImg}
            alt="Luxury marble hotel lounge"
            className="h-72 w-full object-cover shadow-md lg:h-80"
          />
        </div>
      </div>

      {/* Weighted Formula Explanation */}
      <section className="mt-12 rounded-3xl bg-[#0B1D39] p-7 text-white shadow-xl sm:p-10">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#14B8A6]">
            <ShieldCheck className="h-4 w-4" />
            Transparent Rating Methodology
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold">
            How SmartScore Is Calculated
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            SmartStay currently runs a transparent deterministic weighted rating engine on the frontend. Each property’s SmartScore combines explicit overall guest ratings (35%) with five weighted hospitality dimensions (65%):
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {RATING_CATEGORIES.map((cat) => (
            <div
              key={cat.key}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm"
            >
              <span className="text-2xl font-extrabold text-[#14B8A6]">
                {Math.round(cat.weight * 100)}%
              </span>
              <h3 className="mt-1 text-base font-bold text-white">{cat.label}</h3>
              <p className="mt-1 text-xs text-slate-300">
                Directly factored into each property’s SmartScore and Smart Index.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* MERN Readiness & Roadmap */}
      <section className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {[
          {
            icon: Layers,
            title: 'Modular React Architecture',
            desc: 'Cleanly organized components, React Context providers, and pure rating utilities allow zero-friction UI scaling.',
          },
          {
            icon: Database,
            title: 'MongoDB & Express Ready',
            desc: 'All persistence calls live inside a dedicated storage abstraction ready to swap from localStorage to REST APIs.',
          },
          {
            icon: Cpu,
            title: 'Future Sentiment & ML Path',
            desc: 'Structured category scores provide clean labeled data that can later be enriched with NLP sentiment pipelines.',
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-2xl border border-[#E7DFD3] bg-white p-6 shadow-sm"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-[#0D9488]">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#0B1D39]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-[#0D9488]">
                <CheckCircle2 className="h-4 w-4" />
                Implemented in Frontend Layer
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
