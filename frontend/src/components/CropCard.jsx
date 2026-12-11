import React from 'react';
import { Calendar, MapPin, Package, ShieldCheck, User } from 'lucide-react';

const STATUS_STYLES = {
  AVAILABLE: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  LOW_STOCK: 'bg-amber-100 text-amber-800 border-amber-200',
  SOLD_OUT: 'bg-rose-100 text-rose-800 border-rose-200',
};

export default function CropCard({ crop, onSelect, actionLabel = 'View & Contact', compact = false }) {
  const statusClass = STATUS_STYLES[crop.status] || STATUS_STYLES.AVAILABLE;
  const statusLabel = crop.status === 'LOW_STOCK' ? 'Low Stock' : crop.status === 'SOLD_OUT' ? 'Sold Out' : 'Available';

  return (
    <div className="group bg-white rounded-2xl border border-emerald-100 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
      <div className={`relative overflow-hidden bg-emerald-50 ${compact ? 'h-36' : 'h-48'}`}>
        <img
          src={crop.imageUrl || '/images/crops/default-crop.svg'}
          alt={crop.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.currentTarget.src = '/images/crops/default-crop.svg';
          }}
        />
        <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white/95 text-emerald-900 shadow-xs">
          {crop.category}
        </span>
        <span className={`absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${statusClass}`}>
          {statusLabel}
        </span>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-bold text-slate-900 text-base leading-snug line-clamp-1">
              {crop.name}
            </h3>
          </div>
          <p className="text-lg font-extrabold text-[#1b6b2f] mt-1">
            ₹{Number(crop.pricePerUnit).toLocaleString('en-IN')}{' '}
            <span className="text-xs font-semibold text-slate-500">/ {crop.unit}</span>
          </p>

          <div className="mt-2.5 space-y-1.5 text-xs text-slate-600">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
              <span className="truncate">{crop.location}</span>
            </div>
            {!compact && (
              <>
                <div className="flex items-center gap-1.5">
                  <Package className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <span>
                    Available: <strong className="text-slate-800">{crop.quantity} {crop.unit}</strong>
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <span className="flex items-center gap-1.5 truncate">
                    <User className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    <span className="truncate">{crop.farmerName}</span>
                  </span>
                  <span className="flex items-center gap-1 text-slate-500 shrink-0">
                    <Calendar className="w-3 h-3" />
                    {crop.harvestDate}
                  </span>
                </div>
              </>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onSelect(crop)}
          className="w-full py-2 px-3 rounded-xl bg-[#1b6b2f] text-white text-xs font-bold hover:bg-[#145323] transition flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>{actionLabel}</span>
        </button>
      </div>
    </div>
  );
}
