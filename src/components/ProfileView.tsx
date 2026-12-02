import { useState } from 'react';
import { BookOpen, CheckCircle2, RotateCcw, Save, User } from 'lucide-react';
import { HABIT_PRACTICES, MATERIAL_TOPICS } from '../data/tawakalData';

interface ProfileViewProps {
  userName: string;
  completedTopicIds: number[];
  checkedHabits: string[];
  bestScore: number | null;
  onUpdateName: (name: string) => void;
  onSelectTopic: (topicId: number) => void;
  onShowCover: () => void;
  onResetProgress: () => void;
}

export function ProfileView({
  userName,
  completedTopicIds,
  checkedHabits,
  bestScore,
  onUpdateName,
  onSelectTopic,
  onShowCover,
  onResetProgress
}: ProfileViewProps) {
  const [nameInput, setNameInput] = useState(userName);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSaveName = () => {
    const trimmed = nameInput.trim();
    if (!trimmed) return;
    onUpdateName(trimmed);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Profile Identity Card */}
      <section className="rounded-2xl border border-[#DFD7C5] bg-white p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#0D7A72] text-white flex items-center justify-center shrink-0">
              <User className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#142234]">{userName}</h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Peserta Pembelajaran Agama Islam · Kelompok 1
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onShowCover}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-[#DFD7C5] bg-[#FAF7F0] text-sm font-medium text-[#142234] hover:border-[#0D7A72] transition-colors cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span>Lihat Sampul Depan</span>
          </button>
        </div>

        {/* Name Editor */}
        <div className="mt-6 pt-5 border-t border-[#EFEAE0]">
          <label htmlFor="profile-name-input" className="block text-xs font-semibold text-slate-600">
            Ubah Nama Tampilan
          </label>
          <div className="mt-2 flex flex-col sm:flex-row gap-3">
            <input
              id="profile-name-input"
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl border border-[#DFD7C5] bg-[#FAF7F0] text-sm text-[#142234] focus:outline-none focus:border-[#0D7A72]"
              placeholder="Masukkan nama lengkap..."
            />
            <button
              type="button"
              onClick={handleSaveName}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 rounded-xl bg-[#0D7A72] text-white text-sm font-semibold hover:bg-[#0A625B] transition-colors cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{savedNotice ? 'Tersimpan' : 'Simpan Nama'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Progress Summary Row */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-[#DFD7C5] bg-white p-5">
          <p className="text-xs text-slate-500">Progres Materi</p>
          <p className="mt-1 text-2xl font-bold text-[#142234] tabular-nums">
            {completedTopicIds.length} / {MATERIAL_TOPICS.length}
          </p>
          <p className="mt-1 text-xs text-slate-600">Bab tawakal telah dipelajari</p>
        </div>

        <div className="rounded-2xl border border-[#DFD7C5] bg-white p-5">
          <p className="text-xs text-slate-500">Nilai Kuis Terbaik</p>
          <p className="mt-1 text-2xl font-bold text-[#0D7A72] tabular-nums">
            {bestScore !== null ? `${bestScore}%` : 'Belum ada'}
          </p>
          <p className="mt-1 text-xs text-slate-600">Evaluasi 10 soal pilihan ganda</p>
        </div>

        <div className="rounded-2xl border border-[#DFD7C5] bg-white p-5">
          <p className="text-xs text-slate-500">Pembiasaan Harian</p>
          <p className="mt-1 text-2xl font-bold text-[#9C7125] tabular-nums">
            {checkedHabits.length} / {HABIT_PRACTICES.length}
          </p>
          <p className="mt-1 text-xs text-slate-600">Amalan tawakal dipilih hari ini</p>
        </div>
      </section>

      {/* Checklist of all 7 Topics */}
      <section className="rounded-2xl border border-[#DFD7C5] bg-white p-6">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#EFEAE0]">
          <h2 className="text-lg font-bold text-[#142234]">Daftar Pencapaian 7 Materi</h2>
          <button
            type="button"
            onClick={onResetProgress}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-medium text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Progres</span>
          </button>
        </div>

        <div className="mt-3 divide-y divide-[#EFEAE0]">
          {MATERIAL_TOPICS.map((topic) => {
            const done = completedTopicIds.includes(topic.id);
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => onSelectTopic(topic.id)}
                className="w-full py-3.5 flex items-center justify-between gap-4 text-left hover:bg-[#FAF7F0] px-2 -mx-2 rounded-xl transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#142234] truncate">
                    {topic.numberLabel}. {topic.title}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">{topic.readingTime}</p>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold shrink-0 ${
                    done ? 'text-[#0D7A72]' : 'text-slate-400'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{done ? 'Selesai' : 'Belum'}</span>
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
