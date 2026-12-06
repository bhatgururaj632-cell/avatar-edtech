import React, { useMemo } from "react";

export default function AvatarMascot({ size = "md", active = false, float = false }) {
  const uid = useMemo(() => Math.random().toString(36).slice(2, 7), []);
  const dims =
    size === "sm"
      ? "w-8 h-8"
      : size === "lg"
      ? "w-24 h-24 sm:w-28 sm:h-28"
      : "w-9 h-9";

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none shrink-0 ${dims} ${
        float ? "animate-gentle-float" : ""
      }`}
    >
      {active && (
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#00C8F0]/25 blur-md scale-110 pointer-events-none"
        />
      )}
      <svg
        viewBox="0 0 220 210"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible relative z-10"
        aria-label="AVATAR AI Mascot"
      >
        <defs>
          <linearGradient id={`avBody_${uid}`} x1="40" y1="60" x2="175" y2="185" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00C8F0" />
            <stop offset="55%" stopColor="#1769FF" />
            <stop offset="100%" stopColor="#0B2257" />
          </linearGradient>
          <linearGradient id={`avRing_${uid}`} x1="25" y1="145" x2="185" y2="95" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00C8F0" />
            <stop offset="55%" stopColor="#BAE6FD" />
            <stop offset="100%" stopColor="#18C78E" />
          </linearGradient>
          <linearGradient id={`avCap_${uid}`} x1="65" y1="18" x2="155" y2="55" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1769FF" />
            <stop offset="100%" stopColor="#00C8F0" />
          </linearGradient>
          <linearGradient id={`avHead_${uid}`} x1="80" y1="65" x2="135" y2="130" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E6F2FF" />
          </linearGradient>
        </defs>

        <path
          d="M 42 128 C 22 146, 52 162, 118 142 C 168 127, 192 104, 174 92"
          stroke={`url(#avRing_${uid})`}
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.5"
        />
        <path
          d="M 108 56 C 95 56, 86 64, 80 78 L 44 176 C 42 181, 46 185, 51 185 L 77 185 C 82 185, 85 182, 87 177 L 95 154 L 132 154 L 140 177 C 142 182, 145 185, 150 185 L 175 185 C 180 185, 184 181, 182 176 L 138 78 C 132 64, 121 56, 108 56 Z"
          fill={`url(#avBody_${uid})`}
        />
        <path d="M 98 142 L 128 142 L 122 126 L 104 126 Z" fill="#071A45" opacity="0.4" />
        <rect
          x="78"
          y="68"
          width="62"
          height="54"
          rx="26"
          fill={`url(#avHead_${uid})`}
          stroke="#BAE6FD"
          strokeWidth="2.5"
        />
        <rect x="86" y="79" width="46" height="28" rx="14" fill="#071A45" />
        <path d="M 94 94 C 96 89, 102 89, 104 94" stroke="#00C8F0" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M 114 94 C 116 89, 122 89, 124 94" stroke="#00C8F0" strokeWidth="3.4" strokeLinecap="round" />
        <path
          d="M 34 134 C 24 156, 75 162, 134 138 C 174 122, 194 100, 178 90"
          stroke={`url(#avRing_${uid})`}
          strokeWidth="7.5"
          strokeLinecap="round"
        />
        <g>
          <path d="M 86 44 L 86 54 C 98 59, 120 59, 132 54 L 132 44 Z" fill="#0B2257" />
          <polygon points="109,18 62,36 109,52 156,36" fill={`url(#avCap_${uid})`} />
          <path d="M 109 35 L 143 41 L 143 58" stroke="#00C8F0" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="143" cy="60" r="3.5" fill="#18C78E" />
        </g>
        <path d="M 176 42 L 179 51 L 188 54 L 179 57 L 176 66 L 173 57 L 164 54 L 173 51 Z" fill="#00C8F0" />
        <path d="M 193 64 L 195 69 L 200 71 L 195 73 L 193 78 L 191 73 L 186 71 L 191 69 Z" fill="#18C78E" />
      </svg>
    </div>
  );
}