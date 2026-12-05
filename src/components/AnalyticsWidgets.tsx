import React, { useState } from 'react';
import {
  AlertOctagon,
  ArrowRight,
  BarChart3,
  Heart,
  ShieldCheck,
} from 'lucide-react';
import {
  IMPORTANT_NOTICES,
  MISSIONS,
  PSYCHOSOCIAL_BREAKDOWN,
  WEEKLY_ACTIVITY,
  type MissionItem,
} from '../data/missions';

interface AnalyticsWidgetsProps {
  onOpenMission: (mission: MissionItem) => void;
  onOpenMonitoring: () => void;
  onOpenNoticesModal: () => void;
  minimal?: boolean;
}

export function AnalyticsWidgets({
  onOpenMission,
  onOpenMonitoring,
  onOpenNoticesModal,
  minimal = true,
}: AnalyticsWidgetsProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [activeSegmentId, setActiveSegmentId] = useState<string | null>(null);

  const points = WEEKLY_ACTIVITY;
  const maxVal = 160;
  const chartW = 340;
  const chartH = 128;
  const padX = 28;
  const padY = 14;
  const usableW = chartW - padX * 2;
  const usableH = chartH - padY * 2;

  const coords = points.map((p, idx) => {
    const x = padX + (idx / Math.max(1, points.length - 1)) * usableW;
    const y = padY + (1 - p.value / maxVal) * usableH;
    return { ...p, x, y };
  });

  const linePath = coords
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');
  const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${(
    chartH - padY
  ).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(chartH - padY).toFixed(1)} Z`;

  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  let cumulativePercent = 0;

  const activeSegment = PSYCHOSOCIAL_BREAKDOWN.find((s) => s.id === activeSegmentId);
  const leadNotice = IMPORTANT_NOTICES[0];

  const handleOpenById = (missionId: string) => {
    const target = MISSIONS.find((m) => m.id === missionId);
    if (target) onOpenMission(target);
  };

  return (
    <section
      aria-label="Ringkasan Aktivitas, Layanan, dan Informasi Penting"
      className="grid grid-cols-1 lg:grid-cols-3 gap-4"
    >
      {/* 1. Dashboard Aktivitas */}
      <div className="rounded-2xl bg-[#0D2144]/82 border border-sky-300/25 p-4 sm:p-5 backdrop-blur-md flex flex-col justify-between">
        <div className="flex items-center justify-between gap-2 mb-2">
          <button
            type="button"
            onClick={onOpenMonitoring}
            className="flex items-center gap-2 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400 rounded-md"
          >
            <BarChart3 className="w-4 h-4 text-white shrink-0" />
            <h2 className="text-sm sm:text-base font-bold text-white group-hover:text-sky-200 transition-colors">
              Dashboard Aktivitas
            </h2>
          </button>

          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-500/25 border border-emerald-400/35 text-emerald-300 text-xs font-bold tabular-nums">
            ↑ 12%
          </span>
        </div>

        <div className="relative">
          <svg
            viewBox={`0 0 ${chartW} ${chartH + 22}`}
            className="w-full h-38 overflow-visible"
            role="img"
            aria-label="Grafik tren aktivitas layanan psikososial"
          >
            <defs>
              <linearGradient id="activityFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.02" />
              </linearGradient>
            </defs>

            {/* Grid lines */}
            {[0, 50, 100, 150].map((tick) => {
              const yPos = padY + (1 - tick / maxVal) * usableH;
              return (
                <g key={tick}>
                  <line
                    x1={padX}
                    y1={yPos}
                    x2={chartW - 10}
                    y2={yPos}
                    stroke="#93C5FD"
                    strokeOpacity="0.16"
                    strokeDasharray="3 3"
                  />
                  <text
                    x={padX - 8}
                    y={yPos + 3.5}
                    textAnchor="end"
                    fill="#CBD5E1"
                    fontSize="10"
                    className="font-mono tabular-nums"
                  >
                    {tick}
                  </text>
                </g>
              );
            })}

            <path d={areaPath} fill="url(#activityFill)" />
            <path
              d={linePath}
              fill="none"
              stroke="#93C5FD"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {coords.map((pt, idx) => {
              const isHovered = hoveredIdx === idx;
              return (
                <g
                  key={pt.label}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isHovered ? 6 : 4.2}
                    fill="#FFFFFF"
                    stroke="#38BDF8"
                    strokeWidth="2.2"
                  />
                  <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />
                  <text
                    x={pt.x}
                    y={chartH + 11}
                    textAnchor="middle"
                    fill={isHovered ? '#FFFFFF' : '#E2E8F0'}
                    fontSize="10.5"
                    fontWeight={isHovered ? '600' : '400'}
                  >
                    {pt.label}
                  </text>

                  {isHovered && (
                    <g
                      transform={`translate(${Math.min(
                        Math.max(pt.x - 38, 12),
                        chartW - 88
                      )}, ${Math.max(pt.y - 32, 2)})`}
                    >
                      <rect
                        width="76"
                        height="22"
                        rx="6"
                        fill="#061329"
                        stroke="#38BDF8"
                        strokeOpacity="0.55"
                      />
                      <text
                        x="38"
                        y="14.5"
                        textAnchor="middle"
                        fill="#F0F9FF"
                        fontSize="10"
                        fontWeight="600"
                        className="font-mono tabular-nums"
                      >
                        {pt.sessions} sesi
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* 2. Layanan Psikososial */}
      <div className="relative overflow-hidden rounded-2xl bg-[#0D2144]/82 border border-sky-300/25 p-4 sm:p-5 backdrop-blur-md flex flex-col justify-between">
        {/* Subtle decorative bottom wave matching screenshot */}
        <svg
          viewBox="0 0 400 70"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 w-full h-14 pointer-events-none opacity-35"
          aria-hidden="true"
        >
          <path
            d="M0 45C95 20 185 60 280 35C340 20 375 30 400 40V70H0V45Z"
            fill="#1D4ED8"
            fillOpacity="0.35"
          />
          <path
            d="M0 52C110 34 210 64 315 44C360 36 385 40 400 48"
            fill="none"
            stroke="#38BDF8"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
        </svg>

        <div className="relative z-10 flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-white shrink-0" />
            <h2 className="text-sm sm:text-base font-bold text-white">Layanan Psikososial</h2>
          </div>
          {!minimal && activeSegment && (
            <button
              type="button"
              onClick={() => handleOpenById(activeSegment.relatedMissionId)}
              className="text-xs text-sky-300 hover:text-white font-medium inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Buka Misi</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          )}
        </div>

        <div className="relative z-10 flex items-center gap-4 sm:gap-5 my-auto">
          <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
            <svg viewBox="0 0 110 110" className="w-full h-full -rotate-90">
              <circle
                cx="55"
                cy="55"
                r={radius}
                fill="none"
                stroke="#1B396B"
                strokeWidth="12"
              />
              {PSYCHOSOCIAL_BREAKDOWN.map((seg) => {
                const dashArray = `${(seg.percent / 100) * circumference} ${circumference}`;
                const dashOffset = -((cumulativePercent / 100) * circumference);
                cumulativePercent += seg.percent;
                const highlighted = activeSegmentId === seg.id;
                return (
                  <circle
                    key={seg.id}
                    cx="55"
                    cy="55"
                    r={radius}
                    fill="none"
                    stroke={seg.color}
                    strokeWidth={highlighted ? 14 : 12}
                    strokeDasharray={dashArray}
                    strokeDashoffset={dashOffset}
                    strokeLinecap="round"
                    className="transition-all duration-200 cursor-pointer"
                    onMouseEnter={() => setActiveSegmentId(seg.id)}
                    onMouseLeave={() => setActiveSegmentId(null)}
                    onClick={() => handleOpenById(seg.relatedMissionId)}
                  />
                );
              })}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
              <span className="text-xl font-bold text-white tabular-nums leading-none">
                {activeSegment ? activeSegment.count.toLocaleString('id-ID') : '1.248'}
              </span>
              <span className="text-[10px] text-slate-200 mt-1">
                {activeSegment ? 'Sesi Aktif' : 'Total Layanan'}
              </span>
            </div>
          </div>

          <div className="flex-1 min-w-0 space-y-2">
            {PSYCHOSOCIAL_BREAKDOWN.map((seg) => {
              const isSelected = activeSegmentId === seg.id;
              return (
                <button
                  key={seg.id}
                  type="button"
                  onMouseEnter={() => setActiveSegmentId(seg.id)}
                  onMouseLeave={() => setActiveSegmentId(null)}
                  onClick={() => handleOpenById(seg.relatedMissionId)}
                  className={`w-full flex items-center justify-between gap-2 px-2 py-1 rounded-lg text-left transition-colors cursor-pointer ${
                    isSelected ? 'bg-white/10' : 'hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: seg.color }}
                    />
                    <span className="text-xs text-slate-100 truncate">{seg.label}</span>
                  </div>
                  <span className="text-xs font-semibold text-slate-100 tabular-nums shrink-0">
                    {seg.percent}%
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. Informasi Penting */}
      <div className="rounded-2xl bg-[#0D2144]/82 border border-sky-300/25 p-4 sm:p-5 backdrop-blur-md flex flex-col justify-between">
        <div className="flex items-center gap-2 mb-2.5">
          <ShieldCheck className="w-4 h-4 text-white shrink-0" />
          <h2 className="text-sm sm:text-base font-bold text-white">Informasi Penting</h2>
        </div>

        <button
          type="button"
          onClick={() => handleOpenById(leadNotice.targetMissionId)}
          className="w-full text-left rounded-xl bg-gradient-to-br from-[#F4F8FF] to-[#DFECFE] p-2.5 flex items-center gap-3 text-[#0B2247] hover:brightness-105 transition-all cursor-pointer group focus-visible:outline-2 focus-visible:outline-sky-300"
        >
          <div className="w-24 h-20 rounded-lg overflow-hidden shrink-0 border border-slate-300/70 bg-slate-200">
            <img
              src="/assets/quakely/seismograph-thumb.png"
              alt="Grafik seismograf gempa"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 text-rose-600 font-bold text-xs sm:text-sm">
              <AlertOctagon className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{leadNotice.title}</span>
            </div>
            <p className="text-xs text-slate-800 mt-1 line-clamp-2 leading-snug">
              {leadNotice.summary}
            </p>
            <p className="text-[11px] text-slate-500 mt-1.5">{leadNotice.timeAgo}</p>
          </div>
        </button>

        <div className="flex items-center justify-end mt-2.5">
          <button
            type="button"
            onClick={onOpenNoticesModal}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-100 hover:text-sky-200 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400 rounded-md px-1 py-0.5"
          >
            <span>Lihat Semua</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
