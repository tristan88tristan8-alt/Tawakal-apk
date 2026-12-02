interface MenuTopicIllustrationProps {
  topicId: number;
  className?: string;
}

export function MenuTopicIllustration({
  topicId,
  className = 'w-12 h-12'
}: MenuTopicIllustrationProps) {
  switch (topicId) {
    // 1. Pengertian Tawakal: Open book + warm heart
    case 1:
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path
            d="M8 22 C8 19 11 17 15 17 L30 20 L30 48 L14 45 C10 44 8 42 8 39 Z"
            fill="#FFFFFF"
            stroke="#1E293B"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M56 22 C56 19 53 17 49 17 L34 20 L34 48 L50 45 C54 44 56 42 56 39 Z"
            fill="#FFF7ED"
            stroke="#1E293B"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M14 25 L25 27 M14 32 L25 34 M14 39 L24 41"
            stroke="#64748B"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M44 13 C41 9 34 10 34 16 C34 22 44 29 44 29 C44 29 54 22 54 16 C54 10 47 9 44 13 Z"
            fill="#E05A47"
            stroke="#1E293B"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );

    // 2. Dasar Hukum Al-Qur'an: Open Mushaf on rehal with crescent light
    case 2:
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path
            d="M10 24 L32 29 L54 24 L51 48 L32 52 L13 48 Z"
            fill="#FAF5E4"
            stroke="#1E293B"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <line x1="32" y1="29" x2="32" y2="52" stroke="#1E293B" strokeWidth="2.2" />
          <path
            d="M18 32 L27 34 M18 39 L27 41 M37 34 L46 32 M37 41 L46 39"
            stroke="#0D7A72"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M36 9 C31 10 28 15 30 19 C32 23 37 24 41 21 C37 21 34 18 34 14 C34 12 35 10 36 9 Z"
            fill="#E5B842"
            stroke="#1E293B"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );

    // 3. Hubungan Ikhtiar, Doa, dan Tawakal: Interlocking gears + arrows
    case 3:
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle
            cx="22"
            cy="24"
            r="9"
            fill="#3B82F6"
            stroke="#1E293B"
            strokeWidth="2.2"
          />
          <circle cx="22" cy="24" r="3.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.8" />
          <circle
            cx="24"
            cy="43"
            r="7.5"
            fill="#E05A47"
            stroke="#1E293B"
            strokeWidth="2.2"
          />
          <circle cx="24" cy="43" r="2.8" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.8" />
          <path
            d="M37 22 L53 22 M48 17 L54 22 L48 27"
            fill="none"
            stroke="#0D7A72"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M54 38 L38 38 M43 33 L37 38 L43 43"
            fill="none"
            stroke="#D97706"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    // 4. Ciri-Ciri Orang yang Bertawakal: Smiling face + bright lightbulb
    case 4:
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle
            cx="24"
            cy="34"
            r="12.5"
            fill="#F6C453"
            stroke="#1E293B"
            strokeWidth="2.2"
          />
          <circle cx="20" cy="31" r="1.6" fill="#1E293B" />
          <circle cx="28" cy="31" r="1.6" fill="#1E293B" />
          <path
            d="M19 37 C21 40 27 40 29 37"
            fill="none"
            stroke="#1E293B"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Helping hand */}
          <path
            d="M27 48 C34 48 42 46 47 43 C49 42 51 44 49 46 C44 51 35 53 26 52 Z"
            fill="#F3C6A5"
            stroke="#1E293B"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          {/* Lightbulb */}
          <circle cx="44" cy="21" r="8.5" fill="#FDE047" stroke="#1E293B" strokeWidth="2.1" />
          <rect x="40.5" y="29" width="7" height="4.5" rx="1.5" fill="#CBD5E1" stroke="#1E293B" strokeWidth="1.8" />
          <path
            d="M44 8 L44 10 M55 15 L53 16 M56 24 L54 23 M33 15 L35 16"
            stroke="#D97706"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    // 5. Contoh Perilaku Sehari-hari: Students studying & collaborating
    case 5:
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect
            x="10"
            y="38"
            width="44"
            height="14"
            rx="3"
            fill="#B48A5A"
            stroke="#1E293B"
            strokeWidth="2.2"
          />
          <circle cx="23" cy="23" r="6.5" fill="#F2C6A0" stroke="#1E293B" strokeWidth="2" />
          <path
            d="M17 19 C17 14 29 14 29 19 Z"
            fill="#1E293B"
          />
          <path
            d="M14 38 C14 31 32 31 32 38 Z"
            fill="#0D7A72"
            stroke="#1E293B"
            strokeWidth="2"
          />
          <circle cx="43" cy="24" r="6" fill="#F2C6A0" stroke="#1E293B" strokeWidth="2" />
          <path
            d="M37 20 C37 15 49 15 49 20 Z"
            fill="#475569"
          />
          <path
            d="M34 38 C34 31 52 31 52 38 Z"
            fill="#6D5B97"
            stroke="#1E293B"
            strokeWidth="2"
          />
        </svg>
      );

    // 6. Manfaat dan Hikmah: Green tree + sun + balance scale
    case 6:
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="17.5" y="34" width="5" height="17" rx="1.5" fill="#8B5E3C" stroke="#1E293B" strokeWidth="1.8" />
          <circle cx="20" cy="24" r="10.5" fill="#65A34E" stroke="#1E293B" strokeWidth="2.2" />
          <circle cx="14" cy="28" r="6.5" fill="#77B85E" stroke="#1E293B" strokeWidth="1.8" />
          <circle cx="26" cy="28" r="6.5" fill="#77B85E" stroke="#1E293B" strokeWidth="1.8" />
          {/* Radiant Sun */}
          <circle cx="46" cy="14" r="5" fill="#F6C453" stroke="#1E293B" strokeWidth="1.8" />
          {/* Balance Scale */}
          <path d="M44 26 L44 50 M35 31 L53 31 M38 50 L50 50" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M35 31 L31.5 41 L38.5 41 Z M53 31 L49.5 41 L56.5 41 Z"
            fill="#E5B842"
            stroke="#1E293B"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
      );

    // 7. Cara Membiasakan Sikap Tawakal: Calendar + footsteps
    case 7:
    default:
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect
            x="10"
            y="16"
            width="30"
            height="32"
            rx="4"
            fill="#FFFFFF"
            stroke="#1E293B"
            strokeWidth="2.2"
          />
          <path
            d="M10 24 L40 24"
            stroke="#1E293B"
            strokeWidth="2.2"
          />
          <rect x="10" y="16" width="30" height="8" rx="3" fill="#E05A47" stroke="#1E293B" strokeWidth="2" />
          <path
            d="M17 32 L21 36 L29 28"
            fill="none"
            stroke="#0D7A72"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <ellipse cx="48" cy="29" rx="4.5" ry="7" fill="#6D5B97" stroke="#1E293B" strokeWidth="1.8" />
          <ellipse cx="52" cy="44" rx="4.5" ry="6.5" fill="#8B79B5" stroke="#1E293B" strokeWidth="1.8" />
        </svg>
      );
  }
}
