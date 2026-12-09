import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  BarChart2,
  Bell,
  BookOpen,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  FolderKanban,
  HeartHandshake,
  Home,
  MapPin,
  Menu,
  Package,
  Phone,
  Search,
  Settings,
  Star,
  User,
  X,
} from 'lucide-react';
import {
  IMPORTANT_NOTICES,
  MISSIONS,
  TULUNGAGUNG_POSKOS,
  type MissionItem,
} from './data/missions';
import { AID_CATALOG_ITEMS, AID_CATEGORIES } from './data/aidLogisticsData';
import { EMERGENCY_HOTLINES, SOP_SECTIONS } from './data/mission01Data';
import { PulseDivider } from './components/QuakelyArtwork';
import { MissionIcon } from './components/MissionIcon';
import { MissionPortalView } from './components/MissionPortalView';
import { Mission01SopView } from './components/Mission01SopView';
import { Mission02PanduanView } from './components/Mission02PanduanView';
import { Mission06MediaView } from './components/Mission06MediaView';
import { Mission07TanggapRasaView } from './components/Mission07TanggapRasaView';
import { Mission08JejaringView } from './components/Mission08JejaringView';
import { Mission10MonevView } from './components/Mission10MonevView';
import { PoskoAidView } from './components/PoskoAidView';
import { AnalyticsWidgets } from './components/AnalyticsWidgets';
import {
  DashboardAnalyticsView,
  HelpDirectoryView,
  MonitoringView,
  ServicesDirectoryView,
  SettingsView,
  ToolkitCatalogView,
  type OpenMode,
} from './components/SubViews';

type NavTab =
  | 'beranda'
  | 'dashboard'
  | 'layanan'
  | 'katalog'
  | 'monitoring'
  | 'direktori'
  | 'logistik'
  | 'pengaturan';

interface NavItem {
  id: NavTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'beranda', label: 'Beranda', icon: Home },
  { id: 'dashboard', label: 'Dashboard', icon: BarChart2 },
  { id: 'layanan', label: 'Layanan', icon: HeartHandshake },
  { id: 'katalog', label: 'Katalog Perangkat', icon: FolderKanban },
  { id: 'monitoring', label: 'Monitoring', icon: Activity },
  { id: 'direktori', label: 'Direktori Bantuan', icon: MapPin },
  { id: 'logistik', label: 'Bantuan Relawan', icon: Package },
  { id: 'pengaturan', label: 'Pengaturan', icon: Settings },
];

const PREFS_STORAGE_KEY = 'quakely_prefs_v1';

interface StoredPrefs {
  openMode?: OpenMode;
  favoriteIds?: string[];
  recentIds?: string[];
  largeText?: boolean;
}

function readStoredPrefs(): StoredPrefs {
  try {
    const raw = window.localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as StoredPrefs;
  } catch {
    return {};
  }
}

export default function App() {
  const initialPrefs = useMemo(() => readStoredPrefs(), []);
  const [activeTab, setActiveTab] = useState<NavTab>('beranda');
  const [activeMission, setActiveMission] = useState<MissionItem | null>(null);
  const [mission01FocusSop, setMission01FocusSop] = useState<string | null>(null);
  const [openMode, setOpenMode] = useState<OpenMode>(initialPrefs.openMode ?? 'portal');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [noticesModalOpen, setNoticesModalOpen] = useState(false);
  const [unreadNotices, setUnreadNotices] = useState(true);
  const [favoriteIds, setFavoriteIds] = useState<string[]>(
    initialPrefs.favoriteIds ?? ['mission-05', 'mission-10']
  );
  const [recentIds, setRecentIds] = useState<string[]>(initialPrefs.recentIds ?? []);
  const [largeText, setLargeText] = useState<boolean>(initialPrefs.largeText ?? false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        PREFS_STORAGE_KEY,
        JSON.stringify({ openMode, favoriteIds, recentIds, largeText })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [openMode, favoriteIds, recentIds, largeText]);

  useEffect(() => {
    document.documentElement.style.fontSize = largeText ? '18px' : '';
    return () => {
      document.documentElement.style.fontSize = '';
    };
  }, [largeText]);

  useEffect(() => {
    const onGlobalKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
        return;
      }
      if (e.key === '/' && !isTyping) {
        e.preventDefault();
        searchInputRef.current?.focus();
        return;
      }
      if (e.key === 'Escape') {
        setSearchQuery('');
        setNotificationsOpen(false);
        setProfileMenuOpen(false);
        setNoticesModalOpen(false);
      }
    };
    window.addEventListener('keydown', onGlobalKeyDown);
    return () => window.removeEventListener('keydown', onGlobalKeyDown);
  }, []);

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!trimmedQuery) return [];
    return MISSIONS.filter(
      (m) =>
        m.title.toLowerCase().includes(trimmedQuery) ||
        m.groupLabel.toLowerCase().includes(trimmedQuery) ||
        m.code.toLowerCase().includes(trimmedQuery) ||
        m.shortDesc.toLowerCase().includes(trimmedQuery) ||
        m.keywords.some((k) => k.includes(trimmedQuery))
    );
  }, [trimmedQuery]);

  const sopSearchResults = useMemo(() => {
    if (!trimmedQuery) return [];
    return SOP_SECTIONS.filter(
      (s) =>
        s.sopNumber.toLowerCase().includes(trimmedQuery) ||
        s.title.toLowerCase().includes(trimmedQuery) ||
        s.subtitle.toLowerCase().includes(trimmedQuery) ||
        s.goal.toLowerCase().includes(trimmedQuery) ||
        s.triggers.some((t) => t.toLowerCase().includes(trimmedQuery))
    ).slice(0, 4);
  }, [trimmedQuery]);

  const poskoSearchResults = useMemo(() => {
    if (!trimmedQuery) return [];
    return TULUNGAGUNG_POSKOS.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmedQuery) ||
        p.kecamatan.toLowerCase().includes(trimmedQuery) ||
        p.address.toLowerCase().includes(trimmedQuery) ||
        p.highlights.some((h) => h.toLowerCase().includes(trimmedQuery))
    );
  }, [trimmedQuery]);

  const hotlineSearchResults = useMemo(() => {
    if (!trimmedQuery) return [];
    return EMERGENCY_HOTLINES.filter(
      (h) =>
        h.number.toLowerCase().includes(trimmedQuery) ||
        h.agency.toLowerCase().includes(trimmedQuery) ||
        h.purpose.toLowerCase().includes(trimmedQuery)
    ).slice(0, 3);
  }, [trimmedQuery]);

  const aidSearchResults = useMemo(() => {
    if (!trimmedQuery) return [];
    if (
      trimmedQuery === 'sembako' ||
      trimmedQuery === 'logistik' ||
      trimmedQuery === 'relawan'
    ) {
      return AID_CATALOG_ITEMS.slice(0, 4);
    }
    return AID_CATALOG_ITEMS.filter((item) => {
      const cat = AID_CATEGORIES.find((c) => c.id === item.category);
      return (
        item.name.toLowerCase().includes(trimmedQuery) ||
        item.targetNote.toLowerCase().includes(trimmedQuery) ||
        (cat?.label.toLowerCase().includes(trimmedQuery) ?? false) ||
        (cat?.ageRange.toLowerCase().includes(trimmedQuery) ?? false)
      );
    }).slice(0, 4);
  }, [trimmedQuery]);

  const totalSearchHits =
    searchResults.length +
    sopSearchResults.length +
    poskoSearchResults.length +
    hotlineSearchResults.length +
    aidSearchResults.length;

  const recordRecent = (missionId: string) => {
    setRecentIds((prev) => [missionId, ...prev.filter((id) => id !== missionId)].slice(0, 6));
  };

  const handleOpenMission = (mission: MissionItem, sopId?: string) => {
    recordRecent(mission.id);
    setSearchQuery('');
    setNotificationsOpen(false);
    setProfileMenuOpen(false);
    setNoticesModalOpen(false);
    setMission01FocusSop(sopId ?? null);

    if (
      openMode === 'newtab' &&
      mission.id !== 'mission-01' &&
      mission.id !== 'mission-02' &&
      mission.id !== 'mission-06' &&
      mission.id !== 'mission-07' &&
      mission.id !== 'mission-08' &&
      mission.id !== 'mission-10'
    ) {
      const anchor = document.createElement('a');
      anchor.href = mission.url;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      return;
    }

    setActiveMission(mission);
  };

  const handleToggleFavorite = (missionId: string) => {
    setFavoriteIds((prev) =>
      prev.includes(missionId) ? prev.filter((id) => id !== missionId) : [...prev, missionId]
    );
  };

  const handleSelectNav = (tab: NavTab) => {
    setActiveTab(tab);
    setActiveMission(null);
    setMobileMenuOpen(false);
    setNotificationsOpen(false);
    setProfileMenuOpen(false);
  };

  const isBerandaHome = !activeMission && activeTab === 'beranda';

  return (
    <div className="min-h-screen bg-[#081A36] text-slate-100 flex flex-col lg:flex-row">
      {/* Mobile Sidebar Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Left Sidebar Navigation matching exact screenshot */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-56 xl:w-60 bg-[#0C2241] border-r border-sky-300/15 flex flex-col justify-between transition-transform duration-200 lg:static lg:translate-x-0 shrink-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          <div className="relative pt-2 px-3 flex items-center justify-center">
            <button
              type="button"
              onClick={() => handleSelectNav('beranda')}
              className="w-full flex justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400 rounded-xl overflow-hidden"
            >
              <img
                src="/assets/quakely/sidebar-logo.png"
                alt="QUAKELY"
                className="w-48 h-auto object-contain select-none"
                referrerPolicy="no-referrer"
              />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden absolute top-3 right-3 p-1.5 rounded-lg text-slate-300 hover:bg-white/10"
              aria-label="Tutup menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav aria-label="Navigasi Utama" className="px-3 mt-1 space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = !activeMission && activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectNav(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-full text-sm font-medium transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-400 ${
                    isActive
                      ? 'bg-gradient-to-r from-[#3D5B8B]/85 to-[#254472]/85 text-white border border-sky-200/45 shadow-sm font-semibold'
                      : 'text-slate-100/90 hover:text-white hover:bg-white/8 border border-transparent'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Sidebar Slogan & Ruined City Artwork */}
        <div className="mt-4 overflow-hidden">
          <img
            src="/assets/quakely/sidebar-bottom.png"
            alt="Bersama, lebih siap menghadapi bencana"
            className="w-full h-auto block select-none"
            style={{
              maskImage: 'linear-gradient(to bottom, transparent 0%, black 14%)',
              WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 14%)',
            }}
            referrerPolicy="no-referrer"
          />
        </div>
      </aside>

      {/* Main Content Shell */}
      <div className="relative flex-1 min-w-0 flex flex-col bg-gradient-to-b from-[#17335D] via-[#0E2447] to-[#091A36]">
        {/* Seamless Full-Bleed Hero Banner Backdrop on Beranda */}
        {isBerandaHome && (
          <div className="absolute inset-x-0 top-0 pointer-events-none overflow-hidden">
            <div className="h-14 sm:h-16 bg-gradient-to-b from-[#13294B] to-[#244169]" />
            <div className="relative w-full">
              <img
                src="/assets/quakely/hero-banner.png"
                alt=""
                aria-hidden="true"
                className="w-full h-[130px] sm:h-[235px] lg:h-[275px] object-contain sm:object-cover object-center select-none"
                style={{
                  maskImage:
                    'linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, black 12%, black 85%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, black 12%, black 85%, transparent 100%)',
                }}
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        )}

        {/* Top Search & Action Bar */}
        <header
          className={`relative z-30 px-4 sm:px-6 ${
            isBerandaHome
              ? 'pt-3.5 pb-2 bg-transparent'
              : 'sticky top-0 py-3 bg-[#091B3A]/90 backdrop-blur-md border-b border-sky-300/15'
          }`}
        >
          <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 rounded-xl bg-white/10 hover:bg-white/15 text-white shrink-0 cursor-pointer"
                aria-label="Buka menu navigasi"
              >
                <Menu className="w-5 h-5" />
              </button>

              {/* Search Input matching screenshot */}
              <div className="relative flex-1 max-w-xl">
                <Search className="w-4 h-4 text-sky-100/90 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari layanan, SOP, posko, atau nomor darurat... (Tekan /)"
                  aria-label="Cari layanan, SOP, posko, atau nomor darurat"
                  className="w-full pl-11 pr-4 py-2 rounded-full bg-[#13294B]/70 backdrop-blur-md border border-sky-200/35 text-sm text-white placeholder:text-slate-200/80 focus:outline-none focus:border-sky-300 focus:bg-[#173668]/90 transition-colors"
                />

                {trimmedQuery.length > 0 && (
                  <div className="absolute left-0 right-0 mt-2 rounded-2xl bg-[#0D2144] border border-sky-300/25 shadow-2xl overflow-hidden z-50">
                    {totalSearchHits > 0 ? (
                      <div className="p-2 max-h-96 overflow-y-auto space-y-2">
                        {searchResults.length > 0 && (
                          <div>
                            <p className="px-2.5 pt-1 pb-1 text-[10px] font-bold uppercase tracking-wider text-sky-300">
                              Portal Misi &amp; Layanan
                            </p>
                            <div className="divide-y divide-white/5">
                              {searchResults.map((m) => (
                                <button
                                  key={m.id}
                                  type="button"
                                  onClick={() => handleOpenMission(m)}
                                  className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/10 text-left transition-colors cursor-pointer"
                                >
                                  <div className="w-9 h-9 rounded-lg bg-sky-100 text-[#0B2247] flex items-center justify-center shrink-0">
                                    <MissionIcon iconKey={m.iconKey} className="w-4 h-4" />
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <p className="text-xs text-sky-300 font-medium">
                                      {m.groupLabel} · {m.code}
                                    </p>
                                    <p className="text-sm font-semibold text-white truncate">
                                      {m.title}
                                    </p>
                                  </div>
                                  <ChevronRight className="w-4 h-4 text-sky-300 shrink-0" />
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {sopSearchResults.length > 0 && (
                          <div className="pt-1 border-t border-white/10">
                            <p className="px-2.5 pt-1 pb-1 text-[10px] font-bold uppercase tracking-wider text-sky-300">
                              Bab SOP (Mission 01)
                            </p>
                            <div className="divide-y divide-white/5">
                              {sopSearchResults.map((sop) => (
                                <button
                                  key={sop.id}
                                  type="button"
                                  onClick={() => {
                                    const m1 = MISSIONS.find((item) => item.id === 'mission-01');
                                    if (m1) handleOpenMission(m1, sop.id);
                                  }}
                                  className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/10 text-left transition-colors cursor-pointer"
                                >
                                  <div className="w-9 h-9 rounded-lg bg-sky-500/20 text-sky-200 flex items-center justify-center shrink-0">
                                    <BookOpen className="w-4 h-4" />
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <p className="text-xs text-sky-300 font-medium">
                                      {sop.sopNumber} · {sop.subtitle}
                                    </p>
                                    <p className="text-sm font-semibold text-white truncate">
                                      {sop.title}
                                    </p>
                                  </div>
                                  <ChevronRight className="w-4 h-4 text-sky-300 shrink-0" />
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {poskoSearchResults.length > 0 && (
                          <div className="pt-1 border-t border-white/10">
                            <p className="px-2.5 pt-1 pb-1 text-[10px] font-bold uppercase tracking-wider text-sky-300">
                              Posko Tulungagung
                            </p>
                            <div className="divide-y divide-white/5">
                              {poskoSearchResults.map((posko) => (
                                <button
                                  key={posko.id}
                                  type="button"
                                  onClick={() => {
                                    setSearchQuery('');
                                    handleSelectNav('direktori');
                                  }}
                                  className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/10 text-left transition-colors cursor-pointer"
                                >
                                  <div className="w-9 h-9 rounded-lg bg-emerald-500/20 text-emerald-200 flex items-center justify-center shrink-0">
                                    <MapPin className="w-4 h-4" />
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <p className="text-xs text-emerald-300 font-medium">
                                      {posko.kecamatan} · {posko.status}
                                    </p>
                                    <p className="text-sm font-semibold text-white truncate">
                                      {posko.name}
                                    </p>
                                  </div>
                                  <ChevronRight className="w-4 h-4 text-sky-300 shrink-0" />
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {hotlineSearchResults.length > 0 && (
                          <div className="pt-1 border-t border-white/10">
                            <p className="px-2.5 pt-1 pb-1 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                              Nomor Darurat Resmi
                            </p>
                            <div className="divide-y divide-white/5">
                              {hotlineSearchResults.map((hotline) => (
                                <button
                                  key={hotline.number}
                                  type="button"
                                  onClick={() => {
                                    setSearchQuery('');
                                    handleSelectNav('direktori');
                                  }}
                                  className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/10 text-left transition-colors cursor-pointer"
                                >
                                  <div className="w-9 h-9 rounded-lg bg-amber-500/20 text-amber-200 flex items-center justify-center shrink-0">
                                    <Phone className="w-4 h-4" />
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <p className="text-xs text-amber-300 font-bold tabular-nums">
                                      {hotline.number} · {hotline.agency}
                                    </p>
                                    <p className="text-xs text-slate-200 truncate">
                                      {hotline.purpose}
                                    </p>
                                  </div>
                                  <ChevronRight className="w-4 h-4 text-sky-300 shrink-0" />
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {aidSearchResults.length > 0 && (
                          <div className="pt-1 border-t border-white/10">
                            <p className="px-2.5 pt-1 pb-1 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                              Bantuan Relawan &amp; Kebutuhan Posko
                            </p>
                            <div className="divide-y divide-white/5">
                              {aidSearchResults.map((item) => {
                                const cat = AID_CATEGORIES.find((c) => c.id === item.category);
                                return (
                                  <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => {
                                      setSearchQuery('');
                                      handleSelectNav('logistik');
                                    }}
                                    className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/10 text-left transition-colors cursor-pointer"
                                  >
                                    <div className="w-9 h-9 rounded-lg bg-emerald-500/20 text-emerald-200 flex items-center justify-center shrink-0">
                                      <Package className="w-4 h-4" />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                      <p className="text-xs text-emerald-300 font-medium">
                                        {cat ? `${cat.label} (${cat.ageRange})` : item.category} · {item.unit}
                                      </p>
                                      <p className="text-sm font-semibold text-white truncate">
                                        {item.name}
                                      </p>
                                    </div>
                                    <ChevronRight className="w-4 h-4 text-sky-300 shrink-0" />
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="p-4 text-center text-xs text-slate-300">
                        Tidak ada layanan, SOP, posko, atau kontak yang cocok dengan &ldquo;{searchQuery}&rdquo;.
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Right Controls: Bell & Profile matching screenshot */}
            <div className="flex items-center gap-2.5 shrink-0">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setNotificationsOpen((o) => !o);
                    setProfileMenuOpen(false);
                    setUnreadNotices(false);
                  }}
                  aria-label="Informasi dan Peringatan Penting"
                  className="relative w-10 h-10 rounded-full bg-[#19335D]/75 hover:bg-white/20 border border-sky-200/35 flex items-center justify-center text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400"
                >
                  <Bell className="w-4 h-4" />
                  {unreadNotices && (
                    <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-rose-500" />
                  )}
                </button>

                {notificationsOpen && (
                  <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-[#0D2144] border border-sky-300/25 shadow-2xl p-3 z-50">
                    <div className="flex items-center justify-between px-1 pb-2 border-b border-white/10">
                      <span className="text-xs font-bold text-white">Pemberitahuan Terbaru</span>
                      <button
                        type="button"
                        onClick={() => {
                          setNotificationsOpen(false);
                          setNoticesModalOpen(true);
                        }}
                        className="text-[11px] font-semibold text-sky-300 hover:text-white cursor-pointer"
                      >
                        Lihat Semua
                      </button>
                    </div>
                    <div className="mt-2 space-y-1.5">
                      {IMPORTANT_NOTICES.map((notice) => {
                        const target = MISSIONS.find((m) => m.id === notice.targetMissionId);
                        return (
                          <button
                            key={notice.id}
                            type="button"
                            onClick={() => {
                              if (target) handleOpenMission(target);
                            }}
                            className="w-full text-left p-2.5 rounded-xl hover:bg-white/8 transition-colors cursor-pointer"
                          >
                            <p className="text-xs font-bold text-white">{notice.title}</p>
                            <p className="text-[11px] text-slate-300 mt-0.5 line-clamp-2">
                              {notice.summary}
                            </p>
                            <p className="text-[10px] text-sky-300 mt-1">{notice.timeAgo}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setProfileMenuOpen((o) => !o);
                    setNotificationsOpen(false);
                  }}
                  aria-label="Menu pengguna dan pengaturan cepat"
                  className="inline-flex items-center gap-1.5 h-10 pl-1.5 pr-2.5 rounded-full bg-[#19335D]/75 hover:bg-white/20 border border-sky-200/35 text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400"
                >
                  <div className="w-7 h-7 rounded-full bg-slate-100 text-[#0B2247] flex items-center justify-center">
                    <User className="w-4 h-4" />
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-200" />
                </button>

                {profileMenuOpen && (
                  <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-[#0D2144] border border-sky-300/25 shadow-2xl p-3 z-50">
                    <div className="px-2 pb-2.5 border-b border-white/10">
                      <p className="text-xs font-bold text-white">Portal Relawan &amp; Warga</p>
                      <p className="text-[11px] text-slate-300 mt-0.5">
                        Mode tautan: {openMode === 'portal' ? 'Di Dalam Dashboard' : 'Tab Baru'}
                      </p>
                    </div>
                    <div className="mt-2 space-y-1">
                      <button
                        type="button"
                        onClick={() => setLargeText((v) => !v)}
                        className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-white/10 text-xs text-slate-100 transition-colors cursor-pointer"
                      >
                        Ukuran Teks: {largeText ? 'Besar (Ramah Lansia) ✓' : 'Normal (Klik perbesar)'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setOpenMode(openMode === 'portal' ? 'newtab' : 'portal')}
                        className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-white/10 text-xs text-slate-100 transition-colors cursor-pointer"
                      >
                        Ubah buka tautan: {openMode === 'portal' ? 'Tab Baru Langsung' : 'Portal Terintegrasi'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelectNav('dashboard')}
                        className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-white/10 text-xs text-sky-300 font-semibold transition-colors cursor-pointer"
                      >
                        Peta Posko Tulungagung (OpenStreetMap)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelectNav('pengaturan')}
                        className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-white/10 text-xs text-slate-100 transition-colors cursor-pointer"
                      >
                        Pengaturan Lengkap
                      </button>
                    </div>
                    {favoriteIds.length > 0 && (
                      <div className="mt-2 pt-2 border-t border-white/10">
                        <p className="px-2 text-[11px] font-semibold text-sky-300 mb-1">
                          Misi Favorit
                        </p>
                        {favoriteIds.map((id) => {
                          const fav = MISSIONS.find((m) => m.id === id);
                          if (!fav) return null;
                          return (
                            <button
                              key={fav.id}
                              type="button"
                              onClick={() => handleOpenMission(fav)}
                              className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-white/10 text-xs text-white text-left cursor-pointer"
                            >
                              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0" />
                              <span className="truncate">
                                {fav.groupLabel}: {fav.title}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Main Scrollable Viewport */}
        <main className="relative z-10 flex-1 px-4 sm:px-6 pb-4">
          <div className="max-w-[1280px] mx-auto space-y-4">
            {activeMission ? (
              <div className="pt-3">
                {activeMission.id === 'mission-01' ? (
                  <Mission01SopView
                    mission={activeMission}
                    initialSopId={mission01FocusSop}
                    onBackHome={() => setActiveMission(null)}
                    isFavorite={favoriteIds.includes(activeMission.id)}
                    onToggleFavorite={handleToggleFavorite}
                    onOpenMissionById={(id) => {
                      const target = MISSIONS.find((item) => item.id === id);
                      if (target) handleOpenMission(target);
                    }}
                  />
                ) : activeMission.id === 'mission-02' ? (
                  <Mission02PanduanView
                    mission={activeMission}
                    onBackHome={() => setActiveMission(null)}
                    isFavorite={favoriteIds.includes(activeMission.id)}
                    onToggleFavorite={handleToggleFavorite}
                    onOpenReferralGuide={() => {
                      const m8 = MISSIONS.find((item) => item.id === 'mission-08');
                      if (m8) handleOpenMission(m8);
                    }}
                  />
                ) : activeMission.id === 'mission-06' ? (
                  <Mission06MediaView
                    mission={activeMission}
                    onBackHome={() => setActiveMission(null)}
                    isFavorite={favoriteIds.includes(activeMission.id)}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ) : activeMission.id === 'mission-07' ? (
                  <Mission07TanggapRasaView
                    mission={activeMission}
                    onBackHome={() => setActiveMission(null)}
                    isFavorite={favoriteIds.includes(activeMission.id)}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ) : activeMission.id === 'mission-08' ? (
                  <Mission08JejaringView
                    mission={activeMission}
                    onBackHome={() => setActiveMission(null)}
                    isFavorite={favoriteIds.includes(activeMission.id)}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ) : activeMission.id === 'mission-10' ? (
                  <Mission10MonevView
                    mission={activeMission}
                    onBackHome={() => setActiveMission(null)}
                    isFavorite={favoriteIds.includes(activeMission.id)}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ) : (
                  <MissionPortalView
                    mission={activeMission}
                    onSelectMission={(m) => handleOpenMission(m)}
                    onBackHome={() => setActiveMission(null)}
                    isFavorite={favoriteIds.includes(activeMission.id)}
                    onToggleFavorite={handleToggleFavorite}
                  />
                )}
              </div>
            ) : isBerandaHome ? (
              <>
                {/* Hero Spacer matching painted Hero Banner height */}
                <section className="h-[115px] sm:h-[215px] lg:h-[245px]" aria-label="Banner Quakely">
                  <h1 className="sr-only">
                    QUAKELY — Sistem Informasi Psikososial untuk Ketangguhan Bersama
                  </h1>
                </section>

                {/* Akses Cepat Container matching screenshot */}
                <section
                  aria-labelledby="akses-cepat-heading"
                  className="rounded-2xl bg-[#112A52]/75 border border-sky-200/30 p-4 backdrop-blur-md shadow-xl"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Star className="w-4 h-4 fill-white text-white shrink-0" />
                    <h2
                      id="akses-cepat-heading"
                      className="text-base sm:text-lg font-bold text-white"
                    >
                      Akses Cepat
                    </h2>
                  </div>

                  {/* Mission 01–08 & 10 Grid matching exact screenshot */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
                    {MISSIONS.map((mission) => (
                      <div
                        key={mission.id}
                        className={`group relative rounded-2xl bg-gradient-to-r from-[#F9FCFF] via-[#EDF4FF] to-[#DBEAFE] text-[#091D42] border border-white/95 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 ${
                          mission.isFullSpan ? 'sm:col-span-2 xl:col-span-4' : ''
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 sm:px-4 sm:py-3">
                          <button
                            type="button"
                            onClick={() => handleOpenMission(mission)}
                            className="flex items-center gap-3 min-w-0 flex-1 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600 rounded-xl"
                          >
                            <div className="w-10 h-10 rounded-xl text-[#0A224A] flex items-center justify-center shrink-0">
                              <MissionIcon iconKey={mission.iconKey} className="w-7 h-7" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-medium text-[#1E3A68]">
                                {mission.groupLabel}
                              </p>
                              <p className="text-sm sm:text-[15px] font-bold text-[#091D42] truncate">
                                {mission.title}
                              </p>
                            </div>
                          </button>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <a
                              href={mission.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              title={`Buka ${mission.title} di tab baru`}
                              aria-label={`Buka ${mission.title} di tab baru`}
                              className="opacity-0 group-hover:opacity-100 focus:opacity-100 w-7 h-7 rounded-full bg-white/85 hover:bg-white text-[#091D42] border border-slate-300/70 flex items-center justify-center transition-opacity"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>

                            <button
                              type="button"
                              onClick={() => handleOpenMission(mission)}
                              aria-label={`Masuk ke ${mission.groupLabel} ${mission.title}`}
                              className="w-7 h-7 rounded-full bg-[#09204A] group-hover:bg-[#174285] text-white flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Bottom 3 Analytics & Info Widgets matching screenshot */}
                <AnalyticsWidgets
                  onOpenMission={handleOpenMission}
                  onOpenMonitoring={() => handleSelectNav('monitoring')}
                  onOpenNoticesModal={() => setNoticesModalOpen(true)}
                  minimal
                />
              </>
            ) : activeTab === 'dashboard' ? (
              <div className="pt-3">
                <DashboardAnalyticsView
                  missions={MISSIONS}
                  favoriteIds={favoriteIds}
                  recentIds={recentIds}
                  openMode={openMode}
                  onChangeOpenMode={setOpenMode}
                  onToggleFavorite={handleToggleFavorite}
                  onClearRecent={() => setRecentIds([])}
                  onOpenMission={handleOpenMission}
                  onNavigateTab={handleSelectNav}
                  onOpenNoticesModal={() => setNoticesModalOpen(true)}
                />
              </div>
            ) : activeTab === 'layanan' ? (
              <div className="pt-3">
                <ServicesDirectoryView
                  missions={MISSIONS}
                  favoriteIds={favoriteIds}
                  recentIds={recentIds}
                  openMode={openMode}
                  onChangeOpenMode={setOpenMode}
                  onToggleFavorite={handleToggleFavorite}
                  onClearRecent={() => setRecentIds([])}
                  onOpenMission={handleOpenMission}
                  onNavigateTab={handleSelectNav}
                  onOpenNoticesModal={() => setNoticesModalOpen(true)}
                />
              </div>
            ) : activeTab === 'katalog' ? (
              <div className="pt-3">
                <ToolkitCatalogView
                  missions={MISSIONS}
                  favoriteIds={favoriteIds}
                  recentIds={recentIds}
                  openMode={openMode}
                  onChangeOpenMode={setOpenMode}
                  onToggleFavorite={handleToggleFavorite}
                  onClearRecent={() => setRecentIds([])}
                  onOpenMission={handleOpenMission}
                  onNavigateTab={handleSelectNav}
                  onOpenNoticesModal={() => setNoticesModalOpen(true)}
                />
              </div>
            ) : activeTab === 'monitoring' ? (
              <div className="pt-3">
                <MonitoringView
                  missions={MISSIONS}
                  favoriteIds={favoriteIds}
                  recentIds={recentIds}
                  openMode={openMode}
                  onChangeOpenMode={setOpenMode}
                  onToggleFavorite={handleToggleFavorite}
                  onClearRecent={() => setRecentIds([])}
                  onOpenMission={handleOpenMission}
                  onNavigateTab={handleSelectNav}
                  onOpenNoticesModal={() => setNoticesModalOpen(true)}
                />
              </div>
            ) : activeTab === 'direktori' ? (
              <div className="pt-3">
                <HelpDirectoryView
                  missions={MISSIONS}
                  favoriteIds={favoriteIds}
                  recentIds={recentIds}
                  openMode={openMode}
                  onChangeOpenMode={setOpenMode}
                  onToggleFavorite={handleToggleFavorite}
                  onClearRecent={() => setRecentIds([])}
                  onOpenMission={handleOpenMission}
                  onNavigateTab={handleSelectNav}
                  onOpenNoticesModal={() => setNoticesModalOpen(true)}
                />
              </div>
            ) : activeTab === 'logistik' ? (
              <div className="pt-3">
                <PoskoAidView
                  onNavigateDirectory={() => handleSelectNav('direktori')}
                  onNavigateMonitoring={() => handleSelectNav('monitoring')}
                />
              </div>
            ) : (
              <div className="pt-3">
                <SettingsView
                  missions={MISSIONS}
                  favoriteIds={favoriteIds}
                  recentIds={recentIds}
                  openMode={openMode}
                  onChangeOpenMode={setOpenMode}
                  onToggleFavorite={handleToggleFavorite}
                  onClearRecent={() => setRecentIds([])}
                  onOpenMission={handleOpenMission}
                  onNavigateTab={handleSelectNav}
                  onOpenNoticesModal={() => setNoticesModalOpen(true)}
                  largeText={largeText}
                  onToggleLargeText={() => setLargeText((v) => !v)}
                  onResetAllLocalData={() => {
                    setFavoriteIds(['mission-05', 'mission-10']);
                    setRecentIds([]);
                    setOpenMode('portal');
                    setLargeText(false);
                    try {
                      [
                        'quakely_prefs_v1',
                        'quakely_m01_readiness_v1',
                        'quakely_m02_selfcare_v1',
                        'quakely_m07_draft_v1',
                        'quakely_m10_draft_v1',
                        'quakely_aid_logistics_v1',
                      ].forEach((k) => window.localStorage.removeItem(k));
                    } catch {
                      // Ignore
                    }
                  }}
                />
              </div>
            )}
          </div>
        </main>

        {/* Footer matching screenshot */}
        <footer className="relative z-10 border-t border-sky-300/15 bg-[#081A36] px-4 sm:px-6 py-2.5">
          <div className="max-w-[1280px] mx-auto flex flex-wrap items-center justify-between gap-3 text-xs text-slate-200">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#0F274D] border border-sky-300/25 text-slate-100 font-medium">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0" />
                <span>Sistem Berjalan Normal</span>
              </span>
              <span aria-hidden="true" className="text-slate-500">
                |
              </span>
              <span>Mission 09: Ketangguhan Psikososial untuk Masyarakat Tangguh</span>
            </div>

            <div className="flex items-center gap-3">
              <PulseDivider />
              <span className="italic text-sky-100">
                QUAKELY — Karena setiap jiwa berhak untuk pulih
              </span>
            </div>
          </div>
        </footer>
      </div>

      {/* Notices Modal ("Lihat Semua Informasi Penting") */}
      {noticesModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-notices-title"
        >
          <div className="w-full max-w-xl rounded-2xl bg-[#0D2144] border border-sky-300/25 shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <h2 id="modal-notices-title" className="text-base font-bold text-white">
                Informasi &amp; Peringatan Penting
              </h2>
              <button
                type="button"
                onClick={() => setNoticesModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
                aria-label="Tutup jendela informasi"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-3 max-h-[70vh] overflow-y-auto">
              {IMPORTANT_NOTICES.map((notice) => {
                const targetMission = MISSIONS.find((m) => m.id === notice.targetMissionId);
                return (
                  <div
                    key={notice.id}
                    className="rounded-xl bg-[#08162E]/80 border border-sky-300/15 p-4"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-sky-300">
                      <span className="font-semibold">{notice.source}</span>
                      <span>{notice.timeAgo}</span>
                    </div>
                    <h3 className="text-sm font-bold text-white mt-1">{notice.title}</h3>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">{notice.summary}</p>
                    {targetMission && (
                      <button
                        type="button"
                        onClick={() => handleOpenMission(targetMission)}
                        className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold transition-colors cursor-pointer"
                      >
                        <span>{notice.actionLabel}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
