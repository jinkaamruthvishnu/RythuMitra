import React from 'react';

export default function Logo({ dark = false, compact = false }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-sm ${
        dark ? 'bg-white/15 ring-1 ring-white/25' : 'bg-gradient-to-br from-[#1b6b2f] to-[#2e8b44]'
      }`}>
        <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none">
          <path
            d="M7 28C13 24 27 24 33 28C30 33 25 35 20 35C15 35 10 33 7 28Z"
            fill={dark ? '#a5d6a7' : '#dcedc8'}
          />
          <path
            d="M20 26V13"
            stroke="#ffffff"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M20 19C14 18 11 13 11 8C16 8 20 12 20 19Z"
            fill="#ffffff"
          />
          <path
            d="M20 16C25 15 29 11 29 6C24 6 20 10 20 16Z"
            fill="#c8e6c9"
          />
        </svg>
      </div>
      <div>
        <div className="text-xl font-extrabold tracking-tight leading-none flex items-center">
          <span className={dark ? 'text-white' : 'text-[#1b5e20]'}>Rythu</span>
          <span className={dark ? 'text-[#c8e6c9]' : 'text-slate-900'}>Mitra</span>
        </div>
        {!compact && (
          <p className={`text-[11px] font-medium mt-0.5 ${dark ? 'text-emerald-100/80' : 'text-emerald-800/80'}`}>
            Farmers to Owners – Directly!
          </p>
        )}
      </div>
    </div>
  );
}
