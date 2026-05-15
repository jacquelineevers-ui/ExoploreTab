// Icons used across the Explore prototype.
// Lifted from the Noom NeoUI style — single-color, currentColor fill,
// geometric with softened corners. 24px baseline.

const Icon = {
  Search: ({ size = 20, stroke = 1.8 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth={stroke} />
      <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" />
    </svg>
  ),
  Bookmark: ({ size = 22, filled = false }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5v16.2c0 .47-.52.76-.92.51L12 18l-5.08 3.21c-.4.25-.92-.04-.92-.51V4.5Z"
        stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"
        fill={filled ? 'currentColor' : 'none'} />
    </svg>
  ),
  Heart: ({ size = 20, filled = false }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 20s-7.5-4.6-7.5-10.5A4.5 4.5 0 0 1 12 6.5a4.5 4.5 0 0 1 7.5 3C19.5 15.4 12 20 12 20Z"
        stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"
        fill={filled ? 'currentColor' : 'none'} />
    </svg>
  ),
  ChevronRight: ({ size = 18 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="m9 6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  ChevronLeft: ({ size = 22 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="m15 6-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Play: ({ size = 14 }) => (
    <svg width={size} height={size} viewBox="0 0 12 14" fill="currentColor">
      <path d="M1 1.27v11.46c0 .82.9 1.32 1.6.88l9.13-5.73a1.04 1.04 0 0 0 0-1.76L2.6.39C1.9-.05 1 .45 1 1.27Z" />
    </svg>
  ),
  Close: ({ size = 22 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  Clock: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 7.5V12l3 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Sliders: ({ size = 22 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M4 7h11M19 7h1M4 17h1M9 17h11M9 7a2 2 0 1 0 0-0.01M15 17a2 2 0 1 0 0-0.01"
        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  Diamond: ({ size = 22, filled = false }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 3 4 12l8 9 8-9-8-9Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"
        fill={filled ? 'currentColor' : 'none'} />
    </svg>
  ),
  Sparkle: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 3v6M12 15v6M3 12h6M15 12h6M6 6l4 4M14 14l4 4M6 18l4-4M14 10l4-4"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  // Tool glyphs — bold geometric, neo style
  Color: ({ size = 26 }) => (
    <svg width={size} height={size} viewBox="0 0 26 26" fill="none">
      <circle cx="9" cy="9" r="4.5" fill="#a9d15a" />
      <circle cx="17" cy="11" r="4.5" fill="#f6cf03" opacity="0.95" />
      <circle cx="13" cy="17" r="4.5" fill="#fb513b" opacity="0.95" />
    </svg>
  ),
  Cart: ({ size = 26 }) => (
    <svg width={size} height={size} viewBox="0 0 26 26" fill="none">
      <path d="M3 4h2.5l2.4 11.2a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 1.97-1.6l1.4-7.2H6.7"
        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="10.5" cy="21" r="1.7" fill="currentColor" />
      <circle cx="18" cy="21" r="1.7" fill="currentColor" />
    </svg>
  ),
  Plate: ({ size = 26 }) => (
    <svg width={size} height={size} viewBox="0 0 26 26" fill="none">
      <circle cx="13" cy="13" r="9.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="13" cy="13" r="4.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M13 3.5v6M22.5 13h-6M13 22.5v-6M3.5 13h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  Target: ({ size = 26 }) => (
    <svg width={size} height={size} viewBox="0 0 26 26" fill="none">
      <circle cx="13" cy="13" r="9.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="13" cy="13" r="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="13" cy="13" r="1.5" fill="currentColor" />
    </svg>
  ),
  Scan: ({ size = 26 }) => (
    <svg width={size} height={size} viewBox="0 0 26 26" fill="none">
      <path d="M4 8.5V5.5A1.5 1.5 0 0 1 5.5 4h3M22 8.5V5.5A1.5 1.5 0 0 0 20.5 4h-3M4 17.5v3A1.5 1.5 0 0 0 5.5 22h3M22 17.5v3a1.5 1.5 0 0 1-1.5 1.5h-3"
        stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M3 13h20" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  ),
  Note: ({ size = 26 }) => (
    <svg width={size} height={size} viewBox="0 0 26 26" fill="none">
      <rect x="5" y="3" width="16" height="20" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M9 9h8M9 13h8M9 17h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  Lesson: ({ size = 26 }) => (
    <svg width={size} height={size} viewBox="0 0 26 26" fill="none">
      <path d="M3 7a2 2 0 0 1 2-2h5a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H5a2 2 0 0 1-2-2V7Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M23 7a2 2 0 0 0-2-2h-5a3 3 0 0 0-3 3v13a3 3 0 0 1 3-3h5a2 2 0 0 0 2-2V7Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  ),
  // Decorative — Noom diamond + seed
  DiamondFill: ({ size = 18, color = 'currentColor' }) => (
    <svg width={size} height={size} viewBox="0 0 24 24"><path d="M12 2 22 12 12 22 2 12 12 2Z" fill={color} /></svg>
  ),
  Headphones: ({ size = 22 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="3" y="13" width="5" height="7" rx="2" fill="currentColor" />
      <rect x="16" y="13" width="5" height="7" rx="2" fill="currentColor" />
    </svg>
  ),
  Flame: ({ size = 18 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 3c0 4 4 5 4 9a4 4 0 0 1-8 0c0-2 1-2.5 1-4 1.5 1 1.5 2 1.5 2S12 7 12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  ),
};

window.Icon = Icon;
