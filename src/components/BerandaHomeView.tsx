import { useState } from 'react';
import { ArrowRight, CheckCircle2, MessageCircle, Square, Volume2, VolumeX } from 'lucide-react';
import { motion } from 'motion/react';
import { MATERIAL_TOPICS } from '../data/tawakalData';
import { SpeechNarratorState } from '../hooks/useSpeechNarrator';
import { ArabicMedallion } from './ArabicMedallion';
import { MenuTopicIllustration } from './MenuTopicIllustration';
import { Santri3DCanvas } from './Santri3DCanvas';

interface BerandaHomeViewProps {
  userName: string;
  completedTopicIds: number[];
  narrator: SpeechNarratorState;
  onOpenTopic: (topicId: number) => void;
  onOpenProfile: () => void;
}

const GUIDE_TIPS = [
  'Pilih salah satu materi (1–7) untuk masuk ke lingkaran tengah dan saya jelaskan.',
  'Rumus mukmin: Ikhtiar maksimal, Doa khusyuk, lalu Tawakal kepada Allah SWT.',
  'Ketuk materi ke-3 untuk simulasi keseimbangan Ikhtiar, Doa, dan Tawakal!'
];

function getBerandaCardPalette(topicId: number) {
  switch (topicId) {
    case 1:
      return 'bg-[#F5DFBF] border-[#E7C89E] hover:border-[#B98541]';
    case 2:
      return 'bg-[#CBE6E0] border-[#AED4CC] hover:border-[#0D7A72]';
    case 3:
      return 'bg-[#C2E2EB] border-[#A4CEDB] hover:border-[#0E7490]';
    case 4:
      return 'bg-[#E2EBBF] border-[#C9D89A] hover:border-[#65842A]';
    case 5:
      return 'bg-[#DED4EE] border-[#C6B9DF] hover:border-[#6D5B97]';
    case 6:
      return 'bg-[#D5E5B4] border-[#BCD192] hover:border-[#4D7C0F]';
    case 7:
    default:
      return 'bg-[#F2D9C7] border-[#E1BEA6] hover:border-[#9A5B36]';
  }
}

export function BerandaHomeView({
  userName,
  completedTopicIds,
  narrator,
  onOpenTopic,
  onOpenProfile
}: BerandaHomeViewProps) {
  const [hoveredTopicId, setHoveredTopicId] = useState<number | null>(null);
  const [selectedTopicId, setSelectedTopicId] = useState<number | null>(null);
  const [tipIndex, setTipIndex] = useState(0);
  const [gestureTrigger, setGestureTrigger] = useState(0);

  const selectedTopic = selectedTopicId
    ? MATERIAL_TOPICS.find((t) => t.id === selectedTopicId) ?? null
    : null;

  const activeTopicId = hoveredTopicId ?? selectedTopicId;
  const focusedTopic = activeTopicId
    ? MATERIAL_TOPICS.find((t) => t.id === activeTopicId) ?? null
    : null;

  const speechText = narrator.isSpeaking
    ? narrator.spokenText
    : selectedTopic
    ? selectedTopic.keyTakeaway
    : focusedTopic
    ? `${focusedTopic.id}. ${focusedTopic.title} — ${focusedTopic.subtitle}`
    : GUIDE_TIPS[tipIndex];

  const handleCharacterInteract = () => {
    setGestureTrigger((g) => g + 1);
    if (selectedTopic) {
      narrator.speak(selectedTopic.spokenIntro);
      return;
    }
    const nextIdx = (tipIndex + 1) % GUIDE_TIPS.length;
    setTipIndex(nextIdx);
    narrator.speak(GUIDE_TIPS[nextIdx]);
  };

  const handleCardSelect = (topicId: number) => {
    if (selectedTopicId === topicId) {
      onOpenTopic(topicId);
      return;
    }

    const topic = MATERIAL_TOPICS.find((t) => t.id === topicId);
    setSelectedTopicId(topicId);
    setGestureTrigger((g) => g + 1);
    if (topic) {
      narrator.speak(topic.spokenIntro);
    }
  };

  const firstSixTopics = MATERIAL_TOPICS.slice(0, 6);
  const seventhTopic = MATERIAL_TOPICS[6];

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#E3D9C4] bg-gradient-to-b from-[#FAF5E9] via-[#F7F0DF] to-[#F3EAD5] shadow-[0_14px_40px_rgba(20,34,52,0.06)]">
      {/* Subtle Islamic Arch & Mosque Dome Silhouettes */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 540"
        preserveAspectRatio="none"
        className="pointer-events-none absolute top-0 left-0 right-0 w-full h-[300px] sm:h-[380px]"
      >
        <path
          fill="#EDE3CC"
          d="M0,0 L165,0 L165,170 C115,185 88,225 88,275 L88,540 L0,540 Z"
        />
        <path
          fill="#EDE3CC"
          d="M1200,0 L1035,0 L1035,170 C1085,185 1112,225 1112,275 L1112,540 L1200,540 Z"
        />
        <path
          fill="#F2E9D5"
          fillOpacity="0.85"
          d="M270,540 L270,270 C270,150 420,90 600,34 C780,90 930,150 930,270 L930,540 Z"
        />
        <path
          fill="none"
          stroke="#E0D3B8"
          strokeWidth="2.5"
          d="M270,540 L270,270 C270,150 420,90 600,34 C780,90 930,150 930,270 L930,540"
        />
        <path
          fill="none"
          stroke="#E5DAC2"
          strokeWidth="1.5"
          d="M298,540 L298,280 C298,170 434,114 600,62 C766,114 902,170 902,280 L902,540"
        />
      </svg>

      <div className="relative z-10 px-3 sm:px-6 pt-3.5 pb-4 sm:py-5">
        {/* 1. Compact Greeting Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h1 className="text-base sm:text-2xl font-extrabold tracking-tight text-[#142234] uppercase leading-none">
              BELAJAR TAWAKAL
            </h1>
            <p className="mt-0.5 text-xs sm:text-sm text-slate-600 truncate">
              Assalamualaikum, {userName}!
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={narrator.toggleMute}
              className="inline-flex items-center gap-1 min-h-[36px] sm:min-h-[40px] px-2.5 py-1 rounded-full bg-white/85 border border-[#DFD5C0] text-[11px] sm:text-xs font-semibold text-[#142234] hover:border-[#0D7A72] transition-colors cursor-pointer"
              aria-label={narrator.isMuted ? 'Aktifkan suara narasi' : 'Bisukan suara narasi'}
            >
              {narrator.isMuted ? (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-slate-500" />
                  <span className="hidden sm:inline">Bisu</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-[#0D7A72]" />
                  <span className="hidden sm:inline">Suara</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenProfile}
              title="Buka Profil & Progres"
              aria-label="Buka Profil"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-b from-[#CBE6E0] to-[#9ED0C8] border-2 border-white shadow-[0_3px_10px_rgba(20,34,52,0.14)] flex items-center justify-center overflow-hidden hover:scale-105 transition-transform cursor-pointer"
            >
              <svg viewBox="0 0 44 44" className="w-full h-full" aria-hidden="true">
                <circle cx="22" cy="18" r="8" fill="#F2C6A0" />
                <path d="M13 15c0-6 18-6 18 0z" fill="#1F2937" />
                <path d="M8 44c1-10 8-14 14-14s13 4 14 14z" fill="#0D7A72" />
              </svg>
            </button>
          </div>
        </div>

        {/* 2. Compact Side-by-Side Hero: 3D Santri (Left) + Center Medallion Circle (Right) */}
        <div className="relative mt-1 sm:mt-2 grid grid-cols-12 items-center gap-1 sm:gap-3">
          {/* Foreground Left: Animated 3D Santri Character */}
          <div className="col-span-5 relative z-20 -ml-2 sm:ml-0">
            <Santri3DCanvas
              transparent
              defaultPointing
              heightClass="h-[188px] sm:h-[232px]"
              isSpeaking={narrator.isSpeaking}
              focusedTopicId={activeTopicId}
              mouthOpenRef={narrator.mouthOpenRef}
              gestureTrigger={gestureTrigger}
              onCharacterClick={handleCharacterInteract}
            />
          </div>

          {/* Center-Right: Circular Medallion (Selected Material Moves Here) */}
          <div className="col-span-7 relative z-10 flex flex-col items-center justify-center">
            <ArabicMedallion
              compact
              completedCount={completedTopicIds.length}
              totalCount={MATERIAL_TOPICS.length}
              selectedTopic={selectedTopic}
              isSelectedCompleted={
                selectedTopic ? completedTopicIds.includes(selectedTopic.id) : false
              }
              onOpenFullTopic={onOpenTopic}
              onClearSelection={() => setSelectedTopicId(null)}
            />
          </div>
        </div>

        {/* Compact Live Speech Caption Strip */}
        <div className="relative z-20 -mt-1 mb-2.5 rounded-xl bg-white/92 border border-[#DFD5C0] px-3 py-2 shadow-[0_4px_14px_rgba(20,34,52,0.05)] flex items-center justify-between gap-2.5">
          <div className="min-w-0 flex-1 flex items-start gap-2">
            <MessageCircle className="w-3.5 h-3.5 text-[#0D7A72] shrink-0 mt-0.5" />
            <p className="text-[11px] sm:text-xs text-[#142234] leading-snug line-clamp-2">
              {speechText}
            </p>
          </div>
          {narrator.isSpeaking ? (
            <button
              type="button"
              onClick={narrator.stop}
              className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-rose-50 text-[11px] font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
            >
              <Square className="w-2.5 h-2.5 fill-current" />
              <span>Stop</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleCharacterInteract}
              className="shrink-0 px-2 py-1 rounded-lg bg-[#FAF5E9] text-[11px] font-semibold text-[#9C7125] hover:bg-[#F2E9D5] cursor-pointer"
            >
              {selectedTopic ? 'Ulangi' : 'Bicara'}
            </button>
          )}
        </div>

        {/* 3. Compact 7-Card Grid Directly Visible Without Scrolling */}
        <section aria-label="Menu 7 Materi Tawakal" className="relative z-20 space-y-2 sm:space-y-2.5">
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {firstSixTopics.map((topic) => {
              const isDone = completedTopicIds.includes(topic.id);
              const isInCircle = selectedTopicId === topic.id;
              const isFocused = hoveredTopicId === topic.id;
              const palette = getBerandaCardPalette(topic.id);

              return (
                <motion.button
                  key={topic.id}
                  type="button"
                  layout
                  whileTap={{ scale: 0.96 }}
                  onClick={() => handleCardSelect(topic.id)}
                  onMouseEnter={() => setHoveredTopicId(topic.id)}
                  onMouseLeave={() => setHoveredTopicId(null)}
                  onFocus={() => setHoveredTopicId(topic.id)}
                  onBlur={() => setHoveredTopicId(null)}
                  className={`group relative text-left rounded-xl sm:rounded-2xl border p-2 sm:p-3 transition-all cursor-pointer flex flex-col justify-between min-h-[96px] sm:min-h-[120px] ${
                    isInCircle
                      ? 'border-dashed border-2 border-[#0D7A72] bg-white/70 shadow-inner'
                      : `${palette} ${
                          isFocused
                            ? 'ring-2 ring-white shadow-[0_10px_20px_rgba(20,34,52,0.12)] -translate-y-0.5'
                            : 'shadow-[0_3px_8px_rgba(20,34,52,0.05)] hover:-translate-y-0.5 hover:shadow-[0_8px_16px_rgba(20,34,52,0.09)]'
                        }`
                  }`}
                >
                  <div className="flex items-start justify-between gap-1">
                    <span className="text-xs sm:text-base font-extrabold text-[#142234] tabular-nums leading-none">
                      {topic.id}.
                    </span>
                    {isInCircle ? (
                      <span className="text-[9px] sm:text-[10px] font-bold text-[#0D7A72] leading-none">
                        Di Tengah
                      </span>
                    ) : (
                      isDone && (
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-[#0D7A72] shrink-0"
                          aria-label="Sudah dipelajari"
                        />
                      )
                    )}
                  </div>

                  <div
                    className={`my-1 flex items-center justify-center transition-all ${
                      isInCircle ? 'opacity-45 scale-90' : 'group-hover:scale-105'
                    }`}
                  >
                    <MenuTopicIllustration
                      topicId={topic.id}
                      className="w-8 h-8 sm:w-10 sm:h-10"
                    />
                  </div>

                  <h2
                    className={`text-center text-[10.5px] sm:text-xs font-bold leading-tight line-clamp-2 ${
                      isInCircle ? 'text-slate-600' : 'text-[#142234]'
                    }`}
                  >
                    <span className="sm:hidden">{topic.shortTitle}</span>
                    <span className="hidden sm:inline">{topic.title}</span>
                  </h2>
                </motion.button>
              );
            })}
          </div>

          {/* 7th Topic Card: Slim Bar Directly Below 3x2 Grid */}
          {seventhTopic && (() => {
            const isInCircle7 = selectedTopicId === seventhTopic.id;
            const isDone7 = completedTopicIds.includes(7);

            return (
              <motion.button
                type="button"
                layout
                whileTap={{ scale: 0.985 }}
                onClick={() => handleCardSelect(seventhTopic.id)}
                onMouseEnter={() => setHoveredTopicId(seventhTopic.id)}
                onMouseLeave={() => setHoveredTopicId(null)}
                onFocus={() => setHoveredTopicId(seventhTopic.id)}
                onBlur={() => setHoveredTopicId(null)}
                className={`group w-full text-left rounded-xl sm:rounded-2xl border px-3 py-2.5 sm:px-4 sm:py-3 transition-all cursor-pointer flex items-center justify-between gap-2.5 ${
                  isInCircle7
                    ? 'border-dashed border-2 border-[#0D7A72] bg-white/70 shadow-inner'
                    : `${getBerandaCardPalette(seventhTopic.id)} ${
                        hoveredTopicId === seventhTopic.id
                          ? 'ring-2 ring-white shadow-[0_10px_20px_rgba(20,34,52,0.12)]'
                          : 'shadow-[0_3px_8px_rgba(20,34,52,0.05)] hover:shadow-[0_8px_16px_rgba(20,34,52,0.09)]'
                      }`
                }`}
              >
                <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
                  <span className="text-sm sm:text-base font-extrabold text-[#142234] tabular-nums shrink-0">
                    7.
                  </span>
                  <div
                    className={`shrink-0 transition-all ${
                      isInCircle7 ? 'opacity-45 scale-90' : 'group-hover:scale-105'
                    }`}
                  >
                    <MenuTopicIllustration
                      topicId={7}
                      className="w-8 h-8 sm:w-9 sm:h-9"
                    />
                  </div>
                  <div className="min-w-0">
                    <h2
                      className={`text-xs sm:text-sm font-bold leading-snug truncate ${
                        isInCircle7 ? 'text-slate-600' : 'text-[#142234]'
                      }`}
                    >
                      {seventhTopic.title}
                    </h2>
                    <p className="hidden sm:block text-[11px] text-slate-700 line-clamp-1">
                      {isInCircle7
                        ? 'Materi berada di lingkaran tengah — ketuk lagi untuk membuka detail'
                        : seventhTopic.subtitle}
                    </p>
                  </div>
                </div>

                <span className="text-[11px] sm:text-xs font-semibold text-[#0D7A72] shrink-0 inline-flex items-center gap-1">
                  {isInCircle7 ? (
                    <>
                      <span>Buka</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  ) : (
                    <>
                      {isDone7 && <CheckCircle2 className="w-3.5 h-3.5 text-[#0D7A72]" />}
                      <span className="text-[#142234]">{isDone7 ? 'Selesai' : 'Pilih'}</span>
                    </>
                  )}
                </span>
              </motion.button>
            );
          })()}
        </section>
      </div>
    </div>
  );
}
