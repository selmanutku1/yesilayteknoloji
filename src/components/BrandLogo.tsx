import React, { useId } from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const crescentGradId = `ytCrescentGrad-${uid}`;
  const glowGradId = `ytGlowGrad-${uid}`;

  const mainTextColor = variant === 'light' ? 'text-white' : 'text-[#04241C]';
  const subTextColor = variant === 'light' ? 'text-emerald-100/85' : 'text-[#083A2C]/80';

  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="44"
        height="40"
        viewBox="0 0 48 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id={crescentGradId} x1="8" y1="6" x2="39" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#14B85A" />
            <stop offset="55%" stopColor="#22E575" />
            <stop offset="100%" stopColor="#7CFFB2" />
          </linearGradient>
          <linearGradient id={glowGradId} x1="12" y1="4" x2="40" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22E575" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#0EA54F" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {/* Subtle ambient halo */}
        <circle cx="25" cy="22" r="17" fill={`url(#${glowGradId})`} />

        {/* Stylized crescent */}
        <path
          d="M34.8 9.2C31.7 6.8 27.8 5.4 23.6 5.4C14.1 5.4 6.4 12.9 6.4 22.1C6.4 31.3 14.1 38.8 23.6 38.8C28.4 38.8 32.7 36.9 35.8 33.8C32.7 35.2 29.2 35.6 25.6 34.7C18.5 32.9 14.1 25.9 15.8 18.8C17.2 13.1 22.2 9.1 27.9 8.7C30.3 8.5 32.7 8.7 34.8 9.2Z"
          fill={`url(#${crescentGradId})`}
        />

        {/* Digital pixel nodes emerging from left arc */}
        <rect x="3" y="13" width="4.2" height="4.2" rx="0.8" fill="#22E575" opacity="0.9" />
        <rect x="9.5" y="10" width="3.4" height="3.4" rx="0.6" fill="#63F8A2" />
        <rect x="2" y="20" width="3.5" height="3.5" rx="0.6" fill="#1AD56B" opacity="0.7" />
        <rect x="8.5" y="18.5" width="4.4" height="4.4" rx="0.8" fill="#04241C" opacity="0.55" />
        <rect x="11" y="25" width="3.2" height="3.2" rx="0.6" fill="#22E575" />
        <rect x="5.5" y="26.5" width="2.8" height="2.8" rx="0.5" fill="#1AD56B" opacity="0.75" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[17px] font-extrabold tracking-[0.04em] ${mainTextColor}`}
        >
          YEŞİLAY
        </span>
        <span
          className={`mt-0.5 text-[9.5px] font-semibold tracking-[0.16em] ${subTextColor}`}
        >
          TEKNOLOJİ A.Ş.
        </span>
      </span>
    </span>
  );
};
