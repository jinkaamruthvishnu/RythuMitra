import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Bell,
  CheckCircle2,
  Clock,
  Filter,
  IndianRupee,
  MapPin,
  MessageSquare,
  Phone,
  RotateCcw,
  Search,
  ShoppingBag,
  Store,
  XCircle,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CropCard from '../components/CropCard';
import CropDetailModal from '../components/CropDetailModal';
import ChatPanel from '../components/ChatPanel';
import { cropsApi, ownerApi } from '../api/client';
import { useAuth } from '../context/AuthContext';

const CATEGORIES = ['All', 'Vegetables', 'Grains & Paddy', 'Spices', 'Fruits', 'Pulses', 'Commercial Crops'];

const REQUEST_BADGES = {
  PENDING: 'bg-amber-100 text-amber-800 border-amber-200',
  ACCEPTED: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  COMPLETED: 'bg-sky-100 text-sky-800 border-sky-200',
  REJECTED: 'bg-rose-100 text-rose-800 border-rose-200',
  CANCELLED: 'bg-slate-100 text-slate-600 border-slate-200',
};

export default function OwnerDashboard() {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();

  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'browse');
  const [crops, setCrops] = useState([]);
  const [requests, setRequests] = useState([]);
  const [stats, setStats] = useState({
    totalRequests: 0,
    pendingRequests: 0,
    acceptedOrders: 0,
    totalSpend: 0,
    unreadUpdates: 0,
    unreadMessages: 0,
  });

  // Search & Filter
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [locationFilter, setLocationFilter] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [chatPeer, setChatPeer] = useState(null);

  const loadCrops = async (overrides = {}) => {
    const params = {
      search: overrides.search !== undefined ? overrides.search : search || undefined,
      category: (overrides.category || category) !== 'All' ? overrides.category || category : undefined,
      location: overrides.location !== undefined ? overrides.location : locationFilter || undefined,
      minPrice: overrides.minPrice !== undefined ? overrides.minPrice : minPrice || undefined,
      maxPrice: overrides.maxPrice !== undefined ? overrides.maxPrice : maxPrice || undefined,
    };
    const res = await cropsApi.browse(params);
    setCrops(res.data);
  };

  const loadDashboard = async () => {
    const [reqRes, statsRes] = await Promise.all([ownerApi.getRequests(), ownerApi.getStats()]);
    setRequests(reqRes.data);
    setStats(statsRes.data);
    await loadCrops();
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  useEffect(() => {
    const tab = searchParams.get('tab');
    const peerId = searchParams.get('peerId');
    const cropId = searchParams.get('cropId');
    if (tab) setActiveTab(tab);
    if (peerId) {
      cropsApi
        .browse()
        .then((res) => {
          const match = res.data.find((c) => String(c.farmerId) === String(peerId) && (!cropId || String(c.id) === String(cropId)));
          if (match) {
            setChatPeer({
              peerId: match.farmerId,
              peerName: match.farmerName,
              peerBusinessName: match.farmName,
              peerLocation: match.farmerLocation,
              peerPhone: match.farmerPhone,
              cropId: match.id,
              cropName: match.name,
            });
          }
        })
        .catch(() => {});
    }
  }, [searchParams]);

  const handleOpenRequestsTab = async () => {
    setActiveTab('requests');
    if (stats.unreadUpdates > 0) {
      await ownerApi.markNotificationsRead();
      await loadDashboard();
    }
  };

  const handleCancelRequest = async (id) => {
    if (!window.confirm('Cancel this pending purchase request?')) return;
    await ownerApi.cancelRequest(id);
    await loadDashboard();
  };

  const resetFilters = () => {
    setSearch('');
    setCategory('All');
    setLocationFilter('');
    setMinPrice('');
    setMaxPrice('');
    loadCrops({ search: '', category: 'All', location: '', minPrice: '', maxPrice: '' });
  };

  const totalNotifications = (stats.unreadUpdates || 0) + (stats.unreadMessages || 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6FAF5]">
      <Navbar unreadCount={totalNotifications} />

      {/* Owner Header Banner */}
      <div className="bg-gradient-to-r from-[#78350f] via-[#92400e] to-[#b45309] text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-white/15 px-3 py-1 rounded-full mb-2">
              <Store className="w-3.5 h-3.5" /> Owner / Buyer Dashboard
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold">
              Welcome, {user?.fullName}
            </h1>
            <p className="text-amber-100 text-sm mt-0.5">
              {user?.businessName ? `${user.businessName} (${user.businessType || 'Buyer'}) • ` : ''}
              {user?.location} • Direct Farm Sourcing
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab('browse')}
            className="px-5 py-3 rounded-2xl bg-white text-amber-900 font-extrabold text-sm shadow-md hover:bg-amber-50 transition self-start md:self-auto cursor-pointer"
          >
            Browse Fresh Crops
          </button>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-6">
        {totalNotifications > 0 && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#1b6b2f] text-white flex items-center justify-center shrink-0">
                <Bell className="w-5 h-5" />
              </div>
              <div className="text-sm">
                <p className="font-extrabold text-emerald-950">Farmer response received!</p>
                <p className="text-emerald-800 text-xs">
                  {stats.unreadUpdates > 0 ? `${stats.unreadUpdates} order status update(s)` : ''}
                  {stats.unreadUpdates > 0 && stats.unreadMessages > 0 ? ' and ' : ''}
                  {stats.unreadMessages > 0 ? `${stats.unreadMessages} unread message(s)` : ''}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              {stats.unreadUpdates > 0 && (
                <button
                  type="button"
                  onClick={handleOpenRequestsTab}
                  className="px-3.5 py-1.5 rounded-xl bg-[#1b6b2f] text-white text-xs font-bold cursor-pointer"
                >
                  Check Orders
                </button>
              )}
              {stats.unreadMessages > 0 && (
                <button
                  type="button"
                  onClick={() => setActiveTab('messages')}
                  className="px-3.5 py-1.5 rounded-xl bg-amber-700 text-white text-xs font-bold cursor-pointer"
                >
                  Read Messages
                </button>
              )}
            </div>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-emerald-100 shadow-xs">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>TOTAL REQUESTS</span>
              <ShoppingBag className="w-4 h-4 text-amber-700" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-2">{stats.totalRequests}</div>
            <p className="text-xs text-slate-500 font-semibold mt-1">Sent directly to farmers</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-emerald-100 shadow-xs">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>PENDING APPROVAL</span>
              <Clock className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-2">{stats.pendingRequests}</div>
            <p className="text-xs text-amber-700 font-semibold mt-1">Waiting farmer confirmation</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-emerald-100 shadow-xs">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>CONFIRMED ORDERS</span>
              <CheckCircle2 className="w-4 h-4 text-[#1b6b2f]" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-2">{stats.acceptedOrders}</div>
            <p className="text-xs text-emerald-700 font-semibold mt-1">Accepted or completed</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-emerald-100 shadow-xs">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>DIRECT PURCHASES</span>
              <IndianRupee className="w-4 h-4 text-[#1b6b2f]" />
            </div>
            <div className="text-2xl font-extrabold text-[#1b6b2f] mt-2">
              ₹{Number(stats.totalSpend || 0).toLocaleString('en-IN')}
            </div>
            <p className="text-xs text-slate-500 font-semibold mt-1">Saved middleman margins</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-emerald-100 pb-3">
          <button
            type="button"
            onClick={() => setActiveTab('browse')}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition cursor-pointer ${
              activeTab === 'browse'
                ? 'bg-[#1b6b2f] text-white shadow-xs'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-emerald-50'
            }`}
          >
            Browse Crops ({crops.length})
          </button>
          <button
            type="button"
            onClick={handleOpenRequestsTab}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition inline-flex items-center gap-2 cursor-pointer ${
              activeTab === 'requests'
                ? 'bg-[#1b6b2f] text-white shadow-xs'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-emerald-50'
            }`}
          >
            <span>My Purchase Requests ({requests.length})</span>
            {stats.unreadUpdates > 0 && (
              <span className="px-2 py-0.5 rounded-full text-[11px] bg-amber-500 text-white">
                {stats.unreadUpdates}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('messages')}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition inline-flex items-center gap-2 cursor-pointer ${
              activeTab === 'messages'
                ? 'bg-[#1b6b2f] text-white shadow-xs'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-emerald-50'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Contact Farmers</span>
            {stats.unreadMessages > 0 && (
              <span className="px-2 py-0.5 rounded-full text-[11px] bg-amber-500 text-white">
                {stats.unreadMessages}
              </span>
            )}
          </button>
        </div>

        {/* TAB 1: BROWSE CROPS */}
        {activeTab === 'browse' && (
          <div className="space-y-5">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                loadCrops();
              }}
              className="bg-white rounded-2xl border border-emerald-100 p-4 grid sm:grid-cols-2 lg:grid-cols-5 gap-3 shadow-xs"
            >
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search crop name..."
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>
              <select
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  loadCrops({ category: e.target.value });
                }}
                className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-emerald-600"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>
                ))}
              </select>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                  placeholder="Filter location..."
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  min="0"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  placeholder="Min ₹"
                  className="px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
                />
                <input
                  type="number"
                  min="0"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  placeholder="Max ₹"
                  className="px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-[#1b6b2f] text-white text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Filter className="w-4 h-4" /> Filter
                </button>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-3 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </form>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {crops.map((crop) => (
                <CropCard
                  key={crop.id}
                  crop={crop}
                  actionLabel="Request & Contact"
                  onSelect={(c) => setSelectedCrop(c)}
                />
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: MY PURCHASE REQUESTS */}
        {activeTab === 'requests' && (
          <div className="space-y-4">
            {requests.length === 0 ? (
              <div className="bg-white rounded-3xl border border-emerald-100 p-12 text-center text-sm text-slate-500">
                You haven&apos;t sent any purchase requests yet. Browse crops to send your first direct request!
              </div>
            ) : (
              requests.map((req) => (
                <div
                  key={req.id}
                  className="bg-white rounded-2xl border border-emerald-100 shadow-xs p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    <img
                      src={req.cropImageUrl || '/images/crops/default-crop.svg'}
                      alt={req.cropName}
                      className="w-20 h-20 rounded-xl object-cover bg-emerald-50 shrink-0"
                    />
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-extrabold text-slate-900">{req.cropName}</h3>
                        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${REQUEST_BADGES[req.status]}`}>
                          {req.status}
                        </span>
                      </div>
                      <p className="text-sm font-bold text-[#1b6b2f]">
                        {req.requestedQuantity} {req.unit} @ ₹{req.offeredPricePerUnit}/{req.unit} • Total ₹
                        {Number(req.totalAmount).toLocaleString('en-IN')}
                      </p>
                      <p className="text-xs text-slate-700">
                        Farmer: <strong>{req.farmerName}</strong> ({req.farmerLocation})
                      </p>
                      <p className="text-xs text-slate-600 flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-emerald-700" />
                        <a href={`tel:${req.farmerPhone}`} className="font-semibold text-emerald-800 hover:underline">
                          {req.farmerPhone}
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 shrink-0">
                    {req.status === 'PENDING' && (
                      <button
                        type="button"
                        onClick={() => handleCancelRequest(req.id)}
                        className="px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <XCircle className="w-4 h-4" /> Cancel Request
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setChatPeer({
                          peerId: req.farmerId,
                          peerName: req.farmerName,
                          peerLocation: req.farmerLocation,
                          peerPhone: req.farmerPhone,
                          cropId: req.cropId,
                          cropName: req.cropName,
                        });
                        setActiveTab('messages');
                      }}
                      className="px-4 py-2 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-[#1b5e20] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4" /> Chat with Farmer
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 3: DIRECT CHAT */}
        {activeTab === 'messages' && (
          <ChatPanel initialPeer={chatPeer} onMessagesRead={loadDashboard} />
        )}
      </main>

      <Footer />

      <CropDetailModal
        crop={selectedCrop}
        onClose={() => setSelectedCrop(null)}
        onOrderSuccess={() => {
          loadDashboard();
        }}
        onOpenChat={(crop) => {
          setSelectedCrop(null);
          setChatPeer({
            peerId: crop.farmerId,
            peerName: crop.farmerName,
            peerBusinessName: crop.farmName,
            peerLocation: crop.farmerLocation,
            peerPhone: crop.farmerPhone,
            cropId: crop.id,
            cropName: crop.name,
          });
          setActiveTab('messages');
        }}
      />
    </div>
  );
}
