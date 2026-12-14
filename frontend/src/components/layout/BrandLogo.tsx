export function BrandLogo({ className = "size-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="ps-brand-grad"
          x1="4"
          y1="4"
          x2="32"
          y2="32"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#0D9488" />
          <stop offset="100%" stopColor="#0F766E" />
        </linearGradient>
      </defs>
      <rect width="36" height="36" rx="10" fill="url(#ps-brand-grad)" />
      <path
        d="M18 7.5L27 12.7V23.3L18 28.5L9 23.3V12.7L18 7.5Z"
        stroke="#CCFBF1"
        strokeOpacity="0.45"
        strokeWidth="1.6"
      />
      <path
        d="M10.5 18.5H14.5L16.8 13.5L19.6 22.5L21.8 18.5H25.5"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="25.5" cy="18.5" r="1.75" fill="#5EEAD4" />
    </svg>
  );
}

