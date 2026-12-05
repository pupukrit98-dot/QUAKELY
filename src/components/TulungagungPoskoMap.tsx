import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import {
  CheckCircle2,
  Clock,
  Compass,
  HeartHandshake,
  Lock,
  MapPin,
  ShieldCheck,
  Smile,
  Users,
} from 'lucide-react';
import {
  MISSIONS,
  TULUNGAGUNG_POSKOS,
  type MissionItem,
  type TulungagungPosko,
} from '../data/missions';

interface TulungagungPoskoMapProps {
  onOpenMission: (mission: MissionItem) => void;
  compact?: boolean;
}

function createPoskoPopupElement(posko: TulungagungPosko, index: number): HTMLElement {
  const wrap = document.createElement('div');
  wrap.style.fontFamily = '"Plus Jakarta Sans", sans-serif';
  wrap.style.minWidth = '210px';
  wrap.style.color = '#0B2247';

  const badge = document.createElement('div');
  badge.textContent = `Posko ${index + 1} · ${posko.kecamatan}`;
  badge.style.fontSize = '11px';
  badge.style.fontWeight = '700';
  badge.style.color = '#0369A1';
  wrap.appendChild(badge);

  const title = document.createElement('div');
  title.textContent = posko.name;
  title.style.fontSize = '14px';
  title.style.fontWeight = '800';
  title.style.marginTop = '2px';
  wrap.appendChild(title);

  const status = document.createElement('div');
  status.textContent = `Status: ${posko.status}`;
  status.style.fontSize = '11px';
  status.style.fontWeight = '700';
  status.style.marginTop = '4px';
  status.style.color = posko.status === 'Buka & Melayani' ? '#047857' : '#B45309';
  wrap.appendChild(status);

  const stats = document.createElement('div');
  stats.textContent = `Total ${posko.totalActivities} kegiatan (Anak ${posko.childrenActivities} · Orang Tua ${posko.parentActivities} · Lansia ${posko.elderlyActivities})`;
  stats.style.fontSize = '12px';
  stats.style.marginTop = '6px';
  stats.style.lineHeight = '1.4';
  wrap.appendChild(stats);

  const hours = document.createElement('div');
  hours.textContent = posko.hours;
  hours.style.fontSize = '11px';
  hours.style.color = '#475569';
  hours.style.marginTop = '4px';
  wrap.appendChild(hours);

  return wrap;
}

function createPinIcon(index: number, isOpen: boolean, isSelected: boolean): L.DivIcon {
  const bg = isOpen ? '#10B981' : '#F59E0B';
  const ring = isSelected ? '0 0 0 5px rgba(56,189,248,0.55)' : '0 2px 8px rgba(6,19,41,0.45)';
  const size = isSelected ? 34 : 28;

  return L.divIcon({
    className: 'quakely-posko-pin',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2],
    html: `<div style="width:${size}px;height:${size}px;border-radius:9999px;background:${bg};border:3px solid #FFFFFF;color:#061329;font-weight:800;font-size:${isSelected ? 14 : 12}px;display:flex;align-items:center;justify-content:center;box-shadow:${ring};font-family:'JetBrains Mono',monospace;">${index + 1}</div>`,
  });
}

export function TulungagungPoskoMap({
  onOpenMission,
  compact = false,
}: TulungagungPoskoMapProps) {
  const [selectedPoskoId, setSelectedPoskoId] = useState<string | null>(null);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});

  const selectedPosko: TulungagungPosko | null =
    TULUNGAGUNG_POSKOS.find((p) => p.id === selectedPoskoId) ?? null;

  const totalAllActivities = TULUNGAGUNG_POSKOS.reduce(
    (sum, p) => sum + p.totalActivities,
    0
  );
  const totalChildren = TULUNGAGUNG_POSKOS.reduce(
    (sum, p) => sum + p.childrenActivities,
    0
  );
  const totalParents = TULUNGAGUNG_POSKOS.reduce(
    (sum, p) => sum + p.parentActivities,
    0
  );
  const totalElderly = TULUNGAGUNG_POSKOS.reduce(
    (sum, p) => sum + p.elderlyActivities,
    0
  );

  const careMapMission = MISSIONS.find((m) => m.id === 'mission-05');

  const displayStats = selectedPosko
    ? {
        heading: `${selectedPosko.kecamatan} — ${selectedPosko.name}`,
        total: selectedPosko.totalActivities,
        children: selectedPosko.childrenActivities,
        parents: selectedPosko.parentActivities,
        elderly: selectedPosko.elderlyActivities,
        status: selectedPosko.status,
      }
    : {
        heading: 'Gabungan 3 Posko Wilayah Tulungagung',
        total: totalAllActivities,
        children: totalChildren,
        parents: totalParents,
        elderly: totalElderly,
        status: '3 Posko Aktif',
      };

  // Initialize Leaflet + OpenStreetMap
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapInstanceRef.current) return;

    const bounds = L.latLngBounds(
      TULUNGAGUNG_POSKOS.map((p) => [p.lat, p.lng] as [number, number])
    );

    const map = L.map(container, {
      center: [-8.0728, 111.9031],
      zoom: 12,
      scrollWheelZoom: false,
      attributionControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    map.fitBounds(bounds, { padding: [46, 46], maxZoom: 13 });

    // Subtle connecting corridor line between the 3 poskos
    L.polyline(
      TULUNGAGUNG_POSKOS.map((p) => [p.lat, p.lng] as [number, number]),
      {
        color: '#0284C7',
        weight: 2.5,
        dashArray: '6 6',
        opacity: 0.65,
      }
    ).addTo(map);

    TULUNGAGUNG_POSKOS.forEach((posko, index) => {
      const isOpen = posko.status === 'Buka & Melayani';
      const marker = L.marker([posko.lat, posko.lng], {
        icon: createPinIcon(index, isOpen, false),
        title: `${posko.kecamatan} — ${posko.name}`,
      }).addTo(map);

      marker.bindTooltip(`${posko.kecamatan} (${posko.totalActivities} kegiatan)`, {
        direction: 'top',
        offset: [0, -14],
      });

      marker.bindPopup(createPoskoPopupElement(posko, index));

      marker.on('click', () => {
        setSelectedPoskoId(posko.id);
      });

      markersRef.current[posko.id] = marker;
    });

    mapInstanceRef.current = map;

    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize();
    });
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      map.remove();
      mapInstanceRef.current = null;
      markersRef.current = {};
    };
  }, []);

  // Sync selected posko state with Leaflet markers, camera, and popups
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    TULUNGAGUNG_POSKOS.forEach((posko, index) => {
      const marker = markersRef.current[posko.id];
      if (!marker) return;
      const isSelected = selectedPoskoId === posko.id;
      const isOpen = posko.status === 'Buka & Melayani';
      marker.setIcon(createPinIcon(index, isOpen, isSelected));
    });

    if (selectedPoskoId) {
      const target = TULUNGAGUNG_POSKOS.find((p) => p.id === selectedPoskoId);
      const targetMarker = markersRef.current[selectedPoskoId];
      if (target && targetMarker) {
        map.flyTo([target.lat, target.lng], 14, { duration: 0.6 });
        targetMarker.openPopup();
      }
    } else {
      const bounds = L.latLngBounds(
        TULUNGAGUNG_POSKOS.map((p) => [p.lat, p.lng] as [number, number])
      );
      map.fitBounds(bounds, { padding: [46, 46], maxZoom: 13 });
      map.closePopup();
    }
  }, [selectedPoskoId]);

  return (
    <section
      aria-labelledby="tulungagung-posko-heading"
      className="rounded-3xl bg-[#0D2144]/85 border border-sky-300/20 p-4 sm:p-6 backdrop-blur-md space-y-5"
    >
      {/* Header with Clear Friendly Language & Privacy Guarantee */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-sky-300">
            <MapPin className="w-4 h-4 shrink-0" />
            <span>Kabupaten Tulungagung, Jawa Timur · OpenStreetMap</span>
          </div>
          <h2
            id="tulungagung-posko-heading"
            className="text-lg sm:text-xl font-bold text-white mt-1 text-balance"
          >
            Peta Posko &amp; Kegiatan Psikososial (Ramah Anak, Orang Tua &amp; Lansia)
          </h2>
          <p className="text-xs sm:text-sm text-slate-200 mt-1 max-w-2xl leading-relaxed">
            Ketuk penanda nomor 1, 2, atau 3 pada peta OpenStreetMap atau pilih posko di samping untuk melihat jumlah kegiatan gabungan tanpa menyimpan identitas penyintas.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-200 text-xs font-medium">
            <Lock className="w-3.5 h-3.5 shrink-0" />
            <span>Tanpa Nama &amp; Identitas Penyintas</span>
          </div>
          {careMapMission && (
            <button
              type="button"
              onClick={() => onOpenMission(careMapMission)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Buka Care Map (Misi 05)</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Split: Interactive Leaflet OpenStreetMap + 3 Posko Aggregate Summary */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        {/* Left: Leaflet OpenStreetMap */}
        <div className="xl:col-span-7 rounded-2xl bg-[#071630] border border-sky-300/20 p-4 flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="text-xs sm:text-sm font-bold text-white">
              Peta Persebaran 3 Posko — Tulungagung (OpenStreetMap)
            </span>
            {selectedPosko && (
              <button
                type="button"
                onClick={() => setSelectedPoskoId(null)}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-semibold text-sky-200 transition-colors cursor-pointer"
              >
                Tampilkan Semua 3 Posko
              </button>
            )}
          </div>

          <div
            className={`relative z-0 isolate w-full rounded-xl overflow-hidden border border-sky-300/20 bg-[#0A2044] ${
              compact ? 'h-[310px] sm:h-[340px]' : 'h-[360px] sm:h-[400px]'
            }`}
          >
            <div
              ref={mapContainerRef}
              className="w-full h-full"
              aria-label="Peta interaktif OpenStreetMap lokasi 3 posko di Kecamatan Tulungagung, Kecamatan Kedungwaru, dan Kecamatan Boyolangu"
            />
          </div>

          {/* Simple Legend Easy for Children & Elderly */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-200">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block" />
                <span>Buka &amp; Melayani Setiap Hari</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-amber-400 inline-block" />
                <span>Siaga Terjadwal</span>
              </span>
            </div>
            <span className="inline-flex items-center gap-1 text-slate-300">
              <Compass className="w-3.5 h-3.5 text-sky-300" />
              <span>Geser &amp; ketuk pin nomor 1, 2, atau 3</span>
            </span>
          </div>
        </div>

        {/* Right: Aggregate Activity Numbers + 3 Posko Cards */}
        <div className="xl:col-span-5 flex flex-col justify-between gap-3.5">
          {/* Aggregate Numbers Summary Box */}
          <div className="rounded-2xl bg-gradient-to-br from-[#F4F8FF] to-[#DFECFE] text-[#0B2247] p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-sky-800">{displayStats.status}</p>
                <h3 className="text-sm sm:text-base font-bold text-[#0B2247]">
                  {displayStats.heading}
                </h3>
              </div>
              <div className="text-right">
                <p className="text-2xl font-extrabold text-[#0B2247] font-mono tabular-nums leading-none">
                  {displayStats.total}
                </p>
                <p className="text-[11px] font-medium text-slate-600 mt-0.5">Total Kegiatan</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 mt-3.5">
              <div className="rounded-xl bg-white/80 border border-slate-200/80 p-2.5">
                <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-600">
                  <Smile className="w-3.5 h-3.5 text-sky-700 shrink-0" />
                  <span>Anak-Anak</span>
                </div>
                <p className="text-lg font-extrabold text-[#0B2247] font-mono tabular-nums mt-1">
                  {displayStats.children}
                </p>
              </div>
              <div className="rounded-xl bg-white/80 border border-slate-200/80 p-2.5">
                <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-600">
                  <Users className="w-3.5 h-3.5 text-sky-700 shrink-0" />
                  <span>Orang Tua</span>
                </div>
                <p className="text-lg font-extrabold text-[#0B2247] font-mono tabular-nums mt-1">
                  {displayStats.parents}
                </p>
              </div>
              <div className="rounded-xl bg-white/80 border border-slate-200/80 p-2.5">
                <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-600">
                  <HeartHandshake className="w-3.5 h-3.5 text-sky-700 shrink-0" />
                  <span>Lansia</span>
                </div>
                <p className="text-lg font-extrabold text-[#0B2247] font-mono tabular-nums mt-1">
                  {displayStats.elderly}
                </p>
              </div>
            </div>

            {selectedPosko && (
              <div className="mt-3 pt-3 border-t border-slate-300/70 text-xs text-slate-700 space-y-1">
                <p className="font-semibold text-[#0B2247]">{selectedPosko.address}</p>
                <p className="flex items-center gap-1.5 text-slate-600">
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span>{selectedPosko.hours}</span>
                </p>
                <p className="leading-relaxed">{selectedPosko.friendlyNote}</p>
              </div>
            )}
          </div>

          {/* List of 3 Posko Buttons */}
          <div className="space-y-2.5">
            {TULUNGAGUNG_POSKOS.map((posko, index) => {
              const isSelected = selectedPoskoId === posko.id;
              const isOpen = posko.status === 'Buka & Melayani';
              const barPercent = Math.round((posko.totalActivities / 50) * 100);
              return (
                <button
                  key={posko.id}
                  type="button"
                  onClick={() =>
                    setSelectedPoskoId((cur) => (cur === posko.id ? null : posko.id))
                  }
                  className={`w-full text-left rounded-2xl p-3.5 border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-sky-500/20 border-sky-300 shadow-sm'
                      : 'bg-[#08162E]/75 border-sky-300/15 hover:bg-white/8'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-extrabold font-mono shrink-0 ${
                          isOpen
                            ? 'bg-emerald-400 text-slate-950'
                            : 'bg-amber-400 text-slate-950'
                        }`}
                      >
                        {index + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-sky-300 truncate">
                          {posko.kecamatan}
                        </p>
                        <p className="text-sm font-bold text-white truncate">{posko.name}</p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-sm font-extrabold text-white font-mono tabular-nums">
                        {posko.totalActivities} kegiatan
                      </span>
                      <p
                        className={`text-[11px] font-semibold flex items-center justify-end gap-1 ${
                          isOpen ? 'text-emerald-300' : 'text-amber-300'
                        }`}
                      >
                        <CheckCircle2 className="w-3 h-3 shrink-0" />
                        <span>{posko.status}</span>
                      </p>
                    </div>
                  </div>

                  {/* Clean horizontal activity bar */}
                  <div className="mt-2.5 h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        isOpen ? 'bg-sky-400' : 'bg-amber-400'
                      }`}
                      style={{ width: `${Math.min(barPercent, 100)}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* UTS Product Checklist Reassurance */}
          <div className="rounded-xl bg-[#08162E]/70 border border-sky-300/15 px-3.5 py-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-sky-200">
            <span className="inline-flex items-center gap-1 font-semibold text-white">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
              Prinsip Layanan:
            </span>
            <span>Data Agregat</span>
            <span aria-hidden="true">·</span>
            <span>Navigasi Mudah</span>
            <span aria-hidden="true">·</span>
            <span>Status Jelas</span>
            <span aria-hidden="true">·</span>
            <span>Tidak Menyimpan Identitas Penyintas</span>
          </div>
        </div>
      </div>
    </section>
  );
}
