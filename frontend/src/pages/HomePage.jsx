import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Ban,
  Check,
  CheckCircle2,
  Handshake,
  IndianRupee,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  ShoppingCart,
  Sprout,
  Store,
} from 'lucide-react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CropCard from '../components/CropCard';
import CropDetailModal from '../components/CropDetailModal';
import { FarmerCardIllustration, HeroFarmerIllustration, OwnerCardIllustration } from '../components/HeroVisual';
import { cropsApi, publicApi } from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function HomePage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [recentCrops, setRecentCrops] = useState([]);
  const [stats, setStats] = useState({ farmersCount: 0, ownersCount: 0, activeCropsCount: 0, directDealsCount: 0 });
  const [selectedCrop, setSelectedCrop] = useState(null);

  // Contact form state
  const [contact, setContact] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'Farmer',
    subject: '',
    message: '',
  });
  const [contactStatus, setContactStatus] = useState({ type: '', text: '' });
  const [sendingContact, setSendingContact] = useState(false);

  useEffect(() => {
    cropsApi.browse().then((res) => setRecentCrops(res.data.slice(0, 6))).catch(() => {});
    publicApi.getStats().then((res) => setStats(res.data)).catch(() => {});
  }, []);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 100);
      }
    }
  }, [location.hash]);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setSendingContact(true);
    setContactStatus({ type: '', text: '' });
    try {
      const res = await publicApi.submitContact(contact);
      setContactStatus({ type: 'success', text: res.data.message });
      setContact({ name: '', email: '', phone: '', role: 'Farmer', subject: '', message: '' });
    } catch (err) {
      setContactStatus({ type: 'error', text: err.response?.data?.message || 'Could not send message. Please check fields.' });
    } finally {
      setSendingContact(false);
    }
  };

  const features = [
    {
      icon: Sprout,
      title: 'Direct Connection',
      subtitle: 'Farmers to Owners',
      color: 'bg-emerald-100 text-[#1b6b2f]',
    },
    {
      icon: IndianRupee,
      title: 'Fair Price',
      subtitle: 'Get the Best Price',
      color: 'bg-emerald-100 text-[#1b6b2f]',
    },
    {
      icon: Ban,
      title: 'No Middlemen',
      subtitle: 'Sell Directly',
      color: 'bg-rose-50 text-rose-700',
    },
    {
      icon: ShieldCheck,
      title: 'Trusted Platform',
      subtitle: 'Safe & Secure',
      color: 'bg-emerald-100 text-[#1b6b2f]',
    },
    {
      icon: Handshake,
      title: 'Support Farmers',
      subtitle: 'Grow Together',
      color: 'bg-emerald-100 text-[#1b6b2f]',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F6FAF5]">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-r from-white via-[#f3faf2] to-[#e4f3e2] border-b border-emerald-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 space-y-5"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/80 border border-emerald-200 text-xs font-bold text-[#1b5e20]">
                <span className="w-2 h-2 rounded-full bg-[#1b6b2f] animate-pulse" />
                Zero Commission Agricultural Marketplace
              </div>

              <div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none">
                  <span className="text-[#1b6b2f]">Rythu</span>
                  <span className="text-slate-900">Mitra</span>
                </h1>
                <p className="mt-3 text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 leading-snug">
                  Direct Sell. Better Price.{' '}
                  <span className="italic text-[#1b6b2f] underline decoration-emerald-400 decoration-4 underline-offset-4">
                    No Mediator!
                  </span>
                </p>
              </div>

              <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
                A smart agricultural marketplace where farmers sell fresh crops directly to shop owners, supermarkets, hotels, and wholesalers—without any middlemen.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => navigate(user?.role === 'FARMER' ? '/farmer-dashboard' : '/marketplace')}
                  className="px-6 py-3.5 rounded-2xl bg-[#1b6b2f] hover:bg-[#145323] text-white font-bold text-sm sm:text-base shadow-md hover:shadow-lg transition inline-flex items-center gap-2 cursor-pointer"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Start Selling</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/marketplace')}
                  className="px-6 py-3.5 rounded-2xl bg-white hover:bg-emerald-50 text-[#1b5e20] border-2 border-[#1b6b2f] font-bold text-sm sm:text-base shadow-xs transition inline-flex items-center gap-2 cursor-pointer"
                >
                  <Handshake className="w-4 h-4" />
                  <span>Buy Crops</span>
                </button>
              </div>

              {/* Live Marketplace Counter */}
              <div className="grid grid-cols-3 gap-3 pt-3 max-w-md">
                <div className="bg-white/90 rounded-2xl p-3 border border-emerald-100 shadow-2xs">
                  <div className="text-xl font-extrabold text-[#1b6b2f]">{stats.activeCropsCount || 8}+</div>
                  <div className="text-[11px] font-semibold text-slate-600">Fresh Listings</div>
                </div>
                <div className="bg-white/90 rounded-2xl p-3 border border-emerald-100 shadow-2xs">
                  <div className="text-xl font-extrabold text-[#1b6b2f]">{stats.farmersCount || 4}+</div>
                  <div className="text-[11px] font-semibold text-slate-600">Verified Farmers</div>
                </div>
                <div className="bg-white/90 rounded-2xl p-3 border border-emerald-100 shadow-2xs">
                  <div className="text-xl font-extrabold text-[#1b6b2f]">0%</div>
                  <div className="text-[11px] font-semibold text-slate-600">Mediator Fee</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6"
            >
              <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-emerald-50">
                <HeroFarmerIllustration />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5 FEATURES STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10 w-full">
        <div className="bg-white rounded-3xl shadow-md border border-emerald-100 p-4 sm:p-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="flex items-center gap-3 p-2 rounded-2xl hover:bg-emerald-50/70 transition"
              >
                <div className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${f.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900 leading-tight">{f.title}</h3>
                  <p className="text-xs text-slate-600 font-medium">{f.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* RECENT LISTINGS + FOR FARMERS + FOR OWNERS BENTO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        <div className="grid lg:grid-cols-12 gap-5 items-stretch">
          {/* Recent Listings Panel (8 cols) */}
          <div className="lg:col-span-8 bg-white rounded-3xl border border-emerald-100 shadow-sm overflow-hidden flex flex-col">
            <div className="bg-[#1b6b2f] text-white px-5 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-base">
                <Sprout className="w-5 h-5 text-emerald-200" />
                <span>Recent Listings</span>
              </div>
              <Link
                to="/marketplace"
                className="text-xs font-bold text-emerald-100 hover:text-white inline-flex items-center gap-1"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="p-4 grid sm:grid-cols-3 gap-3.5 flex-1">
              {recentCrops.slice(0, 3).map((crop) => (
                <CropCard
                  key={crop.id}
                  crop={crop}
                  compact
                  actionLabel="Contact Farmer"
                  onSelect={(c) => setSelectedCrop(c)}
                />
              ))}
            </div>
          </div>

          {/* For Farmers Card (2 cols) */}
          <div className="lg:col-span-2 bg-gradient-to-b from-[#e8f5e9] to-[#f1f8f1] rounded-3xl border border-emerald-200 p-5 flex flex-col justify-between shadow-xs hover:shadow-md transition">
            <div className="text-center space-y-2">
              <FarmerCardIllustration />
              <h3 className="text-lg font-extrabold text-slate-900">For Farmers</h3>
              <ul className="text-xs text-slate-700 space-y-2 text-left pt-1">
                <li className="flex items-start gap-1.5">
                  <Check className="w-4 h-4 text-[#1b6b2f] shrink-0" />
                  <span>Sell Your Produce Directly</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <Check className="w-4 h-4 text-[#1b6b2f] shrink-0" />
                  <span>Get Better Price</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <Check className="w-4 h-4 text-[#1b6b2f] shrink-0" />
                  <span>No Commission</span>
                </li>
              </ul>
            </div>
            <Link
              to={user?.role === 'FARMER' ? '/farmer-dashboard' : '/marketplace'}
              className="mt-4 w-full py-2.5 px-3 rounded-xl bg-[#1b6b2f] hover:bg-[#145323] text-white text-xs font-bold text-center inline-flex items-center justify-center gap-1 transition"
            >
              <span>Start Selling</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* For Owners Card (2 cols) */}
          <div className="lg:col-span-2 bg-gradient-to-b from-[#fffbeb] to-[#fef3c7]/50 rounded-3xl border border-amber-200 p-5 flex flex-col justify-between shadow-xs hover:shadow-md transition">
            <div className="text-center space-y-2">
              <OwnerCardIllustration />
              <h3 className="text-lg font-extrabold text-slate-900">For Owners</h3>
              <ul className="text-xs text-slate-700 space-y-2 text-left pt-1">
                <li className="flex items-start gap-1.5">
                  <Check className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>Buy Fresh Produce</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <Check className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>Direct from Farmers</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <Check className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>Best Quality</span>
                </li>
              </ul>
            </div>
            <Link
              to={user?.role === 'OWNER' ? '/owner-dashboard' : '/marketplace'}
              className="mt-4 w-full py-2.5 px-3 rounded-xl bg-[#92400e] hover:bg-[#78350f] text-white text-xs font-bold text-center inline-flex items-center justify-center gap-1 transition"
            >
              <span>Start Buying</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* More Marketplace Preview Row */}
        {recentCrops.length > 3 && (
          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-extrabold text-slate-900">More Fresh Harvests Near You</h2>
              <Link to="/marketplace" className="text-sm font-bold text-[#1b6b2f] hover:underline inline-flex items-center gap-1">
                Explore All Crops <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {recentCrops.slice(3, 6).map((crop) => (
                <CropCard
                  key={crop.id}
                  crop={crop}
                  actionLabel="View Details & Buy"
                  onSelect={(c) => setSelectedCrop(c)}
                />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="bg-white border-y border-emerald-100 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-10">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#1b6b2f] bg-emerald-50 px-3 py-1 rounded-full">
              About RythuMitra
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900">
              Eliminating Middlemen. Empowering Indian Agriculture.
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              In traditional mandis, intermediaries take 25% to 40% in commissions while farmers wait weeks for payment and buyers pay inflated rates. RythuMitra bridges this gap directly.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-[#f6faf5] border border-emerald-100 space-y-2.5">
              <div className="w-11 h-11 rounded-2xl bg-[#1b6b2f] text-white flex items-center justify-center font-extrabold">1</div>
              <h3 className="text-lg font-extrabold text-slate-900">Farmers List Harvests</h3>
              <p className="text-sm text-slate-600">
                Upload crop photos, available quantity in kg or quintals, farm-gate price, and harvest date in under 60 seconds.
              </p>
            </div>
            <div className="p-6 rounded-3xl bg-[#f6faf5] border border-emerald-100 space-y-2.5">
              <div className="w-11 h-11 rounded-2xl bg-[#1b6b2f] text-white flex items-center justify-center font-extrabold">2</div>
              <h3 className="text-lg font-extrabold text-slate-900">Owners Search &amp; Request</h3>
              <p className="text-sm text-slate-600">
                Supermarkets, hotels, shops, and wholesalers filter crops by category, location, and price, then send direct purchase requests.
              </p>
            </div>
            <div className="p-6 rounded-3xl bg-[#f6faf5] border border-emerald-100 space-y-2.5">
              <div className="w-11 h-11 rounded-2xl bg-[#1b6b2f] text-white flex items-center justify-center font-extrabold">3</div>
              <h3 className="text-lg font-extrabold text-slate-900">Direct Deal &amp; Settlement</h3>
              <p className="text-sm text-slate-600">
                Farmers and owners chat or call directly to finalize pickup and delivery with zero brokerage charges.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FARMERS & OWNERS DEDICATED SECTIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8 w-full">
        <div id="farmers" className="bg-gradient-to-r from-[#145323] to-[#1b6b2f] text-white rounded-3xl p-8 md:p-10 grid md:grid-cols-12 gap-6 items-center shadow-lg">
          <div className="md:col-span-8 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-white/15 px-3 py-1 rounded-full">
              <Sprout className="w-3.5 h-3.5" /> Dedicated Farmer Module
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold">Grow Better. Sell Smarter. Keep 100% Profit.</h2>
            <p className="text-emerald-100 text-sm sm:text-base max-w-2xl">
              Manage all your crop listings, update harvest stock in real time, receive instant purchase request notifications, and talk directly with verified commercial buyers.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/marketplace"
                className="px-6 py-3 rounded-xl bg-white text-[#1b5e20] font-bold text-sm hover:bg-emerald-50 transition"
              >
                Explore Marketplace
              </Link>
            </div>
          </div>
          <div className="md:col-span-4 bg-white/10 rounded-2xl p-5 space-y-2.5 text-sm border border-white/15">
            <div className="flex items-center gap-2 font-bold"><CheckCircle2 className="w-4 h-4 text-emerald-300" /> Upload crop photos &amp; price</div>
            <div className="flex items-center gap-2 font-bold"><CheckCircle2 className="w-4 h-4 text-emerald-300" /> Track buyer purchase requests</div>
            <div className="flex items-center gap-2 font-bold"><CheckCircle2 className="w-4 h-4 text-emerald-300" /> Accept or negotiate offers</div>
            <div className="flex items-center gap-2 font-bold"><CheckCircle2 className="w-4 h-4 text-emerald-300" /> Real-time sales &amp; revenue stats</div>
          </div>
        </div>

        <div id="owners" className="bg-white border border-amber-200 rounded-3xl p-8 md:p-10 grid md:grid-cols-12 gap-6 items-center shadow-sm">
          <div className="md:col-span-8 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-amber-100 text-amber-900 px-3 py-1 rounded-full">
              <Store className="w-3.5 h-3.5" /> For Shop Owners, Supermarkets, Hotels &amp; Wholesalers
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Source Farm-Fresh Produce Directly at Harvest Prices</h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl">
              Browse verified listings by crop name, category, district, and price range. View farmer contact details, submit bulk purchase requests, and ensure consistent quality for your customers.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/marketplace"
                className="px-6 py-3 rounded-xl bg-[#92400e] text-white font-bold text-sm hover:bg-[#78350f] transition"
              >
                Browse Available Crops
              </Link>
            </div>
          </div>
          <div className="md:col-span-4 bg-amber-50/70 rounded-2xl p-5 space-y-2.5 text-sm border border-amber-200 text-slate-800">
            <div className="flex items-center gap-2 font-bold"><CheckCircle2 className="w-4 h-4 text-amber-700" /> Search by crop, location &amp; price</div>
            <div className="flex items-center gap-2 font-bold"><CheckCircle2 className="w-4 h-4 text-amber-700" /> Direct farmer phone &amp; chat</div>
            <div className="flex items-center gap-2 font-bold"><CheckCircle2 className="w-4 h-4 text-amber-700" /> Custom bulk quantity orders</div>
            <div className="flex items-center gap-2 font-bold"><CheckCircle2 className="w-4 h-4 text-amber-700" /> Track order approval live</div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="bg-white border-t border-emerald-100 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#1b6b2f] bg-emerald-50 px-3 py-1 rounded-full">
              Contact Us
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900">Need Help Onboarding Your Farm or Business?</h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Our RythuMitra farmer support desk helps farmers list crops and assists supermarkets, hotels, and wholesalers with bulk sourcing.
            </p>
            <div className="space-y-3 pt-2 text-sm">
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#f6faf5] border border-emerald-100">
                <Phone className="w-5 h-5 text-[#1b6b2f]" />
                <div>
                  <div className="font-bold text-slate-900">Farmer &amp; Buyer Helpline</div>
                  <div className="text-slate-600">+91 1800-425-7984 (Mon–Sat, 7 AM – 8 PM)</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#f6faf5] border border-emerald-100">
                <Mail className="w-5 h-5 text-[#1b6b2f]" />
                <div>
                  <div className="font-bold text-slate-900">Email Support</div>
                  <div className="text-slate-600">support@rythumitra.in</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#f6faf5] border border-emerald-100">
                <MapPin className="w-5 h-5 text-[#1b6b2f]" />
                <div>
                  <div className="font-bold text-slate-900">Regional Office</div>
                  <div className="text-slate-600">AgriTech Innovation Center, Vijayawada, AP</div>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleContactSubmit} className="lg:col-span-7 bg-[#f6faf5] rounded-3xl p-6 sm:p-8 border border-emerald-100 shadow-xs space-y-4">
            <h3 className="text-xl font-extrabold text-slate-900">Send Us a Message</h3>
            {contactStatus.text && (
              <div
                className={`p-3.5 rounded-xl text-sm font-semibold ${
                  contactStatus.type === 'success'
                    ? 'bg-emerald-100 text-emerald-900 border border-emerald-200'
                    : 'bg-rose-50 text-rose-700 border border-rose-200'
                }`}
              >
                {contactStatus.text}
              </div>
            )}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={contact.name}
                  onChange={(e) => setContact({ ...contact, name: e.target.value })}
                  placeholder="Enter full name"
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={contact.email}
                  onChange={(e) => setContact({ ...contact, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
                <input
                  type="text"
                  value={contact.phone}
                  onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">I am a</label>
                <select
                  value={contact.role}
                  onChange={(e) => setContact({ ...contact, role: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
                >
                  <option value="Farmer">Farmer</option>
                  <option value="Shop Owner">Shop Owner</option>
                  <option value="Supermarket / Hotel">Supermarket / Hotel</option>
                  <option value="Wholesaler">Wholesaler</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Message</label>
              <textarea
                rows={4}
                required
                value={contact.message}
                onChange={(e) => setContact({ ...contact, message: e.target.value })}
                placeholder="How can our team help you?"
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
              />
            </div>
            <button
              type="submit"
              disabled={sendingContact}
              className="px-6 py-3 rounded-xl bg-[#1b6b2f] hover:bg-[#145323] text-white font-bold text-sm inline-flex items-center gap-2 transition cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{sendingContact ? 'Sending...' : 'Submit Inquiry'}</span>
            </button>
          </form>
        </div>
      </section>

      <Footer />

      <CropDetailModal
        crop={selectedCrop}
        onClose={() => setSelectedCrop(null)}
        onOpenChat={(crop) => {
          setSelectedCrop(null);
          navigate(`/owner-dashboard?tab=messages&peerId=${crop.farmerId}&cropId=${crop.id}`);
        }}
      />
    </div>
  );
}
