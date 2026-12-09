import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  ExternalLink,
  FolderKanban,
  LifeBuoy,
  Lock,
  MapPin,
  Package,
  Phone,
  RotateCcw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Star,
} from 'lucide-react';
import {
  AGE_GROUP_GUIDES,
  EMERGENCY_CONTACTS,
  IMPORTANT_NOTICES,
  PSYCHOSOCIAL_BREAKDOWN,
  TULUNGAGUNG_POSKOS,
  type MissionCategory,
  type MissionItem,
} from '../data/missions';
import { MissionIcon } from './MissionIcon';
import { AnalyticsWidgets } from './AnalyticsWidgets';
import { TulungagungPoskoMap } from './TulungagungPoskoMap';

export type OpenMode = 'portal' | 'newtab';

interface SubViewProps {
  missions: MissionItem[];
  favoriteIds: string[];
  recentIds: string[];
  openMode: OpenMode;
  onChangeOpenMode: (mode: OpenMode) => void;
  onToggleFavorite: (missionId: string) => void;
  onClearRecent: () => void;
  onOpenMission: (mission: MissionItem) => void;
  onNavigateTab: (
    tab: 'dashboard' | 'layanan' | 'katalog' | 'monitoring' | 'direktori' | 'logistik' | 'pengaturan'
  ) => void;
  onOpenNoticesModal: () => void;
  largeText?: boolean;
  onToggleLargeText?: () => void;
  onResetAllLocalData?: () => void;
}

export function DashboardAnalyticsView({
  missions,
  recentIds,
  onOpenMission,
  onNavigateTab,
  onOpenNoticesModal,
}: SubViewProps) {
  const recentMissions = recentIds
    .map((id) => missions.find((m) => m.id === id))
    .filter((m): m is MissionItem => Boolean(m));

  const totalPoskoActivities = TULUNGAGUNG_POSKOS.reduce(
    (sum, p) => sum + p.totalActivities,
    0
  );

  return (
    <div className="space-y-5">
      <div className="rounded-2xl bg-[#0D2144]/85 border border-sky-300/20 p-5 backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-sky-300">
              <ShieldCheck className="w-4 h-4" />
              <span>Dashboard Layanan · Mission 09 · Privasi Warga Terjaga</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white mt-1">
              Ringkasan Layanan &amp; Kegiatan 3 Posko Tulungagung
            </h1>
            <p className="text-xs sm:text-sm text-slate-200 mt-1">
              Informasi mudah dibaca untuk anak-anak, orang tua, dan lansia. Hanya menampilkan jumlah kegiatan gabungan tanpa menyimpan identitas pribadi.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigateTab('logistik')}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/35 text-emerald-100 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Package className="w-4 h-4 text-emerald-300" />
              <span>Kirim Bantuan Relawan</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenMission(missions[missions.length - 1])}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Buka Portal Monev (Misi 10)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
          <div className="rounded-xl bg-[#08162E]/70 border border-sky-300/15 p-3.5">
            <p className="text-xs text-slate-300">Posko Aktif (Tulungagung)</p>
            <p className="text-2xl font-bold text-white font-mono tabular-nums mt-1">3 Posko</p>
            <p className="text-[11px] text-sky-300 mt-1">Tulungagung, Kedungwaru, Boyolangu</p>
          </div>
          <div className="rounded-xl bg-[#08162E]/70 border border-sky-300/15 p-3.5">
            <p className="text-xs text-slate-300">Kegiatan di 3 Posko</p>
            <p className="text-2xl font-bold text-white font-mono tabular-nums mt-1">
              {totalPoskoActivities}
            </p>
            <p className="text-[11px] text-emerald-300 mt-1">Data agregat simulasi</p>
          </div>
          <div className="rounded-xl bg-[#08162E]/70 border border-sky-300/15 p-3.5">
            <p className="text-xs text-slate-300">Total Layanan Gabungan</p>
            <p className="text-2xl font-bold text-white font-mono tabular-nums mt-1">1.248</p>
            <p className="text-[11px] text-sky-300 mt-1">Tanpa identitas penyintas</p>
          </div>
          <div className="rounded-xl bg-[#08162E]/70 border border-sky-300/15 p-3.5">
            <p className="text-xs text-slate-300">Info &amp; Peringatan</p>
            <p className="text-2xl font-bold text-white font-mono tabular-nums mt-1">
              {IMPORTANT_NOTICES.length}
            </p>
            <p className="text-[11px] text-amber-300 mt-1">Arahan resmi BMKG &amp; tim</p>
          </div>
        </div>
      </div>

      <TulungagungPoskoMap onOpenMission={onOpenMission} />

      <AnalyticsWidgets
        onOpenMission={onOpenMission}
        onOpenMonitoring={() => onNavigateTab('monitoring')}
        onOpenNoticesModal={onOpenNoticesModal}
      />

      {recentMissions.length > 0 && (
        <div className="rounded-2xl bg-[#0D2144]/85 border border-sky-300/20 p-5 backdrop-blur-md">
          <h2 className="text-sm font-bold text-white mb-3">Terakhir Anda Buka</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {recentMissions.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => onOpenMission(m)}
                className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-left transition-colors cursor-pointer"
              >
                <div className="w-10 h-10 rounded-lg bg-sky-100 text-[#0B2247] flex items-center justify-center shrink-0">
                  <MissionIcon iconKey={m.iconKey} className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] text-sky-300 font-medium">
                    {m.groupLabel} · {m.code}
                  </p>
                  <p className="text-sm font-semibold text-white truncate">{m.title}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-sky-300 shrink-0" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function ServicesDirectoryView({
  missions,
  favoriteIds,
  onToggleFavorite,
  onOpenMission,
}: SubViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | MissionCategory>('Semua');

  const categories: Array<'Semua' | MissionCategory> = [
    'Semua',
    'Standar & Panduan',
    'Layanan & Asesmen',
    'Edukasi & SDM',
    'Jejaring & Evaluasi',
  ];

  const filtered =
    selectedCategory === 'Semua'
      ? missions
      : missions.filter((m) => m.category === selectedCategory);

  return (
    <div className="space-y-5">
      <div className="rounded-2xl bg-[#0D2144]/85 border border-sky-300/20 p-5 backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-sky-300">Direktori Lengkap · Mission 01–10</p>
            <h1 className="text-xl sm:text-2xl font-bold text-white mt-0.5">
              Semua Layanan &amp; Portal Misi
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Pilih kelompok layanan di bawah ini untuk langsung masuk ke halaman web masing-masing misi.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-[#08162E]/80 p-1 rounded-xl border border-sky-300/15">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-sky-500 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((mission) => {
          const isFav = favoriteIds.includes(mission.id);
          return (
            <div
              key={mission.id}
              className="rounded-2xl bg-gradient-to-br from-[#F4F8FF] to-[#E0EDFE] text-[#0B2247] p-5 flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-[#0B2247] text-white flex items-center justify-center shrink-0">
                      <MissionIcon iconKey={mission.iconKey} className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-600">
                        {mission.groupLabel} · {mission.code}
                      </p>
                      <h2 className="text-base font-bold text-[#0B2247] truncate">
                        {mission.title}
                      </h2>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleFavorite(mission.id)}
                    aria-label={isFav ? 'Hapus favorit' : 'Simpan favorit'}
                    className="p-1.5 rounded-lg hover:bg-slate-900/10 transition-colors cursor-pointer shrink-0"
                  >
                    <Star
                      className={`w-4 h-4 ${
                        isFav ? 'fill-amber-500 text-amber-500' : 'text-slate-500'
                      }`}
                    />
                  </button>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 mt-3 leading-relaxed">
                  {mission.fullDesc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-300/70 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onOpenMission(mission)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0B2247] hover:bg-[#13366E] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <span>Masuk Portal</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <a
                  href={mission.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/80 hover:bg-white text-[#0B2247] text-xs font-semibold border border-slate-300 transition-colors"
                >
                  <span>Tab Baru</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ToolkitCatalogView({ missions, onOpenMission }: SubViewProps) {
  const groups: Array<{ title: string; subtitle: string; ids: string[] }> = [
    {
      title: 'Perangkat Standar & Panduan Praktisi',
      subtitle: 'Aturan kerja aman, panduan menenangkan hati, dan langkah pertolongan pertama.',
      ids: ['mission-01', 'mission-02'],
    },
    {
      title: 'Perangkat Asesmen & Pendampingan Warga',
      subtitle: 'Peta kebutuhan posko gempa, kegiatan anak, dan bimbingan untuk orang tua.',
      ids: ['mission-05', 'mission-03', 'mission-04'],
    },
    {
      title: 'Perangkat Edukasi, Pelatihan & Evaluasi',
      subtitle: 'Materi bacaan sederhana, pelatihan relawan, rujukan, serta pelaporan kegiatan.',
      ids: ['mission-06', 'mission-07', 'mission-08', 'mission-10'],
    },
  ];

  return (
    <div className="space-y-5">
      <div className="rounded-2xl bg-[#0D2144]/85 border border-sky-300/20 p-5 backdrop-blur-md">
        <div className="flex items-center gap-2.5 text-sky-300 text-xs font-medium">
          <FolderKanban className="w-4 h-4" />
          <span>Katalog Perangkat Psikososial</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-white mt-1">
          Panduan &amp; Alat Bantu untuk Semua Usia
        </h1>
        <p className="text-xs sm:text-sm text-slate-200 mt-1">
          Disusun dengan bahasa sederhana agar mudah dipahami oleh anak-anak, orang tua, maupun lansia.
        </p>
      </div>

      {/* Friendly Age-Group Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {AGE_GROUP_GUIDES.map((guide) => {
          const target = missions.find((m) => m.id === guide.targetMissionId);
          return (
            <div
              key={guide.group}
              className="rounded-2xl bg-gradient-to-br from-[#F4F8FF] to-[#DFECFE] text-[#0B2247] p-5 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-bold text-sky-800">{guide.group}</p>
                <h2 className="text-base font-bold mt-1">{guide.title}</h2>
                <p className="text-xs sm:text-sm text-slate-700 mt-2 leading-relaxed">
                  {guide.desc}
                </p>
              </div>
              {target && (
                <button
                  type="button"
                  onClick={() => onOpenMission(target)}
                  className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0B2247] hover:bg-[#13366E] text-white text-xs font-semibold transition-colors w-fit cursor-pointer"
                >
                  <span>{guide.actionLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          );
        })}
      </div>

      <div className="space-y-4">
        {groups.map((grp) => (
          <div
            key={grp.title}
            className="rounded-2xl bg-[#0D2144]/85 border border-sky-300/20 p-5 backdrop-blur-md"
          >
            <h2 className="text-base font-bold text-white">{grp.title}</h2>
            <p className="text-xs text-slate-300 mt-0.5 mb-4">{grp.subtitle}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {grp.ids.map((id) => {
                const mission = missions.find((m) => m.id === id);
                if (!mission) return null;
                return (
                  <button
                    key={mission.id}
                    type="button"
                    onClick={() => onOpenMission(mission)}
                    className="flex items-center gap-3.5 p-3.5 rounded-xl bg-gradient-to-r from-[#F2F7FF] to-[#DFECFE] text-[#0B2247] hover:brightness-105 transition-all text-left cursor-pointer group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#0B2247] text-white flex items-center justify-center shrink-0">
                      <MissionIcon iconKey={mission.iconKey} className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-medium text-slate-600">
                        {mission.groupLabel} · {mission.code}
                      </p>
                      <p className="text-sm font-bold truncate">{mission.title}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#0B2247] group-hover:translate-x-0.5 transition-transform shrink-0" />
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

type AgeFilter = 'semua' | 'anak' | 'ortu' | 'lansia';

export function MonitoringView({ missions, onOpenMission, onOpenNoticesModal }: SubViewProps) {
  const [ageFilter, setAgeFilter] = useState<AgeFilter>('semua');
  const monevMission = missions.find((m) => m.id === 'mission-10');
  const careMapMission = missions.find((m) => m.id === 'mission-05');

  const grandTotal = TULUNGAGUNG_POSKOS.reduce((s, p) => {
    if (ageFilter === 'anak') return s + p.childrenActivities;
    if (ageFilter === 'ortu') return s + p.parentActivities;
    if (ageFilter === 'lansia') return s + p.elderlyActivities;
    return s + p.totalActivities;
  }, 0);

  const handleExportAggregateCsv = () => {
    const header = ['Kecamatan', 'Posko', 'Status', 'Anak-Anak', 'Orang Tua', 'Lansia', 'Total'];
    const rows = TULUNGAGUNG_POSKOS.map((p) => [
      `"${p.kecamatan}"`,
      `"${p.name}"`,
      `"${p.status}"`,
      p.childrenActivities,
      p.parentActivities,
      p.elderlyActivities,
      p.totalActivities,
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'rekap-agregat-posko-tulungagung.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl bg-[#0D2144]/85 border border-sky-300/20 p-5 backdrop-blur-md flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-sky-300">
            <Lock className="w-3.5 h-3.5" />
            <span>Monitoring Agregat · Tanpa Identitas Pribadi</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-white mt-1">
            Pemantauan Jumlah Kegiatan di 3 Posko Tulungagung
          </h1>
          <p className="text-xs sm:text-sm text-slate-200 mt-1 max-w-2xl">
            Menampilkan jumlah kegiatan gabungan (data fiktif simulasi) di Kecamatan Tulungagung, Kecamatan Kedungwaru, dan Kecamatan Boyolangu tanpa mencatat nama atau data pribadi penyintas.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExportAggregateCsv}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Unduh Rekap CSV</span>
          </button>
          {careMapMission && (
            <button
              type="button"
              onClick={() => onOpenMission(careMapMission)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Peta Asesmen (Misi 05)</span>
            </button>
          )}
          {monevMission && (
            <button
              type="button"
              onClick={() => onOpenMission(monevMission)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Buka Portal Misi 10</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Aggregate Table Across 3 Tulungagung Poskos */}
      <div className="rounded-2xl bg-[#0D2144]/85 border border-sky-300/20 p-5 backdrop-blur-md overflow-x-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-base font-bold text-white">
              Rekapitulasi Agregat Kegiatan Psikososial (Data Fiktif)
            </h2>
            <p className="text-xs font-medium text-emerald-300 mt-0.5">
              Total Fokus Saat Ini: <strong className="font-mono tabular-nums">{grandTotal}</strong> kegiatan
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 bg-[#08162E]/80 p-1 rounded-xl border border-sky-300/15">
            {(
              [
                { id: 'semua', label: 'Semua Usia' },
                { id: 'anak', label: 'Anak-Anak' },
                { id: 'ortu', label: 'Orang Tua' },
                { id: 'lansia', label: 'Lansia' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setAgeFilter(opt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  ageFilter === opt.id
                    ? 'bg-sky-500 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <table className="w-full text-left border-collapse min-w-[640px]">
          <thead>
            <tr className="border-b border-sky-300/20 text-xs text-sky-200">
              <th className="py-2.5 pr-4 font-semibold">Kecamatan &amp; Posko</th>
              <th className="py-2.5 px-3 font-semibold">Status Layanan</th>
              <th className={`py-2.5 px-3 font-semibold text-right ${ageFilter === 'anak' ? 'text-sky-300 underline' : ''}`}>Anak-Anak</th>
              <th className={`py-2.5 px-3 font-semibold text-right ${ageFilter === 'ortu' ? 'text-sky-300 underline' : ''}`}>Orang Tua</th>
              <th className={`py-2.5 px-3 font-semibold text-right ${ageFilter === 'lansia' ? 'text-sky-300 underline' : ''}`}>Lansia</th>
              <th className="py-2.5 pl-3 font-semibold text-right">Jumlah Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 text-sm">
            {TULUNGAGUNG_POSKOS.map((posko) => {
              const isOpen = posko.status === 'Buka & Melayani';
              return (
                <tr key={posko.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 pr-4">
                    <p className="font-bold text-white">{posko.kecamatan}</p>
                    <p className="text-xs text-slate-300">{posko.name}</p>
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                        isOpen ? 'text-emerald-300' : 'text-amber-300'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>{posko.status}</span>
                    </span>
                  </td>
                  <td className={`py-3 px-3 text-right font-mono tabular-nums ${ageFilter === 'anak' ? 'text-sky-300 font-bold' : 'text-slate-100'}`}>
                    {posko.childrenActivities}
                  </td>
                  <td className={`py-3 px-3 text-right font-mono tabular-nums ${ageFilter === 'ortu' ? 'text-sky-300 font-bold' : 'text-slate-100'}`}>
                    {posko.parentActivities}
                  </td>
                  <td className={`py-3 px-3 text-right font-mono tabular-nums ${ageFilter === 'lansia' ? 'text-sky-300 font-bold' : 'text-slate-100'}`}>
                    {posko.elderlyActivities}
                  </td>
                  <td className="py-3 pl-3 text-right font-mono tabular-nums font-bold text-sky-300">
                    {posko.totalActivities}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <TulungagungPoskoMap onOpenMission={onOpenMission} compact />

      <AnalyticsWidgets
        onOpenMission={onOpenMission}
        onOpenMonitoring={() => {
          if (monevMission) onOpenMission(monevMission);
        }}
        onOpenNoticesModal={onOpenNoticesModal}
      />

      <div className="rounded-2xl bg-[#0D2144]/85 border border-sky-300/20 p-5 backdrop-blur-md">
        <h2 className="text-base font-bold text-white mb-3">Distribusi Layanan Psikososial</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {PSYCHOSOCIAL_BREAKDOWN.map((item) => {
            const target = missions.find((m) => m.id === item.relatedMissionId);
            return (
              <div
                key={item.id}
                className="rounded-xl bg-[#08162E]/75 border border-sky-300/15 p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-white">{item.label}</span>
                    <span className="text-sm font-bold text-sky-300 font-mono tabular-nums">
                      {item.percent}%
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-white font-mono tabular-nums mt-2">
                    {item.count.toLocaleString('id-ID')} sesi
                  </p>
                </div>
                {target && (
                  <button
                    type="button"
                    onClick={() => onOpenMission(target)}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 hover:text-white cursor-pointer"
                  >
                    <span>Kelola di {target.groupLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function HelpDirectoryView({ missions, onOpenMission, onNavigateTab }: SubViewProps) {
  const [dirQuery, setDirQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'Semua' | 'Buka & Melayani' | 'Siaga Terjadwal'>('Semua');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const networkMission = missions.find((m) => m.id === 'mission-08');
  const assessmentMission = missions.find((m) => m.id === 'mission-05');

  const q = dirQuery.trim().toLowerCase();

  const filteredPoskos = useMemo(() => {
    return TULUNGAGUNG_POSKOS.filter((p) => {
      const matchStatus = statusFilter === 'Semua' || p.status === statusFilter;
      if (!matchStatus) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.kecamatan.toLowerCase().includes(q) ||
        p.address.toLowerCase().includes(q) ||
        p.highlights.some((h) => h.toLowerCase().includes(q))
      );
    });
  }, [q, statusFilter]);

  const filteredContacts = useMemo(() => {
    if (!q) return EMERGENCY_CONTACTS;
    return EMERGENCY_CONTACTS.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.number.toLowerCase().includes(q) ||
        c.desc.toLowerCase().includes(q)
    );
  }, [q]);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((c) => (c === key ? null : c)), 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl bg-[#0D2144]/85 border border-sky-300/20 p-5 backdrop-blur-md space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-sky-300 text-xs font-medium">
              <LifeBuoy className="w-4 h-4" />
              <span>Direktori Bantuan · Kabupaten Tulungagung &amp; Nasional</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white mt-1">
              Lokasi 3 Posko Tulungagung &amp; Nomor Bantuan Darurat
            </h1>
            <p className="text-xs sm:text-sm text-slate-200 mt-1">
              Daftar tempat layanan terdekat yang aman untuk anak-anak, orang tua, dan lansia tanpa perlu khawatir soal kerahasiaan data pribadi.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigateTab('logistik')}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/35 text-emerald-100 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Package className="w-4 h-4 text-emerald-300" />
              <span>Kirim Bantuan Relawan</span>
            </button>
            {assessmentMission && (
              <button
                type="button"
                onClick={() => onOpenMission(assessmentMission)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Care Map (Misi 05)</span>
              </button>
            )}
            {networkMission && (
              <button
                type="button"
                onClick={() => onOpenMission(networkMission)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Jejaring &amp; Rujukan (Misi 08)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Search & Status Filter */}
        <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 min-w-[220px] max-w-md">
            <Search className="w-4 h-4 text-sky-200 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={dirQuery}
              onChange={(e) => setDirQuery(e.target.value)}
              placeholder="Cari posko, kecamatan, fasilitas, atau nomor..."
              aria-label="Cari posko atau nomor bantuan"
              className="w-full pl-10 pr-3.5 py-2 rounded-xl bg-[#08162E]/80 border border-sky-300/20 text-xs sm:text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-400"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1 bg-[#08162E]/80 p-1 rounded-xl border border-sky-300/15">
            {(['Semua', 'Buka & Melayani', 'Siaga Terjadwal'] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  statusFilter === status
                    ? 'bg-sky-500 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3 Posko Tulungagung Directory Cards */}
      {filteredPoskos.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {filteredPoskos.map((posko) => {
            const isOpen = posko.status === 'Buka & Melayani';
            const copied = copiedKey === posko.id;
            return (
              <div
                key={posko.id}
                className="rounded-2xl bg-gradient-to-br from-[#F4F8FF] to-[#DFECFE] text-[#0B2247] p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold text-sky-800">{posko.kecamatan}</p>
                      <h2 className="text-base font-bold mt-0.5">{posko.name}</h2>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-bold whitespace-nowrap shrink-0 ${
                        isOpen ? 'text-emerald-700' : 'text-amber-700'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>{posko.status}</span>
                    </span>
                  </div>

                  <div className="mt-3 space-y-1.5 text-xs text-slate-700">
                    <p className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-[#0B2247] shrink-0 mt-0.5" />
                      <span>{posko.address}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#0B2247] shrink-0" />
                      <span>{posko.hours}</span>
                    </p>
                  </div>

                  <p className="text-xs text-slate-700 mt-3 leading-relaxed">{posko.friendlyNote}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-300/70 space-y-2.5">
                  <div className="flex flex-wrap gap-2 text-[11px] font-semibold text-[#0B2247]">
                    {posko.highlights.map((hl, idx) => (
                      <React.Fragment key={hl}>
                        {idx > 0 && <span aria-hidden="true">·</span>}
                        <span>{hl}</span>
                      </React.Fragment>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(posko.id, `${posko.name} — ${posko.address}`)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/85 hover:bg-white border border-slate-300 text-xs font-semibold text-[#0B2247] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Alamat Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Salin Alamat Posko</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl bg-[#0D2144]/85 border border-sky-300/20 p-6 text-center text-xs text-slate-300">
          Tidak ada posko yang cocok dengan filter saat ini.
        </div>
      )}

      {/* National Emergency Contacts */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filteredContacts.map((contact) => {
          const copied = copiedKey === contact.name;
          return (
            <div
              key={contact.name}
              className="rounded-2xl bg-[#0D2144]/85 border border-sky-300/20 text-white p-5 flex items-start gap-4"
            >
              <div className="w-11 h-11 rounded-xl bg-sky-100 text-[#0B2247] flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="text-base font-bold text-white">{contact.name}</h2>
                <p className="text-lg font-extrabold text-sky-300 font-mono tabular-nums mt-0.5">
                  {contact.number}
                </p>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{contact.desc}</p>
                <div className="mt-3 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(contact.name, `${contact.name}: ${contact.number}`)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-300" />
                        <span>Nomor Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Salin Nomor</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function SettingsView({
  openMode,
  onChangeOpenMode,
  favoriteIds,
  recentIds,
  onClearRecent,
  largeText,
  onToggleLargeText,
  onResetAllLocalData,
}: SubViewProps) {
  const [resetDone, setResetDone] = useState(false);

  return (
    <div className="space-y-5 max-w-3xl">
      <div className="rounded-2xl bg-[#0D2144]/85 border border-sky-300/20 p-5 backdrop-blur-md">
        <div className="flex items-center gap-2 text-sky-300 text-xs font-medium">
          <SlidersHorizontal className="w-4 h-4" />
          <span>Pengaturan Portal</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-white mt-1">
          Preferensi Akses, Tampilan &amp; Navigasi
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 mt-1">
          Semua preferensi tersimpan aman di perangkat Anda tanpa mencatat identitas pribadi.
        </p>

        <div className="mt-5 space-y-3">
          {onToggleLargeText && (
            <button
              type="button"
              onClick={onToggleLargeText}
              className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                largeText
                  ? 'bg-sky-500/15 border-sky-400 text-white'
                  : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
              }`}
            >
              <div>
                <p className="text-sm font-bold">
                  Mode Ukuran Teks Besar (Ramah Anak &amp; Lansia)
                </p>
                <p className="text-xs text-slate-300 mt-1">
                  Memperbesar huruf di seluruh sistem agar lebih mudah dibaca di ponsel maupun layar posko.
                </p>
              </div>
              <span className="text-xs font-bold text-sky-300 whitespace-nowrap shrink-0">
                {largeText ? 'Aktif ✓' : 'Nonaktif'}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onChangeOpenMode('portal')}
            className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer flex items-start justify-between gap-3 ${
              openMode === 'portal'
                ? 'bg-sky-500/15 border-sky-400 text-white'
                : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
            }`}
          >
            <div>
              <p className="text-sm font-bold">
                Buka Langsung di Dalam Dashboard (Portal Terintegrasi)
              </p>
              <p className="text-xs text-slate-300 mt-1">
                Halaman web tujuan tampil di dalam Quakely agar Anda tetap mudah berpindah antar-Misi 01 hingga 10.
              </p>
            </div>
            {openMode === 'portal' && <CheckCircle2 className="w-5 h-5 text-sky-300 shrink-0" />}
          </button>

          <button
            type="button"
            onClick={() => onChangeOpenMode('newtab')}
            className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer flex items-start justify-between gap-3 ${
              openMode === 'newtab'
                ? 'bg-sky-500/15 border-sky-400 text-white'
                : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
            }`}
          >
            <div>
              <p className="text-sm font-bold">Langsung Buka di Tab Browser Baru</p>
              <p className="text-xs text-slate-300 mt-1">
                Mengklik kartu eksternal (Misi 03–05) langsung membuka tautan di tab browser baru.
              </p>
            </div>
            {openMode === 'newtab' && <CheckCircle2 className="w-5 h-5 text-sky-300 shrink-0" />}
          </button>
        </div>
      </div>

      <div className="rounded-2xl bg-[#0D2144]/85 border border-sky-300/20 p-5 backdrop-blur-md flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-white">Riwayat, Favorit &amp; Draft Checklist Lokal</p>
          <p className="text-xs text-slate-300 mt-0.5 tabular-nums">
            {favoriteIds.length} misi favorit tersimpan · {recentIds.length} riwayat akses terakhir
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onClearRecent}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Bersihkan Riwayat</span>
          </button>

          {onResetAllLocalData && (
            <button
              type="button"
              onClick={() => {
                onResetAllLocalData();
                setResetDone(true);
                window.setTimeout(() => setResetDone(false), 2500);
              }}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-300/30 text-xs font-semibold text-rose-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{resetDone ? 'Semua Draft Direset ✓' : 'Reset Semua Draft Lokal'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
