import React, { useEffect, useState } from 'react';
import {
  Bell,
  Calendar,
  CheckCircle2,
  Edit3,
  ImagePlus,
  IndianRupee,
  MapPin,
  MessageSquare,
  Package,
  Phone,
  Plus,
  ShoppingBag,
  Sprout,
  Trash2,
  TrendingUp,
  X,
  XCircle,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ChatPanel from '../components/ChatPanel';
import { farmerApi, uploadApi } from '../api/client';
import { useAuth } from '../context/AuthContext';

const CATEGORIES = ['Vegetables', 'Grains & Paddy', 'Spices', 'Fruits', 'Pulses', 'Commercial Crops'];

const SAMPLE_IMAGES = [
  { label: 'Tomatoes', url: '/images/crops/tomatoes.svg' },
  { label: 'Paddy / Rice', url: '/images/crops/paddy.svg' },
  { label: 'Red Chillies', url: '/images/crops/chillies.svg' },
  { label: 'Turmeric', url: '/images/crops/turmeric.svg' },
  { label: 'Mangoes', url: '/images/crops/mangoes.svg' },
  { label: 'Red Onions', url: '/images/crops/onions.svg' },
  { label: 'Sweet Corn', url: '/images/crops/corn.svg' },
  { label: 'Pulses / Dal', url: '/images/crops/pulses.svg' },
];

const REQUEST_BADGES = {
  PENDING: 'bg-amber-100 text-amber-800 border-amber-200',
  ACCEPTED: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  COMPLETED: 'bg-sky-100 text-sky-800 border-sky-200',
  REJECTED: 'bg-rose-100 text-rose-800 border-rose-200',
  CANCELLED: 'bg-slate-100 text-slate-600 border-slate-200',
};

export default function FarmerDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('crops');
  const [crops, setCrops] = useState([]);
  const [requests, setRequests] = useState([]);
  const [stats, setStats] = useState({
    totalListings: 0,
    activeListings: 0,
    pendingRequests: 0,
    completedSales: 0,
    totalRevenue: 0,
    unreadRequests: 0,
    unreadMessages: 0,
  });
  const [loading, setLoading] = useState(true);
  const [chatPeer, setChatPeer] = useState(null);

  // Add/Edit Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCrop, setEditingCrop] = useState(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [savingCrop, setSavingCrop] = useState(false);
  const [formError, setFormError] = useState('');
  const [form, setForm] = useState({
    name: '',
    category: 'Vegetables',
    quantity: '',
    unit: 'kg',
    pricePerUnit: '',
    location: user?.location || '',
    harvestDate: new Date().toISOString().split('T')[0],
    description: '',
    imageUrl: '/images/crops/tomatoes.svg',
  });

  const loadDashboard = async () => {
    try {
      const [cropsRes, reqRes, statsRes] = await Promise.all([
        farmerApi.getCrops(),
        farmerApi.getRequests(),
        farmerApi.getStats(),
      ]);
      setCrops(cropsRes.data);
      setRequests(reqRes.data);
      setStats(statsRes.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const openAddModal = () => {
    setEditingCrop(null);
    setFormError('');
    setForm({
      name: '',
      category: 'Vegetables',
      quantity: '',
      unit: 'kg',
      pricePerUnit: '',
      location: user?.location || '',
      harvestDate: new Date().toISOString().split('T')[0],
      description: '',
      imageUrl: '/images/crops/tomatoes.svg',
    });
    setModalOpen(true);
  };

  const openEditModal = (crop) => {
    setEditingCrop(crop);
    setFormError('');
    setForm({
      name: crop.name,
      category: crop.category,
      quantity: crop.quantity,
      unit: crop.unit,
      pricePerUnit: crop.pricePerUnit,
      location: crop.location,
      harvestDate: crop.harvestDate,
      description: crop.description || '',
      imageUrl: crop.imageUrl || '/images/crops/default-crop.svg',
    });
    setModalOpen(true);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    setFormError('');
    try {
      const res = await uploadApi.uploadCropImage(file);
      setForm((prev) => ({ ...prev, imageUrl: res.data.imageUrl }));
    } catch (err) {
      setFormError(err.response?.data?.message || 'Image upload failed');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSaveCrop = async (e) => {
    e.preventDefault();
    setFormError('');
    setSavingCrop(true);
    try {
      const payload = {
        ...form,
        quantity: Number(form.quantity),
        pricePerUnit: Number(form.pricePerUnit),
      };
      if (editingCrop) {
        await farmerApi.updateCrop(editingCrop.id, payload);
      } else {
        await farmerApi.createCrop(payload);
      }
      setModalOpen(false);
      await loadDashboard();
    } catch (err) {
      setFormError(err.response?.data?.message || 'Could not save crop listing');
    } finally {
      setSavingCrop(false);
    }
  };

  const handleDeleteCrop = async (id) => {
    if (!window.confirm('Delete this crop listing permanently?')) return;
    await farmerApi.deleteCrop(id);
    await loadDashboard();
  };

  const handleStatusChange = async (requestId, status) => {
    await farmerApi.updateRequestStatus(requestId, status);
    await loadDashboard();
  };

  const handleOpenRequestsTab = async () => {
    setActiveTab('requests');
    if (stats.unreadRequests > 0) {
      await farmerApi.markNotificationsRead();
      await loadDashboard();
    }
  };

  const totalNotifications = (stats.unreadRequests || 0) + (stats.unreadMessages || 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6FAF5]">
      <Navbar unreadCount={totalNotifications} />

      {/* Farmer Header Banner */}
      <div className="bg-gradient-to-r from-[#145323] to-[#1b6b2f] text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-white/15 px-3 py-1 rounded-full mb-2">
              <Sprout className="w-3.5 h-3.5" /> Farmer Dashboard
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold">
              Namaste, {user?.fullName}
            </h1>
            <p className="text-emerald-100 text-sm mt-0.5">
              {user?.businessName ? `${user.businessName} • ` : ''}{user?.location} • Direct Sell, Zero Commission
            </p>
          </div>
          <button
            type="button"
            onClick={openAddModal}
            className="px-5 py-3 rounded-2xl bg-white text-[#1b5e20] font-extrabold text-sm shadow-md hover:bg-emerald-50 transition inline-flex items-center gap-2 self-start md:self-auto cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Crop</span>
          </button>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-6">
        {/* Notifications Alert */}
        {totalNotifications > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-500 text-white flex items-center justify-center shrink-0">
                <Bell className="w-5 h-5" />
              </div>
              <div className="text-sm">
                <p className="font-extrabold text-amber-950">You have new buyer activity!</p>
                <p className="text-amber-800 text-xs">
                  {stats.unreadRequests > 0 ? `${stats.unreadRequests} new purchase request(s)` : ''}
                  {stats.unreadRequests > 0 && stats.unreadMessages > 0 ? ' and ' : ''}
                  {stats.unreadMessages > 0 ? `${stats.unreadMessages} unread message(s)` : ''}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              {stats.unreadRequests > 0 && (
                <button
                  type="button"
                  onClick={handleOpenRequestsTab}
                  className="px-3.5 py-1.5 rounded-xl bg-amber-600 text-white text-xs font-bold cursor-pointer"
                >
                  View Requests
                </button>
              )}
              {stats.unreadMessages > 0 && (
                <button
                  type="button"
                  onClick={() => setActiveTab('messages')}
                  className="px-3.5 py-1.5 rounded-xl bg-[#1b6b2f] text-white text-xs font-bold cursor-pointer"
                >
                  Open Messages
                </button>
              )}
            </div>
          </div>
        )}

        {/* Dashboard Statistics Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-emerald-100 shadow-xs">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>TOTAL LISTINGS</span>
              <Package className="w-4 h-4 text-[#1b6b2f]" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-2">{stats.totalListings}</div>
            <p className="text-xs text-emerald-700 font-semibold mt-1">{stats.activeListings} active in market</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-emerald-100 shadow-xs">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>PENDING REQUESTS</span>
              <ShoppingBag className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-2">{stats.pendingRequests}</div>
            <p className="text-xs text-amber-700 font-semibold mt-1">Awaiting your approval</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-emerald-100 shadow-xs">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>ACCEPTED / SOLD</span>
              <TrendingUp className="w-4 h-4 text-[#1b6b2f]" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-2">{stats.completedSales}</div>
            <p className="text-xs text-emerald-700 font-semibold mt-1">Direct buyer deals</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-emerald-100 shadow-xs">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>DIRECT REVENUE</span>
              <IndianRupee className="w-4 h-4 text-[#1b6b2f]" />
            </div>
            <div className="text-2xl font-extrabold text-[#1b6b2f] mt-2">
              ₹{Number(stats.totalRevenue || 0).toLocaleString('en-IN')}
            </div>
            <p className="text-xs text-slate-500 font-semibold mt-1">0% commission deducted</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-emerald-100 pb-3">
          <button
            type="button"
            onClick={() => setActiveTab('crops')}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition cursor-pointer ${
              activeTab === 'crops'
                ? 'bg-[#1b6b2f] text-white shadow-xs'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-emerald-50'
            }`}
          >
            My Crop Listings ({crops.length})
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
            <span>Purchase Requests ({requests.length})</span>
            {stats.unreadRequests > 0 && (
              <span className="px-2 py-0.5 rounded-full text-[11px] bg-amber-500 text-white">
                {stats.unreadRequests}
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
            <span>Buyer Messages</span>
            {stats.unreadMessages > 0 && (
              <span className="px-2 py-0.5 rounded-full text-[11px] bg-amber-500 text-white">
                {stats.unreadMessages}
              </span>
            )}
          </button>
        </div>

        {/* TAB 1: MY CROP LISTINGS */}
        {activeTab === 'crops' && (
          <div>
            {loading ? (
              <div className="p-12 text-center text-sm text-slate-500">Loading your crop listings...</div>
            ) : crops.length === 0 ? (
              <div className="bg-white rounded-3xl border border-emerald-100 p-12 text-center space-y-3">
                <Sprout className="w-12 h-12 text-emerald-300 mx-auto" />
                <h3 className="text-lg font-extrabold text-slate-900">No crops listed yet</h3>
                <p className="text-sm text-slate-600">
                  Add your first harvest listing so supermarkets, hotels, and shop owners can buy directly from you.
                </p>
                <button
                  type="button"
                  onClick={openAddModal}
                  className="px-5 py-2.5 rounded-xl bg-[#1b6b2f] text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add New Crop
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {crops.map((crop) => (
                  <div
                    key={crop.id}
                    className="bg-white rounded-2xl border border-emerald-100 shadow-xs overflow-hidden flex flex-col"
                  >
                    <div className="relative h-44 bg-emerald-50">
                      <img
                        src={crop.imageUrl || '/images/crops/default-crop.svg'}
                        alt={crop.name}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white/95 text-emerald-900">
                        {crop.category}
                      </span>
                      <span
                        className={`absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          crop.status === 'SOLD_OUT'
                            ? 'bg-rose-100 text-rose-800'
                            : crop.status === 'LOW_STOCK'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {crop.status.replace('_', ' ')}
                      </span>
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <h3 className="font-extrabold text-slate-900 text-base">{crop.name}</h3>
                        <p className="text-lg font-extrabold text-[#1b6b2f] mt-0.5">
                          ₹{Number(crop.pricePerUnit).toLocaleString('en-IN')} / {crop.unit}
                        </p>
                        <div className="mt-2 space-y-1 text-xs text-slate-600">
                          <div className="flex items-center gap-1.5">
                            <Package className="w-3.5 h-3.5 text-emerald-700" />
                            <span>Available: <strong>{crop.quantity} {crop.unit}</strong></span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-emerald-700" />
                            <span>{crop.location}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-emerald-700" />
                            <span>Harvest: {crop.harvestDate}</span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => openEditModal(crop)}
                          className="py-2 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-[#1b5e20] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteCrop(crop.id)}
                          className="py-2 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: PURCHASE REQUESTS */}
        {activeTab === 'requests' && (
          <div className="space-y-4">
            {requests.length === 0 ? (
              <div className="bg-white rounded-3xl border border-emerald-100 p-12 text-center text-sm text-slate-500">
                No purchase requests received yet. Buyers will appear here as soon as they request your crops!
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
                        Order: {req.requestedQuantity} {req.unit} @ ₹{req.offeredPricePerUnit}/{req.unit} = Total ₹
                        {Number(req.totalAmount).toLocaleString('en-IN')}
                      </p>
                      <p className="text-xs text-slate-700">
                        Buyer: <strong>{req.ownerName}</strong>
                        {req.ownerBusinessName ? ` (${req.ownerBusinessName} - ${req.ownerBusinessType})` : ''} •{' '}
                        {req.ownerLocation}
                      </p>
                      <p className="text-xs text-slate-600 flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-emerald-700" />
                        <span>{req.ownerPhone}</span>
                        {req.deliveryLocation && <span>• Delivery: {req.deliveryLocation}</span>}
                      </p>
                      {req.message && (
                        <p className="text-xs italic text-slate-600 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100 mt-1">
                          &ldquo;{req.message}&rdquo;
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {req.status === 'PENDING' && (
                      <>
                        <button
                          type="button"
                          onClick={() => handleStatusChange(req.id, 'ACCEPTED')}
                          className="px-4 py-2 rounded-xl bg-[#1b6b2f] hover:bg-[#145323] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <CheckCircle2 className="w-4 h-4" /> Accept Order
                        </button>
                        <button
                          type="button"
                          onClick={() => handleStatusChange(req.id, 'REJECTED')}
                          className="px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <XCircle className="w-4 h-4" /> Reject
                        </button>
                      </>
                    )}
                    {req.status === 'ACCEPTED' && (
                      <button
                        type="button"
                        onClick={() => handleStatusChange(req.id, 'COMPLETED')}
                        className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <CheckCircle2 className="w-4 h-4" /> Mark Completed
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setChatPeer({
                          peerId: req.ownerId,
                          peerName: req.ownerName,
                          peerBusinessName: req.ownerBusinessName,
                          peerLocation: req.ownerLocation,
                          peerPhone: req.ownerPhone,
                          cropId: req.cropId,
                          cropName: req.cropName,
                        });
                        setActiveTab('messages');
                      }}
                      className="px-4 py-2 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-[#1b5e20] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4" /> Chat with Buyer
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 3: DIRECT MESSAGES */}
        {activeTab === 'messages' && (
          <ChatPanel initialPeer={chatPeer} onMessagesRead={loadDashboard} />
        )}
      </main>

      {/* ADD / EDIT CROP MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/55 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-emerald-100">
            <div className="sticky top-0 bg-white px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-slate-900">
                {editingCrop ? 'Edit Crop Listing' : 'Add New Crop Listing'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCrop} className="p-6 space-y-4">
              {formError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
                  {formError}
                </div>
              )}

              {/* Image Upload + Preview */}
              <div className="grid sm:grid-cols-12 gap-4 items-center bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100">
                <div className="sm:col-span-4 h-28 rounded-xl overflow-hidden bg-white border border-emerald-100">
                  <img
                    src={form.imageUrl}
                    alt="Crop preview"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="sm:col-span-8 space-y-2">
                  <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1b6b2f] text-white text-xs font-bold cursor-pointer hover:bg-[#145323]">
                    <ImagePlus className="w-4 h-4" />
                    <span>{uploadingImage ? 'Uploading...' : 'Upload Crop Image'}</span>
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                  <p className="text-[11px] text-slate-500">Or pick a quick sample crop photo:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {SAMPLE_IMAGES.map((img) => (
                      <button
                        key={img.url}
                        type="button"
                        onClick={() => setForm({ ...form, imageUrl: img.url })}
                        className={`px-2 py-0.5 rounded-lg text-[10px] font-bold border cursor-pointer ${
                          form.imageUrl === img.url
                            ? 'bg-emerald-700 text-white border-emerald-700'
                            : 'bg-white text-slate-700 border-slate-200'
                        }`}
                      >
                        {img.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Crop Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Fresh Tomatoes"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-emerald-600"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Available Quantity</label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      min="0"
                      step="any"
                      required
                      value={form.quantity}
                      onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                      placeholder="e.g. 500"
                      className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
                    />
                    <select
                      value={form.unit}
                      onChange={(e) => setForm({ ...form, unit: e.target.value })}
                      className="w-28 px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-emerald-600"
                    >
                      <option value="kg">kg</option>
                      <option value="quintal">quintal</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Price per {form.unit} (₹)
                  </label>
                  <input
                    type="number"
                    min="1"
                    step="any"
                    required
                    value={form.pricePerUnit}
                    onChange={(e) => setForm({ ...form, pricePerUnit: e.target.value })}
                    placeholder="e.g. 22"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Farm Location</label>
                  <input
                    type="text"
                    required
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    placeholder="e.g. Kadapa, AP"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Harvest Date</label>
                  <input
                    type="date"
                    required
                    value={form.harvestDate}
                    onChange={(e) => setForm({ ...form, harvestDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Crop Description</label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Describe crop grade, organic practices, packaging, and pickup notes..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold text-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingCrop}
                  className="px-6 py-2.5 rounded-xl bg-[#1b6b2f] hover:bg-[#145323] text-white text-sm font-bold cursor-pointer"
                >
                  {savingCrop ? 'Saving...' : editingCrop ? 'Update Crop' : 'Publish Crop'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
