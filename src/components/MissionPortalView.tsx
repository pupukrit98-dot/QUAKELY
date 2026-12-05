import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  Info,
  RefreshCw,
  Star,
} from 'lucide-react';
import { MISSIONS, type MissionItem } from '../data/missions';
import { MissionIcon } from './MissionIcon';

interface MissionPortalViewProps {
  mission: MissionItem;
  onSelectMission: (mission: MissionItem) => void;
  onBackHome: () => void;
  isFavorite: boolean;
  onToggleFavorite: (missionId: string) => void;
}

export function MissionPortalView({
  mission,
  onSelectMission,
  onBackHome,
  isFavorite,
  onToggleFavorite,
}: MissionPortalViewProps) {
  const [reloadKey, setReloadKey] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [showEmbedNotice, setShowEmbedNotice] = useState(true);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(mission.url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleReload = () => {
    setIsLoading(true);
    setReloadKey((k) => k + 1);
  };

  const handleSwitchMission = (next: MissionItem) => {
    if (next.id === mission.id) return;
    setIsLoading(true);
    setReloadKey((k) => k + 1);
    onSelectMission(next);
  };

  return (
    <div className="flex flex-col gap-4 h-full min-h-[calc(100vh-140px)]">
      {/* Top Portal Control Bar */}
      <div className="rounded-2xl bg-[#0D2144]/90 border border-sky-300/20 px-4 py-3.5 backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-slate-100 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Kembali</span>
            </button>

            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-sky-100 text-[#0B2247] flex items-center justify-center shrink-0">
                <MissionIcon iconKey={mission.iconKey} className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs text-sky-300/90">
                  <span className="font-semibold">{mission.groupLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{mission.code}</span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{mission.category}</span>
                </div>
                <h1 className="text-base sm:text-lg font-bold text-white truncate">
                  {mission.title}
                </h1>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            <button
              type="button"
              onClick={() => onToggleFavorite(mission.id)}
              title={isFavorite ? 'Hapus dari favorit' : 'Simpan ke favorit'}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400 ${
                isFavorite
                  ? 'bg-amber-400/20 border-amber-300/40 text-amber-200'
                  : 'bg-white/5 border-white/15 text-slate-200 hover:bg-white/10'
              }`}
            >
              <Star className={`w-3.5 h-3.5 ${isFavorite ? 'fill-amber-300 text-amber-300' : ''}`} />
              <span className="hidden sm:inline">{isFavorite ? 'Tersimpan' : 'Favorit'}</span>
            </button>

            <button
              type="button"
              onClick={handleReload}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Muat Ulang</span>
            </button>

            <button
              type="button"
              onClick={handleCopyUrl}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{copied ? 'Tersalin' : 'Salin Tautan'}</span>
            </button>

            <a
              href={mission.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
            >
              <span>Buka di Tab Baru</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Horizontal Mission Switcher */}
        <div className="mt-3 pt-3 border-t border-white/10 flex items-center gap-1.5 overflow-x-auto pb-1">
          {MISSIONS.map((item) => {
            const active = item.id === mission.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSwitchMission(item)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400 ${
                  active
                    ? 'bg-sky-400 text-slate-950 shadow-sm'
                    : 'bg-white/5 text-slate-300 hover:bg-white/12 hover:text-white'
                }`}
              >
                {item.groupLabel} · {item.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Helpful compatibility notice for Google Apps Script X-Frame-Options */}
      {showEmbedNotice && (
        <div className="rounded-xl bg-sky-950/70 border border-sky-400/25 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs text-sky-100">
          <div className="flex items-center gap-2.5 min-w-0">
            <Info className="w-4 h-4 text-sky-300 shrink-0" />
            <p className="leading-relaxed">
              Portal memuat langsung tautan resmi <span className="font-semibold">{mission.title}</span>. Jika layanan eksternal membatasi tampilan dalam bingkai (layar kosong/ditolak browser), silakan klik{' '}
              <a
                href={mission.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-sky-300 hover:text-white"
              >
                Buka di Tab Baru
              </a>
              .
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowEmbedNotice(false)}
            className="text-sky-300 hover:text-white font-medium px-2 py-1 rounded-md hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Tutup Info
          </button>
        </div>
      )}

      {/* Embedded Web Frame Container */}
      <div className="relative flex-1 min-h-[540px] rounded-2xl overflow-hidden border border-sky-300/25 bg-white shadow-xl">
        {isLoading && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#091A38] text-slate-200 p-6 text-center">
            <div className="w-10 h-10 rounded-full border-2 border-sky-400/30 border-t-sky-400 animate-spin mb-3" />
            <p className="text-sm font-semibold text-white">
              Menghubungkan ke {mission.groupLabel}: {mission.title}
            </p>
            <p className="text-xs text-slate-400 mt-1 max-w-md">
              Memuat halaman web eksternal ke dalam portal Quakely...
            </p>
          </div>
        )}

        <iframe
          key={`${mission.id}-${reloadKey}`}
          src={mission.url}
          title={`${mission.groupLabel} — ${mission.title}`}
          className="w-full h-full min-h-[540px] border-0 bg-white"
          onLoad={() => setIsLoading(false)}
          referrerPolicy="no-referrer-when-downgrade"
          allow="geolocation; clipboard-read; clipboard-write"
        />
      </div>
    </div>
  );
}
