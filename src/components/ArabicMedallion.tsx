import { useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { MaterialTopic } from '../data/tawakalData';
import { MenuTopicIllustration } from './MenuTopicIllustration';
import { TopicAnimatedBackdrop } from './TopicAnimatedBackdrop';

interface ArabicMedallionProps {
  completedCount: number;
  totalCount: number;
  selectedTopic?: MaterialTopic | null;
  isSelectedCompleted?: boolean;
  compact?: boolean;
  onOpenFullTopic?: (topicId: number) => void;
  onClearSelection?: () => void;
}

function getCircleToneClasses(tone: MaterialTopic['cardTone']) {
  switch (tone) {
    case 'sand':
      return 'bg-gradient-to-b from-[#FDF6EA] via-[#F8E7CE] to-[#F2D9B3]';
    case 'aqua':
      return 'bg-gradient-to-b from-[#F1FAF8] via-[#D8EFEA] to-[#C2E5DF]';
    case 'sage':
      return 'bg-gradient-to-b from-[#F4F9EA] via-[#E3EFC8] to-[#D4E6B0]';
    case 'lavender':
      return 'bg-gradient-to-b from-[#F5F2FA] via-[#E5DEF2] to-[#D7CBEB]';
  }
}

export function ArabicMedallion({
  completedCount,
  totalCount,
  selectedTopic = null,
  isSelectedCompleted = false,
  compact = false,
  onOpenFullTopic,
  onClearSelection
}: ArabicMedallionProps) {
  const [imgError, setImgError] = useState(false);
  const progressRatio = Math.min(1, Math.max(0.18, completedCount / totalCount));
  const radius = 92;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference * (1 - progressRatio);

  return (
    <div className="relative flex flex-col items-center justify-center select-none">
      {/* Center Halo + Circular Medallion Frame */}
      <div className="relative flex items-center justify-center">
        {/* Decorative Golden Stars & Green Leaves around the Medallion */}
        <svg
          aria-hidden="true"
          viewBox="0 0 300 260"
          className={
            compact
              ? 'w-44 h-40 sm:w-60 sm:h-52 pointer-events-none'
              : 'w-64 h-56 sm:w-76 sm:h-68 pointer-events-none'
          }
        >
          <defs>
            <radialGradient id="medallionHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="65%" stopColor="#CBE6E4" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#FAF5E9" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="150" cy="130" r="122" fill="url(#medallionHalo)" />

          {/* Subtle golden stars */}
          <path
            d="M42 94l3.5 7.5 8 1-6 5.5 1.5 8-7-4-7 4 1.5-8-6-5.5 8-1z"
            fill="#E5B94C"
          />
          <path
            d="M254 88l4.5 9.5 10.5 1.5-7.5 7 2 10.5-9.5-5-9.5 5 2-10.5-7.5-7 10.5-1.5z"
            fill="#E5B94C"
          />
          <circle cx="52" cy="70" r="3" fill="#5CA47B" />
          <circle cx="242" cy="168" r="3" fill="#E5B94C" />

          {/* Decorative green leaves */}
          <path d="M38 118c-8-4-14 2-12 10 8 2 14-2 12-10z" fill="#63A36F" />
          <path d="M262 122c8-5 15 1 13 9-8 3-15-1-13-9z" fill="#63A36F" />
          <path d="M252 146c7-2 11 4 8 10-7 1-11-4-8-10z" fill="#7DBE84" />
        </svg>

        {/* Circular Medallion + Segmented Turquoise Progress Ring */}
        <div
          className={`absolute flex items-center justify-center rounded-full bg-white/95 shadow-[0_12px_30px_rgba(15,43,41,0.14)] ${
            compact ? 'w-36 h-36 sm:w-48 sm:h-48' : 'w-52 h-52 sm:w-60 sm:h-60'
          }`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 208 208"
            className="absolute inset-0 w-full h-full -rotate-90 z-20 pointer-events-none"
          >
            <circle
              cx="104"
              cy="104"
              r={radius}
              fill="none"
              stroke="#D6ECEA"
              strokeWidth="9"
            />
            <circle
              cx="104"
              cy="104"
              r={radius}
              fill="none"
              stroke="#249D96"
              strokeWidth="9"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeOffset}
              className="transition-all duration-500"
            />
            <circle
              cx="104"
              cy="104"
              r="99"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.85"
              strokeWidth="2"
            />
          </svg>

          <div
            className={`relative z-10 rounded-full overflow-hidden border-2 border-[#E6D7B3] bg-[#FAF7F0] flex items-center justify-center ${
              compact
                ? 'w-[122px] h-[122px] sm:w-[164px] sm:h-[164px]'
                : 'w-[178px] h-[178px] sm:w-[204px] sm:h-[204px]'
            }`}
          >
            <AnimatePresence mode="wait">
              {selectedTopic ? (
                <motion.button
                  key={`topic-${selectedTopic.id}`}
                  type="button"
                  onClick={() => onOpenFullTopic?.(selectedTopic.id)}
                  initial={{ opacity: 0, scale: 0.72, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.78, y: -12 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                  className={`relative overflow-hidden w-full h-full rounded-full px-2.5 sm:px-4 py-2 flex flex-col items-center justify-center text-center cursor-pointer hover:brightness-[0.98] transition-all ${getCircleToneClasses(
                    selectedTopic.cardTone
                  )}`}
                  aria-label={`Buka materi lengkap ${selectedTopic.title}`}
                >
                  <TopicAnimatedBackdrop topicId={selectedTopic.id} variant="card" />

                  <div className="relative z-10 flex items-center justify-center gap-1 text-[9px] sm:text-[11px] font-extrabold tracking-[0.12em] text-[#0D7A72] uppercase tabular-nums">
                    <span>Materi {selectedTopic.numberLabel}</span>
                    {isSelectedCompleted && (
                      <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#0D7A72]" />
                    )}
                  </div>

                  <div className={`relative z-10 ${compact ? 'my-0.5 sm:my-1' : 'my-1.5'}`}>
                    <MenuTopicIllustration
                      topicId={selectedTopic.id}
                      boosted
                      className={compact ? 'w-9 h-9 sm:w-11 sm:h-11' : 'w-12 h-12 sm:w-14 sm:h-14'}
                    />
                  </div>

                  <h3
                    className={`relative z-10 font-extrabold text-[#142234] leading-tight line-clamp-2 px-0.5 ${
                      compact ? 'text-[10.5px] sm:text-xs' : 'text-xs sm:text-sm'
                    }`}
                  >
                    {selectedTopic.shortTitle}
                  </h3>

                  <span className="relative z-10 mt-1 inline-flex items-center gap-0.5 text-[9.5px] sm:text-[11px] font-semibold text-[#0D7A72]">
                    <span>Buka</span>
                    <ArrowRight className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                  </span>
                </motion.button>
              ) : (
                <motion.div
                  key="default-tawakkul"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.25 }}
                  className="w-full h-full flex items-center justify-center"
                >
                  {!imgError ? (
                    <img
                      src="/src/assets/images/tawakkul_medallion_3d_1795656620584.jpg"
                      alt="Ilustrasi 3D Tawakkul dengan Al-Qur'an dan doa"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover scale-[1.28]"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-b from-[#174D52] to-[#0C2F35] flex flex-col items-center justify-center text-center px-2">
                      <span lang="ar" className="font-arabic text-2xl sm:text-3xl text-[#F5D68A] leading-none">
                        تَوَكُّل
                      </span>
                      <span className="mt-1 text-[10px] sm:text-[11px] font-bold tracking-[0.16em] text-white uppercase">
                        Tawakkul
                      </span>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Compact Action Buttons Below Circle When a Topic Moves into the Center Circle */}
      <AnimatePresence>
        {selectedTopic && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.2 }}
            className="-mt-2 flex flex-wrap items-center justify-center gap-1.5"
          >
            <button
              type="button"
              onClick={() => onOpenFullTopic?.(selectedTopic.id)}
              className="inline-flex items-center gap-1 min-h-[38px] sm:min-h-[40px] px-3 py-1.5 rounded-xl bg-[#0D7A72] text-white text-[11px] sm:text-xs font-semibold hover:bg-[#0A625B] shadow-[0_4px_12px_rgba(13,122,114,0.22)] transition-colors cursor-pointer"
            >
              <span>Buka Materi</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {onClearSelection && (
              <button
                type="button"
                onClick={onClearSelection}
                className="inline-flex items-center gap-1 min-h-[38px] sm:min-h-[40px] px-2.5 py-1.5 rounded-xl bg-white/90 border border-[#DFD5C0] text-[11px] sm:text-xs font-semibold text-[#142234] hover:border-[#0D7A72] transition-colors cursor-pointer"
                aria-label="Kembali ke Tampilan Tawakkul"
              >
                <RotateCcw className="w-3 h-3 text-slate-600" />
                <span>Reset</span>
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
