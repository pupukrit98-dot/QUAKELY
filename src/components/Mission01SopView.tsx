import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  HeartHandshake,
  Phone,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Star,
  Users,
  Wind,
  XCircle,
} from 'lucide-react';
import type { MissionItem } from '../data/missions';
import {
  AGE_READER_MODES,
  CORE_PRINCIPLES,
  EMERGENCY_HOTLINES,
  ETHICS_AND_PRIVACY,
  MISSION01_INTRO,
  PHRASE_COMPARISONS,
  READINESS_CHECKLIST,
  SAFETY_WARNINGS,
  SELF_CARE_GUIDE,
  SOP_SECTIONS,
  type AgeReaderMode,
  type SopSection,
} from '../data/mission01Data';

interface Mission01SopViewProps {
  mission: MissionItem;
  initialSopId?: string | null;
  onBackHome: () => void;
  isFavorite: boolean;
  onToggleFavorite: (missionId: string) => void;
  onOpenMissionById?: (missionId: string) => void;
}

const READINESS_STORAGE_KEY = 'quakely_m01_readiness_v1';

const QUICK_SCENARIOS: { id: string; label: string; sopId: string; hint: string }[] = [
  {
    id: 'sc-wa',
    label: 'Ada kabar gempa / tsunami di grup WA',
    sopId: 'sop-1',
    hint: 'Tahan pesan, cek BMKG/BPBD, jangan sebarkan prediksi.',
  },
  {
    id: 'sc-anak',
    label: 'Ada anak menangis atau terpisah keluarga',
    sopId: 'sop-6',
    hint: 'Dekati sejajar mata, temani di tempat terbuka, lapor Posko Anak.',
  },
  {
    id: 'sc-panik',
    label: 'Warga panik berat / menyebut ingin mati',
    sopId: 'sop-4',
    hint: 'Amankan benda berbahaya, jangan tinggalkan sedetik pun, hubungkan 119 ext. 8.',
  },
  {
    id: 'sc-shift',
    label: 'Relawan baru mulai jaga / pergantian shift',
    sopId: 'sop-2',
    hint: 'Lapor koordinator, kenali jalur evakuasi, bertugas berpasangan.',
  },
];

export const Mission01SopView: React.FC<Mission01SopViewProps> = ({
  mission,
  initialSopId,
  onBackHome,
  isFavorite,
  onToggleFavorite,
  onOpenMissionById,
}) => {
  const [comfortText, setComfortText] = useState(false);
  const [readerMode, setReaderMode] = useState<AgeReaderMode>('semua');
  const [selectedSopId, setSelectedSopId] = useState<string>(initialSopId ?? 'all');
  const [showFlowDetails, setShowFlowDetails] = useState<boolean>(false);
  const [checkedReadiness, setCheckedReadiness] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(READINESS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [copiedPhrase, setCopiedPhrase] = useState<string | null>(null);

  // Interactive SOP 01 News Verifier state
  const [hasPredictionClaim, setHasPredictionClaim] = useState<boolean | null>(null);
  const [hasOfficialSource, setHasOfficialSource] = useState<boolean | null>(null);
  const [confirmedWithPosko, setConfirmedWithPosko] = useState<boolean | null>(null);

  useEffect(() => {
    if (initialSopId) {
      setSelectedSopId(initialSopId);
    }
  }, [initialSopId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(READINESS_STORAGE_KEY, JSON.stringify(checkedReadiness));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedReadiness]);

  // Guided breathing timer (Hal. 50: tarik 4 hitungan, hembuskan 6 hitungan)
  const [breathingActive, setBreathingActive] = useState(false);
  const [breathTick, setBreathTick] = useState(0);

  useEffect(() => {
    if (!breathingActive) {
      setBreathTick(0);
      return;
    }
    const timer = window.setInterval(() => {
      setBreathTick((prev) => (prev + 1) % 10);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [breathingActive]);

  const breathPhase = useMemo(() => {
    if (!breathingActive) {
      return {
        label: 'Siap Berlatih',
        instruction: 'Tekan Mulai untuk latihan napas pelan: tarik 4 hitungan, hembuskan 6 hitungan.',
        countLabel: '4 – 6 detik',
        progressPercent: 0,
      };
    }
    if (breathTick < 4) {
      const count = breathTick + 1;
      return {
        label: 'Tarik Napas Pelan',
        instruction: 'Hirup udara perlahan lewat hidung sambil bahu tetap rileks.',
        countLabel: `Hitungan ${count} dari 4`,
        progressPercent: (count / 4) * 100,
      };
    }
    const count = breathTick - 3;
    return {
      label: 'Hembuskan Perlahan',
      instruction: 'Keluarkan napas pelan-pelan lewat mulut, lepaskan rasa tegang.',
      countLabel: `Hitungan ${count} dari 6`,
      progressPercent: (count / 6) * 100,
    };
  }, [breathingActive, breathTick]);

  const visibleSops = useMemo(() => {
    if (selectedSopId === 'all') return SOP_SECTIONS;
    return SOP_SECTIONS.filter((s) => s.id === selectedSopId);
  }, [selectedSopId]);

  const newsVerdict = useMemo(() => {
    if (hasPredictionClaim === true) {
      return {
        status: 'HOAKS — JANGAN SEBARKAN',
        tone: 'danger' as const,
        desc: 'Gempa bumi tidak dapat diprediksi waktu maupun lokasinya. Segera beri tahu warga agar tidak meneruskan pesan ini dan lapor ke koordinator.',
      };
    }
    if (hasPredictionClaim === false && hasOfficialSource === true && confirmedWithPosko === true) {
      return {
        status: 'TERKONFIRMASI RESMI',
        tone: 'safe' as const,
        desc: 'Informasi terverifikasi dari kanal resmi BMKG/BPBD dan posko. Sampaikan dengan bahasa sederhana dan tenang kepada pengungsi.',
      };
    }
    if (hasPredictionClaim === null && hasOfficialSource === null && confirmedWithPosko === null) {
      return null;
    }
    return {
      status: 'BELUM TERKONFIRMASI — TAHAN DULU',
      tone: 'warn' as const,
      desc: 'Jangan bagikan pesan sebelum cocok dengan BMKG (bmkg.go.id / InfoBMKG) dan terkonfirmasi koordinator posko.',
    };
  }, [hasPredictionClaim, hasOfficialSource, confirmedWithPosko]);

  const toggleReadiness = (id: string) => {
    setCheckedReadiness((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopyText = async (key: string, text: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const el = document.createElement('textarea');
        el.value = text;
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
      setCopiedPhrase(key);
      window.setTimeout(() => {
        setCopiedPhrase((curr) => (curr === key ? null : curr));
      }, 2000);
    } catch {
      setCopiedPhrase(null);
    }
  };

  const proseSize = comfortText ? 'text-base sm:text-[17px]' : 'text-sm sm:text-[15px]';
  const smallSize = comfortText ? 'text-sm sm:text-[15px]' : 'text-xs sm:text-sm';

  const getModeSummary = (sop: SopSection): { heading: string; body: string }[] => {
    if (readerMode === 'anak_remaja') {
      return [{ heading: 'Pesan untuk Anak & Remaja', body: sop.ageFriendlySummary.anak_remaja }];
    }
    if (readerMode === 'warga_lansia') {
      return [{ heading: 'Pesan untuk Orang Tua & Lansia', body: sop.ageFriendlySummary.warga_lansia }];
    }
    if (readerMode === 'relawan') {
      return [{ heading: 'Tugas Utama Relawan & Petugas', body: sop.ageFriendlySummary.relawan }];
    }
    return [
      { heading: 'Untuk Anak & Remaja', body: sop.ageFriendlySummary.anak_remaja },
      { heading: 'Untuk Orang Tua & Lansia', body: sop.ageFriendlySummary.warga_lansia },
      { heading: 'Untuk Relawan Posko', body: sop.ageFriendlySummary.relawan },
    ];
  };

  return (
    <article className="rounded-3xl bg-[#FAF9F5] text-[#14263D] border border-[#E4DFD3] shadow-xl overflow-hidden">
      {/* Sticky-feel Single-Row Navigation Header */}
      <div className="bg-[#FFFFFF] border-b border-[#E4DFD3] px-5 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F4F0E8] hover:bg-[#EAE4D7] text-[#14263D] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke Beranda</span>
          </button>
          <span className="text-xs font-medium text-[#526071] truncate">
            {mission.code} · {mission.groupLabel} · {mission.title}
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap shrink-0">
          <button
            type="button"
            onClick={() => setComfortText((v) => !v)}
            className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              comfortText
                ? 'bg-[#EFF8FA] border-[#0E7490] text-[#0E7490]'
                : 'bg-white border-[#DFD9CC] text-[#334155] hover:bg-[#F7F5EF]'
            }`}
          >
            {comfortText ? 'Ukuran Teks: Besar' : 'Ukuran Teks: Standar'}
          </button>

          <button
            type="button"
            onClick={() => onToggleFavorite(mission.id)}
            aria-label={isFavorite ? 'Hapus dari favorit' : 'Simpan ke favorit'}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isFavorite
                ? 'bg-[#FEF9EC] border-[#D97706] text-[#92400E]'
                : 'bg-white border-[#DFD9CC] text-[#334155] hover:bg-[#F7F5EF]'
            }`}
          >
            <Star className={`w-3.5 h-3.5 ${isFavorite ? 'fill-[#D97706] text-[#D97706]' : ''}`} />
            <span>{isFavorite ? 'Tersimpan' : 'Simpan'}</span>
          </button>

          <a
            href={mission.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#14263D] hover:bg-[#1E3A5F] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <span>Lihat Flipbook Asli</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Editorial Document Masthead */}
      <header className="bg-[#FFFFFF] border-b border-[#E4DFD3] px-5 sm:px-10 py-8 sm:py-10">
        <div className="max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0E7490]">
            Panduan Terpadu Lintas Usia · {MISSION01_INTRO.sourcePages}
          </p>
          <h1 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-[#14263D] leading-tight">
            {MISSION01_INTRO.bookTitle}
          </h1>
          <p className="mt-1.5 text-sm sm:text-base font-medium text-[#3F4E62]">
            {MISSION01_INTRO.bookSubtitle}
          </p>
          <p className={`mt-4 text-[#2C3A4E] leading-relaxed max-w-[68ch] ${proseSize}`}>
            {MISSION01_INTRO.openingMessage}
          </p>

          {/* Three calm orientation anchors */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {MISSION01_INTRO.beforeAfterNotes.map((item) => (
              <div
                key={item.label}
                className="rounded-xl bg-[#FAF9F5] border border-[#E4DFD3] p-4"
              >
                <p className="text-xs font-bold uppercase tracking-wide text-[#0E7490]">
                  {item.label}
                </p>
                <p className={`mt-1.5 text-[#1E293B] leading-relaxed ${smallSize}`}>
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Main Readable Body */}
      <div className="px-5 sm:px-10 py-8 space-y-10 max-w-5xl">
        {/* Section 1: 3 Prinsip Dasar & 4 Aturan Keselamatan Utama */}
        <section aria-labelledby="prinsip-dasar-title" className="space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0E7490]">
              Bagian Awal · Hal. 6–9
            </p>
            <h2
              id="prinsip-dasar-title"
              className="mt-1 text-xl sm:text-2xl font-bold text-[#14263D]"
            >
              3 Prinsip Dasar &amp; 4 Aturan Keselamatan Utama
            </h2>
            <p className={`mt-1 text-[#475569] max-w-[66ch] ${smallSize}`}>
              Sebelum membaca 6 SOP, pahami tiga langkah sederhana berikut yang bisa dipraktikkan oleh siapa saja di lokasi pengungsian.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {CORE_PRINCIPLES.map((principle) => (
              <div
                key={principle.id}
                className="rounded-2xl bg-[#FFFFFF] border border-[#E4DFD3] p-5 flex flex-col justify-between gap-3"
              >
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#14263D]">
                    {principle.title}
                  </h3>
                  <p className={`mt-2 text-[#1E293B] leading-relaxed ${smallSize}`}>
                    {principle.shortRule}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#EFECE4]">
                  <p className={`text-[#475569] leading-relaxed ${smallSize}`}>
                    <span className="font-semibold text-[#0E7490]">Contoh sehari-hari: </span>
                    {principle.everydayExample}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* 4 Aturan Keselamatan */}
          <div className="rounded-2xl bg-[#FFFBF7] border border-[#E8D5C4] p-5 sm:p-6">
            <div className="flex items-center gap-2 text-[#9A3412]">
              <ShieldAlert className="w-5 h-5 shrink-0" />
              <h3 className="text-base font-bold">4 Peringatan Keamanan Wajib Diingat</h3>
            </div>
            <ol className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SAFETY_WARNINGS.map((warning, idx) => (
                <li
                  key={warning}
                  className="flex items-start gap-3 rounded-xl bg-white border border-[#EFE2D5] p-3.5"
                >
                  <span className="w-6 h-6 rounded-full bg-[#9A3412] text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                    {idx + 1}
                  </span>
                  <span className={`text-[#1E293B] leading-relaxed ${smallSize}`}>{warning}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Section 2: Pemilih Sudut Pandang Usia & Indeks 6 SOP */}
        <section
          aria-labelledby="indeks-sop-title"
          className="rounded-2xl bg-[#FFFFFF] border border-[#E4DFD3] p-5 sm:p-6 space-y-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0E7490]">
                Pilih Cara Membaca
              </p>
              <h2 id="indeks-sop-title" className="mt-1 text-lg sm:text-xl font-bold text-[#14263D]">
                Sesuaikan Penjelasan dengan Usia &amp; Peran Anda
              </h2>
              <p className={`mt-1 text-[#475569] ${smallSize}`}>
                Semua isi SOP tetap lengkap; pilihan ini menyoroti bahasa dan contoh yang paling dekat dengan Anda.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowFlowDetails((v) => !v)}
              className={`px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                showFlowDetails
                  ? 'bg-[#EFF8FA] border-[#0E7490] text-[#0E7490]'
                  : 'bg-[#FAF9F5] border-[#DFD9CC] text-[#334155] hover:bg-[#F3EFE6]'
              }`}
            >
              {showFlowDetails
                ? 'Sembunyikan Detail Waktu Mutu Baku'
                : 'Tampilkan Pelaksana & Waktu Mutu Baku'}
            </button>
          </div>

          {/* Age Reader Mode Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {AGE_READER_MODES.map((mode) => {
              const active = readerMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setReaderMode(mode.id)}
                  className={`text-left rounded-xl p-3.5 border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#14263D] border-[#14263D] text-white'
                      : 'bg-[#FAF9F5] border-[#E4DFD3] text-[#14263D] hover:bg-[#F2EFE7]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold">{mode.label}</span>
                    {active && <CheckCircle2 className="w-4 h-4 text-[#7DD3FC] shrink-0" />}
                  </div>
                  <p
                    className={`mt-1 text-xs leading-relaxed ${
                      active ? 'text-slate-200' : 'text-[#526071]'
                    }`}
                  >
                    {mode.shortDesc}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Quick Real-Life Situation Assistant */}
          <div className="pt-4 border-t border-[#EAE5DA]">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#0E7490] mb-2.5">
              Asisten Cepat: Situasi Apa yang Sedang Terjadi?
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {QUICK_SCENARIOS.map((sc) => {
                const isSelected = selectedSopId === sc.sopId;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setSelectedSopId(sc.sopId)}
                    className={`text-left rounded-xl p-3 border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#EFF8FA] border-[#0E7490] text-[#14263D]'
                        : 'bg-[#FAF9F5] border-[#E4DFD3] text-[#14263D] hover:bg-[#F1EDE3]'
                    }`}
                  >
                    <p className="text-xs font-bold leading-snug">{sc.label}</p>
                    <p className="mt-1 text-[11px] text-[#526071] leading-relaxed">{sc.hint}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Chapter Filter Tabs (No flipbook, clean chapter reader) */}
          <div className="pt-4 border-t border-[#EAE5DA]">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#526071] mb-2.5">
              Daftar 6 Bab SOP (Klik untuk fokus 1 bab, atau tampilkan semua):
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedSopId('all')}
                className={`px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedSopId === 'all'
                    ? 'bg-[#0E7490] border-[#0E7490] text-white'
                    : 'bg-[#FAF9F5] border-[#DFD9CC] text-[#14263D] hover:bg-[#F2EFE7]'
                }`}
              >
                Tampilkan Semua (SOP 01–06)
              </button>
              {SOP_SECTIONS.map((sop) => {
                const isSelected = selectedSopId === sop.id;
                return (
                  <button
                    key={sop.id}
                    type="button"
                    onClick={() => setSelectedSopId(sop.id)}
                    className={`px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-[#0E7490] border-[#0E7490] text-white'
                        : 'bg-[#FAF9F5] border-[#DFD9CC] text-[#14263D] hover:bg-[#F2EFE7]'
                    }`}
                  >
                    {sop.sopNumber}: {sop.title}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 3: The 6 SOP Chapters in Clean Editorial Layout */}
        <section aria-label="Isi Lengkap 6 SOP dan Protokol" className="space-y-8">
          {visibleSops.map((sop) => {
            const summaries = getModeSummary(sop);
            return (
              <div
                key={sop.id}
                id={sop.id}
                className="rounded-3xl bg-[#FFFFFF] border border-[#E4DFD3] overflow-hidden shadow-xs"
              >
                {/* Chapter Header */}
                <div className="bg-[#FAF9F5] border-b border-[#E4DFD3] px-5 sm:px-8 py-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#0E7490]">
                      {sop.sopNumber} · {sop.subtitle}
                    </p>
                    <p className="text-xs font-medium text-[#526071] tabular-nums">
                      Referensi Buku Asli: {sop.sourcePages}
                    </p>
                  </div>
                  <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#14263D]">
                    {sop.title}
                  </h2>
                  <p className={`mt-2 text-[#1E293B] leading-relaxed max-w-[68ch] ${proseSize}`}>
                    <span className="font-semibold text-[#14263D]">Tujuan: </span>
                    {sop.goal}
                  </p>
                  <p className="mt-2 text-xs text-[#526071]">
                    <span className="font-semibold text-[#334155]">Untuk siapa: </span>
                    {sop.targetAudience}
                  </p>
                </div>

                {/* Chapter Content */}
                <div className="p-5 sm:p-8 space-y-7">
                  {/* Age-Friendly Plain Language Box */}
                  <div className="rounded-2xl bg-[#F2F8FA] border border-[#CDE4EC] p-5">
                    <div className="flex items-center gap-2 text-[#0E7490]">
                      <Users className="w-4 h-4 shrink-0" />
                      <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wide">
                        Artinya dalam Bahasa Sehari-hari
                      </h3>
                    </div>
                    <div
                      className={`mt-3 grid grid-cols-1 ${
                        summaries.length > 1 ? 'md:grid-cols-3' : ''
                      } gap-3.5`}
                    >
                      {summaries.map((item) => (
                        <div
                          key={item.heading}
                          className="rounded-xl bg-white border border-[#DCEBF0] p-4"
                        >
                          <p className="text-xs font-bold text-[#0E7490]">{item.heading}</p>
                          <p className={`mt-1.5 text-[#1E293B] leading-relaxed ${smallSize}`}>
                            {item.body}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* When To Use / Triggers */}
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-[#14263D] flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-[#0E7490] shrink-0" />
                      <span>{sop.whenToUseLabel}</span>
                    </h3>
                    <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {sop.triggers.map((trigger) => (
                        <li
                          key={trigger}
                          className={`flex items-start gap-2.5 rounded-xl bg-[#FAF9F5] border border-[#E4DFD3] px-3.5 py-2.5 text-[#1E293B] leading-relaxed ${smallSize}`}
                        >
                          <span className="text-[#0E7490] font-bold shrink-0">•</span>
                          <span>{trigger}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* 5 Clear Sequential Steps */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <h3 className="text-sm sm:text-base font-bold text-[#14263D]">
                        5 Langkah Praktis di Lapangan
                      </h3>
                      {showFlowDetails && (
                        <span className="text-xs font-semibold text-[#0E7490] tabular-nums">
                          {sop.totalStandardTime}
                        </span>
                      )}
                    </div>
                    <ol className="space-y-3">
                      {sop.steps.map((step) => (
                        <li
                          key={step.number}
                          className="rounded-2xl bg-[#FAF9F5] border border-[#E4DFD3] p-4 sm:p-5 flex items-start gap-4"
                        >
                          <div className="w-9 h-9 rounded-xl bg-[#14263D] text-white font-bold text-sm flex items-center justify-center shrink-0 tabular-nums">
                            {step.number}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <h4 className="text-sm sm:text-base font-bold text-[#14263D]">
                                {step.keyword}
                              </h4>
                              {showFlowDetails && step.actor && step.duration && (
                                <span className="text-xs font-medium text-[#526071] tabular-nums">
                                  Pelaksana: {step.actor} · Target: {step.duration}
                                </span>
                              )}
                            </div>
                            <p className={`mt-1 text-[#14263D] font-medium leading-relaxed ${proseSize}`}>
                              {step.action}
                            </p>
                            <p className={`mt-1.5 text-[#475569] leading-relaxed ${smallSize}`}>
                              <span className="font-semibold text-[#0E7490]">Penjelasan mudah: </span>
                              {step.plainMeaning}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Do vs Do Not */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-[#F4FAF6] border border-[#CBE5D4] p-5">
                      <div className="flex items-center gap-2 text-[#166534]">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <h3 className="text-sm font-bold uppercase tracking-wide">
                          Boleh Dilakukan
                        </h3>
                      </div>
                      <ul className="mt-3 space-y-2">
                        {sop.allowedActions.map((act) => (
                          <li
                            key={act}
                            className={`flex items-start gap-2 text-[#1E293B] leading-relaxed ${smallSize}`}
                          >
                            <Check className="w-4 h-4 text-[#166534] shrink-0 mt-0.5" />
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl bg-[#FDF5F3] border border-[#F0D0C8] p-5">
                      <div className="flex items-center gap-2 text-[#9A3412]">
                        <XCircle className="w-4 h-4 shrink-0" />
                        <h3 className="text-sm font-bold uppercase tracking-wide">
                          Jangan Dilakukan
                        </h3>
                      </div>
                      <ul className="mt-3 space-y-2">
                        {sop.forbiddenActions.map((act) => (
                          <li
                            key={act}
                            className={`flex items-start gap-2 text-[#1E293B] leading-relaxed ${smallSize}`}
                          >
                            <XCircle className="w-4 h-4 text-[#9A3412] shrink-0 mt-0.5" />
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Special Interactive Verifier for SOP 01 */}
                  {sop.id === 'sop-1' && (
                    <div className="rounded-2xl bg-[#F4F8FB] border border-[#CFE0EC] p-5 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h3 className="text-sm sm:text-base font-bold text-[#14263D]">
                            Alat Uji Cepat Kabar Gempa (SOP 01)
                          </h3>
                          <p className={`text-[#475569] ${smallSize}`}>
                            Jawab 3 pertanyaan ini untuk memastikan status pesan sebelum disebarkan.
                          </p>
                        </div>
                        <a
                          href="https://www.bmkg.go.id/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0E7490] hover:bg-[#0B5D73] text-white text-xs font-semibold whitespace-nowrap shrink-0"
                        >
                          <span>Cek Kanal Resmi BMKG</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div className="rounded-xl bg-white border border-[#DCE6EE] p-3.5 space-y-2">
                          <p className="text-xs font-semibold text-[#14263D]">
                            1. Apakah pesan berisi ramalan jam/tanggal gempa?
                          </p>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => setHasPredictionClaim(true)}
                              className={`px-3 py-1 rounded-md text-xs font-semibold border cursor-pointer ${
                                hasPredictionClaim === true
                                  ? 'bg-[#9A3412] text-white border-[#9A3412]'
                                  : 'bg-[#FAF9F5] text-[#334155] border-[#D9D2C3]'
                              }`}
                            >
                              Ya
                            </button>
                            <button
                              type="button"
                              onClick={() => setHasPredictionClaim(false)}
                              className={`px-3 py-1 rounded-md text-xs font-semibold border cursor-pointer ${
                                hasPredictionClaim === false
                                  ? 'bg-[#0E7490] text-white border-[#0E7490]'
                                  : 'bg-[#FAF9F5] text-[#334155] border-[#D9D2C3]'
                              }`}
                            >
                              Tidak
                            </button>
                          </div>
                        </div>

                        <div className="rounded-xl bg-white border border-[#DCE6EE] p-3.5 space-y-2">
                          <p className="text-xs font-semibold text-[#14263D]">
                            2. Apakah tercantum di InfoBMKG / BPBD resmi?
                          </p>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => setHasOfficialSource(true)}
                              className={`px-3 py-1 rounded-md text-xs font-semibold border cursor-pointer ${
                                hasOfficialSource === true
                                  ? 'bg-[#0E7490] text-white border-[#0E7490]'
                                  : 'bg-[#FAF9F5] text-[#334155] border-[#D9D2C3]'
                              }`}
                            >
                              Ya
                            </button>
                            <button
                              type="button"
                              onClick={() => setHasOfficialSource(false)}
                              className={`px-3 py-1 rounded-md text-xs font-semibold border cursor-pointer ${
                                hasOfficialSource === false
                                  ? 'bg-[#9A3412] text-white border-[#9A3412]'
                                  : 'bg-[#FAF9F5] text-[#334155] border-[#D9D2C3]'
                              }`}
                            >
                              Belum / Tidak
                            </button>
                          </div>
                        </div>

                        <div className="rounded-xl bg-white border border-[#DCE6EE] p-3.5 space-y-2">
                          <p className="text-xs font-semibold text-[#14263D]">
                            3. Sudah dicocokkan dengan Koordinator Posko?
                          </p>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => setConfirmedWithPosko(true)}
                              className={`px-3 py-1 rounded-md text-xs font-semibold border cursor-pointer ${
                                confirmedWithPosko === true
                                  ? 'bg-[#0E7490] text-white border-[#0E7490]'
                                  : 'bg-[#FAF9F5] text-[#334155] border-[#D9D2C3]'
                              }`}
                            >
                              Sudah
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmedWithPosko(false)}
                              className={`px-3 py-1 rounded-md text-xs font-semibold border cursor-pointer ${
                                confirmedWithPosko === false
                                  ? 'bg-[#9A3412] text-white border-[#9A3412]'
                                  : 'bg-[#FAF9F5] text-[#334155] border-[#D9D2C3]'
                              }`}
                            >
                              Belum
                            </button>
                          </div>
                        </div>
                      </div>

                      {newsVerdict && (
                        <div
                          className={`rounded-xl border p-3.5 ${
                            newsVerdict.tone === 'safe'
                              ? 'bg-[#F4FAF6] border-[#B7DEC4] text-[#166534]'
                              : newsVerdict.tone === 'danger'
                              ? 'bg-[#FDF2EE] border-[#F3C5B6] text-[#9A3412]'
                              : 'bg-[#FFFBEB] border-[#F3D89B] text-[#78350F]'
                          }`}
                        >
                          <p className="text-xs font-bold uppercase tracking-wide">
                            Status Pesan: {newsVerdict.status}
                          </p>
                          <p className="mt-1 text-xs sm:text-sm leading-relaxed">
                            {newsVerdict.desc}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Special Warning if any */}
                  {sop.specialWarning && (
                    <div className="rounded-2xl bg-[#FFFBEB] border border-[#F3D89B] p-4 sm:p-5 flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" />
                      <p className={`text-[#78350F] font-medium leading-relaxed ${smallSize}`}>
                        {sop.specialWarning}
                      </p>
                    </div>
                  )}

                  {/* Referral Flow & Legal Basis */}
                  <div className="pt-4 border-t border-[#EAE5DA] flex flex-col gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wide text-[#526071] mr-1">
                        Alur Rujukan &amp; Koordinasi:
                      </span>
                      {sop.referralChain.map((node, i) => (
                        <React.Fragment key={node}>
                          <span className="text-xs font-semibold text-[#14263D] bg-[#F4F0E8] px-2.5 py-1 rounded-md">
                            {node}
                          </span>
                          {i < sop.referralChain.length - 1 && (
                            <ArrowRight className="w-3.5 h-3.5 text-[#0E7490] shrink-0" />
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                    <p className="text-xs text-[#526071]">
                      <span className="font-semibold text-[#334155]">Dasar Hukum &amp; Acuan: </span>
                      {sop.legalBasis}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        {/* Section 4: Panduan Pendukung (Kata Penenang, Etika, Rawat Diri & Napas 4-6) */}
        <section aria-labelledby="panduan-pendukung-title" className="space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0E7490]">
              Bagian Penutup Buku · Hal. 48–54
            </p>
            <h2
              id="panduan-pendukung-title"
              className="mt-1 text-xl sm:text-2xl font-bold text-[#14263D]"
            >
              Kata yang Menenangkan, Etika Privasi &amp; Rawat Diri
            </h2>
            <p className={`mt-1 text-[#475569] max-w-[66ch] ${smallSize}`}>
              Panduan sikap sehari-hari agar siapa pun—mulai dari anak, orang tua, hingga relawan—dapat saling menjaga dengan penuh hormat.
            </p>
          </div>

          {/* Kata yang Menenangkan */}
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E4DFD3] p-5 sm:p-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#14263D]">
                  Pilih Kata dengan Hati (Katakan vs Hindari)
                </h3>
                <p className={`text-[#526071] ${smallSize}`}>
                  Mendengar dengan tenang jauh lebih menguatkan daripada terburu-buru memberi nasihat.
                </p>
              </div>
              <span className="text-xs font-medium text-[#0E7490]">Klik salin untuk pesan singkat</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {PHRASE_COMPARISONS.map((pair) => {
                const isCopied = copiedPhrase === pair.say;
                return (
                  <div
                    key={pair.say}
                    className="rounded-xl border border-[#E4DFD3] bg-[#FAF9F5] p-4 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wide text-[#166534]">
                          Katakan dengan lembut
                        </p>
                        <p className={`mt-0.5 font-semibold text-[#14263D] ${proseSize}`}>
                          &ldquo;{pair.say}&rdquo;
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyText(pair.say, pair.say)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-[#DFD9CC] hover:bg-[#F3EFE6] text-xs font-semibold text-[#14263D] cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#166534]" />
                            <span>Disalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Salin</span>
                          </>
                        )}
                      </button>
                    </div>
                    <div className="pt-2.5 border-t border-[#E6E1D6]">
                      <p className="text-[11px] font-bold uppercase tracking-wide text-[#9A3412]">
                        Hindari mengucapkan
                      </p>
                      <p className={`mt-0.5 text-[#526071] line-through ${smallSize}`}>
                        &ldquo;{pair.avoid}&rdquo;
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Etika, Kerahasiaan & Rawat Diri */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Etika & Privasi */}
            <div className="rounded-2xl bg-[#FFFFFF] border border-[#E4DFD3] p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2 text-[#0E7490]">
                <ShieldCheck className="w-5 h-5 shrink-0" />
                <h3 className="text-base sm:text-lg font-bold text-[#14263D]">
                  Etika &amp; Kerahasiaan Penyintas
                </h3>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-[#166534] mb-1.5">
                    Wajib Diterapkan
                  </p>
                  <ul className="space-y-1.5">
                    {ETHICS_AND_PRIVACY.allowed.map((item) => (
                      <li key={item} className={`flex items-start gap-2 text-[#1E293B] ${smallSize}`}>
                        <Check className="w-4 h-4 text-[#166534] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-3 border-t border-[#EAE5DA]">
                  <p className="text-xs font-bold uppercase tracking-wide text-[#9A3412] mb-1.5">
                    Dilarang Keras
                  </p>
                  <ul className="space-y-1.5">
                    {ETHICS_AND_PRIVACY.forbidden.map((item) => (
                      <li key={item} className={`flex items-start gap-2 text-[#1E293B] ${smallSize}`}>
                        <XCircle className="w-4 h-4 text-[#9A3412] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl bg-[#FAF9F5] border border-[#E4DFD3] p-3.5">
                  <p className={`text-[#334155] leading-relaxed ${smallSize}`}>
                    <span className="font-bold text-[#14263D]">Prinsip Rahasia: </span>
                    {ETHICS_AND_PRIVACY.privacyRule}
                  </p>
                </div>
              </div>
            </div>

            {/* Rawat Diri + Guided Breathing 4-6 */}
            <div className="rounded-2xl bg-[#FFFFFF] border border-[#E4DFD3] p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2 text-[#0E7490]">
                <HeartHandshake className="w-5 h-5 shrink-0" />
                <h3 className="text-base sm:text-lg font-bold text-[#14263D]">
                  Rawat Diri (Merawat Diri Bukan Egois)
                </h3>
              </div>

              <div className="rounded-xl bg-[#F2F8FA] border border-[#CDE4EC] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[#0E7490]">
                    <Wind className="w-4 h-4 shrink-0" />
                    <span className="text-xs sm:text-sm font-bold">
                      Latihan Napas Tenang (4 – 6 Hitungan)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setBreathingActive((v) => !v)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      breathingActive
                        ? 'bg-[#9A3412] text-white hover:bg-[#7C2D12]'
                        : 'bg-[#0E7490] text-white hover:bg-[#0B5D73]'
                    }`}
                  >
                    {breathingActive ? 'Hentikan Latihan' : 'Mulai Napas Pelan'}
                  </button>
                </div>

                <div className="rounded-lg bg-white border border-[#DCEBF0] p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#14263D]">{breathPhase.label}</span>
                    <span className="text-xs font-semibold text-[#0E7490] tabular-nums">
                      {breathPhase.countLabel}
                    </span>
                  </div>
                  <p className={`mt-1 text-[#475569] ${smallSize}`}>{breathPhase.instruction}</p>
                  <div className="mt-2.5 h-2 rounded-full bg-[#E5EFF3] overflow-hidden">
                    <div
                      className="h-full bg-[#0E7490] transition-all duration-500"
                      style={{ width: `${breathPhase.progressPercent}%` }}
                    />
                  </div>
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-[#526071] mb-1.5">
                  Kenali Tanda Lelah Emosional
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {SELF_CARE_GUIDE.warningSigns.map((sign) => (
                    <p key={sign} className={`text-[#334155] flex items-start gap-1.5 ${smallSize}`}>
                      <span className="text-[#9A3412] font-bold">•</span>
                      <span>{sign}</span>
                    </p>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[#EAE5DA]">
                <p className="text-xs font-bold uppercase tracking-wide text-[#0E7490] mb-1.5">
                  5 Langkah Pulihkan Diri
                </p>
                <ol className="space-y-1.5">
                  {SELF_CARE_GUIDE.recoverySteps.map((step, idx) => (
                    <li key={step} className={`flex items-start gap-2 text-[#1E293B] ${smallSize}`}>
                      <span className="font-bold text-[#0E7490] tabular-nums">{idx + 1}.</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          {/* Interactive Readiness Self-Check */}
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E4DFD3] p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#14263D]">
                  Cek Cepat Kesiapan &amp; Keselamatan (Tersimpan Lokal)
                </h3>
                <p className={`text-[#526071] ${smallSize}`}>
                  Centang daftar pengingat sebelum membantu atau saat berada di area posko ({checkedReadiness.length}/{READINESS_CHECKLIST.length} siap).
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const summary = [
                      '[RINGKASAN KESIAPAN SOP MISSION 01 — TANPA DATA PRIBADI]',
                      `Poin Kesiapan Terpenuhi: ${checkedReadiness.length} / ${READINESS_CHECKLIST.length}`,
                      ...READINESS_CHECKLIST.map(
                        (item) => `- [${checkedReadiness.includes(item.id) ? 'SIAP' : 'BELUM'}] ${item.label}`
                      ),
                    ].join('\n');
                    handleCopyText('readiness-summary', summary);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#14263D] hover:bg-[#1E3554] text-white text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedPhrase === 'readiness-summary' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-300" />
                      <span>Ringkasan Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Salin Ringkasan</span>
                    </>
                  )}
                </button>
                {checkedReadiness.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setCheckedReadiness([])}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DFD9CC] bg-[#FAF9F5] hover:bg-[#F2EFE7] text-xs font-semibold text-[#14263D] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Cek</span>
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-2">
              {READINESS_CHECKLIST.map((item) => {
                const checked = checkedReadiness.includes(item.id);
                return (
                  <label
                    key={item.id}
                    className={`flex items-start gap-3 rounded-xl border p-3.5 cursor-pointer transition-colors ${
                      checked
                        ? 'bg-[#F4FAF6] border-[#B7DEC4]'
                        : 'bg-[#FAF9F5] border-[#E4DFD3] hover:bg-[#F4F0E8]'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleReadiness(item.id)}
                      className="mt-1 w-4 h-4 accent-[#0E7490] shrink-0 cursor-pointer"
                    />
                    <span
                      className={`leading-relaxed ${smallSize} ${
                        checked ? 'text-[#14532D] font-medium' : 'text-[#1E293B]'
                      }`}
                    >
                      {item.label}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Emergency Hotlines & Related Missions */}
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E4DFD3] p-5 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-[#9A3412]">
                <Phone className="w-5 h-5 shrink-0" />
                <h3 className="text-base sm:text-lg font-bold text-[#14263D]">
                  Nomor Darurat Nasional (Kita Tidak Sendiri)
                </h3>
              </div>
              <span className="text-xs font-medium text-[#526071]">
                Simpan di ponsel dan hubungi sesuai kebutuhan
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {EMERGENCY_HOTLINES.map((hotline) => (
                <div
                  key={hotline.number}
                  className="rounded-xl bg-[#FAF9F5] border border-[#E4DFD3] p-4 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xl font-bold text-[#0E7490] tabular-nums">
                      {hotline.number}
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#14263D]">{hotline.agency}</p>
                  </div>
                  <p className="mt-2 text-xs text-[#475569] leading-relaxed">
                    {hotline.purpose}
                  </p>
                </div>
              ))}
            </div>

            {onOpenMissionById && (
              <div className="pt-4 border-t border-[#EAE5DA] flex flex-wrap items-center justify-between gap-3">
                <p className={`text-[#475569] ${smallSize}`}>
                  Terhubung dengan program lanjutan: <span className="font-semibold text-[#14263D]">SOLVIA</span> &amp; <span className="font-semibold text-[#14263D]">ARUNA</span> serta direktori rujukan posko.
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenMissionById('mission-03')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FAF9F5] hover:bg-[#EFECE3] border border-[#DFD9CC] text-xs font-semibold text-[#14263D] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Buka Program SOLVIA (Misi 03)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenMissionById('mission-08')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0E7490] hover:bg-[#0B5D73] text-white text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Buka Jejaring Rujukan (Misi 08)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </article>
  );
};
