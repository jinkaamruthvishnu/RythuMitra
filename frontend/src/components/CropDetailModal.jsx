import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  Mail,
  MapPin,
  MessageSquare,
  Package,
  Phone,
  Send,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ownerApi } from '../api/client';

export default function CropDetailModal({ crop, onClose, onOrderSuccess, onOpenChat }) {
  const { user } = useAuth();
  const [requestedQuantity, setRequestedQuantity] = useState(1);
  const [offeredPricePerUnit, setOfferedPricePerUnit] = useState(0);
  const [deliveryLocation, setDeliveryLocation] = useState(user?.location || '');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    if (crop) {
      const defaultQty =
        crop.unit === 'quintal' ? Math.min(5, crop.quantity || 1) : Math.min(50, crop.quantity || 1);
      setRequestedQuantity(defaultQty);
      setOfferedPricePerUnit(crop.pricePerUnit || 0);
      setDeliveryLocation(user?.location || '');
      setMessage('');
      setError('');
      setSuccessMsg('');
    }
  }, [crop, user?.location]);

  if (!crop) return null;

  const estimatedTotal = (Number(requestedQuantity || 0) * Number(offeredPricePerUnit || 0)).toLocaleString('en-IN', {
    maximumFractionDigits: 2,
  });

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!requestedQuantity || Number(requestedQuantity) <= 0) {
      setError('Please enter a valid required quantity');
      return;
    }
    if (Number(requestedQuantity) > crop.quantity) {
      setError(`Only ${crop.quantity} ${crop.unit} is currently available`);
      return;
    }

    setSubmitting(true);
    try {
      await ownerApi.createRequest({
        cropId: crop.id,
        requestedQuantity: Number(requestedQuantity),
        offeredPricePerUnit: Number(offeredPricePerUnit),
        deliveryLocation: deliveryLocation.trim() || user?.location,
        message: message.trim(),
      });
      setSuccessMsg('Purchase request sent directly to the farmer!');
      if (onOrderSuccess) onOrderSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not send purchase request');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/55 backdrop-blur-xs">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-emerald-100">
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-xs px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              {crop.category} • Direct Farm Listing
            </span>
            <h2 className="text-xl font-extrabold text-slate-900">{crop.name}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 grid md:grid-cols-2 gap-6">
          {/* Left: Crop Image & Details */}
          <div className="space-y-4">
            <div className="h-56 rounded-2xl overflow-hidden bg-emerald-50 border border-emerald-100">
              <img
                src={crop.imageUrl || '/images/crops/default-crop.svg'}
                alt={crop.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = '/images/crops/default-crop.svg';
                }}
              />
            </div>

            <div className="bg-emerald-50/70 rounded-2xl p-4 border border-emerald-100 space-y-2.5">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-semibold text-slate-600">Direct Farm Price</span>
                <span className="text-2xl font-extrabold text-[#1b6b2f]">
                  ₹{Number(crop.pricePerUnit).toLocaleString('en-IN')} / {crop.unit}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-700 pt-1 border-t border-emerald-100">
                <div className="flex items-center gap-1.5">
                  <Package className="w-4 h-4 text-emerald-700" />
                  <span>Stock: <strong>{crop.quantity} {crop.unit}</strong></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-emerald-700" />
                  <span>Harvest: <strong>{crop.harvestDate}</strong></span>
                </div>
                <div className="col-span-2 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-emerald-700" />
                  <span>Farm Location: <strong>{crop.location}</strong></span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                Produce Description
              </h4>
              <p className="text-sm text-slate-700 leading-relaxed">
                {crop.description || 'Fresh farm-direct agricultural produce harvested without middlemen.'}
              </p>
            </div>

            {/* Farmer Contact Info Card */}
            <div className="rounded-2xl border border-slate-200 p-4 bg-slate-50 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" /> Verified Farmer Profile
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <User className="w-4 h-4 text-emerald-700" />
                <span>{crop.farmerName}</span>
                {crop.farmName && (
                  <span className="text-xs font-medium text-slate-500">({crop.farmName})</span>
                )}
              </div>
              {crop.farmerPhone ? (
                <div className="space-y-1 text-xs text-slate-700 pt-1">
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-emerald-700" />
                    <a href={`tel:${crop.farmerPhone}`} className="font-semibold text-emerald-800 hover:underline">
                      {crop.farmerPhone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-emerald-700" />
                    <a href={`mailto:${crop.farmerEmail}`} className="text-slate-700 hover:underline">
                      {crop.farmerEmail}
                    </a>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-slate-600">
                  Sign in as an Owner/Buyer to view direct phone & email and message the farmer.
                </p>
              )}
            </div>
          </div>

          {/* Right: Purchase Request / Direct Contact */}
          <div className="flex flex-col justify-between">
            {!user ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-4 my-auto">
                <h3 className="text-lg font-extrabold text-slate-900">
                  Buy Directly from {crop.farmerName}
                </h3>
                <p className="text-sm text-slate-600">
                  Buy fresh produce directly from farmers—0% commission.
                </p>
              </div>
            ) : user.role === 'FARMER' ? (
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 text-center space-y-3 my-auto">
                <h3 className="text-base font-extrabold text-amber-900">Logged in as Farmer</h3>
                <p className="text-sm text-amber-800">
                  You are viewing this listing in marketplace preview mode. Purchase requests can be sent by Owner / Buyer accounts.
                </p>
                <Link
                  to="/farmer-dashboard"
                  className="inline-block px-5 py-2 rounded-xl bg-[#1b6b2f] text-white text-sm font-bold"
                >
                  Go to Farmer Dashboard
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmitOrder} className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-extrabold text-slate-900">Send Purchase Request</h3>
                  {onOpenChat && (
                    <button
                      type="button"
                      onClick={() => onOpenChat(crop)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-[#1b5e20] hover:bg-emerald-100 cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      Chat with Farmer
                    </button>
                  )}
                </div>

                {error && (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
                    {error}
                  </div>
                )}
                {successMsg && (
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{successMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Required Quantity ({crop.unit})
                    </label>
                    <input
                      type="number"
                      min="1"
                      max={crop.quantity}
                      step="any"
                      value={requestedQuantity}
                      onChange={(e) => setRequestedQuantity(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Offered Price (₹ / {crop.unit})
                    </label>
                    <input
                      type="number"
                      min="1"
                      step="any"
                      value={offeredPricePerUnit}
                      onChange={(e) => setOfferedPricePerUnit(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Delivery / Pickup Address
                  </label>
                  <input
                    type="text"
                    value={deliveryLocation}
                    onChange={(e) => setDeliveryLocation(e.target.value)}
                    placeholder="e.g. FreshMart Hub, Hyderabad"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Note to Farmer (packaging, delivery date, quality)
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Hi, we would like fresh morning harvest crates delivered this week..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                  />
                </div>

                <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-600">Estimated Total Value</span>
                  <span className="text-xl font-extrabold text-[#1b6b2f]">₹{estimatedTotal}</span>
                </div>

                <button
                  type="submit"
                  disabled={submitting || crop.status === 'SOLD_OUT'}
                  className="w-full py-3 px-4 rounded-xl bg-[#1b6b2f] text-white text-sm font-bold hover:bg-[#145323] disabled:opacity-50 transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Sending Request...' : 'Confirm Direct Purchase Request'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
