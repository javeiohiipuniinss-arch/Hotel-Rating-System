import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import hotelPalaceImg from '../assets/hotel-palace.jpg';

export default function LoginPage() {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  const validate = () => {
    const next = {};
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!password || password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;

    const result = login(email, password);
    if (!result.ok) {
      setServerError(result.error);
      return;
    }

    showToast(`Welcome back, ${result.user.fullName}!`, 'success');
    navigate('/dashboard');
  };

  const fillDemoUser = () => {
    setEmail('aarav@smartstay.io');
    setPassword('password123');
    setErrors({});
    setServerError('');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-[#E7DFD3] bg-white shadow-xl lg:grid-cols-12">
        {/* Left Visual Panel */}
        <div className="relative hidden flex-col justify-between bg-[#0B1D39] p-10 text-white lg:col-span-5 lg:flex">
          <img
            src={hotelPalaceImg}
            alt="Luxury courtyard hotel"
            className="absolute inset-0 h-full w-full object-cover opacity-35"
          />
          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D9488]/30 px-3 py-1 text-xs font-bold text-teal-200 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              SmartStay Member Access
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold leading-tight">
              Welcome Back to Smarter Stays.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-200">
              Manage your saved luxury properties, track review impact, and contribute multi-category ratings.
            </p>
          </div>

          <div className="relative z-10 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
            <p className="flex items-center gap-2 text-xs font-bold text-teal-200">
              <ShieldCheck className="h-4 w-4" />
              Frontend Demo Simulation
            </p>
            <p className="mt-1 text-xs text-slate-200">
              Authentication uses isolated localStorage session storage so an Express + JWT backend can be connected seamlessly later.
            </p>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="p-7 sm:p-12 lg:col-span-7">
          <h1 className="font-display text-3xl font-bold text-[#0B1D39]">Sign In to SmartStay</h1>
          <p className="mt-1.5 text-sm text-slate-500">
            New to SmartStay?{' '}
            <Link to="/signup" className="font-bold text-[#0D9488] hover:underline">
              Create an account
            </Link>
          </p>

          {/* Demo Helper Banner */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E7DFD3] bg-[#FAF8F5] px-4 py-3">
            <div className="text-xs text-[#0B1D39]">
              <span className="font-bold">Demo Account:</span> aarav@smartstay.io / password123
            </div>
            <button
              type="button"
              onClick={fillDemoUser}
              className="rounded-lg bg-[#0B1D39] px-3 py-1.5 text-xs font-bold text-white transition hover:bg-[#0D9488]"
            >
              Auto-Fill Demo
            </button>
          </div>

          {serverError && (
            <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                Email Address
              </label>
              <div className="relative mt-1.5">
                <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#E7DFD3] bg-[#FAF8F5] py-3 pl-10 pr-4 text-sm font-medium text-[#0B1D39] focus:border-[#0D9488] focus:bg-white focus:outline-none"
                />
              </div>
              {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                Password
              </label>
              <div className="relative mt-1.5">
                <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-[#E7DFD3] bg-[#FAF8F5] py-3 pl-10 pr-11 text-sm font-medium text-[#0B1D39] focus:border-[#0D9488] focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0B1D39]"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0B1D39] to-[#0D9488] py-3.5 text-sm font-bold text-white shadow-md transition hover:opacity-95"
            >
              Sign In
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
