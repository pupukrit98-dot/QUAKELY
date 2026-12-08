import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Search,
  Star,
  X,
  ZoomIn,
} from 'lucide-react';
import type { MissionItem } from '../data/missions';
import {
  MISSION06_MEDIA,
  MISSION06_TAB_LABELS,
  type Mission06MediaItem,
  type Mission06Tab,
} from '../data/mission06Media';

interface Mission06MediaViewProps {
  mission: MissionItem;
  onBackHome: () => void;
  isFavorite: boolean;
  onToggleFavorite: (missionId: string) => void;
}

export function Mission06MediaView({
  mission,
  onBackHome,
  isFavorite,
  onToggleFavorite,
}: Mission06MediaViewProps) {
  const [activeTab, setActiveTab] = useState<Mission06Tab>('p');
  const [activeGroup, setActiveGroup] = useState<string>('Semua');
  const [mediaQuery, setMediaQuery] = useState<string>('');
  const [lightboxItem, setLightboxItem] = useState<Mission06MediaItem | null>(null);

  const tabItems = useMemo(
    () => MISSION06_MEDIA.filter((item) => item.tab === activeTab),
    [activeTab]
  );

  const groups = useMemo(() => {
    const list = ['Semua'];
    tabItems.forEach((item) => {
      if (!list.includes(item.group)) list.push(item.group);
    });
    return list;
  }, [tabItems]);

  const filteredItems = useMemo(() => {
    const q = mediaQuery.trim().toLowerCase();
    return tabItems.filter((item) => {
      const matchGroup = activeGroup === 'Semua' || item.group === activeGroup;
      if (!matchGroup) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
      );
    });
  }, [tabItems, activeGroup, mediaQuery]);

  const lightboxIndex = lightboxItem
    ? filteredItems.findIndex((i) => i.id === lightboxItem.id)
    : -1;

  useEffect(() => {
    if (!lightboxItem) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      } else if (e.key === 'ArrowRight' && lightboxIndex < filteredItems.length - 1) {
        setLightboxItem(filteredItems[lightboxIndex + 1]);
      } else if (e.key === 'ArrowLeft' && lightboxIndex > 0) {
        setLightboxItem(filteredItems[lightboxIndex - 1]);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxItem, lightboxIndex, filteredItems]);

  const handleTabChange = (nextTab: Mission06Tab) => {
    setActiveTab(nextTab);
    setActiveGroup('Semua');
  };

  return (
    <div className="flex flex-col gap-4 min-h-[calc(100vh-140px)]">
      {/* Header matching MISSION 06 | QUAKELY.IDN layout */}
      <div className="rounded-2xl overflow-hidden border border-sky-300/25 shadow-xl bg-gradient-to-r from-[#092238] to-[#134168]">
        <div className="px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Kembali</span>
            </button>

            <div className="flex items-center gap-2 min-w-0">
              <span className="px-2.5 py-1 rounded-md bg-[#2ea3b8] text-[#092238] text-xs font-extrabold whitespace-nowrap shrink-0">
                MISSION 06
              </span>
              <h1 className="text-base sm:text-lg font-extrabold text-white truncate">
                QUAKELY.IDN · {mission.title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleFavorite(mission.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                isFavorite
                  ? 'bg-amber-400/20 border-amber-300/50 text-amber-200'
                  : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
              }`}
            >
              <Star className={`w-3.5 h-3.5 ${isFavorite ? 'fill-amber-300 text-amber-300' : ''}`} />
              <span className="hidden sm:inline">{isFavorite ? 'Tersimpan' : 'Favorit'}</span>
            </button>

            <a
              href={mission.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <span>Web Misi 06</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Main Program Tabs (SOLVIA & ARUNA) */}
        <div className="px-4 sm:px-5 pb-3.5 flex flex-wrap items-center gap-2">
          {(['p', 'b'] as Mission06Tab[]).map((tabKey) => {
            const isOn = activeTab === tabKey;
            return (
              <button
                key={tabKey}
                type="button"
                onClick={() => handleTabChange(tabKey)}
                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold border-[1.5px] border-[#2ea3b8] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isOn
                    ? 'bg-[#2ea3b8] text-[#092238]'
                    : 'bg-white text-[#134168] hover:bg-[#e3f5f8]'
                }`}
              >
                {MISSION06_TAB_LABELS[tabKey]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Light Ice Surface matching the pasted QUAKELY.IDN body (#f1f9fb) */}
      <div className="flex-1 rounded-2xl bg-[#f1f9fb] text-[#0f2336] p-4 sm:p-5 border border-[#b7e3ee] shadow-lg">
        {/* Category Filter Chips */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex flex-wrap items-center gap-2">
            {groups.map((grp) => {
              const isOn = activeGroup === grp;
              return (
                <button
                  key={grp}
                  type="button"
                  onClick={() => setActiveGroup(grp)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold border-[1.5px] border-[#2ea3b8] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isOn
                      ? 'bg-[#2ea3b8] text-[#092238]'
                      : 'bg-white text-[#134168] hover:bg-[#e3f5f8]'
                  }`}
                >
                  {grp}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-56">
              <Search className="w-3.5 h-3.5 text-[#134168] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={mediaQuery}
                onChange={(e) => setMediaQuery(e.target.value)}
                placeholder="Cari judul atau usia..."
                aria-label="Cari media edukasi"
                className="w-full pl-8 pr-3 py-1.5 rounded-full bg-white border-[1.5px] border-[#2ea3b8] text-xs text-[#0f2336] placeholder:text-[#5c7891] focus:outline-none focus:ring-2 focus:ring-[#2ea3b8]/40"
              />
            </div>
            <span className="text-xs font-semibold text-[#134168] tabular-nums whitespace-nowrap">
              {filteredItems.length} media ditampilkan
            </span>
          </div>
        </div>

        {/* Media Cards Grid */}
        {filteredItems.length === 0 ? (
          <div className="rounded-2xl bg-white border-2 border-[#b7e3ee] p-8 text-center space-y-2">
            <p className="text-sm font-bold text-[#0f2336]">
              Tidak ada media yang cocok dengan &ldquo;{mediaQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setMediaQuery('');
                setActiveGroup('Semua');
              }}
              className="text-xs font-bold text-[#0E7490] hover:underline cursor-pointer"
            >
              Tampilkan semua media di program ini
            </button>
          </div>
        ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3.5">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              className="group text-left bg-white border-2 border-[#b7e3ee] hover:border-[#2ea3b8] rounded-2xl p-2.5 transition-all cursor-zoom-in flex flex-col shadow-xs hover:shadow-md focus-visible:outline-2 focus-visible:outline-[#134168]"
            >
              <div className="relative w-full aspect-[3/4] rounded-lg overflow-hidden bg-[#e3f5f8]">
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                />
                <span className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-2 right-2 w-8 h-8 rounded-full bg-[#092238]/85 text-white flex items-center justify-center">
                  <ZoomIn className="w-4 h-4" />
                </span>
              </div>

              <span className="mt-2.5 mb-1 inline-block px-2.5 py-0.5 rounded-full bg-[#092238] text-white text-[11px] font-semibold w-max">
                {item.group}
              </span>
              <span className="text-sm font-bold text-[#0f2336] leading-snug">
                {item.title}
              </span>
            </button>
          ))}
        </div>
        )}
      </div>

      {/* Fullscreen Lightbox Modal (#lb) */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-[#050F1C]/92 backdrop-blur-xs flex flex-col items-center justify-center p-4 gap-3"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="w-full max-w-4xl flex items-center justify-between gap-3 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#5fd3e6]">{lightboxItem.group}</p>
              <h2 className="text-sm sm:text-base font-bold truncate">{lightboxItem.title}</h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href={lightboxItem.src}
                download={`${lightboxItem.title.replace(/\s+/g, '_')}.jpg`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-semibold transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Unduh</span>
              </a>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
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
            {lightboxIndex > 0 && (
              <button
                type="button"
                onClick={() => setLightboxItem(filteredItems[lightboxIndex - 1])}
                aria-label="Media sebelumnya"
                className="absolute left-2 sm:-left-12 z-10 w-10 h-10 rounded-full bg-[#092238]/90 hover:bg-[#2ea3b8] text-white hover:text-[#092238] border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <img
              src={lightboxItem.src}
              alt={lightboxItem.title}
              referrerPolicy="no-referrer"
              className="max-w-[92vw] max-h-[78vh] rounded-xl bg-white object-contain shadow-2xl"
            />

            {lightboxIndex < filteredItems.length - 1 && (
              <button
                type="button"
                onClick={() => setLightboxItem(filteredItems[lightboxIndex + 1])}
                aria-label="Media berikutnya"
                className="absolute right-2 sm:-right-12 z-10 w-10 h-10 rounded-full bg-[#092238]/90 hover:bg-[#2ea3b8] text-white hover:text-[#092238] border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          <p className="text-xs text-slate-300">
            Klik area gelap atau tekan Esc untuk menutup · {lightboxIndex + 1} / {filteredItems.length}
          </p>
        </div>
      )}
    </div>
  );
}
