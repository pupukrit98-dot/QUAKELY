import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Lock,
  RotateCcw,
  ShieldCheck,
  Star,
  X,
  ZoomIn,
} from 'lucide-react';
import type { MissionItem } from '../data/missions';
import {
  BLUEPRINT_INDICATORS,
  CROSS_MISSION_SYNERGY,
  ETHICAL_PRINCIPLES,
  EXCEL_STATUS_THRESHOLDS,
  EXCEL_TABS,
  INSTRUMENT_OWNERSHIP,
  LAMPIRAN_1_SAFETY_ITEMS,
  LAMPIRAN_2_QUALITY_ITEMS,
  LAMPIRAN_3_FACILITATOR_QUESTIONS,
  LAMPIRAN_3_PARTICIPANT_STATEMENTS,
  LAMPIRAN_4_COMPONENTS,
  MODULE_REFERENCES,
  MONEV_BOOK_PAGES,
  MONEV_BOOK_TOC,
  MONEV_FLOW_STAGES,
  MONEV_PDF_PATH,
  MONEV_TOTAL_PAGES,
  PROGRAM_STANDARD_UNITS,
  REFERRAL_GOVERNANCE_RULES,
} from '../data/mission10Data';

interface Mission10MonevViewProps {
  mission: MissionItem;
  onBackHome: () => void;
  isFavorite: boolean;
  onToggleFavorite: (missionId: string) => void;
}

type MonevTab = 'pdf' | 'etik' | 'matriks' | 'standar' | 'rujukan' | 'lampiran';
type BookViewMode = 'single' | 'spread' | 'grid';
type ProgramGroupFilter = 'Semua' | 'SOLVIA' | 'ARUNA' | 'SDM';
type AppendixTab = 'l1' | 'l2' | 'l3' | 'l4';
type SafetyAnswer = 'ya' | 'tidak' | 'ta' | null;
type QualityAnswer = 'penuh' | 'sebagian' | 'belum' | null;

const MAIN_TABS: { id: MonevTab; label: string }[] = [
  { id: 'pdf', label: 'Buku Saku (52 Hal)' },
  { id: 'etik', label: '1. Etik & Lintas Misi' },
  { id: 'matriks', label: '2. Matriks & Alur' },
  { id: 'standar', label: '3. Standar Program' },
  { id: 'rujukan', label: '4. Rujukan & Pelaporan' },
  { id: 'lampiran', label: '5. Lampiran Interaktif' },
];

const NEED_LEVELS = [
  'Tindakan Segera (Berat)',
  'Dukungan Dasar (Ringan)',
  'Pendampingan Terarah (Sedang)',
  'Penilaian Profesional (Sedang)',
];

const FOLLOWUP_STATUSES = [
  'Sudah ditangani',
  'Masih diproses',
  'Perlu pendampingan lanjutan',
  'Perlu rujukan tambahan',
  'Belum berhasil dihubungkan',
];

export const Mission10MonevView: React.FC<Mission10MonevViewProps> = ({
  mission,
  onBackHome,
  isFavorite,
  onToggleFavorite,
}) => {
  const [activeTab, setActiveTab] = useState<MonevTab>('pdf');
  const [comfortText, setComfortText] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [pdfPage, setPdfPage] = useState<number>(1);
  const [bookViewMode, setBookViewMode] = useState<BookViewMode>('single');
  const [zoomedPage, setZoomedPage] = useState<number | null>(null);

  useEffect(() => {
    if (zoomedPage === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setZoomedPage(null);
      } else if (e.key === 'ArrowRight') {
        setZoomedPage((p) => (p !== null && p < MONEV_TOTAL_PAGES ? p + 1 : p));
      } else if (e.key === 'ArrowLeft') {
        setZoomedPage((p) => (p !== null && p > 1 ? p - 1 : p));
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [zoomedPage]);

  // Tab 3: Standar Program selector
  const [programFilter, setProgramFilter] = useState<ProgramGroupFilter>('Semua');
  const [selectedUnitId, setSelectedUnitId] = useState<string>(PROGRAM_STANDARD_UNITS[0].id);

  // Tab 5: Lampiran Interaktif (tersimpan lokal non-PII)
  const M10_DRAFT_KEY = 'quakely_m10_draft_v1';
  const initialM10Draft = useMemo(() => {
    try {
      const raw = window.localStorage.getItem(M10_DRAFT_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }, []);

  const [appendixTab, setAppendixTab] = useState<AppendixTab>('l1');
  const [safetyAnswers, setSafetyAnswers] = useState<Record<number, SafetyAnswer>>(
    initialM10Draft.safetyAnswers ?? {}
  );
  const [safetySessionCode, setSafetySessionCode] = useState<string>(
    initialM10Draft.safetySessionCode ?? 'SOLVIA-B1 · Pertemuan 1 · Posko Kota'
  );
  const [qualityAnswers, setQualityAnswers] = useState<Record<number, QualityAnswer>>(
    initialM10Draft.qualityAnswers ?? {}
  );

  // Lampiran 3 state
  const [participantRatings, setParticipantRatings] = useState<Record<number, number>>(
    initialM10Draft.participantRatings ?? {}
  );
  const [helpfulNote, setHelpfulNote] = useState('');
  const [suggestionNote, setSuggestionNote] = useState('');
  const [referralNeededFlag, setReferralNeededFlag] = useState<'tidak' | 'ada'>(
    initialM10Draft.referralNeededFlag ?? 'tidak'
  );
  const [referralCountNote, setReferralCountNote] = useState('0');

  useEffect(() => {
    try {
      window.localStorage.setItem(
        M10_DRAFT_KEY,
        JSON.stringify({
          safetyAnswers,
          safetySessionCode,
          qualityAnswers,
          participantRatings,
          referralNeededFlag,
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [safetyAnswers, safetySessionCode, qualityAnswers, participantRatings, referralNeededFlag]);

  // Lampiran 4 state (anonymous code-based referral note builder)
  const [refCode, setRefCode] = useState('B1-04');
  const [refCategory, setRefCategory] = useState('Anak (8 thn)');
  const [refNeedLevel, setRefNeedLevel] = useState(NEED_LEVELS[2]);
  const [refTargetAgency, setRefTargetAgency] = useState('UPTD PPA / Puskesmas');
  const [refConsentType, setRefConsentType] = useState<'Ada Surat Izin' | 'Darurat'>('Ada Surat Izin');
  const [refStatus, setRefStatus] = useState(FOLLOWUP_STATUSES[0]);

  const filteredUnits = useMemo(() => {
    if (programFilter === 'Semua') return PROGRAM_STANDARD_UNITS;
    return PROGRAM_STANDARD_UNITS.filter((u) => u.group === programFilter);
  }, [programFilter]);

  const selectedUnit = useMemo(() => {
    return (
      filteredUnits.find((u) => u.id === selectedUnitId) ??
      filteredUnits[0] ??
      PROGRAM_STANDARD_UNITS[0]
    );
  }, [filteredUnits, selectedUnitId]);

  const hasSafetyBreach = useMemo(
    () => Object.values(safetyAnswers).some((val) => val === 'tidak'),
    [safetyAnswers]
  );

  const qualityFullCount = useMemo(
    () => Object.values(qualityAnswers).filter((val) => val === 'penuh').length,
    [qualityAnswers]
  );

  const qualityPercent = Math.round((qualityFullCount / LAMPIRAN_2_QUALITY_ITEMS.length) * 100);

  const proseClass = comfortText ? 'text-base sm:text-[17px]' : 'text-sm sm:text-[15px]';

  const handleCopy = async (key: string, content: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(content);
      } else {
        const el = document.createElement('textarea');
        el.value = content;
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((curr) => (curr === key ? null : curr));
      }, 2200);
    } catch {
      setCopiedKey(null);
    }
  };

  const safetySummaryText = useMemo(() => {
    const lines = LAMPIRAN_1_SAFETY_ITEMS.map((item) => {
      const val = safetyAnswers[item.no];
      const label = val === 'ya' ? 'Ya' : val === 'tidak' ? 'TIDAK' : val === 'ta' ? 'T/A' : 'Belum diisi';
      return `${item.no}. ${item.title}: ${label}`;
    });
    return [
      `[OBSERVASI KESELAMATAN & SOP — TANPA IDENTITAS]`,
      `Sesi/Lokasi: ${safetySessionCode}`,
      ...lines,
      hasSafetyBreach
        ? 'TINDAKAN WAJIB: Ditemukan jawaban "Tidak" — segera ingatkan fasilitator/koordinator saat itu juga.'
        : 'Status: Tidak ada pelanggaran yang ditandai.',
    ].join('\n');
  }, [hasSafetyBreach, safetyAnswers, safetySessionCode]);

  const referralLogText = useMemo(() => {
    return [
      '[LOG PEMANTAUAN RUJUKAN BERBASIS KODE — RAHASIA]',
      `Kode Peserta    : ${refCode || '-'}`,
      `Usia/Kerentanan : ${refCategory || '-'}`,
      `Tingkat Kebutuhan: ${refNeedLevel}`,
      `Lembaga Tujuan  : ${refTargetAgency || '-'}`,
      `Surat Izin      : ${refConsentType}`,
      `Status Lanjut   : ${refStatus}`,
      'Catatan: Identitas asli hanya tersimpan di arsip terkunci Surat Persetujuan Rujukan.',
    ].join('\n');
  }, [refCategory, refCode, refConsentType, refNeedLevel, refStatus, refTargetAgency]);

  return (
    <article className="rounded-3xl bg-[#FAF9F5] text-[#14263D] border border-[#E4DFD3] shadow-xl overflow-hidden">
      {/* Top Editorial Bar */}
      <div className="bg-[#FFFFFF] border-b border-[#E4DFD3] px-5 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F4F1EA] hover:bg-[#EAE5DA] text-[#14263D] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke Beranda</span>
          </button>
          <span className="text-xs font-medium text-[#5B6778] truncate">
            {mission.code} · {mission.groupLabel}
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
                ? 'bg-[#FEF9EC] border-[#E7CD7E] text-[#854D0E]'
                : 'bg-white border-[#DFD9CC] text-[#334155] hover:bg-[#F7F5EF]'
            }`}
          >
            <Star className={`w-3.5 h-3.5 ${isFavorite ? 'fill-[#D97706] text-[#D97706]' : ''}`} />
            <span>{isFavorite ? 'Tersimpan' : 'Simpan'}</span>
          </button>

          <a
            href={MONEV_PDF_PATH}
            download="Modul_MonEv_Terpadu_Quakely.pdf"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0E7490] hover:bg-[#0C6179] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Unduh PDF (52 Hal)</span>
          </a>

          <a
            href={mission.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D4CEC0] bg-white hover:bg-[#F7F5EF] text-[#14263D] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <span>Portal Asli Misi 10</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Main Editorial Content Container */}
      <div className="max-w-6xl mx-auto px-5 sm:px-10 py-8 sm:py-10 space-y-8">
        {/* Masthead */}
        <header className="pb-6 border-b border-[#E4DFD3] space-y-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-wider text-[#0E7490]">
              Modul Panduan Monitoring &amp; Evaluasi · Tim Mission 10 (2026)
            </p>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#14263D] leading-tight text-balance max-w-3xl">
              MonEv Terpadu: Dari Hulu ke Hilir
            </h1>
            <p className="text-base sm:text-[17px] leading-relaxed text-[#3D4B5C] max-w-[68ch]">
              Panduan operasional untuk memastikan seluruh layanan Quakely.idn—dari kesiapsiagaan
              pra-bencana (hulu) hingga pemulihan dan rujukan lanjutan (hilir)—berjalan aman,
              bermutu, patuh prinsip <em>Do No Harm</em>, serta bebas kebocoran data pribadi.
            </p>
          </div>

          {/* Primary Handbook Navigation Tabs */}
          <div
            role="tablist"
            aria-label="Bagian Modul MonEv Terpadu"
            className="flex flex-wrap items-center gap-2 pt-2"
          >
            {MAIN_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#14263D] text-white border-[#14263D]'
                      : 'bg-white text-[#334155] border-[#DFD9CC] hover:bg-[#F3EFE6]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </header>

        {/* TAB 1: BAB 1 — ETIK & SINERGI LINTAS MISI */}
        {activeTab === 'etik' && (
          <div className="space-y-10">
            {/* 1.1 & 1.2 Sinergi Lintas Misi */}
            <section className="space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold tracking-wider text-[#0E7490]">
                  Bab 1.1 – 1.2 · Ruang Lingkup Hulu ke Hilir
                </p>
                <h2 className="text-xl sm:text-2xl font-bold text-[#14263D]">
                  Sinergi Lima Pilar Program yang Dipantau
                </h2>
                <p className={`${proseClass} text-[#475569] leading-relaxed max-w-[68ch]`}>
                  Tim MonEv menyatukan aturan keselamatan dari SOP, standar program SOLVIA dan
                  ARUNA, pelatihan relawan TANGGAP RASA, hingga jalur rujukan resmi ke dalam satu
                  kerangka pemantauan yang seragam.
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-[#E4DFD3] divide-y divide-[#ECE7DC]">
                {CROSS_MISSION_SYNERGY.map((item) => (
                  <div key={item.id} className="p-5 sm:px-7 sm:py-5 space-y-1.5">
                    <p className="text-xs font-semibold text-[#0E7490]">{item.missionLabel}</p>
                    <h3 className="text-base font-bold text-[#14263D]">{item.title}</h3>
                    <p className={`${proseClass} text-[#334155] leading-relaxed max-w-[70ch]`}>
                      {item.summary}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 1.3 Prinsip Etik Do No Harm */}
            <section className="pt-8 border-t border-[#E4DFD3] space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold tracking-wider text-[#0E7490]">
                  Bab 1.3 · Pagar Pengaman Pemantauan
                </p>
                <h2 className="text-xl sm:text-2xl font-bold text-[#14263D]">
                  Empat Prinsip Etik: Do No Harm &amp; Perlindungan Data
                </h2>
                <p className={`${proseClass} text-[#475569] leading-relaxed max-w-[68ch]`}>
                  Seluruh observasi, pengumpulan umpan balik, dan pelaporan oleh tim MonEv wajib
                  tunduk pada empat prinsip perlindungan warga berikut:
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ETHICAL_PRINCIPLES.map((item) => (
                  <div
                    key={item.number}
                    className="bg-white rounded-2xl border border-[#E4DFD3] p-5 sm:p-6 space-y-2"
                  >
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-sm font-bold text-[#0E7490] tabular-nums">
                        {item.number}.
                      </span>
                      <h3 className="text-base font-bold text-[#14263D]">{item.title}</h3>
                    </div>
                    <p className={`${proseClass} text-[#475569] leading-relaxed`}>{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-[#EFF8FA] border border-[#B8E2EC] px-4 py-3.5 flex items-start gap-3">
                <Lock className="w-4 h-4 text-[#0E7490] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-[#164E63] leading-relaxed">
                  <strong className="font-semibold">Aturan Zero Data Sensitif (UU PDP):</strong>{' '}
                  Dilarang mencatat nama lengkap, NIK, alamat rinci, kondisi medis pribadi, maupun
                  mengambil foto/video wajah penyintas tanpa izin tertulis. Semua laporan memakai
                  kode peserta (misalnya B1-04) dan angka agregat.
                </p>
              </div>
            </section>
          </div>
        )}

        {/* TAB 2: BAB 2 — MATRIKS 5 INDIKATOR & ALUR MONEV */}
        {activeTab === 'matriks' && (
          <div className="space-y-10">
            {/* 2.1 - 2.2 Matriks 5 Indikator */}
            <section className="space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold tracking-wider text-[#0E7490]">
                  Bab 2.1 – 2.2 · Blueprint Utama
                </p>
                <h2 className="text-xl sm:text-2xl font-bold text-[#14263D]">
                  Lima Indikator Utama Keberhasilan Program
                </h2>
                <p className={`${proseClass} text-[#475569] leading-relaxed max-w-[68ch]`}>
                  Setiap layanan—baik SOLVIA, ARUNA, maupun pelatihan relawan TANGGAP RASA—dinilai
                  menggunakan lima tolok ukur utama di bawah ini.
                </p>
              </div>

              <div className="space-y-4">
                {BLUEPRINT_INDICATORS.map((ind) => (
                  <div
                    key={ind.no}
                    className="bg-white rounded-2xl border border-[#E4DFD3] p-5 sm:p-7 space-y-4"
                  >
                    <div className="flex items-baseline gap-2.5 pb-3 border-b border-[#ECE7DC]">
                      <span className="text-base font-bold text-[#0E7490] tabular-nums">
                        {ind.no}.
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-[#14263D]">{ind.title}</h3>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                      <div className="lg:col-span-6 space-y-2">
                        <p className="text-xs font-bold tracking-wide text-[#5B6778]">
                          Parameter yang Diperiksa
                        </p>
                        <ul className="space-y-2">
                          {ind.parameters.map((param) => (
                            <li
                              key={param}
                              className={`${proseClass} flex items-start gap-2 text-[#243447] leading-relaxed`}
                            >
                              <span aria-hidden="true" className="text-[#0E7490] font-bold">
                                ·
                              </span>
                              <span>{param}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="lg:col-span-3 space-y-2">
                        <p className="text-xs font-bold tracking-wide text-[#0E7490]">
                          Target Capaian
                        </p>
                        <ul className="space-y-2">
                          {ind.targets.map((t) => (
                            <li
                              key={t}
                              className="text-xs sm:text-sm font-medium text-[#14263D] leading-relaxed bg-[#F5FAFB] border border-[#D4EBF0] rounded-xl p-3 tabular-nums"
                            >
                              {t}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="lg:col-span-3 space-y-2">
                        <p className="text-xs font-bold tracking-wide text-[#5B6778]">
                          Metode &amp; Sumber Bukti
                        </p>
                        <ul className="space-y-1.5">
                          {ind.methods.map((m) => (
                            <li
                              key={m}
                              className="text-xs sm:text-sm text-[#475569] leading-relaxed flex items-start gap-2"
                            >
                              <span aria-hidden="true" className="text-[#7C8798]">
                                ·
                              </span>
                              <span>{m}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 2.3 Alur Pelaksanaan & Pembagian Pembuat Alat */}
            <section className="pt-8 border-t border-[#E4DFD3] space-y-6">
              <div className="space-y-1">
                <p className="text-xs font-semibold tracking-wider text-[#0E7490]">
                  Bab 2.3 · Mekanisme Kerja Lapangan
                </p>
                <h2 className="text-xl sm:text-2xl font-bold text-[#14263D]">
                  Alur 3 Tahap &amp; Pembagian Pembuat Instrumen
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {MONEV_FLOW_STAGES.map((stage) => (
                  <div
                    key={stage.stage}
                    className="bg-white rounded-2xl border border-[#E4DFD3] p-5 space-y-2"
                  >
                    <h3 className="text-sm sm:text-base font-bold text-[#0E7490]">{stage.stage}</h3>
                    <p className={`${proseClass} text-[#334155] leading-relaxed`}>{stage.desc}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl border border-[#E4DFD3] p-5 sm:p-6 space-y-3">
                  <h3 className="text-base font-bold text-[#14263D]">
                    Alat yang Dibuat Kelompok Mitra (Tinggal Dipakai &amp; Direkap)
                  </h3>
                  <ul className="space-y-2">
                    {INSTRUMENT_OWNERSHIP.partnerTools.map((tool) => (
                      <li
                        key={tool}
                        className={`${proseClass} flex items-start gap-2 text-[#334155] leading-relaxed`}
                      >
                        <span aria-hidden="true" className="text-[#0E7490] font-bold">
                          ·
                        </span>
                        <span>{tool}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white rounded-2xl border border-[#E4DFD3] p-5 sm:p-6 space-y-3">
                  <h3 className="text-base font-bold text-[#14263D]">
                    Alat yang Dibuat &amp; Dikelola Sendiri oleh Tim MonEv
                  </h3>
                  <ul className="space-y-2">
                    {INSTRUMENT_OWNERSHIP.monevTools.map((tool) => (
                      <li
                        key={tool}
                        className={`${proseClass} flex items-start gap-2 text-[#334155] leading-relaxed`}
                      >
                        <span aria-hidden="true" className="text-[#0E7490] font-bold">
                          ·
                        </span>
                        <span>{tool}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 5 Sheet Excel Rekapitulasi */}
              <div className="space-y-3">
                <h3 className="text-base sm:text-lg font-bold text-[#14263D]">
                  Struktur 5 Tab Buku Kerja Rekapitulasi Digital (Excel)
                </h3>
                <div className="bg-white rounded-2xl border border-[#E4DFD3] divide-y divide-[#ECE7DC]">
                  {EXCEL_TABS.map((sheet) => (
                    <div
                      key={sheet.tabName}
                      className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start"
                    >
                      <div className="lg:col-span-3">
                        <p className="text-sm font-bold text-[#14263D] font-mono">
                          {sheet.tabName}
                        </p>
                      </div>
                      <div className="lg:col-span-4 space-y-1">
                        <p className="text-xs font-semibold text-[#5B6778]">Instrumen Sumber</p>
                        <ul className="space-y-1 text-xs sm:text-sm text-[#334155]">
                          {sheet.sources.map((src) => (
                            <li key={src} className="flex items-start gap-1.5">
                              <span aria-hidden="true" className="text-[#0E7490]">
                                ·
                              </span>
                              <span>{src}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="lg:col-span-3 space-y-1">
                        <p className="text-xs font-semibold text-[#5B6778]">Data Kunci Diinput</p>
                        <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                          {sheet.keyInputs}
                        </p>
                      </div>
                      <div className="lg:col-span-2 space-y-1">
                        <p className="text-xs font-semibold text-[#0E7490]">Output Otomatis</p>
                        <p className="text-xs sm:text-sm text-[#14263D] leading-relaxed">
                          {sheet.output}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* TAB 3: BAB 3 — STANDAR KEBERHASILAN PROGRAM (PER PERTEMUAN) */}
        {activeTab === 'standar' && (
          <section className="space-y-6">
            <div className="space-y-1">
              <p className="text-xs font-semibold tracking-wider text-[#0E7490]">
                Bab 3.1 – 3.3 · Tolok Ukur Operasional
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-[#14263D]">
                Standar Keberhasilan SOLVIA, ARUNA, &amp; SDM TANGGAP RASA
              </h2>
              <p className={`${proseClass} text-[#475569] leading-relaxed max-w-[68ch]`}>
                Pilih kategori atau unit program di sebelah kiri untuk membaca rincian pertemuan,
                indikator keberhasilan, target usulan, alat ukur, serta batas wajib rujuknya.
              </p>
            </div>

            {/* Filter by Program Group */}
            <div className="flex flex-wrap items-center gap-2">
              {(['Semua', 'SOLVIA', 'ARUNA', 'SDM'] as const).map((grp) => {
                const active = programFilter === grp;
                return (
                  <button
                    key={grp}
                    type="button"
                    onClick={() => {
                      setProgramFilter(grp);
                      const first =
                        grp === 'Semua'
                          ? PROGRAM_STANDARD_UNITS[0]
                          : PROGRAM_STANDARD_UNITS.find((u) => u.group === grp);
                      if (first) setSelectedUnitId(first.id);
                    }}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#0E7490] text-white border-[#0E7490]'
                        : 'bg-white text-[#334155] border-[#DFD9CC] hover:bg-[#F3EFE6]'
                    }`}
                  >
                    {grp === 'Semua'
                      ? 'Semua Unit (13)'
                      : grp === 'SOLVIA'
                        ? 'Program SOLVIA (5)'
                        : grp === 'ARUNA'
                          ? 'Layanan ARUNA (7)'
                          : 'SDM TANGGAP RASA (1)'}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Unit List */}
              <div className="lg:col-span-4 bg-white rounded-2xl border border-[#E4DFD3] divide-y divide-[#ECE7DC] overflow-hidden">
                {filteredUnits.map((unit) => {
                  const isActive = unit.id === selectedUnit.id;
                  return (
                    <button
                      key={unit.id}
                      type="button"
                      onClick={() => setSelectedUnitId(unit.id)}
                      className={`w-full text-left px-4 py-3.5 transition-colors cursor-pointer space-y-0.5 ${
                        isActive
                          ? 'bg-[#EFF8FA] text-[#14263D]'
                          : 'bg-white hover:bg-[#FAF8F3] text-[#334155]'
                      }`}
                    >
                      <p
                        className={`text-[11px] font-bold ${
                          isActive ? 'text-[#0E7490]' : 'text-[#64748B]'
                        }`}
                      >
                        {unit.group} · {unit.code}
                      </p>
                      <p className={`text-sm leading-snug ${isActive ? 'font-bold' : 'font-medium'}`}>
                        {unit.name}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Right Selected Program Detail Sheet */}
              <div className="lg:col-span-8 bg-white rounded-2xl border border-[#E4DFD3] p-5 sm:p-7 space-y-6">
                <div className="pb-4 border-b border-[#ECE7DC] space-y-2">
                  <p className="text-xs font-bold text-[#0E7490]">
                    {selectedUnit.group} · {selectedUnit.code}
                  </p>
                  <h3 className="text-xl font-bold text-[#14263D]">{selectedUnit.name}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs sm:text-sm">
                    <div className="rounded-xl bg-[#FAF9F5] border border-[#E4DFD3] p-3.5">
                      <p className="font-bold text-[#14263D] mb-1">Sasaran &amp; Kapasitas</p>
                      <p className="text-[#475569] leading-relaxed">{selectedUnit.audience}</p>
                    </div>
                    <div className="rounded-xl bg-[#FAF9F5] border border-[#E4DFD3] p-3.5">
                      <p className="font-bold text-[#14263D] mb-1">Pendekatan Utama</p>
                      <p className="text-[#475569] leading-relaxed">{selectedUnit.approach}</p>
                    </div>
                  </div>
                </div>

                {/* Meetings List */}
                <div className="space-y-4">
                  <h4 className="text-xs font-bold tracking-wide text-[#5B6778]">
                    Rincian Standar Per Pertemuan / Tahap
                  </h4>
                  <div className="divide-y divide-[#ECE7DC] border border-[#E4DFD3] rounded-2xl overflow-hidden">
                    {selectedUnit.meetings.map((m) => (
                      <div key={m.code} className="p-4 sm:p-5 space-y-3 bg-white">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <span className="text-xs font-bold font-mono text-[#0E7490] tabular-nums">
                            [{m.code}]
                          </span>
                          <h5 className="text-sm sm:text-base font-bold text-[#14263D]">
                            {m.sessionTitle}
                          </h5>
                        </div>

                        <div className="space-y-2 text-xs sm:text-sm">
                          <p className="text-[#243447] leading-relaxed">
                            <strong className="text-[#14263D]">Indikator:</strong> {m.indicators}
                          </p>
                          <p className="text-[#0E7490] font-medium leading-relaxed tabular-nums">
                            <strong className="text-[#14263D]">Target Mutu:</strong> {m.target}
                          </p>
                          <p className="text-[#5B6778] leading-relaxed">
                            <strong className="text-[#334155]">Media &amp; Alat Ukur:</strong>{' '}
                            {m.tools}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {selectedUnit.referralRule && (
                  <div className="rounded-xl bg-[#FDF7F5] border border-[#F2D9D0] p-4 flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-[#9A3412] shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm text-[#4A251A] leading-relaxed">
                      {selectedUnit.referralRule}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* TAB 4: BAB 4 — RUJUKAN, UMPAN BALIK, PELAPORAN & DAFTAR RUJUKAN */}
        {activeTab === 'rujukan' && (
          <div className="space-y-10">
            {/* 4.1 Tata Kelola Pemantauan Rujukan */}
            <section className="space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold tracking-wider text-[#0E7490]">
                  Bab 4.1 · Pemantauan Hilir
                </p>
                <h2 className="text-xl sm:text-2xl font-bold text-[#14263D]">
                  Tata Kelola Pemantauan Rujukan Berbasis Kode
                </h2>
                <p className={`${proseClass} text-[#475569] leading-relaxed max-w-[68ch]`}>
                  Tim MonEv memastikan setiap warga yang membutuhkan layanan lanjutan benar-benar
                  terhubung tanpa kebocoran identitas.
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-[#E4DFD3] divide-y divide-[#ECE7DC]">
                {REFERRAL_GOVERNANCE_RULES.map((rule) => (
                  <div
                    key={rule.no}
                    className="p-5 sm:px-7 sm:py-5 flex flex-col sm:flex-row items-start gap-3 sm:gap-5"
                  >
                    <span className="text-lg font-bold text-[#0E7490] tabular-nums shrink-0">
                      {rule.no}
                    </span>
                    <div className="space-y-1 max-w-[68ch]">
                      <h3 className="text-base font-bold text-[#14263D]">{rule.title}</h3>
                      <p className={`${proseClass} text-[#334155] leading-relaxed`}>{rule.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 4.2 - 4.3 Umpan Balik & Kategori Skor Excel */}
            <section className="pt-8 border-t border-[#E4DFD3] space-y-6">
              <div className="space-y-1">
                <p className="text-xs font-semibold tracking-wider text-[#0E7490]">
                  Bab 4.2 – 4.3 · Umpan Balik &amp; Standar Agregat
                </p>
                <h2 className="text-xl sm:text-2xl font-bold text-[#14263D]">
                  Saluran Umpan Balik, Koreksi Seketika, &amp; Penetapan Status Mutu
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white rounded-2xl border border-[#E4DFD3] p-5 space-y-2">
                  <h3 className="text-sm font-bold text-[#14263D]">Saluran Umpan Balik Rutin</h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    Remaja &amp; dewasa mengisi Evaluasi Singkat anonim (skala 1–4); anak &amp;
                    lansia memakai Kartu Skala Wajah sebelum Pertemuan 1 dan sesudah Pertemuan 3.
                  </p>
                </div>
                <div className="bg-white rounded-2xl border border-[#E4DFD3] p-5 space-y-2">
                  <h3 className="text-sm font-bold text-[#14263D]">Mekanisme Keluhan Aman</h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    Tersedia kolom saran/keluhan bebas nama pada lembar evaluasi dan kanal/kotak
                    keluhan di posko yang ditinjau berkala oleh koordinator &amp; tim MonEv.
                  </p>
                </div>
                <div className="bg-white rounded-2xl border border-[#E4DFD3] p-5 space-y-2">
                  <h3 className="text-sm font-bold text-[#14263D]">Tindakan Korektif Seketika</h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    Bila observasi menemukan pelanggaran SOP (lokasi retak, memaksa bercerita, atau
                    catat nama lengkap), tim MonEv berwenang mengoreksi langsung &amp; mencatatnya di
                    debriefing 10–15 menit.
                  </p>
                </div>
              </div>

              {/* 3 Ambang Kategori */}
              <div className="space-y-3">
                <h3 className="text-base font-bold text-[#14263D]">
                  Tiga Kategori Penetapan Status Keberhasilan (Rekap Excel Terpadu)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {EXCEL_STATUS_THRESHOLDS.map((item) => {
                    const boxStyle =
                      item.tone === 'ok'
                        ? 'bg-[#F5FAFB] border-[#B8E2EC]'
                        : item.tone === 'warn'
                          ? 'bg-[#FEF9EC] border-[#F3DFA6]'
                          : 'bg-[#FDF2EE] border-[#F3C5B6]';
                    const titleStyle =
                      item.tone === 'ok'
                        ? 'text-[#0E7490]'
                        : item.tone === 'warn'
                          ? 'text-[#854D0E]'
                          : 'text-[#9A3412]';
                    return (
                      <div key={item.status} className={`rounded-2xl border p-5 space-y-2 ${boxStyle}`}>
                        <div className={`flex items-center gap-2 text-sm font-bold ${titleStyle}`}>
                          {item.tone === 'ok' ? (
                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                          ) : item.tone === 'warn' ? (
                            <ShieldCheck className="w-4 h-4 shrink-0" />
                          ) : (
                            <AlertTriangle className="w-4 h-4 shrink-0" />
                          )}
                          <span>{item.status}</span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#14263D] font-medium leading-relaxed tabular-nums">
                          {item.criteria}
                        </p>
                        <p className="text-xs text-[#475569] leading-relaxed pt-1 border-t border-black/10">
                          {item.direction}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Daftar Rujukan */}
            <section className="pt-8 border-t border-[#E4DFD3] space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold tracking-wider text-[#0E7490]">
                  Landasan Regulasi &amp; Ilmiah
                </p>
                <h2 className="text-xl sm:text-2xl font-bold text-[#14263D]">
                  Daftar Rujukan Internasional &amp; Nasional
                </h2>
              </div>

              <div className="bg-white rounded-2xl border border-[#E4DFD3] divide-y divide-[#ECE7DC]">
                {MODULE_REFERENCES.map((ref) => (
                  <div
                    key={ref.citation}
                    className="p-4 sm:px-6 sm:py-4 grid grid-cols-1 lg:grid-cols-12 gap-3"
                  >
                    <div className="lg:col-span-2">
                      <span className="text-xs font-bold text-[#0E7490]">{ref.scope}</span>
                    </div>
                    <div className="lg:col-span-5 text-xs sm:text-sm font-semibold text-[#14263D] leading-relaxed">
                      {ref.citation}
                    </div>
                    <div className="lg:col-span-5 text-xs sm:text-sm text-[#475569] leading-relaxed">
                      {ref.role}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* TAB 5: LAMPIRAN 1–4 INTERAKTIF */}
        {activeTab === 'lampiran' && (
          <section className="space-y-6">
            <div className="space-y-1">
              <p className="text-xs font-semibold tracking-wider text-[#0E7490]">
                Lampiran 1 – 4 · Instrumen Kerja Lapangan
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-[#14263D]">
                Lembar Checklist, Umpan Balik, &amp; Log Rujukan Interaktif
              </h2>
              <p className={`${proseClass} text-[#475569] leading-relaxed max-w-[68ch]`}>
                Isi langsung saat observasi lapangan atau gunakan sebagai acuan siap salin tanpa
                mencatat nama lengkap maupun identitas pribadi penyintas.
              </p>
            </div>

            {/* Sub-tabs Lampiran 1-4 */}
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'l1' as const, label: 'Lampiran 1 · Keselamatan & SOP' },
                { id: 'l2' as const, label: 'Lampiran 2 · Mutu Layanan' },
                { id: 'l3' as const, label: 'Lampiran 3 · Umpan Balik & Refleksi' },
                { id: 'l4' as const, label: 'Lampiran 4 · Log Rujukan & Agregat' },
              ].map((sub) => {
                const active = appendixTab === sub.id;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setAppendixTab(sub.id)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#0E7490] text-white border-[#0E7490]'
                        : 'bg-white text-[#334155] border-[#DFD9CC] hover:bg-[#F3EFE6]'
                    }`}
                  >
                    {sub.label}
                  </button>
                );
              })}
            </div>

            {/* LAMPIRAN 1 */}
            {appendixTab === 'l1' && (
              <div className="bg-white rounded-2xl border border-[#E4DFD3] p-5 sm:p-7 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#ECE7DC]">
                  <div>
                    <h3 className="text-lg font-bold text-[#14263D]">
                      Lampiran 1 · Lembar Checklist Observasi Keselamatan &amp; Kepatuhan SOP
                    </h3>
                    <p className="text-xs text-[#5B6778] mt-0.5">
                      Pagar Pengaman / Do No Harm — Diisi observer pada setiap sesi tanpa identitas
                      peserta.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSafetyAnswers({})}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#5B6778] hover:text-[#14263D] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Ceklis</span>
                  </button>
                </div>

                <div>
                  <label
                    htmlFor="l1-session"
                    className="block text-xs font-semibold text-[#334155] mb-1.5"
                  >
                    Kode Sesi / Posko (Tanpa Data Pribadi)
                  </label>
                  <input
                    id="l1-session"
                    type="text"
                    value={safetySessionCode}
                    onChange={(e) => setSafetySessionCode(e.target.value)}
                    className="w-full max-w-lg px-3.5 py-2 rounded-xl bg-[#FAF9F5] border border-[#D9D2C3] text-sm text-[#14263D] focus:outline-none focus:border-[#0E7490]"
                  />
                </div>

                {hasSafetyBreach && (
                  <div className="rounded-xl bg-[#FDF2EE] border border-[#F3C5B6] p-4 flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-[#9A3412] shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm font-medium text-[#9A3412] leading-relaxed">
                      <strong>Tindakan Wajib (Sesuai Lampiran 1):</strong> Terdapat jawaban
                      &ldquo;Tidak&rdquo; pada poin 1–7. Observer wajib langsung mengingatkan
                      fasilitator atau koordinator posko saat itu juga.
                    </p>
                  </div>
                )}

                <div className="divide-y divide-[#ECE7DC] border border-[#E4DFD3] rounded-2xl overflow-hidden">
                  {LAMPIRAN_1_SAFETY_ITEMS.map((item) => {
                    const current = safetyAnswers[item.no] ?? null;
                    return (
                      <div
                        key={item.no}
                        className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                      >
                        <div className="space-y-1 max-w-[65ch]">
                          <p className="text-sm font-bold text-[#14263D]">
                            <span className="text-[#0E7490] tabular-nums mr-1.5">{item.no}.</span>
                            {item.title}
                          </p>
                          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                            {item.desc}
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {(
                            [
                              { val: 'ya', label: 'Ya' },
                              { val: 'tidak', label: 'Tidak' },
                              { val: 'ta', label: 'T/A' },
                            ] as const
                          ).map((opt) => {
                            const selected = current === opt.val;
                            const style = selected
                              ? opt.val === 'tidak'
                                ? 'bg-[#9A3412] text-white border-[#9A3412]'
                                : 'bg-[#0E7490] text-white border-[#0E7490]'
                              : 'bg-[#FAF9F5] text-[#334155] border-[#D9D2C3] hover:bg-[#EFEBE0]';
                            return (
                              <button
                                key={opt.val}
                                type="button"
                                onClick={() =>
                                  setSafetyAnswers((prev) => ({ ...prev, [item.no]: opt.val }))
                                }
                                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${style}`}
                              >
                                {opt.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="text-xs text-[#5B6778]">
                    * T/A = Tidak Applicable (tidak berlaku pada sesi tersebut).
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy('l1-copy', safetySummaryText)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#14263D] hover:bg-[#1E3554] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copiedKey === 'l1-copy' ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Ringkasan Observasi Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Salin Ringkasan Observasi</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* LAMPIRAN 2 */}
            {appendixTab === 'l2' && (
              <div className="bg-white rounded-2xl border border-[#E4DFD3] p-5 sm:p-7 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#ECE7DC]">
                  <div>
                    <h3 className="text-lg font-bold text-[#14263D]">
                      Lampiran 2 · Lembar Checklist Mutu Layanan &amp; Fasilitasi
                    </h3>
                    <p className="text-xs text-[#5B6778] mt-0.5">
                      Penilaian kualitas teknis pelaksanaan SOLVIA, ARUNA, &amp; TANGGAP RASA.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setQualityAnswers({})}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#5B6778] hover:text-[#14263D] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Ceklis</span>
                  </button>
                </div>

                <div className="divide-y divide-[#ECE7DC] border border-[#E4DFD3] rounded-2xl overflow-hidden">
                  {LAMPIRAN_2_QUALITY_ITEMS.map((item) => {
                    const current = qualityAnswers[item.no] ?? null;
                    return (
                      <div
                        key={item.no}
                        className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                      >
                        <div className="space-y-1 max-w-[65ch]">
                          <p className="text-sm font-bold text-[#14263D]">
                            <span className="text-[#0E7490] tabular-nums mr-1.5">{item.no}.</span>
                            {item.title}
                          </p>
                          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                            {item.desc}
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {(
                            [
                              { val: 'penuh', label: 'Penuh' },
                              { val: 'sebagian', label: 'Sebagian' },
                              { val: 'belum', label: 'Belum' },
                            ] as const
                          ).map((opt) => {
                            const selected = current === opt.val;
                            return (
                              <button
                                key={opt.val}
                                type="button"
                                onClick={() =>
                                  setQualityAnswers((prev) => ({ ...prev, [item.no]: opt.val }))
                                }
                                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                                  selected
                                    ? 'bg-[#0E7490] text-white border-[#0E7490]'
                                    : 'bg-[#FAF9F5] text-[#334155] border-[#D9D2C3] hover:bg-[#EFEBE0]'
                                }`}
                              >
                                {opt.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="rounded-xl bg-[#EFF8FA] border border-[#B8E2EC] p-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-[#14263D] tabular-nums">
                    <ClipboardCheck className="w-4 h-4 text-[#0E7490] shrink-0" />
                    <span>
                      Rekap Cepat Mutu Sesi: {qualityFullCount} / 7 item Penuh ({qualityPercent}% ·
                      Target Minimal ≥ 85%)
                    </span>
                  </div>
                  <span className="text-xs text-[#164E63]">
                    Khusus pelatihan SDM, lampirkan juga Lembar Observer Lampiran C (min. 6/8 Ya).
                  </span>
                </div>
              </div>
            )}

            {/* LAMPIRAN 3 */}
            {appendixTab === 'l3' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* 3A Evaluasi Singkat Peserta */}
                <div className="lg:col-span-6 bg-white rounded-2xl border border-[#E4DFD3] p-5 sm:p-6 space-y-4">
                  <div className="pb-3 border-b border-[#ECE7DC]">
                    <h3 className="text-base font-bold text-[#14263D]">
                      Lampiran 3A · Evaluasi Singkat Peserta (Anonim)
                    </h3>
                    <p className="text-xs text-[#5B6778] mt-0.5">
                      Untuk remaja &amp; dewasa (skala 1–4). Anak &amp; lansia memakai Kartu Skala
                      Wajah.
                    </p>
                  </div>

                  <div className="space-y-3">
                    {LAMPIRAN_3_PARTICIPANT_STATEMENTS.map((stmt, idx) => {
                      const chosen = participantRatings[idx];
                      return (
                        <div
                          key={stmt}
                          className="rounded-xl bg-[#FAF9F5] border border-[#E4DFD3] p-3.5 space-y-2"
                        >
                          <p className="text-xs sm:text-sm font-medium text-[#14263D]">
                            <span className="text-[#0E7490] font-bold tabular-nums mr-1.5">
                              {idx + 1}.
                            </span>
                            {stmt}
                          </p>
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] text-[#5B6778]">Skala (1–4):</span>
                            {[1, 2, 3, 4].map((num) => (
                              <button
                                key={num}
                                type="button"
                                onClick={() =>
                                  setParticipantRatings((prev) => ({ ...prev, [idx]: num }))
                                }
                                className={`w-8 h-8 rounded-lg text-xs font-bold border tabular-nums cursor-pointer ${
                                  chosen === num
                                    ? 'bg-[#0E7490] text-white border-[#0E7490]'
                                    : 'bg-white text-[#334155] border-[#D9D2C3]'
                                }`}
                              >
                                {num}
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })}

                    <div className="space-y-2 pt-1">
                      <label className="block text-xs font-semibold text-[#334155]">
                        5. Satu hal yang paling membantu hari ini:
                      </label>
                      <input
                        type="text"
                        value={helpfulNote}
                        onChange={(e) => setHelpfulNote(e.target.value)}
                        placeholder="Tuliskan tanpa mencantumkan nama..."
                        className="w-full px-3 py-2 rounded-xl bg-[#FAF9F5] border border-[#D9D2C3] text-sm text-[#14263D]"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-xs font-semibold text-[#334155]">
                        6. Saran atau keluhan untuk perbaikan kegiatan berikutnya:
                      </label>
                      <input
                        type="text"
                        value={suggestionNote}
                        onChange={(e) => setSuggestionNote(e.target.value)}
                        placeholder="Masukan bebas nama..."
                        className="w-full px-3 py-2 rounded-xl bg-[#FAF9F5] border border-[#D9D2C3] text-sm text-[#14263D]"
                      />
                    </div>
                  </div>
                </div>

                {/* 3B Refleksi & Debriefing Fasilitator */}
                <div className="lg:col-span-6 bg-white rounded-2xl border border-[#E4DFD3] p-5 sm:p-6 space-y-4">
                  <div className="pb-3 border-b border-[#ECE7DC]">
                    <h3 className="text-base font-bold text-[#14263D]">
                      Lampiran 3B · Refleksi &amp; Debriefing Fasilitator (10–15 Menit)
                    </h3>
                    <p className="text-xs text-[#5B6778] mt-0.5">
                      Diisi bersama koordinator/observer setelah sesi selesai, tanpa menyebut
                      identitas penyintas.
                    </p>
                  </div>

                  <ol className="space-y-3">
                    {LAMPIRAN_3_FACILITATOR_QUESTIONS.map((q, idx) => (
                      <li
                        key={q}
                        className="rounded-xl bg-[#FAF9F5] border border-[#E4DFD3] p-4 space-y-2"
                      >
                        <p className="text-xs sm:text-sm font-semibold text-[#14263D] leading-relaxed">
                          <span className="text-[#0E7490] font-bold tabular-nums mr-1.5">
                            {idx + 1}.
                          </span>
                          {q}
                        </p>
                        {idx === 2 && (
                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => setReferralNeededFlag('tidak')}
                              className={`px-3 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                                referralNeededFlag === 'tidak'
                                  ? 'bg-[#14263D] text-white border-[#14263D]'
                                  : 'bg-white text-[#334155] border-[#D9D2C3]'
                              }`}
                            >
                              Tidak ada
                            </button>
                            <button
                              type="button"
                              onClick={() => setReferralNeededFlag('ada')}
                              className={`px-3 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                                referralNeededFlag === 'ada'
                                  ? 'bg-[#9A3412] text-white border-[#9A3412]'
                                  : 'bg-white text-[#334155] border-[#D9D2C3]'
                              }`}
                            >
                              Ada peserta perlu rujukan
                            </button>
                            {referralNeededFlag === 'ada' && (
                              <input
                                type="number"
                                min={1}
                                value={referralCountNote}
                                onChange={(e) => setReferralCountNote(e.target.value)}
                                aria-label="Jumlah peserta perlu rujukan"
                                className="w-20 px-2.5 py-1 rounded-lg bg-white border border-[#D9D2C3] text-xs font-semibold tabular-nums"
                              />
                            )}
                          </div>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            )}

            {/* LAMPIRAN 4 */}
            {appendixTab === 'l4' && (
              <div className="space-y-6">
                {/* 4A Log Pemantauan Rujukan Berbasis Kode */}
                <div className="bg-white rounded-2xl border border-[#E4DFD3] p-5 sm:p-7 space-y-5">
                  <div className="pb-3 border-b border-[#ECE7DC]">
                    <h3 className="text-lg font-bold text-[#14263D]">
                      Lampiran 4A · Log Pemantauan Rujukan Berbasis Kode (Rahasia)
                    </h3>
                    <p className="text-xs text-[#5B6778] mt-0.5">
                      Identitas asli hanya tercantum pada arsip terkunci Surat Persetujuan Rujukan.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-6 space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-[#334155] mb-1">
                            Kode Peserta
                          </label>
                          <input
                            type="text"
                            value={refCode}
                            onChange={(e) => setRefCode(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl bg-[#FAF9F5] border border-[#D9D2C3] text-sm font-mono text-[#14263D]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#334155] mb-1">
                            Usia / Kerentanan
                          </label>
                          <input
                            type="text"
                            value={refCategory}
                            onChange={(e) => setRefCategory(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl bg-[#FAF9F5] border border-[#D9D2C3] text-sm text-[#14263D]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#334155] mb-1">
                          Tingkat Kebutuhan (Jejaring &amp; Rujukan)
                        </label>
                        <select
                          value={refNeedLevel}
                          onChange={(e) => setRefNeedLevel(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-[#FAF9F5] border border-[#D9D2C3] text-sm text-[#14263D]"
                        >
                          {NEED_LEVELS.map((lv) => (
                            <option key={lv} value={lv}>
                              {lv}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#334155] mb-1">
                          Lembaga Tujuan (Kontak Resmi)
                        </label>
                        <input
                          type="text"
                          value={refTargetAgency}
                          onChange={(e) => setRefTargetAgency(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-[#FAF9F5] border border-[#D9D2C3] text-sm text-[#14263D]"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-[#334155] mb-1">
                            Surat Izin
                          </label>
                          <select
                            value={refConsentType}
                            onChange={(e) =>
                              setRefConsentType(e.target.value as 'Ada Surat Izin' | 'Darurat')
                            }
                            className="w-full px-3 py-2 rounded-xl bg-[#FAF9F5] border border-[#D9D2C3] text-sm text-[#14263D]"
                          >
                            <option value="Ada Surat Izin">Ada Surat Izin</option>
                            <option value="Darurat">Darurat</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#334155] mb-1">
                            Status Tindak Lanjut
                          </label>
                          <select
                            value={refStatus}
                            onChange={(e) => setRefStatus(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl bg-[#FAF9F5] border border-[#D9D2C3] text-sm text-[#14263D]"
                          >
                            {FOLLOWUP_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-6 space-y-3">
                      <p className="text-xs font-bold text-[#0E7490]">
                        Pratinjau Entri Log Berbasis Kode
                      </p>
                      <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#243447] bg-[#FAF9F5] border border-[#E4DFD3] rounded-xl p-4">
                        {referralLogText}
                      </pre>
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => handleCopy('l4-copy', referralLogText)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0E7490] hover:bg-[#0C6179] text-white text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
                        >
                          {copiedKey === 'l4-copy' ? (
                            <>
                              <Check className="w-4 h-4" />
                              <span>Entri Log Tersalin</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-4 h-4" />
                              <span>Salin Entri Log</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4B Format Laporan Rekapitulasi Agregat Publik */}
                <div className="bg-white rounded-2xl border border-[#E4DFD3] p-5 sm:p-7 space-y-4">
                  <div>
                    <h3 className="text-lg font-bold text-[#14263D]">
                      Lampiran 4B · Format Laporan Rekapitulasi Agregat (Publik / BPBD)
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5B6778] mt-0.5">
                      Dokumen pertanggungjawaban ini 100% bebas data pribadi penyintas. Kolom rekap
                      meliputi: Jml Sesi, Total Peserta, Rincian Kelompok Rentan, Skor Kepuasan,
                      Capaian Praktik / Post-Test (%), dan Jml Rujukan Selesai.
                    </p>
                  </div>

                  <div className="overflow-x-auto border border-[#E4DFD3] rounded-xl">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-[#14263D] text-white">
                          <th className="px-4 py-2.5 font-semibold">No</th>
                          <th className="px-4 py-2.5 font-semibold">Komponen Layanan (13 Unit)</th>
                          <th className="px-4 py-2.5 font-semibold">Kolom Rekap Wajib</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#ECE7DC]">
                        {LAMPIRAN_4_COMPONENTS.map((comp, idx) => (
                          <tr key={comp} className="hover:bg-[#FAF9F5]">
                            <td className="px-4 py-2.5 font-bold text-[#0E7490] tabular-nums">
                              {String(idx + 1).padStart(2, '0')}
                            </td>
                            <td className="px-4 py-2.5 font-medium text-[#14263D]">{comp}</td>
                            <td className="px-4 py-2.5 text-xs text-[#5B6778]">
                              Jml Sesi · Total Peserta · Rentan (Anak/Lansia/Disab/Bumil) · Skor
                              Kepuasan · Capaian % · Rujukan Selesai
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </section>
        )}

        {/* TAB: BUKU SAKU VISUAL READER (52 HALAMAN) */}
        {activeTab === 'pdf' && (() => {
          const currentPageItem = MONEV_BOOK_PAGES[pdfPage - 1] ?? MONEV_BOOK_PAGES[0];
          const pairedRightPage =
            bookViewMode === 'spread' && pdfPage < MONEV_TOTAL_PAGES
              ? MONEV_BOOK_PAGES[pdfPage]
              : null;

          const handlePrevPage = () => {
            if (bookViewMode === 'spread') {
              setPdfPage((p) => Math.max(1, p - 2));
            } else {
              setPdfPage((p) => Math.max(1, p - 1));
            }
          };

          const handleNextPage = () => {
            if (bookViewMode === 'spread') {
              setPdfPage((p) => Math.min(MONEV_TOTAL_PAGES, p + 2));
            } else {
              setPdfPage((p) => Math.min(MONEV_TOTAL_PAGES, p + 1));
            }
          };

          return (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Daftar Isi Sidebar */}
              <div className="lg:col-span-4 rounded-2xl bg-white border border-[#E4DFD3] p-4 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#14263D]">
                      <BookOpen className="w-4 h-4 text-[#0E7490]" />
                      <span>Daftar Isi Buku Modul</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-[#0E7490] tabular-nums">
                      Hal. {pdfPage} / {MONEV_TOTAL_PAGES}
                    </span>
                  </div>

                  <div className="max-h-[480px] overflow-y-auto space-y-1 pr-1">
                    {MONEV_BOOK_TOC.map((ch) => {
                      const isCurrent = currentPageItem.sectionTitle === ch.title;
                      return (
                        <button
                          key={ch.no}
                          type="button"
                          onClick={() => {
                            setPdfPage(ch.page);
                            if (bookViewMode === 'grid') setBookViewMode('single');
                          }}
                          className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                            isCurrent
                              ? 'bg-[#14263D] text-white font-semibold'
                              : 'bg-[#FAF9F5] hover:bg-[#EFF8FA] text-[#14263D]'
                          }`}
                        >
                          <span className="truncate">
                            <span
                              className={`font-mono mr-1.5 tabular-nums ${
                                isCurrent ? 'text-[#7DD3FC]' : 'text-[#0E7490]'
                              }`}
                            >
                              {ch.no}.
                            </span>
                            {ch.title}
                          </span>
                          <span className="font-mono text-[11px] opacity-80 shrink-0 tabular-nums">
                            {ch.page}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#ECE7DC] flex flex-col gap-2">
                  <a
                    href={MONEV_PDF_PATH}
                    download="Modul_MonEv_Terpadu_Quakely.pdf"
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0E7490] hover:bg-[#0C6179] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Unduh PDF Lengkap (52 Hal)</span>
                  </a>
                  <a
                    href={MONEV_PDF_PATH}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#D4CEC0] bg-white hover:bg-[#F7F5EF] text-[#14263D] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Buka PDF di Tab Baru</span>
                  </a>
                </div>
              </div>

              {/* Visual Buku Modul Pages Area */}
              <div className="lg:col-span-8 rounded-2xl bg-white border border-[#E4DFD3] overflow-hidden flex flex-col">
                {/* Reader Toolbar */}
                <div className="px-4 py-3 bg-[#14263D] text-white flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <FileText className="w-4 h-4 text-[#7DD3FC] shrink-0" />
                    <span className="text-xs sm:text-sm font-bold truncate tabular-nums">
                      Hal. {pdfPage}: {currentPageItem.sectionTitle}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 flex-wrap">
                    <div className="flex items-center gap-1 p-0.5 bg-white/10 rounded-lg">
                      {(
                        [
                          { id: 'single', label: '1 Halaman' },
                          { id: 'spread', label: '2 Halaman' },
                          { id: 'grid', label: 'Semua (52)' },
                        ] as const
                      ).map((mode) => (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => setBookViewMode(mode.id)}
                          className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            bookViewMode === mode.id
                              ? 'bg-white text-[#14263D]'
                              : 'text-slate-200 hover:text-white'
                          }`}
                        >
                          {mode.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Page Canvas */}
                {bookViewMode === 'grid' ? (
                  <div className="p-4 bg-[#F1EFE9] max-h-[680px] overflow-y-auto">
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                      {MONEV_BOOK_PAGES.map((item) => {
                        const isActivePage = item.page === pdfPage;
                        return (
                          <button
                            key={item.page}
                            type="button"
                            onClick={() => {
                              setPdfPage(item.page);
                              setBookViewMode('single');
                            }}
                            className={`group text-left rounded-xl bg-white p-2 border-2 transition-all cursor-pointer ${
                              isActivePage
                                ? 'border-[#0E7490] shadow-md'
                                : 'border-transparent hover:border-[#0E7490]/60 shadow-xs'
                            }`}
                          >
                            <div className="aspect-[1/1.414] w-full rounded-lg overflow-hidden bg-slate-100">
                              <img
                                src={item.src}
                                alt={`Halaman ${item.page} — ${item.sectionTitle}`}
                                loading="lazy"
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform"
                              />
                            </div>
                            <p className="mt-1.5 text-[11px] font-mono font-bold text-[#14263D] tabular-nums">
                              Hal. {item.page}
                            </p>
                            <p className="text-[11px] text-slate-600 truncate">
                              {item.sectionTitle}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="p-4 sm:p-5 bg-[#F1EFE9] flex flex-col items-center gap-4">
                    <div
                      className={`w-full grid gap-4 items-start justify-center ${
                        pairedRightPage ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 max-w-lg'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setZoomedPage(currentPageItem.page)}
                        aria-label={`Perbesar Halaman ${currentPageItem.page}`}
                        className="group relative w-full rounded-xl bg-white p-2 border border-[#DFD9CC] shadow-sm hover:border-[#0E7490] transition-all cursor-zoom-in"
                      >
                        <img
                          src={currentPageItem.src}
                          alt={`Modul MonEv Terpadu Halaman ${currentPageItem.page}`}
                          referrerPolicy="no-referrer"
                          className="w-full h-auto rounded-lg object-contain bg-white"
                        />
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#14263D]/90 text-white text-xs font-semibold shadow-sm">
                          <ZoomIn className="w-3.5 h-3.5" />
                          <span>Perbesar</span>
                        </span>
                      </button>

                      {pairedRightPage && (
                        <button
                          type="button"
                          onClick={() => setZoomedPage(pairedRightPage.page)}
                          aria-label={`Perbesar Halaman ${pairedRightPage.page}`}
                          className="group relative w-full rounded-xl bg-white p-2 border border-[#DFD9CC] shadow-sm hover:border-[#0E7490] transition-all cursor-zoom-in"
                        >
                          <img
                            src={pairedRightPage.src}
                            alt={`Modul MonEv Terpadu Halaman ${pairedRightPage.page}`}
                            referrerPolicy="no-referrer"
                            className="w-full h-auto rounded-lg object-contain bg-white"
                          />
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#14263D]/90 text-white text-xs font-semibold shadow-sm">
                            <ZoomIn className="w-3.5 h-3.5" />
                            <span>Perbesar</span>
                          </span>
                        </button>
                      )}
                    </div>

                    {/* Page Flip Controls */}
                    <div className="w-full flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#DFD9CC]">
                      <button
                        type="button"
                        disabled={pdfPage <= 1}
                        onClick={handlePrevPage}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-[#D4CEC0] text-[#14263D] text-xs font-bold hover:border-[#0E7490] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Halaman Sebelumnya</span>
                      </button>

                      <div className="flex items-center gap-2 text-xs text-[#14263D]">
                        <label htmlFor="m10-page-select" className="font-semibold">
                          Lompat ke halaman:
                        </label>
                        <select
                          id="m10-page-select"
                          value={pdfPage}
                          onChange={(e) => setPdfPage(Number(e.target.value))}
                          className="px-2.5 py-1.5 rounded-lg bg-white border border-[#D4CEC0] font-mono font-bold text-[#14263D] tabular-nums cursor-pointer"
                        >
                          {MONEV_BOOK_PAGES.map((p) => (
                            <option key={p.page} value={p.page}>
                              {p.page} / {MONEV_TOTAL_PAGES}
                            </option>
                          ))}
                        </select>

                        <button
                          type="button"
                          onClick={() => setZoomedPage(pdfPage)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0E7490] hover:bg-[#0C6179] text-white font-semibold cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <ZoomIn className="w-3.5 h-3.5" />
                          <span>Layar Penuh</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        disabled={
                          pairedRightPage
                            ? pairedRightPage.page >= MONEV_TOTAL_PAGES
                            : pdfPage >= MONEV_TOTAL_PAGES
                        }
                        onClick={handleNextPage}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#14263D] hover:bg-[#1E3554] text-white text-xs font-bold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
                      >
                        <span>Halaman Berikutnya</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })()}
      </div>

      {/* Fullscreen Zoom Modal for Modul MonEv Pages */}
      {zoomedPage !== null && (() => {
        const zoomedItem = MONEV_BOOK_PAGES[zoomedPage - 1] ?? MONEV_BOOK_PAGES[0];
        return (
          <div
            className="fixed inset-0 z-50 bg-[#050F1C]/92 backdrop-blur-xs flex flex-col items-center justify-center p-4 gap-3"
            role="dialog"
            aria-modal="true"
            aria-label={`Halaman ${zoomedItem.page} Modul MonEv Terpadu`}
            onClick={() => setZoomedPage(null)}
          >
            <div
              className="w-full max-w-4xl flex items-center justify-between gap-3 text-white"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#7DD3FC] tabular-nums">
                  Halaman {zoomedItem.page} / {MONEV_TOTAL_PAGES}
                </p>
                <h2 className="text-sm sm:text-base font-bold truncate">
                  {zoomedItem.sectionTitle}
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={MONEV_PDF_PATH}
                  download="Modul_MonEv_Terpadu_Quakely.pdf"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-semibold transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Unduh PDF</span>
                </a>
                <button
                  type="button"
                  onClick={() => setZoomedPage(null)}
                  className="p-2 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
                  aria-label="Tutup tampilan penuh"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              className="relative flex items-center justify-center max-w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {zoomedPage > 1 && (
                <button
                  type="button"
                  onClick={() => setZoomedPage(zoomedPage - 1)}
                  aria-label="Halaman sebelumnya"
                  className="absolute left-2 sm:-left-12 z-10 w-10 h-10 rounded-full bg-[#14263D]/90 hover:bg-[#0E7490] text-white border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              <img
                src={zoomedItem.src}
                alt={`Modul MonEv Terpadu Halaman ${zoomedItem.page}`}
                referrerPolicy="no-referrer"
                className="max-w-[92vw] max-h-[80vh] rounded-xl bg-white object-contain shadow-2xl"
              />

              {zoomedPage < MONEV_TOTAL_PAGES && (
                <button
                  type="button"
                  onClick={() => setZoomedPage(zoomedPage + 1)}
                  aria-label="Halaman berikutnya"
                  className="absolute right-2 sm:-right-12 z-10 w-10 h-10 rounded-full bg-[#14263D]/90 hover:bg-[#0E7490] text-white border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>

            <p className="text-xs text-slate-300 tabular-nums">
              Gunakan panah kiri/kanan atau klik area gelap untuk menutup · Hal. {zoomedItem.page} /{' '}
              {MONEV_TOTAL_PAGES}
            </p>
          </div>
        );
      })()}
    </article>
  );
};
