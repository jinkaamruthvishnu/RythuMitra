import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Filter, MapPin, RotateCcw, Search, SlidersHorizontal, Sprout } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CropCard from '../components/CropCard';
import CropDetailModal from '../components/CropDetailModal';
import { cropsApi } from '../api/client';

const CATEGORIES = ['All', 'Vegetables', 'Grains & Paddy', 'Spices', 'Fruits', 'Pulses', 'Commercial Crops'];

export default function MarketplacePage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState('All');
  const [locationFilter, setLocationFilter] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [selectedCrop, setSelectedCrop] = useState(null);

  const fetchCrops = async (overrides = {}) => {
    setLoading(true);
    try {
      const params = {
        search: overrides.search !== undefined ? overrides.search : search || undefined,
        category: (overrides.category || category) !== 'All' ? overrides.category || category : undefined,
        location: overrides.location !== undefined ? overrides.location : locationFilter || undefined,
        minPrice: overrides.minPrice !== undefined ? overrides.minPrice : minPrice || undefined,
        maxPrice: overrides.maxPrice !== undefined ? overrides.maxPrice : maxPrice || undefined,
      };
      const res = await cropsApi.browse(params);
      setCrops(res.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const q = searchParams.get('search') || '';
    setSearch(q);
    fetchCrops({ search: q });
  }, [searchParams]);

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    fetchCrops();
  };

  const resetFilters = () => {
    setSearch('');
    setCategory('All');
    setLocationFilter('');
    setMinPrice('');
    setMaxPrice('');
    fetchCrops({ search: '', category: 'All', location: '', minPrice: '', maxPrice: '' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6FAF5]">
      <Navbar />

      <div className="bg-gradient-to-r from-[#145323] to-[#1b6b2f] text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-white/15 px-3 py-1 rounded-full mb-2">
              <Sprout className="w-3.5 h-3.5" /> Live Farm Inventory
            </span>
            <h1 className="text-3xl font-extrabold">Direct Farmer Crop Marketplace</h1>
            <p className="text-emerald-100 text-sm mt-1">
              Search fresh crops directly from farmers. Zero mediators, transparent farm-gate pricing.
            </p>
          </div>
          <div className="text-sm bg-white/10 border border-white/15 px-4 py-2.5 rounded-2xl">
            Showing <strong className="text-white">{crops.length}</strong> available listings
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-6">
        {/* Search & Filter Bar */}
        <form onSubmit={handleFilterSubmit} className="bg-white rounded-3xl border border-emerald-100 shadow-xs p-5 space-y-4">
          <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
            <SlidersHorizontal className="w-4 h-4 text-[#1b6b2f]" />
            <span>Search &amp; Filter Crops</span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Crop name or farmer..."
                className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
              />
            </div>

            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                fetchCrops({ category: e.target.value });
              }}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600 bg-white"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat === 'All' ? 'All Categories' : cat}</option>
              ))}
            </select>

            <div className="relative">
              <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                placeholder="Location (e.g. Kadapa)"
                className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                min="0"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder="Min ₹"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
              />
              <input
                type="number"
                min="0"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="Max ₹"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
              />
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 px-4 py-2.5 rounded-xl bg-[#1b6b2f] hover:bg-[#145323] text-white text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Filter className="w-4 h-4" />
                <span>Apply</span>
              </button>
              <button
                type="button"
                onClick={resetFilters}
                title="Reset Filters"
                className="px-3 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Category Pills */}
          <div className="flex flex-wrap gap-2 pt-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  fetchCrops({ category: cat });
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                  category === cat
                    ? 'bg-[#1b6b2f] text-white shadow-xs'
                    : 'bg-emerald-50 text-[#1b5e20] hover:bg-emerald-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </form>

        {/* Results Grid */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-80 rounded-2xl bg-white border border-emerald-100 animate-pulse" />
            ))}
          </div>
        ) : crops.length === 0 ? (
          <div className="bg-white rounded-3xl border border-emerald-100 p-12 text-center space-y-3">
            <Sprout className="w-12 h-12 text-emerald-300 mx-auto" />
            <h3 className="text-lg font-extrabold text-slate-900">No crops match your filters</h3>
            <p className="text-sm text-slate-600">Try clearing location or price limits to see all direct farmer listings.</p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2.5 rounded-xl bg-[#1b6b2f] text-white text-sm font-bold cursor-pointer"
            >
              Show All Crops
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {crops.map((crop) => (
              <CropCard
                key={crop.id}
                crop={crop}
                actionLabel="View Details & Buy"
                onSelect={(c) => setSelectedCrop(c)}
              />
            ))}
          </div>
        )}
      </main>

      <Footer />

      <CropDetailModal
        crop={selectedCrop}
        onClose={() => setSelectedCrop(null)}
        onOrderSuccess={() => fetchCrops()}
        onOpenChat={(crop) => {
          setSelectedCrop(null);
          navigate(`/owner-dashboard?tab=messages&peerId=${crop.farmerId}&cropId=${crop.id}`);
        }}
      />
    </div>
  );
}
