import { useId } from 'react';
import { motion } from 'motion/react';

interface MenuTopicIllustrationProps {
  topicId: number;
  className?: string;
  boosted?: boolean;
}

export function MenuTopicIllustration({
  topicId,
  className = 'w-12 h-12',
  boosted = false
}: MenuTopicIllustrationProps) {
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');
  const amp = boosted ? 1.35 : 1;

  switch (topicId) {
    // 1. Pengertian Tawakal: Realistic leather-bound open Qur'an + pulsing 3D heart & warm aura
    case 1:
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-aura`} cx="50%" cy="45%" r="50%">
              <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${uid}-cover`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0F766E" />
              <stop offset="100%" stopColor="#064E3B" />
            </linearGradient>
            <linearGradient id={`${uid}-pageL`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FDFBF7" />
              <stop offset="100%" stopColor="#EDE4D0" />
            </linearGradient>
            <linearGradient id={`${uid}-pageR`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#EDE4D0" />
              <stop offset="100%" stopColor="#FFFDF9" />
            </linearGradient>
            <radialGradient id={`${uid}-heart`} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FB7185" />
              <stop offset="55%" stopColor="#E11D48" />
              <stop offset="100%" stopColor="#881337" />
            </radialGradient>
          </defs>

          {/* Ground shadow */}
          <ellipse cx="40" cy="67" rx="28" ry="5" fill="#1E293B" fillOpacity="0.14" />

          {/* Glowing aura */}
          <motion.circle
            cx="52"
            cy="24"
            r="18"
            fill={`url(#${uid}-aura)`}
            animate={{ scale: [0.92, 1.12, 0.92], opacity: [0.65, 1, 0.65] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '52px', originY: '24px' }}
          />

          {/* Book group gently floating */}
          <motion.g
            animate={{ y: [0, -2.2 * amp, 0] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* Outer leather cover */}
            <path
              d="M8 31 C8 28 11 26 15 26 L38 30 L38 62 L14 58 C10 57 8 55 8 52 Z"
              fill={`url(#${uid}-cover)`}
              stroke="#064E3B"
              strokeWidth="1.4"
            />
            <path
              d="M72 31 C72 28 69 26 65 26 L42 30 L42 62 L66 58 C70 57 72 55 72 52 Z"
              fill={`url(#${uid}-cover)`}
              stroke="#064E3B"
              strokeWidth="1.4"
            />
            {/* Inner curved pages */}
            <path
              d="M11 29 C14 27 25 27 38 31 L38 58 C26 55 15 55 11 54 Z"
              fill={`url(#${uid}-pageL)`}
              stroke="#C8B99B"
              strokeWidth="1"
            />
            <path
              d="M69 29 C66 27 55 27 42 31 L42 58 C54 55 65 55 69 54 Z"
              fill={`url(#${uid}-pageR)`}
              stroke="#C8B99B"
              strokeWidth="1"
            />
            {/* Spine & golden bookmark */}
            <rect x="38" y="29" width="4" height="33" rx="1.5" fill="#D97706" />
            <path d="M39 58 L39 67 L41 64.5 L43 67 L43 58 Z" fill="#F59E0B" />
            {/* Arabic script strokes */}
            <path
              d="M17 35 L32 37 M17 41 L32 43 M17 47 L29 49 M48 37 L63 35 M48 43 L63 41 M51 49 L63 47"
              stroke="#0F766E"
              strokeOpacity="0.65"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </motion.g>

          {/* Realistic 3D-shaded beating heart */}
          <motion.g
            animate={{ scale: [1, 1.11 * amp, 1], y: [0, -1.5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '53px', originY: '24px' }}
          >
            <path
              d="M53 18 C49 12 40 13 40 21 C40 29 53 38 53 38 C53 38 66 29 66 21 C66 13 57 12 53 18 Z"
              fill={`url(#${uid}-heart)`}
              stroke="#881337"
              strokeWidth="1.2"
            />
            {/* Glossy specular highlight */}
            <ellipse
              cx="46.5"
              cy="19"
              rx="3.2"
              ry="1.8"
              transform="rotate(-28 46.5 19)"
              fill="#FFFFFF"
              fillOpacity="0.58"
            />
          </motion.g>
        </svg>
      );

    // 2. Dasar Hukum Al-Qur'an & Hadits: Wooden rehal + Mushaf + floating parchment scroll
    case 2:
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-wood`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#B45309" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
            <linearGradient id={`${uid}-scroll`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FEF3C7" />
              <stop offset="60%" stopColor="#FDE68A" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
            <linearGradient id={`${uid}-mushaf`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#EFE5CF" />
            </linearGradient>
          </defs>

          <ellipse cx="40" cy="68" rx="28" ry="4.5" fill="#1E293B" fillOpacity="0.14" />

          {/* Wooden Rehal stand */}
          <path
            d="M16 64 L32 45 L48 64 L43 66 L32 52 L21 66 Z"
            fill={`url(#${uid}-wood)`}
          />
          <path
            d="M8 31 L32 44 L54 31 L50 47 L32 54 L12 47 Z"
            fill={`url(#${uid}-wood)`}
            stroke="#451A03"
            strokeWidth="1.2"
          />

          {/* Open Mushaf gently breathing */}
          <motion.g
            animate={{ y: [0, -1.8 * amp, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              d="M11 26 L32 34 L53 26 L50 45 L32 51 L14 45 Z"
              fill={`url(#${uid}-mushaf)`}
              stroke="#B45309"
              strokeWidth="1.2"
            />
            <line x1="32" y1="34" x2="32" y2="51" stroke="#B45309" strokeWidth="1.5" />
            <path
              d="M17 32 L27 36 M17 38 L27 42 M37 36 L47 32 M37 42 L47 38"
              stroke="#0D7A72"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </motion.g>

          {/* Swaying Parchment Hadits Scroll */}
          <motion.g
            animate={{ y: [0, -2.5 * amp, 0], rotate: [-2, 2.5, -2] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '58px', originY: '36px' }}
          >
            <rect
              x="47"
              y="18"
              width="21"
              height="32"
              rx="3"
              fill={`url(#${uid}-scroll)`}
              stroke="#92400E"
              strokeWidth="1.2"
            />
            <ellipse cx="57.5" cy="18" rx="12" ry="3.2" fill="#B45309" stroke="#78350F" strokeWidth="1" />
            <ellipse cx="57.5" cy="50" rx="12" ry="3.2" fill="#B45309" stroke="#78350F" strokeWidth="1" />
            <path
              d="M52 27 L63 27 M52 33 L63 33 M52 39 L60 39"
              stroke="#78350F"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </motion.g>

          {/* Twinkling Crescent Star */}
          <motion.path
            d="M27 10 C22 11 19 16 21 20 C23 24 28 25 32 22 C28 22 25 19 25 15 C25 13 26 11 27 10 Z"
            fill="#F59E0B"
            stroke="#92400E"
            strokeWidth="1"
            animate={{ scale: [0.95, 1.15, 0.95], opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '26px', originY: '17px' }}
          />
        </svg>
      );

    // 3. Hubungan Ikhtiar, Doa, dan Tawakal: Realistic rotating brass/blue gears + rising praying palms
    case 3:
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-gearA`} cx="35%" cy="35%" r="70%">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </radialGradient>
            <radialGradient id={`${uid}-gearB`} cx="35%" cy="35%" r="70%">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#B45309" />
            </radialGradient>
            <linearGradient id={`${uid}-skin`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5CBA7" />
              <stop offset="100%" stopColor="#D99B72" />
            </linearGradient>
          </defs>

          <ellipse cx="40" cy="68" rx="28" ry="4.5" fill="#1E293B" fillOpacity="0.14" />

          {/* Gear 1 (Ikhtiar) rotating clockwise */}
          <motion.g
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '26px', originY: '28px' }}
          >
            <circle cx="26" cy="28" r="13" fill={`url(#${uid}-gearA)`} stroke="#1E3A8A" strokeWidth="1.4" />
            {[0, 45, 90, 135].map((deg) => (
              <rect
                key={deg}
                x="23.5"
                y="11.5"
                width="5"
                height="33"
                rx="1.5"
                fill={`url(#${uid}-gearA)`}
                transform={`rotate(${deg} 26 28)`}
              />
            ))}
            <circle cx="26" cy="28" r="11" fill={`url(#${uid}-gearA)`} />
            <circle cx="26" cy="28" r="4.5" fill="#EFF6FF" stroke="#1E3A8A" strokeWidth="1.3" />
          </motion.g>

          {/* Gear 2 (Tawakal) rotating counter-clockwise */}
          <motion.g
            animate={{ rotate: [360, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '28px', originY: '52px' }}
          >
            {[0, 60, 120].map((deg) => (
              <rect
                key={deg}
                x="26"
                y="40"
                width="4"
                height="24"
                rx="1.3"
                fill={`url(#${uid}-gearB)`}
                transform={`rotate(${deg} 28 52)`}
              />
            ))}
            <circle cx="28" cy="52" r="9" fill={`url(#${uid}-gearB)`} stroke="#78350F" strokeWidth="1.2" />
            <circle cx="28" cy="52" r="3.5" fill="#FEF3C7" stroke="#78350F" strokeWidth="1.2" />
          </motion.g>

          {/* Gently lifting praying palms (Doa) */}
          <motion.g
            animate={{ y: [0, -2.5 * amp, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              d="M44 52 C42 44 43 34 48 31 C51 29 53 33 53 41 L53 55 Z"
              fill={`url(#${uid}-skin)`}
              stroke="#7C2D12"
              strokeWidth="1.3"
            />
            <path
              d="M64 52 C66 44 65 34 60 31 C57 29 55 33 55 41 L55 55 Z"
              fill={`url(#${uid}-skin)`}
              stroke="#7C2D12"
              strokeWidth="1.3"
            />
            <rect x="44" y="54" width="9" height="8" rx="2" fill="#0D7A72" />
            <rect x="55" y="54" width="9" height="8" rx="2" fill="#0D7A72" />
          </motion.g>

          {/* Radiant upward beam above hands */}
          <motion.path
            d="M54 14 L54 24 M46 18 L50 25 M62 18 L58 25"
            stroke="#F59E0B"
            strokeWidth="2.2"
            strokeLinecap="round"
            animate={{ opacity: [0.4, 1, 0.4], y: [1, -1.5, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
      );

    // 4. Ciri-Ciri Orang yang Bertawakal: Realistic glowing lamp/sun + serene face + rising arrow
    case 4:
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-face`} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="65%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#D97706" />
            </radialGradient>
            <radialGradient id={`${uid}-bulb`} cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FEF9C3" />
              <stop offset="65%" stopColor="#FDE047" />
              <stop offset="100%" stopColor="#EAB308" />
            </radialGradient>
          </defs>

          <ellipse cx="40" cy="68" rx="27" ry="4.5" fill="#1E293B" fillOpacity="0.14" />

          {/* Glowing Lightbulb Rays pulsing */}
          <motion.g
            animate={{ scale: [0.92, 1.12, 0.92], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '56px', originY: '25px' }}
          >
            <circle cx="56" cy="25" r="16" fill="#FEF08A" fillOpacity="0.45" />
            <path
              d="M56 6 L56 10 M70 15 L67 17 M72 28 L68 27 M42 15 L45 17"
              stroke="#D97706"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </motion.g>

          {/* 3D Bulb */}
          <circle cx="56" cy="25" r="10.5" fill={`url(#${uid}-bulb)`} stroke="#92400E" strokeWidth="1.4" />
          <ellipse cx="52.5" cy="21" rx="2.8" ry="1.6" fill="#FFFFFF" fillOpacity="0.7" />
          <rect x="51.5" y="35" width="9" height="5" rx="2" fill="#94A3B8" stroke="#475569" strokeWidth="1.2" />

          {/* Serene Smiling Face */}
          <motion.g
            animate={{ y: [0, -1.8 * amp, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <circle cx="29" cy="43" r="16" fill={`url(#${uid}-face)`} stroke="#92400E" strokeWidth="1.5" />
            <ellipse cx="23" cy="34" rx="5" ry="2.5" transform="rotate(-20 23 34)" fill="#FFFFFF" fillOpacity="0.35" />
            {/* Peaceful closed-smile eyes */}
            <path d="M21 41 Q23.5 38 26 41" fill="none" stroke="#451A03" strokeWidth="2" strokeLinecap="round" />
            <path d="M32 41 Q34.5 38 37 41" fill="none" stroke="#451A03" strokeWidth="2" strokeLinecap="round" />
            <path d="M23 47 Q29 52 35 47" fill="none" stroke="#451A03" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="20" cy="45" r="2.2" fill="#FB7185" fillOpacity="0.45" />
            <circle cx="38" cy="45" r="2.2" fill="#FB7185" fillOpacity="0.45" />
          </motion.g>

          {/* Optimism Arrow rising */}
          <motion.path
            d="M46 60 Q55 56 62 46 M57 46 L63 45 L63 51"
            fill="none"
            stroke="#0D7A72"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={{ y: [1.5, -2 * amp, 1.5] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
      );

    // 5. Contoh Perilaku Sehari-hari: Student studying at wooden desk + open laptop/book + calm focus
    case 5:
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-desk`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
            <linearGradient id={`${uid}-shirt`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#14B8A6" />
              <stop offset="100%" stopColor="#0F766E" />
            </linearGradient>
            <radialGradient id={`${uid}-head`} cx="38%" cy="32%" r="70%">
              <stop offset="0%" stopColor="#F5CBA7" />
              <stop offset="100%" stopColor="#D99B72" />
            </radialGradient>
          </defs>

          <ellipse cx="40" cy="69" rx="30" ry="4.5" fill="#1E293B" fillOpacity="0.15" />

          {/* Student leaning slightly while studying */}
          <motion.g
            animate={{ rotate: [-1.5, 1.5, -1.5], y: [0, -1 * amp, 0] }}
            transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '40px', originY: '48px' }}
          >
            {/* Torso */}
            <path
              d="M25 50 C25 38 55 38 55 50 Z"
              fill={`url(#${uid}-shirt)`}
              stroke="#134E4A"
              strokeWidth="1.4"
            />
            {/* Head + Black Peci */}
            <circle cx="40" cy="28" r="10.5" fill={`url(#${uid}-head)`} stroke="#9A603B" strokeWidth="1.2" />
            <path d="M30 24 C30 16 50 16 50 24 Z" fill="#1E293B" />
            <circle cx="36.5" cy="28" r="1.4" fill="#1E293B" />
            <circle cx="43.5" cy="28" r="1.4" fill="#1E293B" />
            <path d="M37 32 Q40 34.5 43 32" fill="none" stroke="#7C2D12" strokeWidth="1.5" strokeLinecap="round" />
          </motion.g>

          {/* Wooden Desk */}
          <rect x="10" y="48" width="60" height="7" rx="2.5" fill={`url(#${uid}-desk)`} stroke="#451A03" strokeWidth="1.2" />
          <rect x="15" y="55" width="5" height="13" rx="1.5" fill="#78350F" />
          <rect x="60" y="55" width="5" height="13" rx="1.5" fill="#78350F" />

          {/* Stacked Books */}
          <rect x="15" y="42" width="14" height="6" rx="1.5" fill="#E11D48" stroke="#881337" strokeWidth="1" />
          <rect x="16" y="36" width="12" height="6" rx="1.5" fill="#F59E0B" stroke="#92400E" strokeWidth="1" />

          {/* Laptop/Open Book gently shimmering */}
          <motion.g
            animate={{ opacity: [0.9, 1, 0.9] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <polygon points="46,48 64,48 67,37 49,37" fill="#E2E8F0" stroke="#334155" strokeWidth="1.3" />
            <polygon points="48,47 63,47 65,39 50,39" fill="#BAE6FD" />
          </motion.g>
        </svg>
      );

    // 6. Manfaat dan Hikmah: Shaded swaying green tree + rotating sun + balancing golden scale
    case 6:
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-leaf`} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#86EFAC" />
              <stop offset="55%" stopColor="#22C55E" />
              <stop offset="100%" stopColor="#15803D" />
            </radialGradient>
            <radialGradient id={`${uid}-sun`} cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="100%" stopColor="#F59E0B" />
            </radialGradient>
            <linearGradient id={`${uid}-gold`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
          </defs>

          <ellipse cx="40" cy="69" rx="29" ry="4.5" fill="#1E293B" fillOpacity="0.14" />

          {/* Rotating Sun Rays */}
          <motion.g
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '58px', originY: '18px' }}
          >
            {[0, 45, 90, 135].map((deg) => (
              <line
                key={deg}
                x1="58"
                y1="7"
                x2="58"
                y2="29"
                stroke="#F59E0B"
                strokeWidth="2"
                strokeLinecap="round"
                transform={`rotate(${deg} 58 18)`}
              />
            ))}
          </motion.g>
          <circle cx="58" cy="18" r="6.5" fill={`url(#${uid}-sun)`} stroke="#B45309" strokeWidth="1.2" />

          {/* Tree Trunk & Gently Swaying Canopy */}
          <rect x="22.5" y="42" width="6" height="24" rx="2" fill="#78350F" />
          <motion.g
            animate={{ rotate: [-2.5 * amp, 2.5 * amp, -2.5 * amp] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '25.5px', originY: '48px' }}
          >
            <circle cx="25.5" cy="27" r="13.5" fill={`url(#${uid}-leaf)`} stroke="#14532D" strokeWidth="1.4" />
            <circle cx="17" cy="34" r="8.5" fill={`url(#${uid}-leaf)`} stroke="#14532D" strokeWidth="1.2" />
            <circle cx="34" cy="34" r="8.5" fill={`url(#${uid}-leaf)`} stroke="#14532D" strokeWidth="1.2" />
            <ellipse cx="21" cy="22" rx="4" ry="2.2" fill="#FFFFFF" fillOpacity="0.28" />
          </motion.g>

          {/* Balance Scale Pillar & Rocking Beam */}
          <rect x="53" y="34" width="3.5" height="31" rx="1.5" fill="#475569" />
          <rect x="46" y="63" width="17.5" height="4" rx="2" fill="#334155" />
          <motion.g
            animate={{ rotate: [-5 * amp, 5 * amp, -5 * amp] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '54.7px', originY: '37px' }}
          >
            <line x1="42" y1="37" x2="67.5" y2="37" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M42 37 L37.5 49 L46.5 49 Z" fill={`url(#${uid}-gold)`} stroke="#78350F" strokeWidth="1.2" />
            <path d="M67.5 37 L63 49 L72 49 Z" fill={`url(#${uid}-gold)`} stroke="#78350F" strokeWidth="1.2" />
          </motion.g>
        </svg>
      );

    // 7. Cara Membiasakan Sikap Tawakal: Realistic Habit Scroll + Swinging Tasbih Beads
    case 7:
    default:
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-board`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#F1F5F9" />
            </linearGradient>
            <radialGradient id={`${uid}-bead`} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#065F46" />
            </radialGradient>
          </defs>

          <ellipse cx="40" cy="69" rx="28" ry="4.5" fill="#1E293B" fillOpacity="0.14" />

          {/* Checklist Card */}
          <rect x="12" y="18" width="38" height="44" rx="5" fill={`url(#${uid}-board)`} stroke="#334155" strokeWidth="1.6" />
          <rect x="12" y="18" width="38" height="10" rx="4" fill="#E11D48" />
          <motion.path
            d="M20 40 L26 46 L39 33"
            fill="none"
            stroke="#0D7A72"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={{ scale: [0.94, 1.08, 0.94] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '29px', originY: '40px' }}
          />
          <line x1="19" y1="53" x2="41" y2="53" stroke="#94A3B8" strokeWidth="2.4" strokeLinecap="round" />

          {/* Swinging Jade Tasbih / Prayer Beads */}
          <motion.g
            animate={{ rotate: [-6 * amp, 6 * amp, -6 * amp] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '60px', originY: '16px' }}
          >
            <circle cx="60" cy="20" r="4" fill={`url(#${uid}-bead)`} />
            <circle cx="65" cy="27" r="4" fill={`url(#${uid}-bead)`} />
            <circle cx="67" cy="36" r="4" fill={`url(#${uid}-bead)`} />
            <circle cx="63" cy="44" r="4" fill={`url(#${uid}-bead)`} />
            <circle cx="55" cy="43" r="4" fill={`url(#${uid}-bead)`} />
            <circle cx="53" cy="34" r="4" fill={`url(#${uid}-bead)`} />
            <circle cx="55" cy="26" r="4" fill={`url(#${uid}-bead)`} />
            {/* Gold Tassel */}
            <path d="M60 46 L57 60 L63 60 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="1" />
          </motion.g>
        </svg>
      );
  }
}
