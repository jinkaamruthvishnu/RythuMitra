import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, MapPin, Phone, Sprout, Store, User } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';

const WEAK_PASSWORDS = new Set([
  '123456', '1234567', '12345678', '123456789', '1234567890',
  '654321', '000000', '111111', 'password', 'qwerty', 'abcdef', 'abc123'
]);

function getPasswordWarning(password) {
  if (!password) return '';
  if (password.length < 6) {
    return 'Password must be at least 6 characters long';
  }
  const lower = password.toLowerCase();
  if (WEAK_PASSWORDS.has(lower) || /^(.)\1+$/.test(password)) {
    return 'Weak or common password (like 123456) is not allowed. Mix letters and numbers.';
  }
  if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
    return 'Password must include at least one letter and one number (minimum 6 characters).';
  }
  return '';
}

export default function AuthPage({ mode = 'login' }) {
  const { user, login, register } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const initialRole = searchParams.get('role') === 'OWNER' ? 'OWNER' : 'FARMER';
  const [isRegister, setIsRegister] = useState(mode === 'register');
  const [role, setRole] = useState(initialRole);
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    phone: '',
    location: '',
    businessName: '',
    businessType: initialRole === 'OWNER' ? 'Supermarket' : 'Crop Farmer',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setIsRegister(mode === 'register');
  }, [mode]);

  useEffect(() => {
    const r = searchParams.get('role');
    if (r === 'OWNER' || r === 'FARMER') {
      setRole(r);
      setForm((prev) => ({
        ...prev,
        businessType: r === 'OWNER' ? 'Supermarket' : 'Crop Farmer',
      }));
    }
  }, [searchParams]);

  useEffect(() => {
    if (user) {
      navigate(user.role === 'FARMER' ? '/farmer-dashboard' : '/owner-dashboard', { replace: true });
    }
  }, [user, navigate]);

  const passwordWarning = isRegister ? getPasswordWarning(form.password) : '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (isRegister) {
      if (passwordWarning) {
        setError(passwordWarning);
        return;
      }
      if (form.phone.trim().length < 8) {
        setError('Please enter a valid contact phone number');
        return;
      }
    }

    setSubmitting(true);
    try {
      let loggedUser;
      if (isRegister) {
        loggedUser = await register({ ...form, role });
      } else {
        loggedUser = await login({ email: form.email, password: form.password });
      }
      navigate(loggedUser.role === 'FARMER' ? '/farmer-dashboard' : '/owner-dashboard');
    } catch (err) {
      const apiErrors = err.response?.data?.errors;
      if (apiErrors) {
        setError(Object.values(apiErrors).join(' • '));
      } else {
        setError(err.response?.data?.message || 'Authentication failed. Please check your details.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemo = (demoRole) => {
    setIsRegister(false);
    setError('');
    if (demoRole === 'FARMER') {
      setForm((p) => ({ ...p, email: 'farmer@rythumitra.com', password: 'farmer123' }));
    } else {
      setForm((p) => ({ ...p, email: 'owner@rythumitra.com', password: 'owner123' }));
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6FAF5]">
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 py-10 w-full grid md:grid-cols-12 gap-8 items-center">
        {/* Left Info Panel */}
        <div className="md:col-span-5 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-[#1b5e20] text-xs font-bold">
            <Sprout className="w-3.5 h-3.5" /> Direct Sell. Better Price. No Mediator!
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 leading-tight">
            {isRegister ? 'Join India’s Direct Farm-to-Owner Network' : 'Welcome Back to RythuMitra'}
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Whether you grow fresh produce on your farm or run a supermarket, hotel, shop, or wholesale business—RythuMitra connects you directly with zero commissions.
          </p>

          <div className="bg-white rounded-2xl p-4 border border-emerald-100 space-y-2.5 shadow-xs">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              Quick Demo Accounts (One-Click Fill)
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => fillDemo('FARMER')}
                className="px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-xs font-bold text-[#1b5e20] flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Sprout className="w-3.5 h-3.5" /> Farmer Demo
              </button>
              <button
                type="button"
                onClick={() => fillDemo('OWNER')}
                className="px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-xs font-bold text-amber-900 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Store className="w-3.5 h-3.5" /> Owner Demo
              </button>
            </div>
          </div>
        </div>

        {/* Right Form Card */}
        <div className="md:col-span-7 bg-white rounded-3xl border border-emerald-100 shadow-lg overflow-hidden">
          <div className="bg-[#1b6b2f] text-white px-6 py-4 flex items-center justify-between">
            <h2 className="text-lg font-extrabold">
              {isRegister ? 'Create Your Account' : 'Account Login'}
            </h2>
            <div className="flex bg-white/15 rounded-xl p-1 text-xs font-bold">
              <Link
                to="/login"
                className={`px-3 py-1 rounded-lg transition ${!isRegister ? 'bg-white text-[#1b5e20]' : 'text-white'}`}
              >
                Login
              </Link>
              <Link
                to="/register"
                className={`px-3 py-1 rounded-lg transition ${isRegister ? 'bg-white text-[#1b5e20]' : 'text-white'}`}
              >
                Sign Up
              </Link>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {/* Separate Farmer vs Owner Registration Selector */}
            {isRegister && (
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">Select Account Type</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setRole('FARMER');
                      setForm({ ...form, businessType: 'Crop Farmer' });
                    }}
                    className={`p-3 rounded-2xl border-2 text-left transition cursor-pointer flex items-center gap-3 ${
                      role === 'FARMER'
                        ? 'border-[#1b6b2f] bg-emerald-50 text-[#1b5e20]'
                        : 'border-slate-200 hover:border-emerald-200'
                    }`}
                  >
                    <Sprout className="w-6 h-6 shrink-0" />
                    <div>
                      <div className="font-extrabold text-sm">Farmer</div>
                      <div className="text-[11px] opacity-80">Sell crops directly</div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setRole('OWNER');
                      setForm({ ...form, businessType: 'Supermarket' });
                    }}
                    className={`p-3 rounded-2xl border-2 text-left transition cursor-pointer flex items-center gap-3 ${
                      role === 'OWNER'
                        ? 'border-amber-700 bg-amber-50 text-amber-900'
                        : 'border-slate-200 hover:border-amber-200'
                    }`}
                  >
                    <Store className="w-6 h-6 shrink-0" />
                    <div>
                      <div className="font-extrabold text-sm">Owner / Buyer</div>
                      <div className="text-[11px] opacity-80">Shop, hotel, wholesaler</div>
                    </div>
                  </button>
                </div>
              </div>
            )}

            {error && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
                {error}
              </div>
            )}

            {isRegister && (
              <div className="grid sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder={role === 'FARMER' ? 'e.g. Ramesh Reddy' : 'e.g. Anand Kumar'}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98480 12345"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
                    />
                  </div>
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="name@example.com"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder={isRegister ? 'Min 6 chars (letters + numbers)' : 'Enter password'}
                  className={`w-full pl-9 pr-10 py-2.5 rounded-xl border text-sm focus:outline-none ${
                    passwordWarning && form.password
                      ? 'border-rose-400 focus:border-rose-500'
                      : 'border-slate-200 focus:border-emerald-600'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {isRegister && form.password && passwordWarning && (
                <p className="mt-1 text-xs font-semibold text-rose-600">{passwordWarning}</p>
              )}
            </div>

            {isRegister && (
              <div className="grid sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Location (Village/City, State)</label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      placeholder="e.g. Kadapa, AP"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {role === 'FARMER' ? 'Farm Name (Optional)' : 'Shop / Business Name'}
                  </label>
                  <input
                    type="text"
                    required={role === 'OWNER'}
                    value={form.businessName}
                    onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                    placeholder={role === 'FARMER' ? 'e.g. Reddy Natural Farms' : 'e.g. FreshMart Supermarket'}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
                  />
                </div>

                {role === 'OWNER' && (
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 mb-1">Buyer Category</label>
                    <select
                      value={form.businessType}
                      onChange={(e) => setForm({ ...form, businessType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600 bg-white"
                    >
                      <option value="Supermarket">Supermarket</option>
                      <option value="Wholesaler">Wholesaler</option>
                      <option value="Hotel / Restaurant">Hotel / Restaurant</option>
                      <option value="Shop Owner">Shop Owner / Retailer</option>
                      <option value="Food Processor">Food Processor</option>
                    </select>
                  </div>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting || (isRegister && Boolean(passwordWarning))}
              className="w-full py-3 rounded-xl bg-[#1b6b2f] hover:bg-[#145323] disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm shadow-sm transition cursor-pointer"
            >
              {submitting
                ? 'Please wait...'
                : isRegister
                ? `Register as ${role === 'FARMER' ? 'Farmer' : 'Owner / Buyer'}`
                : 'Login to Dashboard'}
            </button>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}
