import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Download,
  Ear,
  ExternalLink,
  Eye,
  FileText,
  Flashlight,
  Link2,
  MessageSquareHeart,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Star,
  Users,
  X,
  XCircle,
  ZoomIn,
} from 'lucide-react';
import type { MissionItem } from '../data/missions';
import {
  BLACKOUT_STEPS,
  BU_RINA_DIALOGUE,
  BU_RINA_SCENARIO,
  COMMUNICATION_PHRASES,
  COMMUNICATION_PRINCIPLES,
  DONT_LIST,
  DO_LIST,
  FACILITATOR_PREP,
  FEEDBACK_RULES,
  HANDBOOK_PAGES,
  HANDBOOK_REFERENCES,
  HANDBOOK_TOC,
  HANDBOOK_TOTAL_PAGES,
  HANDBOOK_TRAINING_NOTE,
  KPI_FORM_ROWS,
  LOOK_LISTEN_LINK_STEPS,
  MINIMAL_GEAR,
  OBSERVER_INDICATORS,
  PERFORMANCE_CATEGORIES,
  PFA_PILLARS,
  PSYCH_SAFETY_FOR_TRAINERS,
  REFERRAL_CONDITIONS,
  REFERRAL_ROUTES,
  REFLECTION_QUESTIONS,
  SDM_ROLES,
  SESSION_10MIN_STAGES,
  SEVERE_VIOLATION_RULE,
  TANGGAP_RASA_META,
  TRAINING_OBJECTIVES,
  TRAINING_SYSTEM_STAGES,
} from '../data/tanggapRasaData';

interface Mission07TanggapRasaViewProps {
  mission: MissionItem;
  onBackHome: () => void;
  isFavorite: boolean;
  onToggleFavorite: (missionId: string) => void;
}

type TanggapRasaTab = 'pdf' | 'pfa' | 'simulasi' | 'timer' | 'sdm' | 'listrik';
type BookViewMode = 'single' | 'spread' | 'grid';
type PhraseFilter = 'semua' | 'dianjurkan' | 'hindari';
type PracticeRole = 'semua' | 'relawan' | 'burina';
type ObserverAnswer = 'ya' | 'belum' | null;

const TABS: { id: TanggapRasaTab; label: string }[] = [
  { id: 'pdf', label: 'Buku Saku (35 Hal)' },
  { id: 'pfa', label: 'Dasar PFA & 3 Langkah' },
  { id: 'simulasi', label: 'Komunikasi & Simulasi Bu Rina' },
  { id: 'timer', label: 'Timer Sesi 10 Menit' },
  { id: 'sdm', label: 'SDM, KPI & Lembar Observer' },
  { id: 'listrik', label: 'SOP Listrik Padam' },
];

const TOTAL_SESSION_SECONDS = 600;

function formatClock(totalSeconds: number): string {
  const clamped = Math.max(0, Math.min(TOTAL_SESSION_SECONDS, totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function Mission07TanggapRasaView({
  mission,
  onBackHome,
  isFavorite,
  onToggleFavorite,
}: Mission07TanggapRasaViewProps) {
  const [activeTab, setActiveTab] = useState<TanggapRasaTab>('pdf');

  // Tab 1: Look-Listen-Link Stepper
  const [activeStepId, setActiveStepId] = useState<'look' | 'listen' | 'link'>('look');
  const [showObjectives, setShowObjectives] = useState(false);

  // Tab 2: Komunikasi & Simulasi Bu Rina
  const [phraseFilter, setPhraseFilter] = useState<PhraseFilter>('semua');
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const [showFullDialogue, setShowFullDialogue] = useState(false);
  const [practiceRole, setPracticeRole] = useState<PracticeRole>('semua');
  const [revealedTurns, setRevealedTurns] = useState<Record<number, boolean>>({});

  // Tab 3: Timer Sesi 10 Menit
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  // Tab 4: SDM, KPI & Lembar Observer (tersimpan lokal non-PII)
  const M07_DRAFT_KEY = 'quakely_m07_draft_v1';
  const initialDraft = useMemo(() => {
    try {
      const raw = window.localStorage.getItem(M07_DRAFT_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }, []);

  const [selectedRoleId, setSelectedRoleId] = useState<string>('semua');
  const [volunteerLabel, setVolunteerLabel] = useState('');
  const [observerLabel, setObserverLabel] = useState('');
  const [groupLabel, setGroupLabel] = useState('');
  const [observerAnswers, setObserverAnswers] = useState<Record<number, ObserverAnswer>>(
    initialDraft.observerAnswers ?? {}
  );
  const [observerNotes, setObserverNotes] = useState<Record<number, string>>({});
  const [severeViolation, setSevereViolation] = useState<boolean>(
    initialDraft.severeViolation ?? false
  );
  const [goodFeedback, setGoodFeedback] = useState('');
  const [improveFeedback, setImproveFeedback] = useState('');
  const [reflectionNotes, setReflectionNotes] = useState<Record<number, string>>({});
  const [kpiCapaian, setKpiCapaian] = useState<Record<string, string>>({});
  const [kpiRatings, setKpiRatings] = useState<Record<string, 'Baik' | 'Cukup' | 'Kurang' | ''>>(
    initialDraft.kpiRatings ?? {}
  );
  const [kpiFollowUp, setKpiFollowUp] = useState('');
  const [copiedNotice, setCopiedNotice] = useState(false);

  // Tab 5: SOP Listrik Padam Checklist
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>(
    initialDraft.checkedSteps ?? {}
  );
  const [checkedGear, setCheckedGear] = useState<Record<string, boolean>>(
    initialDraft.checkedGear ?? {}
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(
        M07_DRAFT_KEY,
        JSON.stringify({ observerAnswers, severeViolation, kpiRatings, checkedSteps, checkedGear })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [observerAnswers, severeViolation, kpiRatings, checkedSteps, checkedGear]);

  // Tab Buku Saku Visual Reader (35 Hal)
  const [pdfPage, setPdfPage] = useState<number>(1);
  const [bookViewMode, setBookViewMode] = useState<BookViewMode>('single');
  const [zoomedPage, setZoomedPage] = useState<number | null>(null);

  useEffect(() => {
    if (zoomedPage === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setZoomedPage(null);
      } else if (e.key === 'ArrowRight') {
        setZoomedPage((p) => (p !== null && p < HANDBOOK_TOTAL_PAGES ? p + 1 : p));
      } else if (e.key === 'ArrowLeft') {
        setZoomedPage((p) => (p !== null && p > 1 ? p - 1 : p));
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [zoomedPage]);

  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        if (prev + 1 >= TOTAL_SESSION_SECONDS) {
          setTimerRunning(false);
          return TOTAL_SESSION_SECONDS;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning]);

  const activeLllStep = useMemo(
    () => LOOK_LISTEN_LINK_STEPS.find((s) => s.id === activeStepId) ?? LOOK_LISTEN_LINK_STEPS[0],
    [activeStepId]
  );

  const filteredPhrases = useMemo(() => {
    if (phraseFilter === 'semua') return COMMUNICATION_PHRASES;
    return COMMUNICATION_PHRASES.filter((p) => p.type === phraseFilter);
  }, [phraseFilter]);

  const currentStage = useMemo(() => {
    const found = SESSION_10MIN_STAGES.find(
      (stage) => elapsedSeconds >= stage.startSec && elapsedSeconds < stage.endSec
    );
    return found ?? SESSION_10MIN_STAGES[SESSION_10MIN_STAGES.length - 1];
  }, [elapsedSeconds]);

  const visibleRoles = useMemo(() => {
    if (selectedRoleId === 'semua') return SDM_ROLES;
    return SDM_ROLES.filter((r) => r.id === selectedRoleId);
  }, [selectedRoleId]);

  const yaCount = useMemo(
    () => OBSERVER_INDICATORS.filter((ind) => observerAnswers[ind.no] === 'ya').length,
    [observerAnswers]
  );

  const belumCount = useMemo(
    () => OBSERVER_INDICATORS.filter((ind) => observerAnswers[ind.no] === 'belum').length,
    [observerAnswers]
  );

  const answeredCount = yaCount + belumCount;

  const performanceAssessment = useMemo(() => {
    if (severeViolation) {
      return {
        label: 'Kurang (Pelanggaran Berat)',
        guidance:
          'Belum dapat diterjunkan; wajib mengikuti pelatihan ulang dengan pendampingan karena ada pelanggaran etik/keamanan.',
        tone: 'danger' as const,
      };
    }
    if (answeredCount === 0) {
      return {
        label: 'Belum Dinilai',
        guidance: 'Pilih Ya atau Belum pada 8 indikator di bawah untuk menghitung kategori kinerja otomatis.',
        tone: 'neutral' as const,
      };
    }
    if (yaCount >= 7) {
      return {
        label: 'Baik',
        guidance: 'Konsisten menjaga persetujuan, privasi, kejujuran, dan rujukan tepat. Dapat bertugas & mendampingi relawan baru.',
        tone: 'success' as const,
      };
    }
    if (yaCount >= 5) {
      return {
        label: 'Cukup',
        guidance: 'Sebagian besar langkah sudah benar; latih ulang indikator yang masih Belum lalu nilai kembali.',
        tone: 'warning' as const,
      };
    }
    return {
      label: 'Kurang',
      guidance: 'Belum diterjunkan; ikuti latihan ulang terbimbing dan perbaiki indikator yang terlewat.',
      tone: 'danger' as const,
    };
  }, [severeViolation, answeredCount, yaCount]);

  const checkedStepsCount = useMemo(
    () => BLACKOUT_STEPS.filter((s) => checkedSteps[s.id]).length,
    [checkedSteps]
  );

  const checkedGearCount = useMemo(
    () => MINIMAL_GEAR.filter((g) => checkedGear[g]).length,
    [checkedGear]
  );

  const handleCopyObserverSummary = () => {
    const lines = [
      'RINGKASAN LEMBAR OBSERVER — TANGGAP RASA (MISSION 07)',
      `Relawan Latihan: ${volunteerLabel || '-'} | Pengamat: ${observerLabel || '-'} | Kelompok/Tgl: ${groupLabel || '-'}`,
      `Skor: ${yaCount} / 8 Ya (${performanceAssessment.label})`,
      ...OBSERVER_INDICATORS.map((ind) => {
        const ans = observerAnswers[ind.no];
        const status = ans === 'ya' ? 'Ya' : ans === 'belum' ? 'Belum' : 'Belum diisi';
        const note = observerNotes[ind.no] ? ` — Catatan: ${observerNotes[ind.no]}` : '';
        return `${ind.no}. [${status}] ${ind.text}${note}`;
      }),
      `Hal yang sudah baik: ${goodFeedback || '-'}`,
      `Hal yang perlu diperbaiki: ${improveFeedback || '-'}`,
      '(Catatan privasi: tidak mencantumkan identitas penyintas)',
    ];

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(lines.join('\n')).then(() => {
        setCopiedNotice(true);
        window.setTimeout(() => setCopiedNotice(false), 2500);
      });
    }
  };

  const handleResetObserver = () => {
    setVolunteerLabel('');
    setObserverLabel('');
    setGroupLabel('');
    setObserverAnswers({});
    setObserverNotes({});
    setSevereViolation(false);
    setGoodFeedback('');
    setImproveFeedback('');
    setReflectionNotes({});
    setKpiCapaian({});
    setKpiRatings({});
    setKpiFollowUp('');
  };

  const activeTurn = BU_RINA_DIALOGUE[dialogueIndex] ?? BU_RINA_DIALOGUE[0];

  const isTurnHidden = (turn: (typeof BU_RINA_DIALOGUE)[number]) => {
    if (practiceRole === 'semua') return false;
    if (revealedTurns[turn.id]) return false;
    if (practiceRole === 'relawan' && turn.speaker === 'Relawan') return true;
    if (practiceRole === 'burina' && turn.speaker === 'Bu Rina (penyintas)') return true;
    return false;
  };

  const remainingSeconds = TOTAL_SESSION_SECONDS - elapsedSeconds;

  return (
    <div className="flex flex-col gap-4 min-h-[calc(100vh-140px)]">
      {/* Header matching Quakely Mission Portal visual grammar */}
      <div className="rounded-2xl overflow-hidden border border-sky-300/25 shadow-xl bg-gradient-to-r from-[#0D2742] via-[#12385E] to-[#134D6B]">
        <div className="px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-300"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Kembali</span>
            </button>

            <div className="min-w-0">
              <p className="text-xs font-semibold text-sky-200/90 truncate">
                {TANGGAP_RASA_META.missionBadge} · {TANGGAP_RASA_META.subtitle} · {mission.groupLabel}
              </p>
              <h1 className="text-base sm:text-xl font-bold text-white truncate">
                {TANGGAP_RASA_META.title} — Buku Saku Relawan PFA
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            <button
              type="button"
              onClick={() => onToggleFavorite(mission.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isFavorite
                  ? 'bg-amber-400/20 border-amber-300/50 text-amber-200'
                  : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
              }`}
            >
              <Star className={`w-3.5 h-3.5 ${isFavorite ? 'fill-amber-300 text-amber-300' : ''}`} />
              <span>{isFavorite ? 'Tersimpan' : 'Favorit'}</span>
            </button>

            <a
              href={TANGGAP_RASA_META.pdfPath}
              download="TANGGAP_RASA_Buku_Saku_A5.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#A3E635] hover:bg-[#bef264] text-[#0D2742] text-xs font-bold transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Unduh PDF (35 Hal)</span>
            </a>

            <a
              href={mission.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <span>Web Misi 07</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Interactive Module Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Bagian Buku Saku Tanggap Rasa"
          className="px-4 sm:px-6 pb-3.5 flex items-center gap-2 overflow-x-auto"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-300 ${
                  isActive
                    ? 'bg-white text-[#0D2742] shadow-sm'
                    : 'bg-white/10 text-slate-100 hover:bg-white/20'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Workspace (60% crisp off-white canvas, 30% clean white surfaces, 10% teal/navy focus accents) */}
      <div className="flex-1 rounded-2xl bg-[#F4F8FB] text-[#0F2336] p-4 sm:p-6 border border-[#CBE2EE] shadow-lg space-y-6">
        {/* TAB 1: DASAR PFA & LOOK-LISTEN-LINK */}
        {activeTab === 'pfa' && (
          <div className="space-y-6">
            {/* Hero Editorial Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-7 rounded-2xl bg-[#0D2742] text-white p-5 sm:p-6 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-[#A3E635]">
                    Dukungan Psikologis Awal untuk Relawan Pemula
                  </p>
                  <h2 className="text-xl sm:text-2xl font-bold leading-snug text-balance">
                    &ldquo;{TANGGAP_RASA_META.motto}&rdquo;
                  </h2>
                  <p className="text-sm text-slate-200 leading-relaxed max-w-[65ch]">
                    {TANGGAP_RASA_META.introLead}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-slate-300 max-w-[56ch]">
                    {TANGGAP_RASA_META.disclaimer}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('timer')}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0E7490] hover:bg-[#0891B2] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Clock className="w-4 h-4" />
                    <span>Mulai Sesi Latihan 10 Menit</span>
                  </button>
                </div>
              </div>

              {/* 3 Pilar Utama PFA */}
              <div className="lg:col-span-5 rounded-2xl bg-white border border-[#CBE2EE] p-5 flex flex-col justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-[#0D2742]">
                    Tiga Ciri Utama PFA (WHO, 2011)
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    PFA bukan psikoterapi atau diagnosis gangguan mental, dan tidak memaksa penyintas bercerita.
                  </p>
                </div>

                <div className="space-y-2.5">
                  {PFA_PILLARS.map((pillar, idx) => (
                    <div
                      key={pillar.id}
                      className="rounded-xl bg-[#F4F8FB] border border-[#DCEBF3] p-3"
                    >
                      <div className="flex items-baseline gap-2">
                        <span className="text-xs font-mono font-bold text-[#0E7490] tabular-nums">
                          0{idx + 1}.
                        </span>
                        <h4 className="text-sm font-bold text-[#0D2742]">{pillar.title}</h4>
                        <span className="text-xs text-slate-600">· {pillar.summary}</span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">{pillar.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive 3-Step Look-Listen-Link Stage + Kartu Pengingat Cepat */}
            <section className="rounded-2xl bg-white border border-[#CBE2EE] p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-[#0D2742]">
                    Tiga Langkah Utama PFA: Look–Listen–Link
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                    Pilih salah satu langkah di bawah untuk melihat panduan lapangan dan pertanyaan refleksi cepat.
                  </p>
                </div>
                <span className="text-xs font-medium text-slate-500">
                  Bagian 05 &amp; Lampiran A (Hal. 13–14, 30)
                </span>
              </div>

              {/* 3 Selectable Stage Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {LOOK_LISTEN_LINK_STEPS.map((step, index) => {
                  const isOn = step.id === activeStepId;
                  const StepIcon =
                    step.id === 'look' ? Eye : step.id === 'listen' ? Ear : Link2;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setActiveStepId(step.id)}
                      className={`text-left rounded-xl p-4 border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0E7490] ${
                        isOn
                          ? 'bg-[#0D2742] text-white border-[#0D2742] shadow-md'
                          : 'bg-[#F4F8FB] text-[#0F2336] border-[#CBE2EE] hover:border-[#0E7490]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-xs font-mono font-bold tabular-nums ${
                            isOn ? 'text-[#A3E635]' : 'text-[#0E7490]'
                          }`}
                        >
                          Langkah 0{index + 1} · {step.code}
                        </span>
                        <StepIcon
                          className={`w-4 h-4 shrink-0 ${
                            isOn ? 'text-[#A3E635]' : 'text-[#0E7490]'
                          }`}
                        />
                      </div>
                      <p className="text-base font-bold mt-1.5">{step.indonesianTitle}</p>
                      <p className={`text-xs mt-1 ${isOn ? 'text-slate-200' : 'text-slate-600'}`}>
                        {step.shortPrompt}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Selected Step Detail Panel */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-1">
                <div className="lg:col-span-8 rounded-xl bg-[#F4F8FB] border border-[#CBE2EE] p-4 sm:p-5 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0E7490]">
                    <span>{activeLllStep.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeLllStep.indonesianTitle}</span>
                  </div>
                  <p className="text-sm text-[#0F2336] leading-relaxed">
                    {activeLllStep.description}
                  </p>
                  <ul className="space-y-2 pt-1">
                    {activeLllStep.actions.map((act) => (
                      <li key={act} className="flex items-start gap-2.5 text-sm text-[#0F2336]">
                        <CheckCircle2 className="w-4 h-4 text-[#0E7490] shrink-0 mt-0.5" />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Lampiran A: Kartu Pengingat Cepat */}
                <div className="lg:col-span-4 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] p-4 sm:p-5 flex flex-col justify-between gap-3">
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-[#065F46]">
                      Kartu Pengingat Cepat (Lampiran A)
                    </p>
                    <p className="text-sm font-bold text-[#064E3B] leading-snug">
                      &ldquo;{activeLllStep.quickCardQuestion}&rdquo;
                    </p>
                    <p className="text-xs text-[#065F46] leading-relaxed pt-1 border-t border-[#A7F3D0]">
                      Batas aman: {activeLllStep.guardrail}
                    </p>
                  </div>
                  <p className="text-xs font-medium text-[#047857]">
                    Perkenalkan diri · Minta persetujuan · Dengarkan · Jangan berjanji pasti · Jaga privasi · Hubungkan bantuan
                  </p>
                </div>
              </div>
            </section>

            {/* Tujuan Pelatihan & Sasaran (Collapsible to prevent wall of text) */}
            <section className="rounded-2xl bg-white border border-[#CBE2EE] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-[#0D2742]">
                    Tujuan Umum, 6 Indikator Keberhasilan &amp; Sasaran Pelatihan
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Ditujukan bagi mahasiswa, relawan pemula, anggota organisasi sosial, dan masyarakat umum.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowObjectives((v) => !v)}
                  className="px-4 py-2 rounded-lg bg-[#E6F2F8] hover:bg-[#D5EAF5] text-[#0D2742] text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {showObjectives ? 'Tutup Tabel Indikator' : 'Lihat 6 Indikator Pelatihan'}
                </button>
              </div>

              {showObjectives && (
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-[#0D2742] text-white">
                        <th className="py-2.5 px-3 font-semibold rounded-tl-lg w-12">No</th>
                        <th className="py-2.5 px-3 font-semibold">Peserta mampu…</th>
                        <th className="py-2.5 px-3 font-semibold rounded-tr-lg">Indikator keberhasilan</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DCEBF3]">
                      {TRAINING_OBJECTIVES.map((row) => (
                        <tr key={row.no} className="hover:bg-[#F4F8FB]">
                          <td className="py-2.5 px-3 font-mono font-bold text-[#0E7490] tabular-nums">
                            {row.no}
                          </td>
                          <td className="py-2.5 px-3 font-medium text-[#0F2336]">{row.competency}</td>
                          <td className="py-2.5 px-3 text-slate-600">{row.indicator}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>
        )}

        {/* TAB 2: KOMUNIKASI & SIMULASI BU RINA */}
        {activeTab === 'simulasi' && (
          <div className="space-y-6">
            {/* Simulator Dialog Kasus Bu Rina */}
            <section className="rounded-2xl bg-white border border-[#CBE2EE] p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1 max-w-3xl">
                  <p className="text-xs font-semibold text-[#0E7490]">
                    Bagian 08 &amp; 09 · Simulasi Role-Play Kelompok (3 Peran)
                  </p>
                  <h2 className="text-lg sm:text-xl font-bold text-[#0D2742]">
                    {BU_RINA_SCENARIO.title}
                  </h2>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {BU_RINA_SCENARIO.story}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setShowFullDialogue((v) => !v)}
                    className="px-3.5 py-2 rounded-lg bg-[#E6F2F8] hover:bg-[#D5EAF5] text-[#0D2742] text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {showFullDialogue ? 'Mode Langkah demi Langkah' : 'Lihat Naskah Lengkap (13 Giliran)'}
                  </button>
                </div>
              </div>

              {/* 3 Peran + Catatan Keselamatan */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {BU_RINA_SCENARIO.roles.map((r) => (
                  <div key={r.role} className="rounded-xl bg-[#F4F8FB] border border-[#DCEBF3] p-3.5">
                    <p className="text-xs font-bold text-[#0E7490]">Peran: {r.role}</p>
                    <p className="text-xs text-slate-700 mt-1 leading-relaxed">{r.task}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] p-3.5 flex items-start gap-2.5 text-xs text-[#1E3A8A]">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-[#1D4ED8]" />
                <span>
                  <strong>Catatan Keselamatan Simulasi:</strong> {BU_RINA_SCENARIO.safetyNote}
                </span>
              </div>

              {/* Latihan Peran Toggle */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-xs font-semibold text-slate-600 mr-1">Mode Latihan:</span>
                  {(
                    [
                      { id: 'semua', label: 'Tampilkan Semua Dialog' },
                      { id: 'relawan', label: 'Latih sebagai Relawan' },
                      { id: 'burina', label: 'Latih sebagai Bu Rina' },
                    ] as const
                  ).map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => {
                        setPracticeRole(mode.id);
                        setRevealedTurns({});
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        practiceRole === mode.id
                          ? 'bg-[#0D2742] text-white'
                          : 'bg-[#F4F8FB] text-[#0F2336] border border-[#CBE2EE] hover:bg-[#E6F2F8]'
                      }`}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>

                {!showFullDialogue && (
                  <span className="text-xs font-mono font-bold text-[#0E7490] tabular-nums">
                    Giliran {dialogueIndex + 1} / {BU_RINA_DIALOGUE.length}
                  </span>
                )}
              </div>

              {/* Interactive Dialogue Stage */}
              {!showFullDialogue ? (
                <div className="rounded-2xl bg-[#F4F8FB] border border-[#CBE2EE] p-4 sm:p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-bold text-[#0E7490]">
                      Tahap {activeTurn.stage} — {activeTurn.stageNote}
                    </span>
                    <div className="flex items-center gap-1">
                      {BU_RINA_DIALOGUE.map((t, idx) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setDialogueIndex(idx)}
                          aria-label={`Lompat ke giliran ${idx + 1}`}
                          className={`h-2 rounded-full transition-all cursor-pointer ${
                            idx === dialogueIndex
                              ? 'w-5 bg-[#0D2742]'
                              : idx < dialogueIndex
                              ? 'w-2 bg-[#0E7490]'
                              : 'w-2 bg-slate-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <div
                    className={`rounded-xl p-4 sm:p-5 border ${
                      activeTurn.speaker === 'Relawan'
                        ? 'bg-white border-[#BAE6FD]'
                        : 'bg-[#F0FDF4] border-[#BBF7D0]'
                    }`}
                  >
                    <p className="text-xs font-bold text-[#0D2742]">{activeTurn.speaker}</p>
                    {isTurnHidden(activeTurn) ? (
                      <div className="mt-2 space-y-2">
                        <p className="text-sm text-slate-600 italic">
                          Coba ucapkan kalimatmu dengan kata-kata sendiri terlebih dahulu, lalu buka contoh dialog.
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedTurns((prev) => ({ ...prev, [activeTurn.id]: true }))
                          }
                          className="px-3.5 py-1.5 rounded-lg bg-[#0D2742] hover:bg-[#173B61] text-white text-xs font-semibold cursor-pointer"
                        >
                          Buka Contoh Dialog
                        </button>
                      </div>
                    ) : (
                      <p className="text-base sm:text-lg font-semibold text-[#0F2336] mt-1.5 leading-relaxed">
                        &ldquo;{activeTurn.text}&rdquo;
                      </p>
                    )}
                    <p className="text-xs text-slate-600 mt-3 pt-2.5 border-t border-slate-200/80">
                      <strong>Catatan pengamat:</strong> {activeTurn.coachingTip}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      disabled={dialogueIndex === 0}
                      onClick={() => setDialogueIndex((i) => Math.max(0, i - 1))}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-[#CBE2EE] text-[#0D2742] text-xs font-semibold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Sebelumnya</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setDialogueIndex(0);
                        setRevealedTurns({});
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:text-[#0D2742] cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Ulangi Dialog</span>
                    </button>

                    <button
                      type="button"
                      disabled={dialogueIndex === BU_RINA_DIALOGUE.length - 1}
                      onClick={() =>
                        setDialogueIndex((i) => Math.min(BU_RINA_DIALOGUE.length - 1, i + 1))
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0D2742] hover:bg-[#173B61] text-white text-xs font-semibold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <span>Berikutnya</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
                  {BU_RINA_DIALOGUE.map((turn) => (
                    <div
                      key={turn.id}
                      className={`rounded-xl p-3.5 border ${
                        turn.speaker === 'Relawan'
                          ? 'bg-[#F4F8FB] border-[#CBE2EE]'
                          : 'bg-[#F0FDF4] border-[#BBF7D0]'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-bold text-[#0D2742]">
                          {turn.id}. {turn.speaker}
                        </span>
                        <span className="font-mono text-[#0E7490]">{turn.stage}</span>
                      </div>
                      {isTurnHidden(turn) ? (
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedTurns((prev) => ({ ...prev, [turn.id]: true }))
                          }
                          className="mt-2 px-3 py-1 rounded bg-[#0D2742] text-white text-xs font-semibold cursor-pointer"
                        >
                          Tampilkan Contoh Kalimat
                        </button>
                      ) : (
                        <p className="text-sm text-[#0F2336] mt-1 font-medium">
                          &ldquo;{turn.text}&rdquo;
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              <p className="text-xs text-slate-700 bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl p-3.5">
                <strong>Apa yang terjadi di dialog ini?</strong> {BU_RINA_SCENARIO.summaryInsight}
              </p>
            </section>

            {/* Kalimat Dianjurkan vs Sebaiknya Dihindari */}
            <section className="rounded-2xl bg-white border border-[#CBE2EE] p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-[#0D2742]">
                    Cara Berkomunikasi dengan Penyintas
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Cara berbicara dan menghargai pilihan penyintas sering lebih berpengaruh daripada panjangnya kalimat.
                  </p>
                </div>

                <div className="flex items-center gap-1 p-1 bg-[#F4F8FB] border border-[#CBE2EE] rounded-lg">
                  {(
                    [
                      { id: 'semua', label: 'Semua (9)' },
                      { id: 'dianjurkan', label: 'Dianjurkan (5)' },
                      { id: 'hindari', label: 'Hindari (4)' },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setPhraseFilter(f.id)}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        phraseFilter === f.id
                          ? 'bg-[#0D2742] text-white'
                          : 'text-[#0F2336] hover:bg-white'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs text-slate-700 bg-[#F4F8FB] border border-[#DCEBF3] rounded-xl p-4">
                {COMMUNICATION_PRINCIPLES.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <MessageSquareHeart className="w-4 h-4 text-[#0E7490] shrink-0 mt-0.5" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {filteredPhrases.map((item) => {
                  const isGood = item.type === 'dianjurkan';
                  return (
                    <div
                      key={item.id}
                      className={`rounded-xl p-4 border ${
                        isGood
                          ? 'bg-[#F0FDF4] border-[#BBF7D0]'
                          : 'bg-[#FEF2F2] border-[#FECACA]'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 text-xs font-bold">
                        {isGood ? (
                          <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" />
                        ) : (
                          <XCircle className="w-4 h-4 text-[#B91C1C] shrink-0" />
                        )}
                        <span className={isGood ? 'text-[#166534]' : 'text-[#991B1B]'}>
                          {isGood ? 'Dianjurkan' : 'Sebaiknya Dihindari'}
                        </span>
                      </div>
                      <p className="text-sm font-bold text-[#0F2336] mt-1.5">
                        &ldquo;{item.phrase}&rdquo;
                      </p>
                      <p className="text-xs text-slate-700 mt-1 leading-relaxed">{item.reason}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Batas Kompetensi: Boleh vs Tidak Boleh & Tabel Rujukan */}
            <section className="rounded-2xl bg-white border border-[#CBE2EE] p-5 sm:p-6 space-y-5">
              <div>
                <h3 className="text-lg font-bold text-[#0D2742]">
                  Batas Kompetensi &amp; Menghubungkan ke Layanan yang Tepat (Bagian 10)
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Relawan memberi dukungan awal dan tidak menggantikan peran psikolog, tenaga medis, atau petugas resmi.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] p-4 space-y-2.5">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#166534]">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>BOLEH Dilakukan Relawan</span>
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#0F2336]">
                    {DO_LIST.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#15803D] shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-[#FEF2F2] border border-[#FECACA] p-4 space-y-2.5">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#991B1B]">
                    <XCircle className="w-4 h-4 shrink-0" />
                    <span>TIDAK BOLEH Dilakukan Relawan</span>
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#0F2336]">
                    {DONT_LIST.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <XCircle className="w-3.5 h-3.5 text-[#B91C1C] shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-5 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] p-4 space-y-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#92400E]">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>Kapan Harus Segera Merujuk?</span>
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#78350F] list-disc pl-4">
                    {REFERRAL_CONDITIONS.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                  <p className="text-xs text-[#92400E] pt-2 border-t border-[#FDE68A]">
                    Ikuti arahan resmi BMKG, BPBD, dan petugas berwenang. Jika darurat tanpa petugas di sekitar, hubungi <strong>112</strong>.
                  </p>
                </div>

                <div className="lg:col-span-7 overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm rounded-xl overflow-hidden border border-[#CBE2EE]">
                    <thead>
                      <tr className="bg-[#0D2742] text-white">
                        <th className="py-2.5 px-3 font-semibold">Kebutuhan Penyintas</th>
                        <th className="py-2.5 px-3 font-semibold">Dihubungkan ke</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DCEBF3]">
                      {REFERRAL_ROUTES.map((route) => (
                        <tr key={route.need} className="bg-white hover:bg-[#F4F8FB]">
                          <td className="py-2.5 px-3 font-medium text-[#0F2336]">{route.need}</td>
                          <td className="py-2.5 px-3 text-slate-700">{route.destination}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* TAB 3: TIMER SESI PELATIHAN 10 MENIT & PEDOMAN FASILITATOR */}
        {activeTab === 'timer' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Live 10-Minute Session Timer */}
              <div className="lg:col-span-5 rounded-2xl bg-[#0D2742] text-white p-6 flex flex-col justify-between gap-5">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#A3E635]">
                    Timer Pelatihan Terbuka (1 + 2 + 2 + 3 + 2 Menit)
                  </p>
                  <h2 className="text-lg font-bold">Sesi Pengenalan PFA 10 Menit</h2>
                </div>

                <div className="text-center py-4 rounded-xl bg-white/8 border border-white/15">
                  <p className="text-xs text-slate-300">Sisa Waktu Sesi</p>
                  <p className="text-5xl sm:text-6xl font-mono font-bold tracking-tight tabular-nums mt-1">
                    {formatClock(remainingSeconds)}
                  </p>
                  <p className="text-xs font-mono text-sky-200 tabular-nums mt-2">
                    Berjalan: {formatClock(elapsedSeconds)} / 10:00
                  </p>
                </div>

                {/* Controls */}
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      if (elapsedSeconds >= TOTAL_SESSION_SECONDS) setElapsedSeconds(0);
                      setTimerRunning((r) => !r);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#A3E635] hover:bg-[#bef264] text-[#0D2742] text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    <span>
                      {timerRunning
                        ? 'Jeda Timer'
                        : elapsedSeconds > 0 && elapsedSeconds < TOTAL_SESSION_SECONDS
                        ? 'Lanjutkan'
                        : 'Mulai 10 Menit'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setTimerRunning(false);
                      setElapsedSeconds(0);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Reset</span>
                  </button>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  Jika waktu terlampaui, persingkat tahap pengenalan; jangan memotong waktu simulasi dan umpan balik.
                </p>
              </div>

              {/* Active Stage Prompt & Ucapan Fasilitator */}
              <div className="lg:col-span-7 rounded-2xl bg-white border border-[#CBE2EE] p-5 sm:p-6 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono font-bold text-[#0E7490] tabular-nums">
                      Tahap Aktif {currentStage.step}/5 · {currentStage.timeLabel}
                    </span>
                    <span className="text-xs font-medium text-slate-600">
                      Metode: {currentStage.method}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#0D2742]">
                    {currentStage.step}. {currentStage.title}
                  </h3>

                  <p className="text-sm text-[#0F2336] leading-relaxed">
                    <strong>Yang dilakukan fasilitator:</strong> {currentStage.facilitatorAction}
                  </p>

                  <div className="rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] p-4">
                    <p className="text-xs font-bold text-[#065F46]">
                      Contoh Ucapan Fasilitator (Lampiran B)
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-[#064E3B] mt-1">
                      &ldquo;{currentStage.sampleSpeech}&rdquo;
                    </p>
                  </div>
                </div>

                {/* Clickable 5-Stage Timeline */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-slate-600">
                    Klik salah satu tahap di bawah untuk melompat ke menit tersebut:
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {SESSION_10MIN_STAGES.map((stage) => {
                      const isCurrent = stage.step === currentStage.step;
                      return (
                        <button
                          key={stage.step}
                          type="button"
                          onClick={() => setElapsedSeconds(stage.startSec)}
                          className={`text-left rounded-xl p-2.5 border transition-colors cursor-pointer ${
                            isCurrent
                              ? 'bg-[#0D2742] text-white border-[#0D2742]'
                              : 'bg-[#F4F8FB] text-[#0F2336] border-[#CBE2EE] hover:border-[#0E7490]'
                          }`}
                        >
                          <p
                            className={`text-[11px] font-mono font-bold tabular-nums ${
                              isCurrent ? 'text-[#A3E635]' : 'text-[#0E7490]'
                            }`}
                          >
                            {stage.timeLabel}
                          </p>
                          <p className="text-xs font-bold truncate mt-0.5">
                            {stage.step}. {stage.title}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Rundown Lengkap + Aturan Umpan Balik & Keamanan Psikologis */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-7 rounded-2xl bg-white border border-[#CBE2EE] p-5 overflow-x-auto">
                <h3 className="text-base font-bold text-[#0D2742] mb-3">
                  Susunan Sesi 10 Menit &amp; Perlengkapan (Bagian 07)
                </h3>
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#0D2742] text-white">
                      <th className="py-2 px-3 font-semibold">Waktu</th>
                      <th className="py-2 px-3 font-semibold">Aktivitas</th>
                      <th className="py-2 px-3 font-semibold">Tujuan</th>
                      <th className="py-2 px-3 font-semibold">Perlengkapan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DCEBF3]">
                    {SESSION_10MIN_STAGES.map((s) => (
                      <tr key={s.step} className="hover:bg-[#F4F8FB]">
                        <td className="py-2.5 px-3 font-mono font-bold text-[#0E7490] whitespace-nowrap tabular-nums">
                          {s.timeLabel}
                        </td>
                        <td className="py-2.5 px-3 font-semibold text-[#0F2336]">{s.title}</td>
                        <td className="py-2.5 px-3 text-slate-700">{s.goal}</td>
                        <td className="py-2.5 px-3 text-slate-600">{s.equipment}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="rounded-2xl bg-white border border-[#CBE2EE] p-5 space-y-2.5">
                  <h3 className="text-base font-bold text-[#0D2742]">Cara Memberikan Umpan Balik</h3>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                    {FEEDBACK_RULES.map((rule) => (
                      <li key={rule} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0E7490] shrink-0 mt-0.5" />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-white border border-[#CBE2EE] p-5 space-y-2.5">
                  <h3 className="text-base font-bold text-[#0D2742]">Bahan &amp; Persiapan (Lampiran B)</h3>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 list-disc pl-4">
                    {FACILITATOR_PREP.map((prep) => (
                      <li key={prep}>{prep}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] p-5 space-y-1.5">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#92400E]">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>Menjaga Keamanan Psikologis Peserta</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#78350F] leading-relaxed">
                    {PSYCH_SAFETY_FOR_TRAINERS}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: SDM, KPI & LEMBAR OBSERVER DIGITAL */}
        {activeTab === 'sdm' && (
          <div className="space-y-6">
            {/* Struktur 5 Posisi Relawan & KPI */}
            <section className="rounded-2xl bg-white border border-[#CBE2EE] p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-[#0D2742]">
                    Struktur SDM &amp; KPI Relawan Posko (Bagian 04)
                  </h2>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Pada posko kecil satu orang boleh merangkap, tetapi batas tugas dan target KPI tiap posisi tetap dijaga.
                  </p>
                </div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  <button
                    type="button"
                    onClick={() => setSelectedRoleId('semua')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedRoleId === 'semua'
                        ? 'bg-[#0D2742] text-white'
                        : 'bg-[#F4F8FB] text-[#0F2336] border border-[#CBE2EE] hover:bg-[#E6F2F8]'
                    }`}
                  >
                    Semua Posisi (5)
                  </button>
                  {SDM_ROLES.map((role) => (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => setSelectedRoleId(role.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        selectedRoleId === role.id
                          ? 'bg-[#0D2742] text-white'
                          : 'bg-[#F4F8FB] text-[#0F2336] border border-[#CBE2EE] hover:bg-[#E6F2F8]'
                      }`}
                    >
                      {role.position.replace(' posko relawan', '').replace(' dan supervisor pelatihan', '')}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {visibleRoles.map((role) => (
                  <div
                    key={role.id}
                    className="rounded-xl bg-[#F4F8FB] border border-[#CBE2EE] p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-sm font-bold text-[#0D2742]">
                        <Users className="w-4 h-4 text-[#0E7490] shrink-0" />
                        <span>{role.position}</span>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        <strong>Tugas utama:</strong> {role.mainDuty}
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        <strong>Batas tanggung jawab:</strong> {role.boundary}
                      </p>
                    </div>

                    <div className="pt-2.5 border-t border-[#DCEBF3] space-y-1.5">
                      <p className="text-[11px] font-bold text-[#0E7490]">Target KPI Usulan:</p>
                      {role.kpis.map((kpi) => (
                        <div
                          key={kpi.metric}
                          className="flex items-start justify-between gap-3 text-xs bg-white rounded-lg px-2.5 py-2 border border-[#DCEBF3]"
                        >
                          <span className="text-[#0F2336]">{kpi.metric}</span>
                          <span className="font-mono font-bold text-[#0D2742] whitespace-nowrap shrink-0 tabular-nums">
                            {kpi.target}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Lembar Penilaian Observer Digital (Lampiran C & D) */}
            <section className="rounded-2xl bg-white border border-[#CBE2EE] p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-[#0D2742]">
                    Lembar Penilaian Observer &amp; Kategori Kinerja Digital (Lampiran C &amp; D)
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Centang Ya atau Belum untuk melihat skor otomatis (Baik / Cukup / Kurang). Hasil dipakai untuk belajar, bukan lulus/gagal.
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleCopyObserverSummary}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0E7490] hover:bg-[#0891B2] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedNotice ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedNotice ? 'Ringkasan Disalin' : 'Salin Ringkasan'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleResetObserver}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#F4F8FB] hover:bg-[#E6F2F8] border border-[#CBE2EE] text-[#0D2742] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                </div>
              </div>

              {/* Privacy Warning */}
              <div className="rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] p-3.5 flex items-start gap-2.5 text-xs text-[#1E3A8A]">
                <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-[#1D4ED8]" />
                <span>
                  <strong>Aturan Privasi:</strong> Jangan menuliskan nama lengkap atau data sensitif penyintas. Cukup gunakan peran (misalnya &ldquo;penyintas&rdquo;) saat mencatat.
                </span>
              </div>

              {/* Metadata Inputs (Session-only labels) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <label className="block text-xs font-semibold text-[#0D2742]">
                  Inisial Relawan Latihan
                  <input
                    type="text"
                    value={volunteerLabel}
                    onChange={(e) => setVolunteerLabel(e.target.value)}
                    placeholder="Misal: Relawan A"
                    className="mt-1 w-full px-3 py-2 rounded-lg bg-[#F4F8FB] border border-[#CBE2EE] text-sm font-normal text-[#0F2336] focus:outline-none focus:border-[#0E7490]"
                  />
                </label>
                <label className="block text-xs font-semibold text-[#0D2742]">
                  Pengamat / Fasilitator
                  <input
                    type="text"
                    value={observerLabel}
                    onChange={(e) => setObserverLabel(e.target.value)}
                    placeholder="Misal: Pengamat 1"
                    className="mt-1 w-full px-3 py-2 rounded-lg bg-[#F4F8FB] border border-[#CBE2EE] text-sm font-normal text-[#0F2336] focus:outline-none focus:border-[#0E7490]"
                  />
                </label>
                <label className="block text-xs font-semibold text-[#0D2742]">
                  Kelompok / Tanggal
                  <input
                    type="text"
                    value={groupLabel}
                    onChange={(e) => setGroupLabel(e.target.value)}
                    placeholder="Misal: Kelompok 7"
                    className="mt-1 w-full px-3 py-2 rounded-lg bg-[#F4F8FB] border border-[#CBE2EE] text-sm font-normal text-[#0F2336] focus:outline-none focus:border-[#0E7490]"
                  />
                </label>
              </div>

              {/* Live Score Summary Bar */}
              <div
                className={`rounded-xl p-4 border flex flex-wrap items-center justify-between gap-4 ${
                  performanceAssessment.tone === 'success'
                    ? 'bg-[#F0FDF4] border-[#BBF7D0] text-[#14532D]'
                    : performanceAssessment.tone === 'warning'
                    ? 'bg-[#FFFBEB] border-[#FDE68A] text-[#78350F]'
                    : performanceAssessment.tone === 'danger'
                    ? 'bg-[#FEF2F2] border-[#FECACA] text-[#7F1D1D]'
                    : 'bg-[#F4F8FB] border-[#CBE2EE] text-[#0D2742]'
                }`}
              >
                <div className="space-y-0.5">
                  <p className="text-xs font-semibold">
                    Skor Observer:{' '}
                    <span className="font-mono font-bold tabular-nums">{yaCount} / 8 Ya</span>{' '}
                    <span aria-hidden="true">·</span> Kategori:{' '}
                    <strong>{performanceAssessment.label}</strong>
                  </p>
                  <p className="text-xs opacity-90">{performanceAssessment.guidance}</p>
                </div>

                <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={severeViolation}
                    onChange={(e) => setSevereViolation(e.target.checked)}
                    className="w-4 h-4 accent-[#B91C1C]"
                  />
                  <span>Terdapat pelanggaran berat (otomatis Kurang)</span>
                </label>
              </div>

              {/* 8 Indicators Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#0D2742] text-white">
                      <th className="py-2.5 px-3 font-semibold w-10">No</th>
                      <th className="py-2.5 px-3 font-semibold">Indikator Keterampilan PFA</th>
                      <th className="py-2.5 px-3 font-semibold text-center w-36">Penilaian</th>
                      <th className="py-2.5 px-3 font-semibold">Catatan Singkat</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DCEBF3]">
                    {OBSERVER_INDICATORS.map((ind) => {
                      const ans = observerAnswers[ind.no];
                      return (
                        <tr key={ind.no} className="hover:bg-[#F4F8FB]">
                          <td className="py-2.5 px-3 font-mono font-bold text-[#0E7490] tabular-nums">
                            {ind.no}
                          </td>
                          <td className="py-2.5 px-3 font-medium text-[#0F2336]">{ind.text}</td>
                          <td className="py-2.5 px-3">
                            <div className="flex items-center justify-center gap-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  setObserverAnswers((prev) => ({ ...prev, [ind.no]: 'ya' }))
                                }
                                className={`px-3 py-1 rounded-md text-xs font-bold border transition-colors cursor-pointer ${
                                  ans === 'ya'
                                    ? 'bg-[#15803D] text-white border-[#15803D]'
                                    : 'bg-white text-slate-700 border-[#CBE2EE] hover:border-[#15803D]'
                                }`}
                              >
                                Ya
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setObserverAnswers((prev) => ({ ...prev, [ind.no]: 'belum' }))
                                }
                                className={`px-2.5 py-1 rounded-md text-xs font-bold border transition-colors cursor-pointer ${
                                  ans === 'belum'
                                    ? 'bg-[#B45309] text-white border-[#B45309]'
                                    : 'bg-white text-slate-700 border-[#CBE2EE] hover:border-[#B45309]'
                                }`}
                              >
                                Belum
                              </button>
                            </div>
                          </td>
                          <td className="py-2.5 px-3">
                            <input
                              type="text"
                              value={observerNotes[ind.no] ?? ''}
                              onChange={(e) =>
                                setObserverNotes((prev) => ({ ...prev, [ind.no]: e.target.value }))
                              }
                              placeholder="Perilaku teramati..."
                              aria-label={`Catatan indikator ${ind.no}`}
                              className="w-full px-2.5 py-1.5 rounded-md bg-[#F4F8FB] border border-[#DCEBF3] text-xs text-[#0F2336] focus:outline-none focus:border-[#0E7490]"
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Feedback Notes & 5 Reflection Questions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <label className="block text-xs font-semibold text-[#0D2742]">
                  Satu hal yang sudah baik
                  <input
                    type="text"
                    value={goodFeedback}
                    onChange={(e) => setGoodFeedback(e.target.value)}
                    placeholder="Contoh: Meminta persetujuan dengan nada tenang"
                    className="mt-1 w-full px-3 py-2 rounded-lg bg-[#F4F8FB] border border-[#CBE2EE] text-sm font-normal text-[#0F2336]"
                  />
                </label>
                <label className="block text-xs font-semibold text-[#0D2742]">
                  Satu hal yang perlu diperbaiki
                  <input
                    type="text"
                    value={improveFeedback}
                    onChange={(e) => setImproveFeedback(e.target.value)}
                    placeholder="Contoh: Pastikan jujur belum tahu kapan info keluar"
                    className="mt-1 w-full px-3 py-2 rounded-lg bg-[#F4F8FB] border border-[#CBE2EE] text-sm font-normal text-[#0F2336]"
                  />
                </label>
              </div>

              <div className="pt-2 border-t border-[#DCEBF3] space-y-3">
                <h4 className="text-sm font-bold text-[#0D2742]">
                  5 Pertanyaan Refleksi Diri (Bagian 11)
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {REFLECTION_QUESTIONS.map((q, idx) => (
                    <label key={q} className="block text-xs font-medium text-[#0F2336]">
                      <span className="font-mono font-bold text-[#0E7490] mr-1 tabular-nums">
                        {idx + 1}.
                      </span>
                      {q}
                      <input
                        type="text"
                        value={reflectionNotes[idx] ?? ''}
                        onChange={(e) =>
                          setReflectionNotes((prev) => ({ ...prev, [idx]: e.target.value }))
                        }
                        placeholder="Tulis refleksi singkat..."
                        className="mt-1 w-full px-3 py-1.5 rounded-lg bg-[#F4F8FB] border border-[#DCEBF3] text-xs text-[#0F2336]"
                      />
                    </label>
                  ))}
                </div>
              </div>
            </section>

            {/* Sistem Pelatihan 3 Tahap & Kategori Kinerja Reference */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-7 rounded-2xl bg-white border border-[#CBE2EE] p-5 overflow-x-auto">
                <h3 className="text-base font-bold text-[#0D2742] mb-3">
                  Sistem Pelatihan Relawan: Online &amp; Offline (3 Tahap)
                </h3>
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#0D2742] text-white">
                      <th className="py-2 px-3 font-semibold">Tahap</th>
                      <th className="py-2 px-3 font-semibold">Online</th>
                      <th className="py-2 px-3 font-semibold">Offline</th>
                      <th className="py-2 px-3 font-semibold">Evaluasi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DCEBF3]">
                    {TRAINING_SYSTEM_STAGES.map((st) => (
                      <tr key={st.stage}>
                        <td className="py-2.5 px-3 font-bold text-[#0D2742] whitespace-nowrap">
                          {st.stage}
                        </td>
                        <td className="py-2.5 px-3 text-slate-700">{st.online}</td>
                        <td className="py-2.5 px-3 text-slate-700">{st.offline}</td>
                        <td className="py-2.5 px-3 text-slate-600">{st.evaluation}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-white border border-[#CBE2EE] p-5 space-y-3">
                <h3 className="text-base font-bold text-[#0D2742]">
                  Acuan Kategori Kinerja (Baik / Cukup / Kurang)
                </h3>
                <div className="space-y-2.5">
                  {PERFORMANCE_CATEGORIES.map((cat) => (
                    <div
                      key={cat.category}
                      className="rounded-xl bg-[#F4F8FB] border border-[#DCEBF3] p-3 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <strong className="text-sm text-[#0D2742]">{cat.category}</strong>
                        <span className="font-mono font-semibold text-[#0E7490] tabular-nums">
                          {cat.scoreRange}
                        </span>
                      </div>
                      <p className="text-slate-700">{cat.behavior}</p>
                      <p className="font-semibold text-[#0D2742]">Tindak lanjut: {cat.followUp}</p>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl bg-[#FFFBEB] border border-[#FDE68A] p-3 text-xs text-[#78350F]">
                  <strong>Pelanggaran berat:</strong> {SEVERE_VIOLATION_RULE}
                </div>
              </div>
            </div>

            {/* Lampiran D: Formulir KPI dan Penilaian Kinerja Relawan */}
            <section className="rounded-2xl bg-white border border-[#CBE2EE] p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#0D2742]">
                    Formulir KPI &amp; Penilaian Kinerja Relawan (Lampiran D)
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Catat capaian dan status tiap KPI setelah sesi simulasi atau shift posko.
                  </p>
                </div>
                <span className="text-xs font-mono font-semibold text-[#0E7490] tabular-nums">
                  Kategori Akhir: {performanceAssessment.label}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#0D2742] text-white">
                      <th className="py-2.5 px-3 font-semibold">KPI</th>
                      <th className="py-2.5 px-3 font-semibold">Target</th>
                      <th className="py-2.5 px-3 font-semibold">Capaian</th>
                      <th className="py-2.5 px-3 font-semibold">Baik / Cukup / Kurang</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DCEBF3]">
                    {KPI_FORM_ROWS.map((row) => (
                      <tr key={row.id} className="hover:bg-[#F4F8FB]">
                        <td className="py-2.5 px-3 font-medium text-[#0F2336]">{row.label}</td>
                        <td className="py-2.5 px-3 font-mono font-semibold text-[#0D2742] whitespace-nowrap tabular-nums">
                          {row.target}
                        </td>
                        <td className="py-2.5 px-3">
                          <input
                            type="text"
                            value={kpiCapaian[row.id] ?? ''}
                            onChange={(e) =>
                              setKpiCapaian((prev) => ({ ...prev, [row.id]: e.target.value }))
                            }
                            placeholder="Isi capaian..."
                            aria-label={`Capaian ${row.label}`}
                            className="w-full px-2.5 py-1.5 rounded-md bg-[#F4F8FB] border border-[#DCEBF3] text-xs text-[#0F2336] focus:outline-none focus:border-[#0E7490]"
                          />
                        </td>
                        <td className="py-2.5 px-3">
                          <div className="flex items-center gap-1">
                            {(['Baik', 'Cukup', 'Kurang'] as const).map((tier) => (
                              <button
                                key={tier}
                                type="button"
                                onClick={() =>
                                  setKpiRatings((prev) => ({ ...prev, [row.id]: tier }))
                                }
                                className={`px-2.5 py-1 rounded text-xs font-semibold border transition-colors cursor-pointer ${
                                  kpiRatings[row.id] === tier
                                    ? tier === 'Baik'
                                      ? 'bg-[#15803D] text-white border-[#15803D]'
                                      : tier === 'Cukup'
                                      ? 'bg-[#B45309] text-white border-[#B45309]'
                                      : 'bg-[#B91C1C] text-white border-[#B91C1C]'
                                    : 'bg-white text-slate-700 border-[#CBE2EE] hover:border-[#0E7490]'
                                }`}
                              >
                                {tier}
                              </button>
                            ))}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <label className="block text-xs font-semibold text-[#0D2742]">
                Tindak Lanjut Penilaian Kinerja
                <input
                  type="text"
                  value={kpiFollowUp}
                  onChange={(e) => setKpiFollowUp(e.target.value)}
                  placeholder="Contoh: Siap bertugas / Latihan ulang pada indikator persetujuan dan rujukan"
                  className="mt-1 w-full px-3 py-2 rounded-lg bg-[#F4F8FB] border border-[#CBE2EE] text-sm font-normal text-[#0F2336]"
                />
              </label>
            </section>
          </div>
        )}

        {/* TAB 5: SOP SAAT LISTRIK PADAM (LAMPIRAN E) */}
        {activeTab === 'listrik' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* 9-Step Interactive Blackout Checklist */}
              <div className="lg:col-span-8 rounded-2xl bg-white border border-[#CBE2EE] p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[#0E7490]">
                      Bagian 04.E &amp; Lampiran E (Hal. 11–12, 35)
                    </p>
                    <h2 className="text-lg sm:text-xl font-bold text-[#0D2742]">
                      Prosedur Kerja Saat Listrik Padam &amp; Komunikasi Terganggu
                    </h2>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-[#0D2742] tabular-nums">
                      {checkedStepsCount} / {BLACKOUT_STEPS.length} langkah
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setCheckedSteps({});
                        setCheckedGear({});
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#F4F8FB] hover:bg-[#E6F2F8] border border-[#CBE2EE] text-xs font-semibold text-[#0D2742] cursor-pointer"
                    >
                      Reset Checklist
                    </button>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {BLACKOUT_STEPS.map((step, index) => {
                    const isChecked = !!checkedSteps[step.id];
                    return (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() =>
                          setCheckedSteps((prev) => ({ ...prev, [step.id]: !prev[step.id] }))
                        }
                        className={`w-full text-left rounded-xl p-3.5 border transition-colors flex items-start gap-3 cursor-pointer ${
                          isChecked
                            ? 'bg-[#F0FDF4] border-[#86EFAC]'
                            : 'bg-[#F4F8FB] border-[#DCEBF3] hover:border-[#0E7490]'
                        }`}
                      >
                        <div
                          className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                            isChecked
                              ? 'bg-[#15803D] border-[#15803D] text-white'
                              : 'bg-white border-slate-300'
                          }`}
                        >
                          {isChecked && <Check className="w-3.5 h-3.5" />}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-bold text-[#0D2742]">
                            <span className="font-mono text-[#0E7490] mr-1.5 tabular-nums">
                              0{index + 1}.
                            </span>
                            {step.title}
                          </p>
                          <p className="text-xs sm:text-sm text-slate-700 mt-0.5 leading-relaxed">
                            {step.detail}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Minimal Gear & Official Sources Reminder */}
              <div className="lg:col-span-4 space-y-4">
                <div className="rounded-2xl bg-white border border-[#CBE2EE] p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-base font-bold text-[#0D2742]">
                      <Flashlight className="w-4 h-4 text-[#0E7490]" />
                      <span>Perlengkapan Minimal</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-[#0E7490] tabular-nums">
                      {checkedGearCount} / {MINIMAL_GEAR.length}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Centang perlengkapan yang wajib dibawa di posko sebelum bertugas:
                  </p>
                  <div className="space-y-2">
                    {MINIMAL_GEAR.map((gear) => {
                      const on = !!checkedGear[gear];
                      return (
                        <button
                          key={gear}
                          type="button"
                          onClick={() =>
                            setCheckedGear((prev) => ({ ...prev, [gear]: !prev[gear] }))
                          }
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold flex items-center gap-2.5 transition-colors cursor-pointer ${
                            on
                              ? 'bg-[#ECFDF5] border-[#6EE7B7] text-[#065F46]'
                              : 'bg-[#F4F8FB] border-[#DCEBF3] text-[#0F2336] hover:border-[#0E7490]'
                          }`}
                        >
                          <span
                            className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 ${
                              on
                                ? 'bg-[#059669] border-[#059669] text-white'
                                : 'bg-white border-slate-300'
                            }`}
                          >
                            {on && <Check className="w-3 h-3" />}
                          </span>
                          <span>{gear}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] p-5 space-y-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#92400E]">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>Tetap Ikuti Sumber Resmi</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#78350F] leading-relaxed">
                    Meski sinyal terbatas, evakuasi dan informasi gempa susulan harus mengikuti arahan <strong>BMKG</strong>, <strong>BPBD</strong>, dan petugas berwenang. Jangan menyebarkan kabar yang belum jelas.
                  </p>
                </div>

                <div className="rounded-2xl bg-[#0D2742] text-white p-5 space-y-2">
                  <p className="text-xs font-semibold text-[#A3E635]">Pesan Penutup Buku Saku</p>
                  <p className="text-sm leading-relaxed italic">
                    &ldquo;{TANGGAP_RASA_META.closingQuote}&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB: BUKU SAKU VISUAL READER (35 HALAMAN) */}
        {activeTab === 'pdf' && (() => {
          const currentPageItem = HANDBOOK_PAGES[pdfPage - 1] ?? HANDBOOK_PAGES[0];
          const pairedRightPage =
            bookViewMode === 'spread' && pdfPage < HANDBOOK_TOTAL_PAGES
              ? HANDBOOK_PAGES[pdfPage]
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
              setPdfPage((p) => Math.min(HANDBOOK_TOTAL_PAGES, p + 2));
            } else {
              setPdfPage((p) => Math.min(HANDBOOK_TOTAL_PAGES, p + 1));
            }
          };

          return (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Daftar Isi Sidebar */}
              <div className="lg:col-span-4 rounded-2xl bg-white border border-[#CBE2EE] p-4 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#0D2742]">
                      <BookOpen className="w-4 h-4 text-[#0E7490]" />
                      <span>Daftar Isi Buku Saku</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-[#0E7490] tabular-nums">
                      Hal. {pdfPage} / {HANDBOOK_TOTAL_PAGES}
                    </span>
                  </div>

                  <div className="max-h-[440px] overflow-y-auto space-y-1 pr-1">
                    {HANDBOOK_TOC.map((ch) => {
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
                              ? 'bg-[#0D2742] text-white font-semibold'
                              : 'bg-[#F4F8FB] hover:bg-[#E6F2F8] text-[#0F2336]'
                          }`}
                        >
                          <span className="truncate">
                            <span
                              className={`font-mono mr-1.5 tabular-nums ${
                                isCurrent ? 'text-[#A3E635]' : 'text-[#0E7490]'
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

                <div className="pt-3 border-t border-[#DCEBF3] space-y-2">
                  <p className="text-xs font-bold text-[#0D2742]">Daftar Pustaka Utama:</p>
                  <ul className="space-y-1.5 text-[11px] text-slate-600 break-words">
                    {HANDBOOK_REFERENCES.map((ref) => (
                      <li key={ref}>{ref}</li>
                    ))}
                  </ul>
                  <p className="text-[11px] text-slate-500 pt-1 italic">
                    {HANDBOOK_TRAINING_NOTE}
                  </p>
                </div>
              </div>

              {/* Visual Buku Saku Pages Area */}
              <div className="lg:col-span-8 rounded-2xl bg-white border border-[#CBE2EE] overflow-hidden flex flex-col shadow-sm">
                {/* Reader Toolbar */}
                <div className="px-4 py-3 bg-[#0D2742] text-white flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <FileText className="w-4 h-4 text-[#A3E635] shrink-0" />
                    <span className="text-xs sm:text-sm font-bold truncate">
                      Hal. {pdfPage}: {currentPageItem.sectionTitle}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 flex-wrap">
                    <div className="flex items-center gap-1 p-0.5 bg-white/10 rounded-lg">
                      {(
                        [
                          { id: 'single', label: '1 Halaman' },
                          { id: 'spread', label: '2 Halaman' },
                          { id: 'grid', label: 'Semua (35)' },
                        ] as const
                      ).map((mode) => (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => setBookViewMode(mode.id)}
                          className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            bookViewMode === mode.id
                              ? 'bg-white text-[#0D2742]'
                              : 'text-slate-200 hover:text-white'
                          }`}
                        >
                          {mode.label}
                        </button>
                      ))}
                    </div>

                    <a
                      href={TANGGAP_RASA_META.pdfPath}
                      download="TANGGAP_RASA_Buku_Saku_A5.pdf"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#A3E635] hover:bg-[#bef264] text-[#0D2742] text-xs font-bold transition-colors whitespace-nowrap shrink-0"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Unduh PDF</span>
                    </a>
                  </div>
                </div>

                {/* Page Canvas */}
                {bookViewMode === 'grid' ? (
                  <div className="p-4 bg-[#E7EFF5] max-h-[680px] overflow-y-auto">
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                      {HANDBOOK_PAGES.map((item) => {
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
                            <p className="mt-1.5 text-[11px] font-mono font-bold text-[#0D2742] tabular-nums">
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
                  <div className="p-4 sm:p-5 bg-[#E7EFF5] flex flex-col items-center gap-4">
                    <div
                      className={`w-full grid gap-4 items-start justify-center ${
                        pairedRightPage ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 max-w-lg'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setZoomedPage(currentPageItem.page)}
                        aria-label={`Perbesar Halaman ${currentPageItem.page}`}
                        className="group relative w-full rounded-xl bg-white p-2 border border-[#CBE2EE] shadow-md hover:border-[#0E7490] transition-all cursor-zoom-in"
                      >
                        <img
                          src={currentPageItem.src}
                          alt={`Buku Saku Tanggap Rasa Halaman ${currentPageItem.page}`}
                          referrerPolicy="no-referrer"
                          className="w-full h-auto rounded-lg object-contain bg-white"
                        />
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#0D2742]/90 text-white text-xs font-semibold shadow-sm">
                          <ZoomIn className="w-3.5 h-3.5" />
                          <span>Perbesar</span>
                        </span>
                      </button>

                      {pairedRightPage && (
                        <button
                          type="button"
                          onClick={() => setZoomedPage(pairedRightPage.page)}
                          aria-label={`Perbesar Halaman ${pairedRightPage.page}`}
                          className="group relative w-full rounded-xl bg-white p-2 border border-[#CBE2EE] shadow-md hover:border-[#0E7490] transition-all cursor-zoom-in"
                        >
                          <img
                            src={pairedRightPage.src}
                            alt={`Buku Saku Tanggap Rasa Halaman ${pairedRightPage.page}`}
                            referrerPolicy="no-referrer"
                            className="w-full h-auto rounded-lg object-contain bg-white"
                          />
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#0D2742]/90 text-white text-xs font-semibold shadow-sm">
                            <ZoomIn className="w-3.5 h-3.5" />
                            <span>Perbesar</span>
                          </span>
                        </button>
                      )}
                    </div>

                    {/* Page Flip Controls */}
                    <div className="w-full flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#CBE2EE]">
                      <button
                        type="button"
                        disabled={pdfPage <= 1}
                        onClick={handlePrevPage}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-[#CBE2EE] text-[#0D2742] text-xs font-bold hover:border-[#0E7490] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Halaman Sebelumnya</span>
                      </button>

                      <div className="flex items-center gap-2 text-xs text-[#0D2742]">
                        <label htmlFor="m07-page-select" className="font-semibold">
                          Lompat ke halaman:
                        </label>
                        <select
                          id="m07-page-select"
                          value={pdfPage}
                          onChange={(e) => setPdfPage(Number(e.target.value))}
                          className="px-2.5 py-1.5 rounded-lg bg-white border border-[#CBE2EE] font-mono font-bold text-[#0D2742] tabular-nums cursor-pointer"
                        >
                          {HANDBOOK_PAGES.map((p) => (
                            <option key={p.page} value={p.page}>
                              {p.page} / {HANDBOOK_TOTAL_PAGES}
                            </option>
                          ))}
                        </select>

                        <button
                          type="button"
                          onClick={() => setZoomedPage(pdfPage)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0E7490] hover:bg-[#0891B2] text-white font-semibold cursor-pointer"
                        >
                          <ZoomIn className="w-3.5 h-3.5" />
                          <span>Layar Penuh</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        disabled={
                          pairedRightPage
                            ? pairedRightPage.page >= HANDBOOK_TOTAL_PAGES
                            : pdfPage >= HANDBOOK_TOTAL_PAGES
                        }
                        onClick={handleNextPage}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0D2742] hover:bg-[#173B61] text-white text-xs font-bold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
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

      {/* Fullscreen Zoom Modal for Buku Saku Pages */}
      {zoomedPage !== null && (() => {
        const zoomedItem = HANDBOOK_PAGES[zoomedPage - 1] ?? HANDBOOK_PAGES[0];
        return (
          <div
            className="fixed inset-0 z-50 bg-[#050F1C]/92 backdrop-blur-xs flex flex-col items-center justify-center p-4 gap-3"
            role="dialog"
            aria-modal="true"
            aria-label={`Halaman ${zoomedItem.page} Buku Saku Tanggap Rasa`}
            onClick={() => setZoomedPage(null)}
          >
            <div
              className="w-full max-w-4xl flex items-center justify-between gap-3 text-white"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#A3E635]">
                  Halaman {zoomedItem.page} / {HANDBOOK_TOTAL_PAGES}
                </p>
                <h2 className="text-sm sm:text-base font-bold truncate">
                  {zoomedItem.sectionTitle}
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={TANGGAP_RASA_META.pdfPath}
                  download="TANGGAP_RASA_Buku_Saku_A5.pdf"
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
                  className="absolute left-2 sm:-left-12 z-10 w-10 h-10 rounded-full bg-[#0D2742]/90 hover:bg-[#0E7490] text-white border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              <img
                src={zoomedItem.src}
                alt={`Buku Saku Tanggap Rasa Halaman ${zoomedItem.page}`}
                referrerPolicy="no-referrer"
                className="max-w-[92vw] max-h-[80vh] rounded-xl bg-white object-contain shadow-2xl"
              />

              {zoomedPage < HANDBOOK_TOTAL_PAGES && (
                <button
                  type="button"
                  onClick={() => setZoomedPage(zoomedPage + 1)}
                  aria-label="Halaman berikutnya"
                  className="absolute right-2 sm:-right-12 z-10 w-10 h-10 rounded-full bg-[#0D2742]/90 hover:bg-[#0E7490] text-white border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>

            <p className="text-xs text-slate-300 tabular-nums">
              Gunakan panah kiri/kanan atau klik area gelap untuk menutup · Hal. {zoomedItem.page} / {HANDBOOK_TOTAL_PAGES}
            </p>
          </div>
        );
      })()}
    </div>
  );
}
