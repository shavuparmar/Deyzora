export default function BrandLogo({ variant = 'light', className = '' }) {
  const isDarkSurface = variant === 'dark';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none group ${className}`}>
      {/* Directly aligned with public/Logo.svg hexagonal facet emblem */}
      <svg
        width="36"
        height="36"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 group-hover:scale-105"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="dl-azure" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0070F3" />
            <stop offset="100%" stopColor="#00C6FF" />
          </linearGradient>
          <linearGradient id="dl-teal" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#14B8A6" />
            <stop offset="100%" stopColor="#0070F3" />
          </linearGradient>
        </defs>
        <path
          d="M 50,5 L 88,27 L 88,73 L 50,95 L 12,73 L 12,27 Z"
          stroke="url(#dl-azure)"
          strokeWidth="5.5"
          fill="#0A0A0C"
          strokeLinejoin="round"
        />
        <path
          d="M 32,28 L 54,28 C 66,28 73,35 73,50 C 73,65 66,72 54,72 L 32,72 Z"
          fill="url(#dl-azure)"
        />
        <path
          d="M 42,38 L 52,38 C 59,38 63,42 63,50 C 63,58 59,62 52,62 L 42,62 Z"
          fill="#0A0A0C"
        />
        <path
          d="M 50,5 L 88,27 L 50,50 Z"
          fill="url(#dl-teal)"
          opacity="0.35"
        />
        <circle cx="50" cy="50" r="4.5" fill="#50E3C2" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`text-base sm:text-lg font-extrabold tracking-tight font-display uppercase ${
            isDarkSurface ? 'text-white' : 'text-[#0A0A0C]'
          }`}
        >
          Deyzora
        </span>
        <span
          className={`text-[9.5px] font-mono font-semibold uppercase tracking-[0.26em] mt-0.5 ${
            isDarkSurface ? 'text-[#50E3C2]' : 'text-[#0070F3]'
          }`}
        >
          Infotech
        </span>
      </span>
    </span>
  );
}
