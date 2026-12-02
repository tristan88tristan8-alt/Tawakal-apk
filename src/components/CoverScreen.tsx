import { ArrowRight, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';

interface CoverScreenProps {
  onStart: () => void;
  completedCount: number;
}

export function CoverScreen({ onStart, completedCount }: CoverScreenProps) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden islamic-night-bg text-slate-100 flex flex-col justify-between">
      {/* Subtle Mosque & Arch Silhouette Backdrop */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 right-0 w-full h-56 md:h-80 opacity-20 text-[#030A15]"
      >
        <path
          fill="currentColor"
          d="M0,420 L0,310 L65,310 L65,245 C65,205 110,190 110,190 C110,190 155,205 155,245 L155,310 L215,310 L215,275 L230,175 L245,275 L245,310 L360,310 L360,255 C360,185 450,155 450,155 C450,155 540,185 540,255 L540,310 L620,310 L620,235 L635,115 L650,235 L650,310 L700,310 L700,220 C700,150 780,120 780,120 C780,120 860,150 860,220 L860,310 L930,310 L930,260 L945,160 L960,260 L960,310 L1080,310 L1080,230 C1080,170 1165,145 1165,145 C1165,145 1250,170 1250,230 L1250,310 L1325,310 L1325,245 L1340,150 L1355,245 L1355,310 L1440,310 L1440,420 Z"
        />
      </svg>

      {/* Top quiet header */}
      <header className="relative z-10 w-full max-w-6xl mx-auto px-6 pt-8 flex items-center justify-between text-xs tracking-wide text-[#D8C7A0]/80">
        <span className="font-medium">Pendidikan Agama Islam</span>
        <span className="tabular-nums">
          {completedCount > 0 ? `${completedCount}/7 Materi Selesai` : '7 Materi Inti'}
        </span>
      </header>

      {/* Main Focal Anchor */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-10 text-center max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          {/* Glowing Golden Ring with Bismillah Calligraphy */}
          <div className="relative w-60 h-60 sm:w-72 sm:h-72 flex items-center justify-center mb-10">
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-gradient-to-b from-[#F5D68A]/25 via-[#D4A853]/10 to-transparent blur-2xl"
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 260 260"
              className="absolute inset-0 w-full h-full"
            >
              <defs>
                <linearGradient id="goldRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FCE7A2" />
                  <stop offset="45%" stopColor="#D4A853" />
                  <stop offset="100%" stopColor="#9C7125" />
                </linearGradient>
              </defs>
              <circle
                cx="130"
                cy="130"
                r="118"
                fill="rgba(8, 22, 42, 0.72)"
                stroke="url(#goldRingGrad)"
                strokeWidth="4.5"
              />
              <circle
                cx="130"
                cy="130"
                r="107"
                fill="none"
                stroke="rgba(245, 214, 138, 0.28)"
                strokeWidth="1"
              />
            </svg>

            <div className="relative z-10 px-6 flex flex-col items-center">
              <p
                lang="ar"
                className="font-arabic text-3xl sm:text-4xl leading-relaxed text-[#F8DF9D] drop-shadow-[0_2px_12px_rgba(212,168,83,0.45)]"
              >
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </p>
              <span className="mt-2 text-[11px] tracking-[0.14em] uppercase text-[#D8C7A0]/75">
                Dengan Nama Allah Yang Maha Pengasih
              </span>
            </div>
          </div>

          <p className="text-xs sm:text-sm font-medium tracking-[0.2em] uppercase text-[#E5CFA0]/90">
            Pembelajaran Agama Islam
          </p>

          <h1 className="mt-2 font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-wide bg-gradient-to-b from-[#FFF2C9] via-[#E5BF6A] to-[#B6842D] bg-clip-text text-transparent">
            KELOMPOK 1
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-lg text-balance leading-relaxed">
            Memahami Tawakal kepada Allah SWT melalui kajian dalil Al-Qur’an, simulasi ikhtiar dan doa, serta pembiasaan akhlak mulia.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center gap-4">
            <button
              type="button"
              onClick={onStart}
              className="group inline-flex items-center justify-center gap-3 min-h-[48px] px-8 py-3.5 rounded-full bg-gradient-to-b from-[#F5D68A] via-[#DFB256] to-[#BE8D32] text-[#111C2D] font-bold text-sm tracking-wider uppercase shadow-[0_10px_30px_rgba(212,168,83,0.3)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5D68A]"
            >
              <BookOpen className="w-4 h-4" />
              <span>{completedCount > 0 ? 'Lanjutkan Belajar' : 'Mulai Belajar'}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </motion.div>
      </main>

      {/* Subtle footer */}
      <footer className="relative z-10 w-full max-w-6xl mx-auto px-6 pb-8 text-center text-xs text-slate-400">
        <span>7 Topik Pembahasan</span>
        <span aria-hidden="true" className="mx-2">·</span>
        <span>Simulasi Interaktif</span>
        <span aria-hidden="true" className="mx-2">·</span>
        <span>Kuis &amp; Forum Refleksi</span>
      </footer>
    </div>
  );
}
