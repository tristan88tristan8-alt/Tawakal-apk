import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Compass,
  Scale,
  ShieldCheck,
  Square,
  Volume2,
  VolumeX,
  XCircle
} from 'lucide-react';
import {
  DAILY_SCENARIOS,
  HABIT_PRACTICES,
  HIKMAH_BENEFITS,
  MATERIAL_TOPICS,
  PENGERTIAN_POINTS,
  QURAN_DALIL_LIST,
  TAWAKAL_TRAITS
} from '../data/tawakalData';
import { SpeechNarratorState } from '../hooks/useSpeechNarrator';
import { IkhtiarDoaTawakalSim } from './IkhtiarDoaTawakalSim';
import { MenuTopicIllustration } from './MenuTopicIllustration';
import { Santri3DCanvas } from './Santri3DCanvas';
import { TopicAnimatedBackdrop } from './TopicAnimatedBackdrop';

interface MaterialDetailViewProps {
  topicId: number;
  completedTopicIds: number[];
  checkedHabits: string[];
  narrator: SpeechNarratorState;
  onToggleComplete: (topicId: number) => void;
  onToggleHabit: (habitId: string) => void;
  onSelectTopic: (topicId: number) => void;
  onBackHome: () => void;
  onOpenQuiz: () => void;
}

export function MaterialDetailView({
  topicId,
  completedTopicIds,
  checkedHabits,
  narrator,
  onToggleComplete,
  onToggleHabit,
  onSelectTopic,
  onBackHome,
  onOpenQuiz
}: MaterialDetailViewProps) {
  const topic = MATERIAL_TOPICS.find((item) => item.id === topicId) ?? MATERIAL_TOPICS[0];
  const isCompleted = completedTopicIds.includes(topic.id);

  // Interactive local states for specific modules
  const [gestureTrigger, setGestureTrigger] = useState(0);
  const [compareMode, setCompareMode] = useState<'tawakal' | 'fatalism'>('tawakal');
  const [selectedDalilId, setSelectedDalilId] = useState<string>(QURAN_DALIL_LIST[0].id);
  const [selectedTraitId, setSelectedTraitId] = useState<string>(TAWAKAL_TRAITS[0].id);
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(DAILY_SCENARIOS[0].id);
  const [scenarioLens, setScenarioLens] = useState<'tawakal' | 'wrong'>('tawakal');
  const [hikmahFilter, setHikmahFilter] = useState<'Semua' | 'Spiritual' | 'Psikologis' | 'Sosial'>('Semua');

  useEffect(() => {
    setGestureTrigger((g) => g + 1);
  }, [topic.id]);

  const activeDalil = QURAN_DALIL_LIST.find((d) => d.id === selectedDalilId) ?? QURAN_DALIL_LIST[0];
  const activeTrait = TAWAKAL_TRAITS.find((t) => t.id === selectedTraitId) ?? TAWAKAL_TRAITS[0];
  const activeScenario =
    DAILY_SCENARIOS.find((s) => s.id === selectedScenarioId) ?? DAILY_SCENARIOS[0];
  const filteredHikmah =
    hikmahFilter === 'Semua'
      ? HIKMAH_BENEFITS
      : HIKMAH_BENEFITS.filter((item) => item.dimension === hikmahFilter);

  const handleReplayNarration = () => {
    setGestureTrigger((g) => g + 1);
    narrator.speak(topic.spokenIntro);
  };

  return (
    <div className="relative">
      {/* Page-wide subtle moving realistic backdrop tailored to each material */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-40"
      >
        <TopicAnimatedBackdrop topicId={topic.id} variant="stage" />
      </div>

      <div className="relative z-10 space-y-6">
        {/* Top breadcrumb & completion action */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              narrator.stop();
              onBackHome();
            }}
            className="inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-xl border border-[#DFD7C5] bg-white/95 backdrop-blur-sm text-sm font-medium text-[#142234] hover:bg-[#FAF7F0] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Daftar Materi</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleComplete(topic.id)}
            className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              isCompleted
                ? 'bg-[#0D7A72] text-white hover:bg-[#0A625B]'
                : 'border border-[#0D7A72] text-[#0D7A72] bg-white/95 backdrop-blur-sm hover:bg-[#0D7A72]/5'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isCompleted ? 'Materi Selesai' : 'Tandai Selesai'}</span>
          </button>
        </div>

        {/* Topic Header + Live Moving Realistic Background & Talking 3D Narrator */}
        <section className="relative overflow-hidden rounded-2xl border border-[#DFD7C5] bg-[#FAF7F0] p-6 sm:p-8 shadow-[0_10px_28px_rgba(20,34,52,0.08)]">
          <TopicAnimatedBackdrop topicId={topic.id} variant="stage" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-lg bg-white/75 backdrop-blur-sm border border-white/80 text-xs text-slate-700">
                <span className="font-semibold text-[#0D7A72]">Materi {topic.numberLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{topic.readingTime}</span>
                <span aria-hidden="true">·</span>
                <span>{isCompleted ? 'Sudah Dipelajari' : 'Belum Selesai'}</span>
              </div>

              <div className="mt-3 flex items-center gap-4">
                <div className="rounded-2xl bg-white/80 backdrop-blur-sm border border-white/85 p-2 shadow-sm shrink-0">
                  <MenuTopicIllustration
                    topicId={topic.id}
                    boosted
                    className="w-14 h-14 sm:w-16 sm:h-16"
                  />
                </div>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-[#142234] text-balance drop-shadow-[0_1px_1px_rgba(255,255,255,0.65)]">
                    {topic.title}
                  </h1>
                  <p className="mt-1.5 text-base text-slate-700 max-w-3xl leading-relaxed font-medium">
                    {topic.subtitle}
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-xl bg-white/80 backdrop-blur-sm border border-white/85 p-4 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9C7125]">
                  Intisari Pembahasan
                </p>
                <p className="mt-1 text-sm sm:text-base text-[#142234] leading-relaxed">
                  {topic.keyTakeaway}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                {narrator.isSpeaking ? (
                  <button
                    type="button"
                    onClick={narrator.stop}
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-rose-700 text-white text-xs sm:text-sm font-semibold hover:bg-rose-800 transition-colors cursor-pointer shadow-sm"
                  >
                    <Square className="w-3.5 h-3.5 fill-current" />
                    <span>Hentikan Suara</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleReplayNarration}
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-[#0D7A72] text-white text-xs sm:text-sm font-semibold hover:bg-[#0A625B] transition-colors cursor-pointer shadow-sm"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Bacakan Penjelasan 3D</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={narrator.toggleMute}
                  className="inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-xl border border-white/85 bg-white/80 backdrop-blur-sm text-xs font-semibold text-[#142234] hover:border-[#0D7A72] transition-colors cursor-pointer shadow-sm"
                >
                  {narrator.isMuted ? (
                    <>
                      <VolumeX className="w-4 h-4 text-slate-500" />
                      <span>Suara Nonaktif</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4 text-[#0D7A72]" />
                      <span>Suara Aktif</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Animated 3D Character Narrator standing directly over moving realistic backdrop */}
            <div className="lg:col-span-4 rounded-2xl border border-white/75 bg-white/45 backdrop-blur-sm p-3 shadow-sm">
              <Santri3DCanvas
                compact
                transparent
                isSpeaking={narrator.isSpeaking}
                focusedTopicId={null}
                mouthOpenRef={narrator.mouthOpenRef}
                gestureTrigger={gestureTrigger}
                onCharacterClick={handleReplayNarration}
              />
              <p className="mt-2 px-2 py-1 rounded-lg bg-white/75 text-[11px] text-center text-slate-700 font-medium leading-snug">
                {narrator.isSpeaking
                  ? 'Sedang menjelaskan materi ini...'
                  : 'Ketuk karakter 3D untuk mengulang penjelasan suara'}
              </p>
            </div>
          </div>
        </section>

      {/* Topic-Specific Interactive Content */}
      {topic.id === 1 && (
        <section className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-[#DFD7C5] bg-white p-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0D7A72]">
                <BookOpen className="w-4 h-4" />
                <span>{PENGERTIAN_POINTS.etymology.term}</span>
              </div>
              <p lang="ar" className="mt-4 font-arabic text-3xl text-[#142234] text-right">
                {PENGERTIAN_POINTS.etymology.root}
              </p>
              <p className="mt-3 text-sm font-semibold text-[#142234]">
                {PENGERTIAN_POINTS.etymology.rootMeaning}
              </p>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                {PENGERTIAN_POINTS.etymology.description}
              </p>
            </div>

            <div className="rounded-2xl border border-[#DFD7C5] bg-white p-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#9C7125]">
                <Compass className="w-4 h-4" />
                <span>{PENGERTIAN_POINTS.terminology.term}</span>
              </div>
              <p className="mt-4 text-sm font-semibold text-[#142234]">
                {PENGERTIAN_POINTS.terminology.scholarQuote}
              </p>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {PENGERTIAN_POINTS.terminology.description}
              </p>
            </div>
          </div>

          {/* Interactive Comparison Switch */}
          <div className="rounded-2xl border border-[#DFD7C5] bg-white p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#EFEAE0]">
              <div>
                <h2 className="text-lg font-bold text-[#142234]">
                  Membedakan Tawakal Sejati dan Pasrah Keliru
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Pilih salah satu konsep untuk menelaah perbedaan sikap hati dan tindakannya.
                </p>
              </div>
              <div className="inline-flex p-1 rounded-xl bg-[#F3EFE4] border border-[#E4DEC9] self-start">
                <button
                  type="button"
                  onClick={() => setCompareMode('tawakal')}
                  className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    compareMode === 'tawakal'
                      ? 'bg-[#0D7A72] text-white'
                      : 'text-slate-700 hover:text-[#142234]'
                  }`}
                >
                  Tawakal Sejati
                </button>
                <button
                  type="button"
                  onClick={() => setCompareMode('fatalism')}
                  className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    compareMode === 'fatalism'
                      ? 'bg-[#8F3A30] text-white'
                      : 'text-slate-700 hover:text-[#142234]'
                  }`}
                >
                  Pasrah (Tawaakul)
                </button>
              </div>
            </div>

            {compareMode === 'tawakal' ? (
              <div className="mt-5 rounded-xl bg-emerald-50/60 border border-emerald-200 p-5">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-800">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{PENGERTIAN_POINTS.comparison.tawakal.badgeText}</span>
                </div>
                <h3 className="mt-1 text-base font-bold text-[#142234]">
                  {PENGERTIAN_POINTS.comparison.tawakal.label}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {PENGERTIAN_POINTS.comparison.tawakal.points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="mt-5 rounded-xl bg-rose-50/60 border border-rose-200 p-5">
                <div className="flex items-center gap-2 text-xs font-bold text-rose-800">
                  <XCircle className="w-4 h-4" />
                  <span>{PENGERTIAN_POINTS.comparison.fatalism.badgeText}</span>
                </div>
                <h3 className="mt-1 text-base font-bold text-[#142234]">
                  {PENGERTIAN_POINTS.comparison.fatalism.label}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {PENGERTIAN_POINTS.comparison.fatalism.points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <XCircle className="w-4 h-4 text-rose-700 mt-0.5 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {topic.id === 2 && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Selector List */}
          <div className="lg:col-span-5 rounded-2xl border border-[#DFD7C5] bg-white p-4 space-y-2">
            <p className="px-2 py-1 text-xs font-semibold text-slate-500">
              Pilih Dalil Al-Qur’an &amp; Hadis ({QURAN_DALIL_LIST.length})
            </p>
            {QURAN_DALIL_LIST.map((dalil) => {
              const active = dalil.id === activeDalil.id;
              return (
                <button
                  key={dalil.id}
                  type="button"
                  onClick={() => setSelectedDalilId(dalil.id)}
                  className={`w-full text-left min-h-[56px] px-4 py-3 rounded-xl border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0D7A72] text-white border-[#0D7A72]'
                      : 'bg-[#FAF7F0] text-[#142234] border-[#E7DFCE] hover:border-[#0D7A72]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm">{dalil.surah}</span>
                    <span
                      className={`text-xs ${
                        active ? 'text-[#CBE6E4]' : 'text-slate-500'
                      }`}
                    >
                      {dalil.type}
                    </span>
                  </div>
                  <p
                    className={`text-xs mt-0.5 ${
                      active ? 'text-[#E1F4F2]' : 'text-slate-600'
                    }`}
                  >
                    {dalil.ayah}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Dalil Display */}
          <div className="lg:col-span-7 rounded-2xl border border-[#DFD7C5] bg-white p-6 sm:p-8">
            <div className="flex items-center justify-between text-xs text-slate-500 pb-4 border-b border-[#EFEAE0]">
              <span className="font-semibold text-[#0D7A72]">
                {activeDalil.surah} · {activeDalil.ayah}
              </span>
              <span>Sumber: {activeDalil.type}</span>
            </div>

            <div className="mt-6 rounded-2xl bg-[#0B1D34] text-[#F9E2A4] p-6 sm:p-8 text-right">
              <p lang="ar" className="font-arabic text-2xl sm:text-3xl leading-[2.1]">
                {activeDalil.arabic}
              </p>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <p className="text-xs font-semibold text-slate-500">Transliterasi</p>
                <p className="mt-1 text-sm italic text-[#142234] leading-relaxed">
                  “{activeDalil.transliteration}”
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500">Terjemahan</p>
                <p className="mt-1 text-base font-medium text-[#142234] leading-relaxed">
                  “{activeDalil.translation}”
                </p>
              </div>
              <div className="rounded-xl bg-[#FAF7F0] border border-[#E7DFCE] p-4">
                <p className="text-xs font-semibold text-[#9C7125]">Kandungan &amp; Hikmah Ayat</p>
                <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                  {activeDalil.explanation}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {topic.id === 3 && (
        <section className="space-y-6">
          <IkhtiarDoaTawakalSim />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-[#DFD7C5] bg-white p-5">
              <p className="text-xs font-semibold text-[#1E4B6E]">Langkah 1 · Ikhtiar</p>
              <h3 className="mt-1 text-base font-bold text-[#142234]">Usaha Maksimal &amp; Halal</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Menjalankan hukum sebab-akibat dengan perencanaan matang, kerja keras, dan cara yang diridai Allah.
              </p>
            </div>
            <div className="rounded-2xl border border-[#DFD7C5] bg-white p-5">
              <p className="text-xs font-semibold text-[#0D7A72]">Langkah 2 · Doa</p>
              <h3 className="mt-1 text-base font-bold text-[#142234]">Pengakuan Keterbatasan</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Memohon kepada Sang Pemilik Kuasa agar usaha diberkahi, dimudahkan, dan dijauhkan dari kesombongan.
              </p>
            </div>
            <div className="rounded-2xl border border-[#DFD7C5] bg-white p-5">
              <p className="text-xs font-semibold text-[#B88326]">Langkah 3 · Tawakal</p>
              <h3 className="mt-1 text-base font-bold text-[#142234]">Ketenangan &amp; Rida</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Menyerahkan keputusan akhir kepada Allah SWT disertai keyakinan bahwa pilihan Allah adalah yang terbaik.
              </p>
            </div>
          </div>
        </section>
      )}

      {topic.id === 4 && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {TAWAKAL_TRAITS.map((trait, index) => {
              const active = trait.id === activeTrait.id;
              return (
                <button
                  key={trait.id}
                  type="button"
                  onClick={() => setSelectedTraitId(trait.id)}
                  className={`text-left min-h-[104px] p-4 rounded-2xl border transition-colors cursor-pointer flex flex-col justify-between ${
                    active
                      ? 'bg-[#0D7A72] text-white border-[#0D7A72]'
                      : 'bg-white text-[#142234] border-[#DFD7C5] hover:border-[#0D7A72]'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono tabular-nums font-semibold opacity-80">
                      0{index + 1}
                    </span>
                    <span className={active ? 'text-[#CBE6E4]' : 'text-slate-500'}>
                      {trait.arabicConcept}
                    </span>
                  </div>
                  <p className="mt-2 font-semibold text-sm leading-snug">{trait.title}</p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-6 rounded-2xl border border-[#DFD7C5] bg-white p-6 sm:p-7">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0D7A72]">
              <Scale className="w-4 h-4" />
              <span>Konsep Akhlak: {activeTrait.arabicConcept}</span>
            </div>
            <h2 className="mt-2 text-xl font-bold text-[#142234]">{activeTrait.title}</h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {activeTrait.summary}
            </p>
            <div className="mt-5 rounded-xl bg-[#FAF7F0] border border-[#E7DFCE] p-4">
              <p className="text-xs font-semibold text-[#9C7125]">Indikator dalam Keseharian</p>
              <p className="mt-1 text-sm text-[#142234] leading-relaxed">
                {activeTrait.indicator}
              </p>
            </div>
          </div>
        </section>
      )}

      {topic.id === 5 && (
        <section className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {DAILY_SCENARIOS.map((scenario) => {
              const active = scenario.id === activeScenario.id;
              return (
                <button
                  key={scenario.id}
                  type="button"
                  onClick={() => setSelectedScenarioId(scenario.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#0D7A72] text-white border-[#0D7A72]'
                      : 'bg-white text-[#142234] border-[#DFD7C5] hover:border-[#0D7A72]'
                  }`}
                >
                  {scenario.context}
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-[#DFD7C5] bg-white p-6">
            <p className="text-xs font-semibold text-slate-500">Situasi Nyata</p>
            <h2 className="mt-1 text-lg sm:text-xl font-bold text-[#142234]">
              {activeScenario.situation}
            </h2>

            <div className="mt-5 inline-flex p-1 rounded-xl bg-[#F3EFE4] border border-[#E4DEC9]">
              <button
                type="button"
                onClick={() => setScenarioLens('tawakal')}
                className={`min-h-[40px] px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  scenarioLens === 'tawakal'
                    ? 'bg-[#0D7A72] text-white'
                    : 'text-slate-700 hover:text-[#142234]'
                }`}
              >
                Contoh Sikap Tawakal
              </button>
              <button
                type="button"
                onClick={() => setScenarioLens('wrong')}
                className={`min-h-[40px] px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  scenarioLens === 'wrong'
                    ? 'bg-[#8F3A30] text-white'
                    : 'text-slate-700 hover:text-[#142234]'
                }`}
              >
                Bandingkan Sikap Keliru
              </button>
            </div>

            {scenarioLens === 'tawakal' ? (
              <div className="mt-4 rounded-xl bg-emerald-50/60 border border-emerald-200 p-5">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-800">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>RESPONS BERTAWAKAL</span>
                </div>
                <p className="mt-2 text-base font-medium text-[#142234] leading-relaxed">
                  {activeScenario.tawakalResponse}
                </p>
                <p className="mt-2 text-sm text-emerald-900">{activeScenario.tawakalNote}</p>
              </div>
            ) : (
              <div className="mt-4 rounded-xl bg-rose-50/60 border border-rose-200 p-5">
                <div className="flex items-center gap-2 text-xs font-bold text-rose-800">
                  <XCircle className="w-4 h-4" />
                  <span>RESPONS KURANG TEPAT</span>
                </div>
                <p className="mt-2 text-base font-medium text-[#142234] leading-relaxed">
                  {activeScenario.wrongResponse}
                </p>
                <p className="mt-2 text-sm text-rose-900">{activeScenario.wrongNote}</p>
              </div>
            )}
          </div>
        </section>
      )}

      {topic.id === 6 && (
        <section className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            {(['Semua', 'Spiritual', 'Psikologis', 'Sosial'] as const).map((dim) => (
              <button
                key={dim}
                type="button"
                onClick={() => setHikmahFilter(dim)}
                className={`min-h-[40px] px-4 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  hikmahFilter === dim
                    ? 'bg-[#0D7A72] text-white border-[#0D7A72]'
                    : 'bg-white text-[#142234] border-[#DFD7C5] hover:border-[#0D7A72]'
                }`}
              >
                {dim === 'Semua' ? 'Semua Dimensi' : `Dimensi ${dim}`}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredHikmah.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-[#DFD7C5] bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-semibold text-[#0D7A72]">Dimensi {item.dimension}</span>
                    <span>{item.dalilRef}</span>
                  </div>
                  <h3 className="mt-2 text-base font-bold text-[#142234]">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {topic.id === 7 && (
        <section className="rounded-2xl border border-[#DFD7C5] bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#EFEAE0]">
            <div>
              <h2 className="text-lg font-bold text-[#142234]">
                Daftar Pembiasaan Sikap Tawakal Harian
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Centang amalan yang siap kamu praktikkan hari ini untuk melatih keikhlasan dan ketenangan hati.
              </p>
            </div>
            <div className="text-sm font-semibold text-[#0D7A72] tabular-nums">
              {checkedHabits.length}/{HABIT_PRACTICES.length} Terpilih
            </div>
          </div>

          <div className="mt-5 divide-y divide-[#EFEAE0]">
            {HABIT_PRACTICES.map((habit) => {
              const checked = checkedHabits.includes(habit.id);
              return (
                <div key={habit.id} className="py-4 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    onClick={() => onToggleHabit(habit.id)}
                    className="w-full text-left flex items-start gap-4 cursor-pointer group"
                  >
                    <span
                      className={`mt-0.5 w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                        checked
                          ? 'bg-[#0D7A72] border-[#0D7A72] text-white'
                          : 'bg-white border-slate-300 group-hover:border-[#0D7A72]'
                      }`}
                    >
                      {checked && <Check className="w-4 h-4" />}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-semibold text-[#9C7125]">{habit.timeOfDay}</span>
                        <span aria-hidden="true">·</span>
                        <span>{checked ? 'Sudah Komitmen' : 'Ketuk untuk memilih'}</span>
                      </div>
                      <h3 className="mt-1 text-base font-semibold text-[#142234]">{habit.title}</h3>
                      {habit.arabicPhrase && (
                        <div className="mt-2 rounded-xl bg-[#FAF7F0] border border-[#E7DFCE] p-3.5">
                          <p lang="ar" className="font-arabic text-xl text-[#142234] text-right">
                            {habit.arabicPhrase}
                          </p>
                          <p className="mt-1.5 text-xs text-slate-600 italic">{habit.meaning}</p>
                        </div>
                      )}
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        {habit.actionStep}
                      </p>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Footer Navigation Between 7 Modules */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        {topic.id > 1 ? (
          <button
            type="button"
            onClick={() => onSelectTopic(topic.id - 1)}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-[#DFD7C5] bg-white text-sm font-medium text-[#142234] hover:bg-[#FAF7F0] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Materi 0{topic.id - 1}</span>
          </button>
        ) : (
          <div />
        )}

        {topic.id < MATERIAL_TOPICS.length ? (
          <button
            type="button"
            onClick={() => onSelectTopic(topic.id + 1)}
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-xl bg-[#0D7A72] text-white text-sm font-semibold hover:bg-[#0A625B] transition-colors cursor-pointer"
          >
            <span>Lanjut ke Materi 0{topic.id + 1}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onOpenQuiz}
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-xl bg-[#0D7A72] text-white text-sm font-semibold hover:bg-[#0A625B] transition-colors cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Uji Pemahaman di Kuis</span>
          </button>
        )}
      </div>
    </div>
    </div>
  );
}
