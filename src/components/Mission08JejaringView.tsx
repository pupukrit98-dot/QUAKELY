import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Check,
  Compass,
  Copy,
  ExternalLink,
  FileText,
  Lock,
  MapPin,
  Phone,
  RotateCcw,
  Search,
  ShieldCheck,
  Star,
} from 'lucide-react';
import type { MissionItem } from '../data/missions';
import {
  MISSION08_TRIAGE_PATHWAYS,
  NETWORK_PARTNERS,
  REFERRAL_FLOW_STEPS,
  type PartnerCategory,
  type TriagePathway,
} from '../data/mission08Data';

interface Mission08JejaringViewProps {
  mission: MissionItem;
  onBackHome: () => void;
  isFavorite: boolean;
  onToggleFavorite: (missionId: string) => void;
}

const PARTNER_CATEGORIES: PartnerCategory[] = [
  'Semua',
  'Kesehatan & Jiwa',
  'Kebencanaan & SAR',
  'Sosial & Anak',
  'Faskes Tulungagung',
];

const POSKO_OPTIONS = [
  'Posko Balai Warga Kota (Kec. Tulungagung)',
  'Posko Pendopo Utara (Kec. Kedungwaru)',
  'Posko Taman Warga Selatan (Kec. Boyolangu)',
  'Titik Evakuasi Lapangan Lainnya',
];

const NEED_CATEGORIES = [
  'Rujukan Medis Darurat',
  'Perlindungan Anak Terpisah',
  'Dukungan Kesehatan Jiwa / Psikolog',
  'Kebutuhan Lansia, Ibu Hamil & Logistik',
  'Klarifikasi Informasi Gempa / Evakuasi',
];

function UrgencyIndicator({ pathway }: { pathway: TriagePathway }) {
  if (pathway.urgencyTone === 'urgent') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#FDF2EE] text-[#9A3412] border border-[#F3C5B6] text-xs font-semibold whitespace-nowrap shrink-0">
        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
        <span>{pathway.urgencyLabel}</span>
      </span>
    );
  }
  if (pathway.urgencyTone === 'priority') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#FEF9EC] text-[#854D0E] border border-[#F3DFA6] text-xs font-semibold whitespace-nowrap shrink-0">
        <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
        <span>{pathway.urgencyLabel}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#EFF8FA] text-[#0E7490] border border-[#B8E2EC] text-xs font-semibold whitespace-nowrap shrink-0">
      <Compass className="w-3.5 h-3.5 shrink-0" />
      <span>{pathway.urgencyLabel}</span>
    </span>
  );
}

export const Mission08JejaringView: React.FC<Mission08JejaringViewProps> = ({
  mission,
  onBackHome,
  isFavorite,
  onToggleFavorite,
}) => {
  const [selectedPathwayId, setSelectedPathwayId] = useState<string>(
    MISSION08_TRIAGE_PATHWAYS[0].id
  );
  const [selectedCategory, setSelectedCategory] = useState<PartnerCategory>('Semua');
  const [directoryQuery, setDirectoryQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Privacy-safe coordination note composer state
  const [poskoAsal, setPoskoAsal] = useState(POSKO_OPTIONS[0]);
  const [needCategory, setNeedCategory] = useState(NEED_CATEGORIES[0]);
  const [urgencyLevel, setUrgencyLevel] = useState<'Segera / Darurat' | 'Prioritas Hari Ini' | 'Koordinasi Terjadwal'>('Segera / Darurat');
  const [conditionNote, setConditionNote] = useState(
    '1 warga dewasa membutuhkan pemeriksaan lanjutan dan pendampingan tenang; saat ini ditemani relawan di ruang aman.'
  );

  const selectedPathway = useMemo(
    () =>
      MISSION08_TRIAGE_PATHWAYS.find((p) => p.id === selectedPathwayId) ??
      MISSION08_TRIAGE_PATHWAYS[0],
    [selectedPathwayId]
  );

  const filteredPartners = useMemo(() => {
    const q = directoryQuery.trim().toLowerCase();
    return NETWORK_PARTNERS.filter((partner) => {
      const matchCategory =
        selectedCategory === 'Semua' || partner.category === selectedCategory;
      if (!matchCategory) return false;
      if (!q) return true;
      return (
        partner.name.toLowerCase().includes(q) ||
        partner.role.toLowerCase().includes(q) ||
        partner.coverage.toLowerCase().includes(q) ||
        partner.phone.toLowerCase().includes(q) ||
        partner.notes.toLowerCase().includes(q)
      );
    });
  }, [directoryQuery, selectedCategory]);

  const hasPossiblePiiWarning = useMemo(() => {
    const text = conditionNote.trim();
    if (!text) return false;
    return /\b\d{9,16}\b/.test(text) || /\b(nik|ktp|no\.?\s*hp|wa)\s*[:=]/i.test(text);
  }, [conditionNote]);

  const coordinationMessage = useMemo(() => {
    const cleanNote = conditionNote.trim() || 'Belum ada catatan tambahan.';
    return [
      '[KOORDINASI RUJUKAN POSKO — TANPA DATA PRIBADI]',
      `Asal Posko      : ${poskoAsal}`,
      `Jenis Kebutuhan : ${needCategory}`,
      `Tingkat Urgensi : ${urgencyLevel}`,
      `Ringkasan Situasi: ${cleanNote}`,
      'Catatan Privasi : Identitas lengkap & foto penyintas tidak dicantumkan demi menjaga kerahasiaan. Serah terima rinci dilakukan langsung kepada petugas berwenang.',
    ].join('\n');
  }, [conditionNote, needCategory, poskoAsal, urgencyLevel]);

  const handleCopyText = async (id: string, text: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const area = document.createElement('textarea');
        area.value = text;
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        document.body.removeChild(area);
      }
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2200);
    } catch {
      setCopiedId(null);
    }
  };

  const handleResetComposer = () => {
    setPoskoAsal(POSKO_OPTIONS[0]);
    setNeedCategory(NEED_CATEGORIES[0]);
    setUrgencyLevel('Segera / Darurat');
    setConditionNote(
      '1 warga dewasa membutuhkan pemeriksaan lanjutan dan pendampingan tenang; saat ini ditemani relawan di ruang aman.'
    );
  };

  return (
    <article className="rounded-3xl bg-[#FAF9F5] text-[#14263D] border border-[#E4DFD3] shadow-xl overflow-hidden">
      {/* Editorial Top Return Strip */}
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

        <div className="flex items-center gap-2 shrink-0">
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
            <span>Portal Asli Misi 08</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Document Body */}
      <div className="max-w-5xl mx-auto px-5 sm:px-10 py-8 sm:py-10 space-y-12">
        {/* Editorial Masthead */}
        <header className="pb-8 border-b border-[#E4DFD3]">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#0E7490]">
            Panduan Lapangan &amp; Buku Alamat Rujukan · Kelompok 8
          </p>
          <h1 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-[#14263D] leading-tight">
            Jejaring dan Rujukan Layanan Lanjutan
          </h1>
          <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-[#3D4B5C] max-w-[68ch]">
            Merujuk bukan berarti melepas tanggung jawab. Halaman ini disusun sebagai buku panduan
            tenang bagi relawan, orang tua, dan pendamping warga agar setiap penyintas gempa
            memperoleh pertolongan medis, perlindungan anak, atau layanan kesehatan jiwa ke tujuan
            yang tepat tanpa kebingungan dan tanpa membocorkan data pribadi.
          </p>

          {/* Table of Contents Anchor Links */}
          <nav
            aria-label="Daftar Isi Panduan Jejaring"
            className="mt-6 flex flex-wrap items-center gap-2 pt-2"
          >
            <a
              href="#bagian-situasi"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#DFD9CC] hover:border-[#0E7490] text-xs font-semibold text-[#14263D] transition-colors whitespace-nowrap shrink-0"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#0E7490]" />
              <span>1. Asisten Arahkan Situasi</span>
            </a>
            <a
              href="#bagian-alur"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#DFD9CC] hover:border-[#0E7490] text-xs font-semibold text-[#14263D] transition-colors whitespace-nowrap shrink-0"
            >
              <span>2. Alur 4 Langkah</span>
            </a>
            <a
              href="#bagian-buku-alamat"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#DFD9CC] hover:border-[#0E7490] text-xs font-semibold text-[#14263D] transition-colors whitespace-nowrap shrink-0"
            >
              <span>3. Buku Alamat Instansi</span>
            </a>
            <a
              href="#bagian-pesan-rujukan"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#DFD9CC] hover:border-[#0E7490] text-xs font-semibold text-[#14263D] transition-colors whitespace-nowrap shrink-0"
            >
              <span>4. Format Pesan Serah Terima</span>
            </a>
          </nav>
        </header>

        {/* SECTION 1: Asisten Arahkan Rujukan */}
        <section id="bagian-situasi" className="scroll-mt-20 space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0E7490]">
              Bagian 01 · Konsultasi Cepat Situasi
            </p>
            <h2 className="mt-1 text-xl sm:text-2xl font-bold text-[#14263D]">
              Apa yang sedang terjadi di dekat Anda?
            </h2>
            <p className="mt-1.5 text-sm text-[#475569] max-w-[66ch]">
              Pilih salah satu kondisi yang paling mendekati keadaan penyintas saat ini untuk
              melihat langkah pertolongan awal, hal yang perlu dihindari, serta instansi tujuan.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Selector List */}
            <div
              role="radiogroup"
              aria-label="Pilih kondisi penyintas di lapangan"
              className="lg:col-span-5 bg-white rounded-2xl border border-[#E4DFD3] divide-y divide-[#ECE7DC] overflow-hidden"
            >
              {MISSION08_TRIAGE_PATHWAYS.map((item, idx) => {
                const isSelected = item.id === selectedPathway.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedPathwayId(item.id)}
                    className={`w-full text-left px-4 py-3.5 transition-colors cursor-pointer flex items-start gap-3 ${
                      isSelected
                        ? 'bg-[#EFF8FA] text-[#14263D]'
                        : 'bg-white hover:bg-[#FAF8F3] text-[#334155]'
                    }`}
                  >
                    <span
                      className={`mt-0.5 text-xs font-bold tabular-nums shrink-0 ${
                        isSelected ? 'text-[#0E7490]' : 'text-[#7C8798]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={`text-sm leading-snug ${
                        isSelected ? 'font-semibold text-[#14263D]' : 'font-medium'
                      }`}
                    >
                      {item.situation}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Folio Guidance Sheet */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E4DFD3] p-5 sm:p-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#ECE7DC]">
                <UrgencyIndicator pathway={selectedPathway} />
                <span className="text-xs font-medium text-[#5B6778]">
                  Rekomendasi Langkah Lapangan
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#14263D] leading-snug">
                  {selectedPathway.situation}
                </h3>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                  {selectedPathway.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="rounded-xl bg-[#FAF9F5] border border-[#E4DFD3] p-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-[#0E7490]">
                    Lakukan Sesaat di Tempat
                  </p>
                  <p className="mt-2 text-sm text-[#243447] leading-relaxed">
                    {selectedPathway.immediateStep}
                  </p>
                </div>

                <div className="rounded-xl bg-[#FDF7F5] border border-[#F2D9D0] p-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-[#9A3412]">
                    Sebaiknya Dihindari
                  </p>
                  <p className="mt-2 text-sm text-[#442C25] leading-relaxed">
                    {selectedPathway.avoidStep}
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-[#F4F7FA] border border-[#DCE5EE] p-4 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#475569]">
                      Tujuan Rujukan &amp; Kontak
                    </p>
                    <p className="mt-1 text-base font-bold text-[#14263D]">
                      {selectedPathway.destinationName}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#0E7490] tabular-nums">
                      {selectedPathway.destinationContact}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleCopyText(
                        `pathway-${selectedPathway.id}`,
                        `${selectedPathway.destinationName} — ${selectedPathway.destinationContact}`
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#CBD5E1] hover:border-[#0E7490] text-xs font-semibold text-[#14263D] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copiedId === `pathway-${selectedPathway.id}` ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#0E7490]" />
                        <span>Kontak Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Salin Kontak</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="pt-2 border-t border-[#DCE5EE] flex items-start gap-2 text-xs text-[#475569] leading-relaxed">
                  <Lock className="w-3.5 h-3.5 text-[#0E7490] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#14263D]">Etika Serah Terima:</strong>{' '}
                    {selectedPathway.handoffNote}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Alur Rujukan Berjenjang 4 Langkah */}
        <section id="bagian-alur" className="scroll-mt-20 pt-8 border-t border-[#E4DFD3] space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0E7490]">
              Bagian 02 · Urutan Kerja Relawan
            </p>
            <h2 className="mt-1 text-xl sm:text-2xl font-bold text-[#14263D]">
              Alur Rujukan 4 Langkah yang Aman &amp; Bermartabat
            </h2>
            <p className="mt-1.5 text-sm text-[#475569] max-w-[66ch]">
              Ikuti urutan sederhana ini setiap kali menghubungkan warga dengan layanan kesehatan,
              perlindungan anak, atau posko lintas instansi.
            </p>
          </div>

          <ol className="bg-white rounded-2xl border border-[#E4DFD3] divide-y divide-[#ECE7DC]">
            {REFERRAL_FLOW_STEPS.map((item) => (
              <li
                key={item.step}
                className="p-5 sm:px-7 sm:py-5 flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-6"
              >
                <span className="text-xl font-bold text-[#0E7490] tabular-nums shrink-0 sm:w-10">
                  {item.step}
                </span>
                <div className="space-y-1 max-w-[65ch]">
                  <h3 className="text-base font-bold text-[#14263D]">{item.title}</h3>
                  <p className="text-sm text-[#475569] leading-relaxed">{item.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* SECTION 3: Buku Alamat Jejaring Lintas Instansi */}
        <section
          id="bagian-buku-alamat"
          className="scroll-mt-20 pt-8 border-t border-[#E4DFD3] space-y-6"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0E7490]">
                Bagian 03 · Buku Alamat Instansi
              </p>
              <h2 className="mt-1 text-xl sm:text-2xl font-bold text-[#14263D]">
                Direktori Kontak Jejaring &amp; Faskes Tulungagung
              </h2>
              <p className="mt-1.5 text-sm text-[#475569] max-w-[66ch]">
                Daftar layanan resmi tingkat daerah dan nasional yang dapat dihubungi oleh relawan,
                koordinator posko, maupun keluarga penyintas.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72 shrink-0">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={directoryQuery}
                onChange={(e) => setDirectoryQuery(e.target.value)}
                placeholder="Cari instansi, layanan, atau nomor..."
                aria-label="Cari instansi, layanan, atau nomor"
                className="w-full pl-10 pr-3.5 py-2 rounded-xl bg-white border border-[#D9D2C3] text-sm text-[#14263D] placeholder:text-[#7C8798] focus:outline-none focus:border-[#0E7490]"
              />
            </div>
          </div>

          {/* Single-Line Category Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {PARTNER_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#14263D] text-white border-[#14263D]'
                      : 'bg-white text-[#334155] border-[#DFD9CC] hover:bg-[#F3EFE6]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Hairline-Separated Directory Sheet (Not Dashboard Cards) */}
          <div className="bg-white rounded-2xl border border-[#E4DFD3] divide-y divide-[#ECE7DC]">
            {filteredPartners.length > 0 ? (
              filteredPartners.map((partner) => (
                <div
                  key={partner.id}
                  className="p-5 sm:px-7 sm:py-6 flex flex-col lg:flex-row lg:items-start justify-between gap-4"
                >
                  <div className="space-y-2 max-w-[65ch]">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0E7490]">
                        {partner.category}
                      </span>
                      <span aria-hidden="true" className="text-[#CBD5E1]">
                        ·
                      </span>
                      <span className="text-xs font-medium text-[#5B6778] tabular-nums">
                        {partner.hours}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-[#14263D]">
                      {partner.name}
                    </h3>

                    <p className="text-sm text-[#334155] leading-relaxed">{partner.role}</p>

                    <div className="flex items-start gap-1.5 text-xs text-[#5B6778]">
                      <MapPin className="w-3.5 h-3.5 text-[#0E7490] shrink-0 mt-0.5" />
                      <span>{partner.coverage}</span>
                    </div>

                    <p className="text-xs text-[#475569] leading-relaxed pt-0.5">
                      <strong className="text-[#14263D]">Catatan Lapangan:</strong> {partner.notes}
                    </p>
                  </div>

                  {/* Contact Action Column */}
                  <div className="lg:text-right shrink-0 flex flex-row lg:flex-col items-center lg:items-end justify-between gap-2.5 pt-2 lg:pt-0 border-t lg:border-t-0 border-[#F1ECE1]">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider font-semibold text-[#64748B]">
                        Kontak Resmi
                      </p>
                      <p className="text-base font-bold text-[#14263D] tabular-nums">
                        {partner.phone}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyText(
                            `partner-${partner.id}`,
                            `${partner.name}: ${partner.phone}`
                          )
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D4CEC0] bg-[#FAF9F5] hover:bg-[#EFEBE0] text-xs font-semibold text-[#14263D] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {copiedId === `partner-${partner.id}` ? (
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

                      {partner.dialable && (
                        <a
                          href={`tel:${partner.dialable}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0E7490] hover:bg-[#0C6179] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>Hubungi</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center space-y-2">
                <p className="text-sm font-semibold text-[#14263D]">
                  Tidak ada instansi yang cocok dengan pencarian &ldquo;{directoryQuery}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setDirectoryQuery('');
                    setSelectedCategory('Semua');
                  }}
                  className="text-xs font-semibold text-[#0E7490] hover:underline cursor-pointer"
                >
                  Tampilkan semua kontak jejaring
                </button>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 4: Penyusun Pesan Koordinasi Serah Terima */}
        <section
          id="bagian-pesan-rujukan"
          className="scroll-mt-20 pt-8 border-t border-[#E4DFD3] space-y-6"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0E7490]">
              Bagian 04 · Alat Bantu Penulisan Singkat
            </p>
            <h2 className="mt-1 text-xl sm:text-2xl font-bold text-[#14263D]">
              Susun Pesan Koordinasi Rujukan (Tanpa Identitas Pribadi)
            </h2>
            <p className="mt-1.5 text-sm text-[#475569] max-w-[66ch]">
              Gunakan format ini saat menghubungi koordinator posko, ambulans PSC 119, atau layanan
              konseling agar informasi inti langsung jelas tanpa menyebarkan nama lengkap atau NIK
              penyintas di chat.
            </p>
          </div>

          {/* Privacy Guardrail Callout */}
          <div className="rounded-xl bg-[#EFF8FA] border border-[#B8E2EC] px-4 py-3.5 flex items-start gap-3">
            <Lock className="w-4 h-4 text-[#0E7490] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-[#164E63] leading-relaxed">
              <strong className="font-semibold">Pengingat Kerahasiaan:</strong> Mohon tidak
              menuliskan nama lengkap, nomor KTP/NIK, alamat rumah detail, atau melampirkan foto
              wajah anak/penyintas pada pesan koordinasi cepat. Data tersebut tidak disimpan oleh
              aplikasi ini.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Simple Paper Form */}
            <div className="lg:col-span-6 bg-white rounded-2xl border border-[#E4DFD3] p-5 sm:p-6 space-y-4">
              <div>
                <label
                  htmlFor="m8-posko"
                  className="block text-xs font-semibold text-[#334155] mb-1.5"
                >
                  Asal Posko / Titik Lokasi
                </label>
                <select
                  id="m8-posko"
                  value={poskoAsal}
                  onChange={(e) => setPoskoAsal(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#FAF9F5] border border-[#D9D2C3] text-sm text-[#14263D] focus:outline-none focus:border-[#0E7490]"
                >
                  {POSKO_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="m8-need"
                  className="block text-xs font-semibold text-[#334155] mb-1.5"
                >
                  Jenis Layanan Tujuan
                </label>
                <select
                  id="m8-need"
                  value={needCategory}
                  onChange={(e) => setNeedCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#FAF9F5] border border-[#D9D2C3] text-sm text-[#14263D] focus:outline-none focus:border-[#0E7490]"
                >
                  {NEED_CATEGORIES.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#334155] mb-1.5">
                  Tingkat Urgensi
                </span>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      'Segera / Darurat',
                      'Prioritas Hari Ini',
                      'Koordinasi Terjadwal',
                    ] as const
                  ).map((level) => {
                    const active = urgencyLevel === level;
                    return (
                      <button
                        key={level}
                        type="button"
                        onClick={() => setUrgencyLevel(level)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-[#14263D] text-white border-[#14263D]'
                            : 'bg-[#FAF9F5] text-[#334155] border-[#D9D2C3] hover:bg-[#EFEBE0]'
                        }`}
                      >
                        {level}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="m8-note"
                  className="block text-xs font-semibold text-[#334155] mb-1.5"
                >
                  Ringkasan Situasi (tanpa nama &amp; NIK)
                </label>
                <textarea
                  id="m8-note"
                  rows={3}
                  value={conditionNote}
                  onChange={(e) => setConditionNote(e.target.value)}
                  placeholder="Contoh: 1 lansia butuh cek tekanan darah dan obat rutin, didampingi cucu di ruang tenang..."
                  className="w-full px-3 py-2 rounded-xl bg-[#FAF9F5] border border-[#D9D2C3] text-sm text-[#14263D] placeholder:text-[#7C8798] focus:outline-none focus:border-[#0E7490]"
                />
                {hasPossiblePiiWarning && (
                  <p className="mt-2 rounded-lg bg-[#FDF2EE] border border-[#F3C5B6] px-3 py-2 text-xs font-medium text-[#9A3412] flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>
                      Terdeteksi pola angka panjang / label identitas (NIK/HP/KTP). Sebaiknya hapus
                      nomor pribadi penyintas sebelum menyalin pesan ke chat koordinasi.
                    </span>
                  </p>
                )}
              </div>
            </div>

            {/* Letter / Message Sheet Preview */}
            <div className="lg:col-span-6 bg-white rounded-2xl border border-[#E4DFD3] p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#ECE7DC]">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#0E7490]" />
                  <span className="text-xs font-bold uppercase tracking-wide text-[#14263D]">
                    Pratinjau Pesan Siap Kirim
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleResetComposer}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#5B6778] hover:text-[#14263D] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>

              <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#243447] bg-[#FAF9F5] border border-[#E4DFD3] rounded-xl p-4">
                {coordinationMessage}
              </pre>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-[#5B6778]">
                  Salin lalu tempel ke WhatsApp/SMS koordinator tujuan.
                </span>

                <button
                  type="button"
                  onClick={() => handleCopyText('coordination-msg', coordinationMessage)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0E7490] hover:bg-[#0C6179] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedId === 'coordination-msg' ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Pesan Koordinasi Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Salin Pesan Koordinasi</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </article>
  );
};
