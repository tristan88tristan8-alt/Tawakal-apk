import { useState } from 'react';
import { AlertTriangle, CheckCircle2, HelpCircle, RotateCcw, Sparkles } from 'lucide-react';

type PresetKey = 'seimbang' | 'sombong' | 'pasrah' | 'hampa';

interface DiagnosticState {
  statusLabel: string;
  tone: 'balanced' | 'warning' | 'critical';
  title: string;
  description: string;
  reflectionTip: string;
}

export function IkhtiarDoaTawakalSim() {
  const [ikhtiar, setIkhtiar] = useState(85);
  const [doa, setDoa] = useState(85);
  const [tawakal, setTawakal] = useState(85);

  const applyPreset = (preset: PresetKey) => {
    switch (preset) {
      case 'seimbang':
        setIkhtiar(90);
        setDoa(90);
        setTawakal(90);
        break;
      case 'sombong':
        setIkhtiar(95);
        setDoa(20);
        setTawakal(15);
        break;
      case 'pasrah':
        setIkhtiar(15);
        setDoa(45);
        setTawakal(85);
        break;
      case 'hampa':
        setIkhtiar(15);
        setDoa(95);
        setTawakal(30);
        break;
    }
  };

  const getDiagnosis = (): DiagnosticState => {
    const high = 65;
    const low = 40;

    if (ikhtiar >= high && doa >= high && tawakal >= high) {
      return {
        statusLabel: 'KESEIMBANGAN SEJATI',
        tone: 'balanced',
        title: 'Ikhtiar Maksimal, Doa Khusyuk, Hati Tenang',
        description:
          'Inilah pola amal seorang mukmin sejati: bekerja dan belajar sungguh-sungguh, memohon pertolongan Allah, lalu rida atas hasil terbaik-Nya.',
        reflectionTip: 'Pertahankan niat ikhlas dan evaluasi usaha secara berkala.'
      };
    }

    if (ikhtiar >= high && (doa < low || tawakal < low)) {
      return {
        statusLabel: 'RAWAN SOMBONG & STRES',
        tone: 'warning',
        title: 'Mengandalkan Kemampuan Diri Semata',
        description:
          'Usaha lahiriah kuat, namun minim sandaran kepada Allah. Saat berhasil mudah merasa paling berjasa, dan saat gagal mudah mengalami tekanan batin berat.',
        reflectionTip: 'Sertakan doa sebelum bekerja dan sadari bahwa hasil akhir adalah hak prerogatif Allah.'
      };
    }

    if (ikhtiar < low && doa >= high && tawakal < high) {
      return {
        statusLabel: 'ANGAN-ANGAN KOSONG',
        tone: 'warning',
        title: 'Berharap Hasil Tanpa Langkah Nyata',
        description:
          'Doa sangat mulia, tetapi Allah menetapkan sunnatullah bahwa hasil datang melalui sebab usaha. Berdoa tanpa belajar atau berusaha tidak mencerminkan keteladanan Nabi SAW.',
        reflectionTip: 'Mulailah tindakan nyata sekecil apa pun (“Ikatlah untamu terlebih dahulu”).'
      };
    }

    if (ikhtiar < low && tawakal >= high) {
      return {
        statusLabel: 'PASRAH KELIRU (TAWAAKUL)',
        tone: 'critical',
        title: 'Menyerah Sebelum Berusaha',
        description:
          'Kondisi ini sering disalahartikan sebagai tawakal, padahal merupakan sikap fatalisme. Islam melarang bermalas-malasan dengan dalih menunggu takdir.',
        reflectionTip: 'Bangun ikhtiar nyata hari ini karena ikhtiar adalah syarat sah tawakal.'
      };
    }

    return {
      statusLabel: 'PERLU PENGUATAN PILAR',
      tone: 'warning',
      title: 'Keseimbangan Belum Optimal',
      description:
        'Salah satu atau beberapa unsur masih rendah. Tingkatkan usaha nyata, perkuat munajat doa, dan latih kelapangan hati menerima keputusan Allah.',
      reflectionTip: 'Seimbangkan ketiga pilar di atas 70% untuk melihat keselarasan hati dan amal.'
    };
  };

  const diagnosis = getDiagnosis();
  const balanceScore = Math.round((ikhtiar + doa + tawakal) / 3);

  // SVG triangle coordinates: Top (Doa), Bottom-Left (Ikhtiar), Bottom-Right (Tawakal)
  const ikhtiarStroke = Math.max(1.5, (ikhtiar / 100) * 6);
  const doaStroke = Math.max(1.5, (doa / 100) * 6);
  const tawakalStroke = Math.max(1.5, (tawakal / 100) * 6);

  return (
    <div className="rounded-2xl border border-[#DFD7C5] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#EFEAE0]">
        <div>
          <h3 className="text-lg font-semibold text-[#142234]">
            Simulasi Keseimbangan Ikhtiar, Doa, dan Tawakal
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            Geser nilai ketiga pilar atau pilih skenario untuk mengamati dampak spiritual dan psikologisnya.
          </p>
        </div>
        <button
          type="button"
          onClick={() => applyPreset('seimbang')}
          className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg border border-[#DFD7C5] text-xs font-medium text-[#142234] hover:bg-[#F6F2E9] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Ideal</span>
        </button>
      </div>

      {/* Two-zone Sandbox Layout */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Zone: Interactive Triangular Orbital Stage */}
        <div className="lg:col-span-6 rounded-xl bg-[#FAF7F0] border border-[#E8E0CF] p-5 flex flex-col items-center">
          <div className="w-full flex items-center justify-between text-xs text-slate-600 mb-2">
            <span>Diagram Relasi Tiga Pilar</span>
            <span className="font-mono tabular-nums font-semibold text-[#0D7A72]">
              Harmoni {balanceScore}%
            </span>
          </div>

          <svg
            viewBox="0 0 360 270"
            className="w-full max-w-[360px] h-auto"
            role="img"
            aria-label="Diagram hubungan segitiga Ikhtiar, Doa, dan Tawakal"
          >
            {/* Base subtle ring */}
            <circle
              cx="180"
              cy="148"
              r="88"
              fill="none"
              stroke="#E2DAC8"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />

            {/* Connection Line: Ikhtiar <-> Doa */}
            <line
              x1="78"
              y1="215"
              x2="180"
              y2="52"
              stroke="#0D7A72"
              strokeOpacity={0.25 + (Math.min(ikhtiar, doa) / 100) * 0.7}
              strokeWidth={(ikhtiarStroke + doaStroke) / 2}
              strokeLinecap="round"
            />
            {/* Connection Line: Doa <-> Tawakal */}
            <line
              x1="180"
              y1="52"
              x2="282"
              y2="215"
              stroke="#C28B2A"
              strokeOpacity={0.25 + (Math.min(doa, tawakal) / 100) * 0.7}
              strokeWidth={(doaStroke + tawakalStroke) / 2}
              strokeLinecap="round"
            />
            {/* Connection Line: Ikhtiar <-> Tawakal */}
            <line
              x1="78"
              y1="215"
              x2="282"
              y2="215"
              stroke="#1E4B6E"
              strokeOpacity={0.25 + (Math.min(ikhtiar, tawakal) / 100) * 0.7}
              strokeWidth={(ikhtiarStroke + tawakalStroke) / 2}
              strokeLinecap="round"
            />

            {/* Center Core */}
            <circle
              cx="180"
              cy="152"
              r={24 + (balanceScore / 100) * 14}
              fill={
                diagnosis.tone === 'balanced'
                  ? '#0D7A72'
                  : diagnosis.tone === 'warning'
                  ? '#D97706'
                  : '#DC2626'
              }
              fillOpacity="0.14"
            />
            <circle
              cx="180"
              cy="152"
              r="24"
              fill="#FFFFFF"
              stroke={
                diagnosis.tone === 'balanced'
                  ? '#0D7A72'
                  : diagnosis.tone === 'warning'
                  ? '#D97706'
                  : '#DC2626'
              }
              strokeWidth="2"
            />
            <text
              x="180"
              y="149"
              textAnchor="middle"
              className="fill-[#142234] text-[10px] font-bold"
            >
              RIDHA
            </text>
            <text
              x="180"
              y="162"
              textAnchor="middle"
              className="fill-slate-600 text-[9px] tabular-nums"
            >
              {balanceScore}%
            </text>

            {/* Top Node: DOA */}
            <g>
              <circle
                cx="180"
                cy="52"
                r={18 + (doa / 100) * 8}
                fill="#0D7A72"
                fillOpacity="0.15"
              />
              <circle cx="180" cy="52" r="20" fill="#0D7A72" />
              <text x="180" y="50" textAnchor="middle" className="fill-white text-[10px] font-bold">
                DOA
              </text>
              <text
                x="180"
                y="62"
                textAnchor="middle"
                className="fill-[#D4F3EF] text-[9px] tabular-nums"
              >
                {doa}%
              </text>
            </g>

            {/* Bottom-Left Node: IKHTIAR */}
            <g>
              <circle
                cx="78"
                cy="215"
                r={18 + (ikhtiar / 100) * 8}
                fill="#1E4B6E"
                fillOpacity="0.15"
              />
              <circle cx="78" cy="215" r="22" fill="#1E4B6E" />
              <text x="78" y="213" textAnchor="middle" className="fill-white text-[9.5px] font-bold">
                IKHTIAR
              </text>
              <text
                x="78"
                y="225"
                textAnchor="middle"
                className="fill-slate-200 text-[9px] tabular-nums"
              >
                {ikhtiar}%
              </text>
            </g>

            {/* Bottom-Right Node: TAWAKAL */}
            <g>
              <circle
                cx="282"
                cy="215"
                r={18 + (tawakal / 100) * 8}
                fill="#B88326"
                fillOpacity="0.18"
              />
              <circle cx="282" cy="215" r="22" fill="#B88326" />
              <text x="282" y="213" textAnchor="middle" className="fill-white text-[9.5px] font-bold">
                TAWAKAL
              </text>
              <text
                x="282"
                y="225"
                textAnchor="middle"
                className="fill-amber-100 text-[9px] tabular-nums"
              >
                {tawakal}%
              </text>
            </g>
          </svg>

          {/* Diagnostic Result Box (icon + explicit text label, no hue-only) */}
          <div
            className={`w-full mt-3 rounded-xl p-4 border ${
              diagnosis.tone === 'balanced'
                ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                : diagnosis.tone === 'warning'
                ? 'bg-amber-50/80 border-amber-200 text-amber-950'
                : 'bg-rose-50/80 border-rose-200 text-rose-950'
            }`}
          >
            <div className="flex items-center gap-2 text-xs font-bold tracking-wide">
              {diagnosis.tone === 'balanced' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              ) : diagnosis.tone === 'warning' ? (
                <HelpCircle className="w-4 h-4 text-amber-700 shrink-0" />
              ) : (
                <AlertTriangle className="w-4 h-4 text-rose-700 shrink-0" />
              )}
              <span>{diagnosis.statusLabel}</span>
            </div>
            <h4 className="mt-1.5 font-semibold text-sm">{diagnosis.title}</h4>
            <p className="mt-1 text-xs leading-relaxed opacity-90">{diagnosis.description}</p>
            <p className="mt-2 pt-2 border-t border-current/10 text-xs font-medium flex items-start gap-1.5">
              <Sparkles className="w-3.5 h-3.5 mt-0.5 shrink-0" />
              <span>{diagnosis.reflectionTip}</span>
            </p>
          </div>
        </div>

        {/* Right Zone: Control & Scenario Deck */}
        <div className="lg:col-span-6 space-y-5">
          <div>
            <p className="text-xs font-semibold text-slate-600 mb-2.5">
              Pilih Skenario Kasus Cepat
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => applyPreset('seimbang')}
                className="min-h-[44px] px-3 py-2 rounded-xl border border-[#DFD7C5] bg-[#FAF7F0] hover:border-[#0D7A72] text-left text-xs font-medium text-[#142234] transition-colors cursor-pointer"
              >
                1. Mukmin Seimbang
              </button>
              <button
                type="button"
                onClick={() => applyPreset('sombong')}
                className="min-h-[44px] px-3 py-2 rounded-xl border border-[#DFD7C5] bg-[#FAF7F0] hover:border-[#0D7A72] text-left text-xs font-medium text-[#142234] transition-colors cursor-pointer"
              >
                2. Usaha Tanpa Tawakal
              </button>
              <button
                type="button"
                onClick={() => applyPreset('hampa')}
                className="min-h-[44px] px-3 py-2 rounded-xl border border-[#DFD7C5] bg-[#FAF7F0] hover:border-[#0D7A72] text-left text-xs font-medium text-[#142234] transition-colors cursor-pointer"
              >
                3. Doa Tanpa Ikhtiar
              </button>
              <button
                type="button"
                onClick={() => applyPreset('pasrah')}
                className="min-h-[44px] px-3 py-2 rounded-xl border border-[#DFD7C5] bg-[#FAF7F0] hover:border-[#0D7A72] text-left text-xs font-medium text-[#142234] transition-colors cursor-pointer"
              >
                4. Pasrah Tanpa Usaha
              </button>
            </div>
          </div>

          {/* Parameter Sliders */}
          <div className="space-y-4 pt-2">
            <div>
              <div className="flex items-center justify-between text-sm mb-1.5">
                <label htmlFor="slider-ikhtiar" className="font-semibold text-[#1E4B6E]">
                  1. Ikhtiar (Usaha Lahiriah)
                </label>
                <span className="font-mono text-xs font-semibold tabular-nums text-[#142234]">
                  {ikhtiar}%
                </span>
              </div>
              <input
                id="slider-ikhtiar"
                type="range"
                min={0}
                max={100}
                value={ikhtiar}
                onChange={(e) => setIkhtiar(Number(e.target.value))}
                className="w-full accent-[#1E4B6E] cursor-pointer h-2 rounded-lg bg-slate-200"
              />
              <p className="text-xs text-slate-500 mt-1">
                Belajar, bekerja jujur, menyusun strategi, dan menjaga kesehatan.
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between text-sm mb-1.5">
                <label htmlFor="slider-doa" className="font-semibold text-[#0D7A72]">
                  2. Doa (Munajat Batin)
                </label>
                <span className="font-mono text-xs font-semibold tabular-nums text-[#142234]">
                  {doa}%
                </span>
              </div>
              <input
                id="slider-doa"
                type="range"
                min={0}
                max={100}
                value={doa}
                onChange={(e) => setDoa(Number(e.target.value))}
                className="w-full accent-[#0D7A72] cursor-pointer h-2 rounded-lg bg-slate-200"
              />
              <p className="text-xs text-slate-500 mt-1">
                Memohon bimbingan, kemudahan, dan keberkahan dari Allah SWT.
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between text-sm mb-1.5">
                <label htmlFor="slider-tawakal" className="font-semibold text-[#B88326]">
                  3. Tawakal (Penyerahan Hasil)
                </label>
                <span className="font-mono text-xs font-semibold tabular-nums text-[#142234]">
                  {tawakal}%
                </span>
              </div>
              <input
                id="slider-tawakal"
                type="range"
                min={0}
                max={100}
                value={tawakal}
                onChange={(e) => setTawakal(Number(e.target.value))}
                className="w-full accent-[#B88326] cursor-pointer h-2 rounded-lg bg-slate-200"
              />
              <p className="text-xs text-slate-500 mt-1">
                Menyerahkan keputusan akhir kepada Allah dengan hati rida dan tenang.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
