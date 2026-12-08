import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  RotateCcw,
  ShieldCheck,
  Star,
} from 'lucide-react';
import type { MissionItem } from '../data/missions';
import {
  AGE_AUDIENCES,
  GROUNDING_54321,
  PRACTICE_STEPS,
  PRACTITIONER_DO_DONT,
  PRACTITIONER_PRINCIPLES,
  SELF_CARE_CHECKLIST,
  type AgeAudienceKey,
} from '../data/mission02Data';

interface Mission02PanduanViewProps {
  mission: MissionItem;
  onBackHome: () => void;
  isFavorite: boolean;
  onToggleFavorite: (missionId: string) => void;
  onOpenReferralGuide?: () => void;
}

const SELFCARE_STORAGE_KEY = 'quakely_m02_selfcare_v1';

const SCRIPT_SITUATIONS: {
  id: string;
  label: string;
  opening: string;
  comfort: string;
  nextStep: string;
}[] = [
  {
    id: 'tiba',
    label: 'Baru Tiba di Posko',
    opening: 'Selamat datang, nama saya relawan pendamping posko. Tempat ini aman untuk beristirahat sejenak.',
    comfort: 'Tidak perlu terburu-buru bercerita. Ambil waktu untuk duduk nyaman dan minum air dulu.',
    nextStep: 'Apakah ada kebutuhan paling mendesak sekarang, seperti air minum, selimut, atau mencari keluarga?',
  },
  {
    id: 'gemetar',
    label: 'Menangis / Gemetar Hebat',
    opening: 'Saya ada di sebelah Bapak/Ibu sekarang. Anda tidak sendirian di sini.',
    comfort: 'Menangis atau gemetar setelah guncangan adalah reaksi wajar tubuh setelah kaget.',
    nextStep: 'Mari kita tarik napas pelan bersama, lalu sebutkan 3 benda berwarna netral yang terlihat di sekitar kita.',
  },
  {
    id: 'anak',
    label: 'Anak Ketakutan / Menempel',
    opening: 'Halo Adik, Kakak duduk sejajar ya supaya kita bisa ngobrol pelan dan aman.',
    comfort: 'Kakak temani di tenda terbuka ini, kamu aman sekarang dan boleh pegang benda hangat atau menggambar.',
    nextStep: 'Mau pilih minum air hangat dulu, atau kita cek sama-sama ke Posko Ramah Anak?',
  },
  {
    id: 'rujuk',
    label: 'Perlu Rujukan Medis / Psikolog',
    opening: 'Terima kasih sudah berbagi cerita sejauh yang nyaman bagi Anda.',
    comfort: 'Untuk keluhan fisik atau rasa cemas yang berat ini, ada petugas kesehatan yang lebih ahli membantu.',
    nextStep: 'Apakah Bapak/Ibu bersedia bila saya temani menuju layanan kesehatan atau konsultasi SEJIWA 119 ext. 8?',
  },
];

export const Mission02PanduanView: React.FC<Mission02PanduanViewProps> = ({
  mission,
  onBackHome,
  isFavorite,
  onToggleFavorite,
  onOpenReferralGuide,
}) => {
  const [comfortText, setComfortText] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [activeAgeKey, setActiveAgeKey] = useState<AgeAudienceKey>('anak');
  const [activeScriptId, setActiveScriptId] = useState<string>(SCRIPT_SITUATIONS[0].id);
  const [groundingIndex, setGroundingIndex] = useState(0);
  const [checkedSelfCare, setCheckedSelfCare] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(SELFCARE_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(SELFCARE_STORAGE_KEY, JSON.stringify(checkedSelfCare));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedSelfCare]);

  const activeScript = useMemo(
    () => SCRIPT_SITUATIONS.find((s) => s.id === activeScriptId) ?? SCRIPT_SITUATIONS[0],
    [activeScriptId]
  );

  const activeStep = PRACTICE_STEPS[activeStepIndex] ?? PRACTICE_STEPS[0];

  const activeAgeGuide = useMemo(
    () => AGE_AUDIENCES.find((item) => item.key === activeAgeKey) ?? AGE_AUDIENCES[0],
    [activeAgeKey]
  );

  const handleCopy = async (key: string, text: string) => {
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
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  const toggleSelfCare = (id: string) => {
    setCheckedSelfCare((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const proseSizeClass = comfortText ? 'text-base sm:text-[17px]' : 'text-sm sm:text-[15px]';

  return (
    <article className="rounded-3xl bg-[#FBF9F5] text-[#14263D] border border-[#E5DFD3] shadow-xl overflow-hidden">
      {/* Clean Single-Row Editorial Navigation Bar */}
      <div className="bg-[#FFFFFF] border-b border-[#E5DFD3] px-5 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F4F0E8] hover:bg-[#EAE4D7] text-[#14263D] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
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
            href={mission.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D4CEC0] bg-white hover:bg-[#F7F5EF] text-[#14263D] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <span>Portal Asli Misi 02</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Main Editorial Reading Canvas */}
      <div className="max-w-5xl mx-auto px-5 sm:px-10 py-8 sm:py-12 space-y-12">
        {/* Masthead */}
        <header className="pb-8 border-b border-[#E5DFD3]">
          <p className="text-xs font-semibold tracking-wider text-[#0E7490]">
            Buku Pegangan Lapangan · Kelompok 2
          </p>
          <h1 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-[#14263D] leading-tight text-balance max-w-3xl">
            Panduan Praktisi Dukungan Psikologis Awal
          </h1>
          <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-[#3D4B5C] max-w-[66ch]">
            Disusun ringkas dan runtut agar mudah dibaca oleh relawan, konselor, guru, maupun
            pendamping keluarga saat bertugas di posko pascagempa. Fokus utamanya sederhana:
            menghadirkan rasa aman, mendengar tanpa memaksa, dan menghubungkan warga pada bantuan
            nyata.
          </p>

          {/* Clean Chapter Anchor Strip */}
          <nav
            aria-label="Daftar Bab Panduan Praktisi"
            className="mt-6 flex flex-wrap items-center gap-2 pt-1"
          >
            <a
              href="#bab-prinsip"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#DFD9CC] hover:border-[#0E7490] text-xs font-semibold text-[#14263D] transition-colors whitespace-nowrap shrink-0"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#0E7490]" />
              <span>1. Prinsip &amp; Ucap–Hindari</span>
            </a>
            <a
              href="#bab-langkah"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#DFD9CC] hover:border-[#0E7490] text-xs font-semibold text-[#14263D] transition-colors whitespace-nowrap shrink-0"
            >
              <span>2. Alur 5 Langkah</span>
            </a>
            <a
              href="#bab-usia"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#DFD9CC] hover:border-[#0E7490] text-xs font-semibold text-[#14263D] transition-colors whitespace-nowrap shrink-0"
            >
              <span>3. Panduan Lintas Usia</span>
            </a>
            <a
              href="#bab-grounding"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#DFD9CC] hover:border-[#0E7490] text-xs font-semibold text-[#14263D] transition-colors whitespace-nowrap shrink-0"
            >
              <span>4. Teknik Tenang &amp; Cek Diri</span>
            </a>
          </nav>
        </header>

        {/* BAB 01: Prinsip Dasar & Panduan Ucap-Hindari */}
        <section id="bab-prinsip" className="scroll-mt-20 space-y-8">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold tracking-wider text-[#0E7490]">
              Bab 01 · Sikap Dasar Praktisi
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-[#14263D]">
              Empat Pegangan Utama Sebelum Mendampingi
            </h2>
            <p className={`${proseSizeClass} text-[#475569] leading-relaxed max-w-[66ch]`}>
              Praktisi lapangan tidak dituntut menyelesaikan seluruh masalah penyintas dalam satu
              percakapan. Tugas terpenting adalah menjaga ketenangan dan menghormati batas nyaman
              warga.
            </p>
          </div>

          {/* 4 Prinsip in Clean Reading Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PRACTITIONER_PRINCIPLES.map((item) => (
              <div
                key={item.num}
                className="bg-white rounded-2xl border border-[#E5DFD3] p-5 sm:p-6 space-y-2"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="text-sm font-bold text-[#0E7490] tabular-nums">{item.num}.</span>
                  <h3 className="text-base font-bold text-[#14263D]">{item.title}</h3>
                </div>
                <p className={`${proseSizeClass} text-[#475569] leading-relaxed`}>{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Comparison Table: Ucapkan vs Hindari */}
          <div className="space-y-3">
            <h3 className="text-base sm:text-lg font-bold text-[#14263D]">
              Contoh Kalimat di Lapangan: Yang Sebaiknya Diucapkan vs Dihindari
            </h3>

            <div className="bg-white rounded-2xl border border-[#E5DFD3] divide-y divide-[#ECE7DC] overflow-hidden">
              {PRACTITIONER_DO_DONT.map((row) => (
                <div key={row.id} className="p-5 sm:p-6 space-y-4">
                  <p className="text-xs font-bold tracking-wide text-[#5B6778]">{row.topic}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-xl bg-[#F5FAFB] border border-[#CBE7EE] p-4 space-y-2">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[#0E7490]">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>Lakukan &amp; Ucapkan</span>
                      </div>
                      <p className={`${proseSizeClass} font-medium text-[#14263D] leading-relaxed`}>
                        {row.doAction}
                      </p>
                      <p className="text-xs sm:text-sm italic text-[#334155] leading-relaxed pt-1 border-t border-[#DCEFF4]">
                        {row.doExample}
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#FDF7F5] border border-[#F2D9D0] p-4 space-y-2">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[#9A3412]">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>Sebaiknya Dihindari</span>
                      </div>
                      <p className={`${proseSizeClass} font-medium text-[#3F231A] leading-relaxed`}>
                        {row.dontAction}
                      </p>
                      <p className="text-xs sm:text-sm italic text-[#6B4235] leading-relaxed pt-1 border-t border-[#F4DFD8]">
                        {row.dontExample}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BAB 02: Alur Pendampingan 5 Langkah */}
        <section
          id="bab-langkah"
          className="scroll-mt-20 pt-8 border-t border-[#E5DFD3] space-y-6"
        >
          <div className="space-y-1.5">
            <p className="text-xs font-semibold tracking-wider text-[#0E7490]">
              Bab 02 · Urutan Pertemuan
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-[#14263D]">
              Alur Pendampingan 5 Langkah dari Awal hingga Penutup
            </h2>
            <p className={`${proseSizeClass} text-[#475569] leading-relaxed max-w-[66ch]`}>
              Pilih salah satu tahap untuk membaca tujuan, langkah nyata di lapangan, serta contoh
              kalimat pembuka yang bisa langsung digunakan.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Step Selector */}
            <div
              role="tablist"
              aria-label="Tahap pendampingan lapangan"
              className="lg:col-span-4 bg-white rounded-2xl border border-[#E5DFD3] divide-y divide-[#ECE7DC] overflow-hidden"
            >
              {PRACTICE_STEPS.map((item, idx) => {
                const isActive = idx === activeStepIndex;
                return (
                  <button
                    key={item.step}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStepIndex(idx)}
                    className={`w-full text-left px-4 py-3.5 transition-colors cursor-pointer flex items-start gap-3 ${
                      isActive
                        ? 'bg-[#EFF8FA] text-[#14263D]'
                        : 'bg-white hover:bg-[#FAF8F3] text-[#334155]'
                    }`}
                  >
                    <span
                      className={`text-xs font-bold tabular-nums mt-0.5 shrink-0 ${
                        isActive ? 'text-[#0E7490]' : 'text-[#7C8798]'
                      }`}
                    >
                      {item.step}
                    </span>
                    <span
                      className={`text-sm leading-snug ${
                        isActive ? 'font-bold text-[#14263D]' : 'font-medium'
                      }`}
                    >
                      {item.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Folio Step Detail */}
            <div className="lg:col-span-8 bg-white rounded-2xl border border-[#E5DFD3] p-5 sm:p-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#ECE7DC]">
                <span className="text-xs font-bold text-[#0E7490] tabular-nums">
                  Langkah {activeStep.step} dari 05
                </span>
                <span className="text-xs font-medium text-[#5B6778]">
                  Perkiraan durasi: {activeStep.durationHint}
                </span>
              </div>

              <div>
                <h3 className="text-lg sm:text-xl font-bold text-[#14263D]">{activeStep.title}</h3>
                <p className={`${proseSizeClass} mt-1.5 text-[#475569] leading-relaxed`}>
                  {activeStep.shortGoal}
                </p>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-bold tracking-wide text-[#14263D]">
                  Yang Dilakukan di Lapangan:
                </p>
                <ol className="space-y-2.5">
                  {activeStep.fieldActions.map((act, i) => (
                    <li
                      key={act}
                      className={`${proseSizeClass} flex items-start gap-2.5 text-[#243447] leading-relaxed`}
                    >
                      <span className="text-xs font-bold text-[#0E7490] tabular-nums mt-1 shrink-0">
                        {i + 1}.
                      </span>
                      <span>{act}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Sample Dialogue Inset */}
              <div className="rounded-xl bg-[#FBF9F5] border border-[#E5DFD3] p-4 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#0E7490]">
                    Contoh Kalimat Pendamping
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(`step-${activeStep.step}`, activeStep.sampleDialogue)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-[#D9D2C3] hover:border-[#0E7490] text-xs font-semibold text-[#14263D] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copiedKey === `step-${activeStep.step}` ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#0E7490]" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Salin Kalimat</span>
                      </>
                    )}
                  </button>
                </div>
                <p className={`${proseSizeClass} italic text-[#14263D] leading-relaxed`}>
                  {activeStep.sampleDialogue}
                </p>
              </div>

              {/* Caution Note */}
              <div className="rounded-xl bg-[#FDF7F5] border border-[#F2D9D0] p-4 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-[#9A3412] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-[#4A251A] leading-relaxed">
                  <strong className="font-semibold text-[#9A3412]">Catatan Etik:</strong>{' '}
                  {activeStep.cautionNote}
                </p>
              </div>

              {/* Sequential Step Navigation */}
              <div className="pt-3 border-t border-[#ECE7DC] flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={activeStepIndex === 0}
                  onClick={() => setActiveStepIndex((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D9D2C3] bg-white text-xs font-semibold text-[#14263D] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#F5F2EA] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Langkah Sebelumnya</span>
                </button>

                <button
                  type="button"
                  disabled={activeStepIndex === PRACTICE_STEPS.length - 1}
                  onClick={() =>
                    setActiveStepIndex((i) => Math.min(PRACTICE_STEPS.length - 1, i + 1))
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#14263D] text-white text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#1E3554] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Langkah Berikutnya</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* BAB 03: Pendampingan Menurut Kelompok Usia */}
        <section id="bab-usia" className="scroll-mt-20 pt-8 border-t border-[#E5DFD3] space-y-6">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold tracking-wider text-[#0E7490]">
              Bab 03 · Menyesuaikan Cara Bicara
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-[#14263D]">
              Panduan Pendampingan Lintas Usia
            </h2>
            <p className={`${proseSizeClass} text-[#475569] leading-relaxed max-w-[66ch]`}>
              Setiap kelompok usia menunjukkan rasa terkejut dengan cara berbeda. Pilih kelompok
              warga yang sedang Anda temani agar pendekatannya lebih tepat dan nyaman.
            </p>
          </div>

          {/* Segmented Filter Tabs */}
          <div
            role="tablist"
            aria-label="Pilih kelompok usia warga"
            className="flex flex-wrap items-center gap-2"
          >
            {AGE_AUDIENCES.map((aud) => {
              const active = aud.key === activeAgeKey;
              return (
                <button
                  key={aud.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveAgeKey(aud.key)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#14263D] text-white border-[#14263D]'
                      : 'bg-white text-[#334155] border-[#DFD9CC] hover:bg-[#F3EFE6]'
                  }`}
                >
                  {aud.label} ({aud.ageRange})
                </button>
              );
            })}
          </div>

          {/* Reading Sheet for Selected Age Group */}
          <div className="bg-white rounded-2xl border border-[#E5DFD3] p-5 sm:p-8 space-y-6">
            <div className="pb-4 border-b border-[#ECE7DC] flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg sm:text-xl font-bold text-[#14263D]">
                Mendampingi {activeAgeGuide.label}
              </h3>
              <span className="text-xs font-medium text-[#5B6778]">
                Kelompok Sasaran · {activeAgeGuide.ageRange}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold tracking-wide text-[#0E7490]">
                  Reaksi Wajar yang Sering Terlihat
                </h4>
                <ul className="space-y-2">
                  {activeAgeGuide.commonReactions.map((reaction) => (
                    <li
                      key={reaction}
                      className={`${proseSizeClass} flex items-start gap-2.5 text-[#334155] leading-relaxed`}
                    >
                      <span aria-hidden="true" className="text-[#0E7490] font-bold mt-0.5">
                        ·
                      </span>
                      <span>{reaction}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <h4 className="text-xs font-bold tracking-wide text-[#0E7490]">
                  Cara Pendekatan yang Nyaman
                </h4>
                <ul className="space-y-2">
                  {activeAgeGuide.comfortableApproach.map((tip) => (
                    <li
                      key={tip}
                      className={`${proseSizeClass} flex items-start gap-2.5 text-[#14263D] leading-relaxed`}
                    >
                      <span aria-hidden="true" className="text-[#0E7490] font-bold mt-0.5">
                        ·
                      </span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Helpful Phrases */}
            <div className="pt-5 border-t border-[#ECE7DC] space-y-3">
              <h4 className="text-xs font-bold tracking-wide text-[#14263D]">
                Kalimat yang Menenangkan untuk Dicoba
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {activeAgeGuide.helpfulPhrases.map((phrase, idx) => (
                  <div
                    key={phrase}
                    className="rounded-xl bg-[#FBF9F5] border border-[#E5DFD3] p-4 flex flex-col justify-between gap-3"
                  >
                    <p className={`${proseSizeClass} italic text-[#243447] leading-relaxed`}>
                      {phrase}
                    </p>
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => handleCopy(`age-${activeAgeGuide.key}-${idx}`, phrase)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-[#D9D2C3] hover:border-[#0E7490] text-xs font-semibold text-[#14263D] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {copiedKey === `age-${activeAgeGuide.key}-${idx}` ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#0E7490]" />
                            <span>Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Salin</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Referral Threshold */}
            <div className="rounded-xl bg-[#F4F7FA] border border-[#DCE5EE] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#0E7490] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-[#243447] leading-relaxed">
                  <strong className="text-[#14263D]">Batas Rujukan:</strong>{' '}
                  {activeAgeGuide.referralSign}
                </p>
              </div>
              {onOpenReferralGuide && (
                <button
                  type="button"
                  onClick={onOpenReferralGuide}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#CBD5E1] hover:border-[#0E7490] text-xs font-semibold text-[#14263D] transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-center"
                >
                  <span>Buka Direktori Rujukan (Misi 08)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Interactive Rapid Accompaniment Script Composer */}
          <div className="bg-white rounded-2xl border border-[#E5DFD3] p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#ECE7DC]">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-[#0E7490]">
                  Alat Bantu Praktik Cepat
                </p>
                <h3 className="text-base sm:text-lg font-bold text-[#14263D] mt-0.5">
                  Penyusun Kalimat Pendampingan Sesuai Situasi
                </h3>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    `script-${activeScript.id}`,
                    `${activeScript.opening}\n${activeScript.comfort}\n${activeScript.nextStep}`
                  )
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#14263D] hover:bg-[#1E3554] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copiedKey === `script-${activeScript.id}` ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-300" />
                    <span>Skrip Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Salin 1 Paket Kalimat</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {SCRIPT_SITUATIONS.map((sit) => {
                const isSelected = sit.id === activeScript.id;
                return (
                  <button
                    key={sit.id}
                    type="button"
                    onClick={() => setActiveScriptId(sit.id)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-[#0E7490] border-[#0E7490] text-white'
                        : 'bg-[#FAF9F5] border-[#DFD9CC] text-[#14263D] hover:bg-[#F1EDE3]'
                    }`}
                  >
                    {sit.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              <div className="rounded-xl bg-[#FAF9F5] border border-[#E5DFD3] p-4 space-y-1">
                <p className="text-xs font-bold text-[#0E7490]">1. Sapaan Aman</p>
                <p className={`${proseSizeClass} italic text-[#14263D] leading-relaxed`}>
                  &ldquo;{activeScript.opening}&rdquo;
                </p>
              </div>
              <div className="rounded-xl bg-[#FAF9F5] border border-[#E5DFD3] p-4 space-y-1">
                <p className="text-xs font-bold text-[#0E7490]">2. Validasi Hangat</p>
                <p className={`${proseSizeClass} italic text-[#14263D] leading-relaxed`}>
                  &ldquo;{activeScript.comfort}&rdquo;
                </p>
              </div>
              <div className="rounded-xl bg-[#FAF9F5] border border-[#E5DFD3] p-4 space-y-1">
                <p className="text-xs font-bold text-[#0E7490]">3. Tindak Lanjut Praktis</p>
                <p className={`${proseSizeClass} italic text-[#14263D] leading-relaxed`}>
                  &ldquo;{activeScript.nextStep}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* BAB 04: Teknik Tenang 5-4-3-2-1 & Daftar Periksa Praktisi */}
        <section
          id="bab-grounding"
          className="scroll-mt-20 pt-8 border-t border-[#E5DFD3] space-y-6"
        >
          <div className="space-y-1.5">
            <p className="text-xs font-semibold tracking-wider text-[#0E7490]">
              Bab 04 · Alat Bantu Praktik &amp; Perawatan Diri
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-[#14263D]">
              Latihan Menenangkan Diri &amp; Cek Kesiapan Praktisi
            </h2>
            <p className={`${proseSizeClass} text-[#475569] leading-relaxed max-w-[66ch]`}>
              Dua alat sederhana yang bisa dibacakan langsung di tempat untuk membantu warga yang
              masih gemetar, sekaligus menjaga kondisi praktisi selama bertugas.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Grounding 5-4-3-2-1 Walkthrough */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E5DFD3] p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#ECE7DC]">
                <div>
                  <h3 className="text-base font-bold text-[#14263D]">
                    Panduan Grounding 5-4-3-2-1
                  </h3>
                  <p className="text-xs text-[#5B6778] mt-0.5">
                    Bacakan perlahan satu per satu saat penyintas panik atau cemas berlebih.
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setGroundingIndex(0)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#D9D2C3] text-xs font-semibold text-[#334155] hover:bg-[#F5F2EA] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Dari Awal</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setGroundingIndex((idx) => (idx + 1) % GROUNDING_54321.length)
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0E7490] hover:bg-[#0C6179] text-white text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Langkah Berikutnya</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <ol className="divide-y divide-[#ECE7DC]">
                {GROUNDING_54321.map((item, idx) => {
                  const isFocused = idx === groundingIndex;
                  return (
                    <li key={item.count} className="py-3 first:pt-1 last:pb-1">
                      <button
                        type="button"
                        onClick={() => setGroundingIndex(idx)}
                        className={`w-full text-left rounded-xl px-3.5 py-3 transition-colors cursor-pointer flex items-start gap-3.5 ${
                          isFocused ? 'bg-[#EFF8FA]' : 'hover:bg-[#FAF8F3]'
                        }`}
                      >
                        <span
                          className={`text-xl font-bold tabular-nums shrink-0 leading-none mt-0.5 ${
                            isFocused ? 'text-[#0E7490]' : 'text-[#7C8798]'
                          }`}
                        >
                          {item.count}
                        </span>
                        <div className="space-y-1">
                          <p className="text-sm font-bold text-[#14263D]">{item.sense}</p>
                          <p className={`${proseSizeClass} text-[#475569] leading-relaxed`}>
                            {item.instruction}
                          </p>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Right: Self-Care Checklist */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E5DFD3] p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#ECE7DC]">
                <div>
                  <h3 className="text-base font-bold text-[#14263D]">
                    Daftar Periksa Kesiapan Praktisi
                  </h3>
                  <p className="text-xs text-[#5B6778] mt-0.5">
                    Checklist pribadi sebelum &amp; sesudah mendampingi warga.
                  </p>
                </div>
                {checkedSelfCare.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setCheckedSelfCare([])}
                    className="text-xs font-semibold text-[#0E7490] hover:underline cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Reset Ceklis
                  </button>
                )}
              </div>

              <ul className="space-y-2.5">
                {SELF_CARE_CHECKLIST.map((item) => {
                  const isDone = checkedSelfCare.includes(item.id);
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={isDone}
                        onClick={() => toggleSelfCare(item.id)}
                        className={`w-full text-left rounded-xl border p-3.5 transition-colors cursor-pointer flex items-start gap-3 ${
                          isDone
                            ? 'bg-[#F5FAFB] border-[#B8E2EC] text-[#14263D]'
                            : 'bg-[#FAF9F5] border-[#E5DFD3] text-[#334155] hover:bg-[#F3EFE6]'
                        }`}
                      >
                        <span
                          className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                            isDone
                              ? 'bg-[#0E7490] border-[#0E7490] text-white'
                              : 'bg-white border-[#B9B09E]'
                          }`}
                        >
                          {isDone && <Check className="w-3 h-3" />}
                        </span>
                        <span className="text-xs sm:text-sm leading-relaxed">{item.text}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </article>
  );
};
