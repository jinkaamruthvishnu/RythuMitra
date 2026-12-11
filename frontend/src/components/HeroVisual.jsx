import React from 'react';

export function HeroFarmerIllustration() {
  return (
    <div className="relative w-full h-full min-h-[280px] flex items-end justify-center overflow-hidden">
      <svg viewBox="0 0 560 400" className="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#bce3ff" />
            <stop offset="65%" stopColor="#e8f7ee" />
            <stop offset="100%" stopColor="#81c784" />
          </linearGradient>
          <linearGradient id="field1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#66bb6a" />
            <stop offset="100%" stopColor="#2e7d32" />
          </linearGradient>
        </defs>
        <rect width="560" height="400" fill="url(#skyGrad)" />
        {/* Soft Sun & Clouds */}
        <circle cx="470" cy="70" r="36" fill="#fff9c4" opacity="0.85" />
        <g fill="#ffffff" opacity="0.85">
          <ellipse cx="140" cy="65" rx="45" ry="18" />
          <ellipse cx="170" cy="60" rx="30" ry="15" />
          <ellipse cx="340" cy="52" rx="48" ry="16" />
        </g>
        {/* Distant Trees */}
        <g fill="#2e7d32" opacity="0.8">
          <circle cx="95" cy="215" r="32" /><circle cx="125" cy="222" r="24" />
          <circle cx="450" cy="210" r="36" /><circle cx="490" cy="220" r="28" />
        </g>
        {/* Lush Green Crop Field */}
        <path d="M0 245 Q180 215 360 240 T560 230 L560 400 L0 400 Z" fill="#43a047" />
        <path d="M0 280 Q220 250 560 285 L560 400 L0 400 Z" fill="url(#field1)" />
        {/* Crop Rows */}
        <g stroke="#a5d6a7" strokeWidth="3" opacity="0.45">
          <line x1="20" y1="395" x2="170" y2="270" />
          <line x1="120" y1="395" x2="230" y2="270" />
          <line x1="420" y1="395" x2="340" y2="270" />
          <line x1="530" y1="395" x2="400" y2="270" />
        </g>
        {/* Smiling Indian Farmer Giving Thumbs Up */}
        {/* Shoulder & White Kurta */}
        <path d="M165 400 C175 305 215 268 280 268 C345 268 385 305 395 400 Z" fill="#ffffff" />
        <path d="M250 270 L280 325 L310 270" fill="none" stroke="#e2e8f0" strokeWidth="4" />
        {/* Traditional Cotton Shawl (Khanduva) */}
        <path d="M320 272 C345 280 355 340 348 400 L315 400 C320 340 315 290 302 272 Z" fill="#f3e5ab" />
        {/* Neck & Head */}
        <rect x="262" y="232" width="36" height="44" rx="14" fill="#b8764c" />
        <ellipse cx="280" cy="192" rx="46" ry="54" fill="#c6865c" />
        {/* Turban (Pagdi) */}
        <path d="M225 182 C220 132 250 112 282 112 C314 112 342 132 335 182 C315 168 245 168 225 182 Z" fill="#fafafa" />
        <path d="M230 154 Q280 138 330 156" stroke="#e2e8f0" strokeWidth="4" fill="none" />
        <path d="M236 136 Q282 122 324 138" stroke="#e2e8f0" strokeWidth="3.5" fill="none" />
        {/* Friendly Face & Smile */}
        <circle cx="262" cy="190" r="4.5" fill="#1e293b" />
        <circle cx="298" cy="190" r="4.5" fill="#1e293b" />
        <path d="M252 178 Q262 173 272 178" stroke="#475569" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M288 178 Q298 173 308 178" stroke="#475569" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        {/* Mustache & Warm Smile */}
        <path d="M260 212 Q280 202 300 212" stroke="#475569" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M266 218 Q280 232 294 218 Z" fill="#ffffff" />
        {/* Thumbs-Up Arm */}
        <path d="M185 335 C150 320 142 278 164 252 L192 266 C180 285 188 308 212 318 Z" fill="#ffffff" />
        <circle cx="176" cy="248" r="20" fill="#c6865c" />
        <rect x="170" y="208" width="14" height="32" rx="7" fill="#c6865c" />
      </svg>
      <div className="hidden sm:block absolute top-6 right-5 text-right pointer-events-none">
        <p className="font-handwriting text-2xl lg:text-3xl font-bold text-[#145323] leading-tight drop-shadow-xs">
          Support Farmers...
          <br />
          Build a Stronger India
        </p>
      </div>
    </div>
  );
}

export function FarmerCardIllustration() {
  return (
    <svg viewBox="0 0 120 100" className="w-24 h-20 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="52" r="44" fill="#dcedc8" />
      <path d="M34 90 C38 68 48 62 60 62 C72 62 82 68 86 90 Z" fill="#1b6b2f" />
      <circle cx="60" cy="44" r="15" fill="#d99b66" />
      <path d="M36 34 C40 20 80 20 84 34 Z" fill="#f9a825" />
      <rect x="30" y="32" width="60" height="6" rx="3" fill="#fbc02d" />
      <circle cx="55" cy="43" r="2" fill="#1e293b" />
      <circle cx="65" cy="43" r="2" fill="#1e293b" />
      <path d="M55 50 Q60 54 65 50" stroke="#1e293b" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M90 68 Q102 52 98 34 Q86 44 90 68Z" fill="#fdd835" />
    </svg>
  );
}

export function OwnerCardIllustration() {
  return (
    <svg viewBox="0 0 120 100" className="w-24 h-20 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="52" r="44" fill="#fef3c7" />
      <rect x="28" y="42" width="64" height="44" rx="6" fill="#fffbeb" stroke="#92400e" strokeWidth="3" />
      <path d="M22 42 L30 22 L90 22 L98 42 Z" fill="#b45309" />
      <path d="M36 22 L38 42 M52 22 L52 42 M68 22 L68 42 M84 22 L82 42" stroke="#fef3c7" strokeWidth="4" />
      <rect x="46" y="56" width="28" height="30" rx="3" fill="#fde68a" stroke="#92400e" strokeWidth="2.5" />
      <circle cx="60" cy="52" r="2.5" fill="#92400e" />
    </svg>
  );
}
