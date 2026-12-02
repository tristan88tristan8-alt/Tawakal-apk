import { useState } from 'react';
import { Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { MATERIAL_TOPICS, QUIZ_QUESTIONS } from '../data/tawakalData';
import { playUiSound } from '../utils/soundEffects';

interface QuizViewProps {
  bestScore: number | null;
  onSaveScore: (scorePercent: number) => void;
  onBackToMaterials: () => void;
}

export function QuizView({ bestScore, onSaveScore, onBackToMaterials }: QuizViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const selectedOption = answers[currentQuestion.id];
  const hasAnsweredCurrent = selectedOption !== undefined;
  const totalQuestions = QUIZ_QUESTIONS.length;

  const correctCount = QUIZ_QUESTIONS.reduce((acc, q) => {
    return acc + (answers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  const handleSelectOption = (optionIndex: number) => {
    if (hasAnsweredCurrent || submitted) return;
    if (optionIndex === currentQuestion.correctIndex) {
      playUiSound('success');
    } else {
      playUiSound('soft');
    }
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex
    }));
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      const finalScore = Math.round((correctCount / totalQuestions) * 100);
      playUiSound(finalScore >= 70 ? 'success' : 'open');
      onSaveScore(finalScore);
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    playUiSound('soft');
    setAnswers({});
    setCurrentIndex(0);
    setSubmitted(false);
  };

  const topicLabel =
    MATERIAL_TOPICS.find((t) => t.id === currentQuestion.topicId)?.shortTitle ?? 'Tawakal';

  if (submitted) {
    const scorePercent = Math.round((correctCount / totalQuestions) * 100);
    const passed = scorePercent >= 70;

    return (
      <div className="space-y-6">
        <section className="rounded-2xl border border-[#DFD7C5] bg-white p-6 sm:p-8 text-center">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#FAF7F0] border border-[#E7DFCE] flex items-center justify-center text-[#0D7A72]">
            <Award className="w-7 h-7" />
          </div>
          <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Hasil Evaluasi Pemahaman Tawakal
          </p>
          <h2 className="mt-1 text-3xl sm:text-4xl font-bold text-[#142234] tabular-nums">
            Nilai {scorePercent} / 100
          </h2>
          <p className="mt-2 text-sm text-slate-600 tabular-nums">
            Benar {correctCount} dari {totalQuestions} soal ·{' '}
            {passed
              ? 'Pemahaman sangat baik, pertahankan sikap ikhtiar dan tawakal.'
              : 'Pelajari kembali beberapa materi agar pemahaman semakin kokoh.'}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0D7A72] text-white text-sm font-semibold hover:bg-[#0A625B] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulangi Kuis</span>
            </button>
            <button
              type="button"
              onClick={onBackToMaterials}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl border border-[#DFD7C5] bg-white text-sm font-semibold text-[#142234] hover:bg-[#FAF7F0] transition-colors cursor-pointer"
            >
              <span>Kembali ke Materi</span>
            </button>
          </div>
        </section>

        {/* Answer Review List */}
        <section className="rounded-2xl border border-[#DFD7C5] bg-white p-6 space-y-4">
          <h3 className="text-lg font-bold text-[#142234]">Ringkasan Pembahasan Soal</h3>
          <div className="divide-y divide-[#EFEAE0]">
            {QUIZ_QUESTIONS.map((q, index) => {
              const userChoice = answers[q.id];
              const isCorrect = userChoice === q.correctIndex;
              return (
                <div key={q.id} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-semibold text-[#142234]">
                      <span className="tabular-nums mr-1.5">{index + 1}.</span>
                      {q.question}
                    </p>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                        isCorrect ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Benar</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4" />
                          <span>Keliru</span>
                        </>
                      )}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600">
                    Jawaban benar: <strong className="text-[#142234]">{q.options[q.correctIndex]}</strong>
                  </p>
                  <p className="mt-1 text-xs text-slate-500 leading-relaxed">{q.explanation}</p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-[#DFD7C5] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#142234]">Kuis Pemahaman Tawakal</h1>
            <p className="text-sm text-slate-600 mt-1">
              Mencakup seluruh 7 materi inti pembelajaran Pendidikan Agama Islam.
            </p>
          </div>
          <div className="text-right text-xs text-slate-500 tabular-nums">
            <div>
              Soal {currentIndex + 1} dari {totalQuestions}
            </div>
            {bestScore !== null && <div className="font-semibold text-[#0D7A72]">Skor Terbaik: {bestScore}%</div>}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4 h-2 w-full rounded-full bg-[#EFEAE0] overflow-hidden">
          <div
            className="h-full bg-[#0D7A72] transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
          />
        </div>
      </section>

      <section className="rounded-2xl border border-[#DFD7C5] bg-white p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="font-semibold text-[#0D7A72]">Topik Terkait: {topicLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">Pertanyaan #{currentQuestion.id}</span>
        </div>

        <h2 className="mt-3 text-lg sm:text-xl font-bold text-[#142234] leading-snug">
          {currentQuestion.question}
        </h2>

        <div className="mt-6 space-y-3">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrect = currentQuestion.correctIndex === idx;

            let optionStyle =
              'border-[#DFD7C5] bg-[#FAF7F0] text-[#142234] hover:border-[#0D7A72]';
            if (hasAnsweredCurrent) {
              if (isCorrect) {
                optionStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950';
              } else if (isSelected && !isCorrect) {
                optionStyle = 'border-rose-400 bg-rose-50 text-rose-950';
              } else {
                optionStyle = 'border-[#EFEAE0] bg-white text-slate-400';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={hasAnsweredCurrent}
                onClick={() => handleSelectOption(idx)}
                className={`w-full text-left min-h-[52px] px-4 py-3.5 rounded-xl border text-sm font-medium transition-colors flex items-center justify-between gap-3 ${
                  hasAnsweredCurrent ? 'cursor-default' : 'cursor-pointer'
                } ${optionStyle}`}
              >
                <span>
                  <span className="font-mono text-xs mr-2.5 opacity-70">
                    {String.fromCharCode(65 + idx)}.
                  </span>
                  {option}
                </span>

                {hasAnsweredCurrent && isCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                )}
                {hasAnsweredCurrent && isSelected && !isCorrect && (
                  <XCircle className="w-5 h-5 text-rose-700 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {hasAnsweredCurrent && (
          <div className="mt-6 rounded-xl bg-[#FAF7F0] border border-[#E7DFCE] p-4">
            <p className="text-xs font-semibold text-[#9C7125]">Pembahasan</p>
            <p className="mt-1 text-sm text-[#142234] leading-relaxed">
              {currentQuestion.explanation}
            </p>
          </div>
        )}

        <div className="mt-6 flex items-center justify-between">
          <span className="text-xs text-slate-500 tabular-nums">
            {hasAnsweredCurrent ? 'Pilih lanjut untuk soal berikutnya' : 'Pilih salah satu jawaban'}
          </span>
          <button
            type="button"
            disabled={!hasAnsweredCurrent}
            onClick={handleNext}
            className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#0D7A72] text-white text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#0A625B] transition-colors cursor-pointer"
          >
            {currentIndex < totalQuestions - 1 ? 'Soal Berikutnya' : 'Lihat Hasil Akhir'}
          </button>
        </div>
      </section>
    </div>
  );
}
