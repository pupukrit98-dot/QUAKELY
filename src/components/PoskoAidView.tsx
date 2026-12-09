import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Baby,
  Check,
  CheckCircle2,
  Copy,
  HeartHandshake,
  MapPin,
  Minus,
  Package,
  Pill,
  Plus,
  RotateCcw,
  Search,
  Send,
  ShoppingBasket,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  AID_CATALOG_ITEMS,
  AID_CATEGORIES,
  AID_QUICK_BUNDLES,
  POSKO_INITIAL_STOCKS,
  type AidCategoryId,
  type AidQuickBundle,
} from '../data/aidLogisticsData';

interface PoskoAidViewProps {
  onNavigateDirectory: () => void;
  onNavigateMonitoring: () => void;
}

interface AidDispatchLog {
  id: string;
  timestamp: string;
  donorTeam: string;
  targetLabel: string;
  totalUnits: number;
  summaryText: string;
}

type TargetPoskoMode = 'all' | 'posko-tulungagung' | 'posko-kedungwaru' | 'posko-boyolangu';

const STORAGE_KEY = 'quakely_aid_logistics_v1';

function buildDefaultStocks(): Record<string, Record<string, number>> {
  const initial: Record<string, Record<string, number>> = {};
  POSKO_INITIAL_STOCKS.forEach((p) => {
    initial[p.poskoId] = { ...p.baselineStock };
  });
  return initial;
}

function getStockStatus(percent: number): { label: string; textClass: string; barClass: string } {
  if (percent >= 75) {
    return { label: 'Memadai', textClass: 'text-emerald-300', barClass: 'bg-emerald-400' };
  }
  if (percent >= 48) {
    return { label: 'Perlu Tambahan', textClass: 'text-amber-300', barClass: 'bg-amber-400' };
  }
  return { label: 'Stok Menipis', textClass: 'text-rose-300', barClass: 'bg-rose-400' };
}

function CategoryIcon({ id, className }: { id: AidCategoryId; className?: string }) {
  if (id === 'bayi') return <Baby className={className} />;
  if (id === 'anak') return <Sparkles className={className} />;
  if (id === 'sembako') return <ShoppingBasket className={className} />;
  if (id === 'kesehatan') return <Pill className={className} />;
  return <Users className={className} />;
}

export const PoskoAidView: React.FC<PoskoAidViewProps> = ({
  onNavigateDirectory,
  onNavigateMonitoring,
}) => {
  const savedState = useMemo(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }, []);

  const [poskoStocks, setPoskoStocks] = useState<Record<string, Record<string, number>>>(
    savedState?.poskoStocks ?? buildDefaultStocks
  );
  const [dispatchLogs, setDispatchLogs] = useState<AidDispatchLog[]>(
    savedState?.dispatchLogs ?? []
  );

  const [targetPosko, setTargetPosko] = useState<TargetPoskoMode>('all');
  const [activeCategory, setActiveCategory] = useState<'all' | AidCategoryId>('all');
  const [itemQuery, setItemQuery] = useState('');
  const [cart, setCart] = useState<Record<string, number>>({
    'susu-bayi': 2,
    'beras-5kg': 2,
    'minyak-goreng': 2,
    'gula-pasir': 2,
    multivitamin: 3,
    'susu-lansia': 2,
  });
  const [donorTeam, setDonorTeam] = useState('Tim Relawan Peduli Tulungagung');
  const [deliveryNote, setDeliveryNote] = useState(
    'Bantuan relawan: sembako, susu bayi-lansia, vitamin, dan obat dasar untuk distribusi merata di posko.'
  );
  const [lastSuccessBanner, setLastSuccessBanner] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ poskoStocks, dispatchLogs })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [poskoStocks, dispatchLogs]);

  const filteredCatalog = useMemo(() => {
    const q = itemQuery.trim().toLowerCase();
    return AID_CATALOG_ITEMS.filter((item) => {
      const matchCat = activeCategory === 'all' || item.category === activeCategory;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.targetNote.toLowerCase().includes(q) ||
        item.unit.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, itemQuery]);

  const cartEntries = useMemo(() => {
    return AID_CATALOG_ITEMS.filter((item) => (cart[item.id] ?? 0) > 0).map((item) => ({
      item,
      qty: cart[item.id] ?? 0,
    }));
  }, [cart]);

  const totalCartUnits = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.qty, 0),
    [cartEntries]
  );

  const targetCount = targetPosko === 'all' ? POSKO_INITIAL_STOCKS.length : 1;

  const adjustItem = (itemId: string, delta: number) => {
    setCart((prev) => {
      const nextQty = Math.max(0, (prev[itemId] ?? 0) + delta);
      if (nextQty === 0) {
        const clone = { ...prev };
        delete clone[itemId];
        return clone;
      }
      return { ...prev, [itemId]: nextQty };
    });
  };

  const handleApplyBundle = (bundle: AidQuickBundle) => {
    setCart((prev) => {
      const next = { ...prev };
      bundle.items.forEach(({ itemId, qty }) => {
        next[itemId] = (next[itemId] ?? 0) + qty;
      });
      return next;
    });
  };

  const targetLabelText = useMemo(() => {
    if (targetPosko === 'all') return 'Semua 3 Posko Tulungagung';
    const found = POSKO_INITIAL_STOCKS.find((p) => p.poskoId === targetPosko);
    return found ? `${found.poskoName} (${found.kecamatan})` : 'Posko Terpilih';
  }, [targetPosko]);

  const receiptPreviewText = useMemo(() => {
    const cleanDonor = donorTeam.trim() || 'Relawan Warga';
    const cleanNote = deliveryNote.trim() || '-';
    const itemLines =
      cartEntries.length > 0
        ? cartEntries.map((e) => `- ${e.item.name}: ${e.qty} ${e.item.unit}${targetCount > 1 ? ' (per posko)' : ''}`)
        : ['- Belum ada barang dipilih'];
    return [
      '[NOTA BANTUAN RELAWAN & LOGISTIK POSKO — SIMULASI]',
      `Pengirim Relawan : ${cleanDonor}`,
      `Tujuan Posko     : ${targetLabelText}`,
      `Total Barang     : ${totalCartUnits * targetCount} unit (${cartEntries.length} jenis)`,
      'Rincian Bantuan (Bayi s.d. Lansia):',
      ...itemLines,
      `Catatan          : ${cleanNote}`,
      'Privasi          : Penyaluran dicatat secara agregat posko tanpa data identitas penyintas.',
    ].join('\n');
  }, [cartEntries, deliveryNote, donorTeam, targetCount, targetLabelText, totalCartUnits]);

  const handleDispatchAid = () => {
    if (cartEntries.length === 0) return;

    const targetIds =
      targetPosko === 'all'
        ? POSKO_INITIAL_STOCKS.map((p) => p.poskoId)
        : [targetPosko];

    setPoskoStocks((prev) => {
      const next = { ...prev };
      targetIds.forEach((pid) => {
        const currentPoskoStock = { ...(next[pid] ?? {}) };
        cartEntries.forEach(({ item, qty }) => {
          currentPoskoStock[item.id] = (currentPoskoStock[item.id] ?? 0) + qty;
        });
        next[pid] = currentPoskoStock;
      });
      return next;
    });

    const dispatchedUnits = totalCartUnits * targetIds.length;
    const newLog: AidDispatchLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      donorTeam: donorTeam.trim() || 'Relawan Warga',
      targetLabel: targetLabelText,
      totalUnits: dispatchedUnits,
      summaryText: cartEntries
        .slice(0, 4)
        .map((e) => `${e.item.name} (${e.qty})`)
        .join(', ') + (cartEntries.length > 4 ? `, +${cartEntries.length - 4} item lainnya` : ''),
    };

    setDispatchLogs((prev) => [newLog, ...prev].slice(0, 8));
    setLastSuccessBanner(
      `Berhasil menyalurkan ${dispatchedUnits} unit bantuan relawan ke ${targetLabelText}! Stok posko langsung diperbarui.`
    );
    window.setTimeout(() => setLastSuccessBanner(null), 5000);
  };

  const handleResetSimulation = () => {
    setPoskoStocks(buildDefaultStocks());
    setDispatchLogs([]);
    setLastSuccessBanner('Stok posko dan riwayat simulasi dikembalikan ke kondisi awal.');
    window.setTimeout(() => setLastSuccessBanner(null), 3500);
  };

  const handleCopyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(key);
      window.setTimeout(() => setCopiedId((c) => (c === key ? null : c)), 2200);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <div className="rounded-2xl bg-[#0D2144]/85 border border-sky-300/20 p-5 sm:p-6 backdrop-blur-md">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-medium text-sky-300">
              <HeartHandshake className="w-4 h-4 shrink-0" />
              <span>Gimmick Bantuan Relawan · Logistik Semua Posko (Bayi s.d. Lansia)</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white mt-1">
              Penyaluran Sembako, Susu, Obat &amp; Kebutuhan Lintas Usia
            </h1>
            <p className="text-xs sm:text-sm text-slate-200 mt-1.5 leading-relaxed">
              Simulasi interaktif pengiriman paket bantuan dari relawan untuk seluruh Posko Tulungagung—mulai dari susu &amp; popok bayi, perlengkapan anak, beras, gula, minyak goreng, vitamin, obat-obatan, hingga kebutuhan lansia.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleResetSimulation}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Simulasi Stok</span>
            </button>
            <button
              type="button"
              onClick={onNavigateDirectory}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Lokasi Posko</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {lastSuccessBanner && (
          <div className="mt-4 rounded-xl bg-emerald-500/20 border border-emerald-400/40 px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-emerald-100">
            <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
            <span>{lastSuccessBanner}</span>
          </div>
        )}
      </div>

      {/* Live Stock Overview Across All 3 Poskos */}
      <section aria-labelledby="stok-posko-heading" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <div>
            <h2 id="stok-posko-heading" className="text-base sm:text-lg font-bold text-white">
              Ketersediaan Sembako &amp; Kebutuhan Lintas Usia di 3 Posko
            </h2>
            <p className="text-xs text-slate-300">
              Klik salah satu posko di bawah untuk menjadikannya tujuan pengiriman, atau pilih &ldquo;Semua 3 Posko&rdquo;.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setTargetPosko('all')}
            className={`px-3.5 py-1.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              targetPosko === 'all'
                ? 'bg-sky-400 border-sky-300 text-slate-950'
                : 'bg-[#0D2144]/85 border-sky-300/25 text-white hover:bg-white/10'
            }`}
          >
            Semua 3 Posko Sekaligus {targetPosko === 'all' ? '✓' : ''}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {POSKO_INITIAL_STOCKS.map((posko) => {
            const currentMap = poskoStocks[posko.poskoId] ?? posko.baselineStock;
            const isSelected = targetPosko === posko.poskoId || targetPosko === 'all';

            let totalCurrent = 0;
            let totalTarget = 0;
            const catBreakdown = AID_CATEGORIES.map((cat) => {
              const items = AID_CATALOG_ITEMS.filter((i) => i.category === cat.id);
              const cur = items.reduce((s, i) => s + (currentMap[i.id] ?? 0), 0);
              const cap = items.reduce((s, i) => s + (posko.targetCapacity[i.id] ?? 15), 0);
              totalCurrent += cur;
              totalTarget += cap;
              const pct = Math.min(100, Math.round((cur / Math.max(1, cap)) * 100));
              return { cat, cur, cap, pct };
            });

            const overallPct = Math.min(100, Math.round((totalCurrent / Math.max(1, totalTarget)) * 100));
            const status = getStockStatus(overallPct);

            return (
              <div
                key={posko.poskoId}
                className={`rounded-2xl border p-5 transition-colors flex flex-col justify-between gap-4 ${
                  targetPosko === posko.poskoId
                    ? 'bg-[#122D5B] border-sky-300 shadow-lg'
                    : isSelected
                    ? 'bg-[#0D2144]/90 border-sky-300/40'
                    : 'bg-[#0D2144]/70 border-sky-300/15 opacity-90'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold text-sky-300 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span>{posko.kecamatan}</span>
                      </p>
                      <h3 className="text-base font-bold text-white mt-0.5">{posko.poskoName}</h3>
                    </div>
                    <span className={`text-xs font-bold tabular-nums whitespace-nowrap shrink-0 ${status.textClass}`}>
                      {status.label} · {overallPct}%
                    </span>
                  </div>

                  {/* Category Progress Bars (Bayi -> Lansia) */}
                  <div className="space-y-2.5 pt-1">
                    {catBreakdown.map(({ cat, cur, cap, pct }) => {
                      const catStatus = getStockStatus(pct);
                      return (
                        <div key={cat.id} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-slate-200 font-medium flex items-center gap-1.5">
                              <CategoryIcon id={cat.id} className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                              <span>{cat.label}</span>
                            </span>
                            <span className="font-mono tabular-nums text-slate-300">
                              {cur}/{cap}
                            </span>
                          </div>
                          <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                            <div
                              className={`h-full transition-all duration-300 ${catStatus.barClass}`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setTargetPosko(posko.poskoId as TargetPoskoMode)}
                  className={`w-full py-2 px-3 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    targetPosko === posko.poskoId
                      ? 'bg-sky-400 text-slate-950 font-bold'
                      : 'bg-white/10 hover:bg-white/15 text-white border border-white/15'
                  }`}
                >
                  {targetPosko === posko.poskoId
                    ? 'Dipilih Sebagai Tujuan Tunggal ✓'
                    : 'Fokus Kirim ke Posko Ini'}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Main Builder Split: Catalog (Left) + Volunteer Dispatch Cart (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Quick Bundles & Full Age Catalog */}
        <div className="lg:col-span-7 space-y-5">
          {/* Quick 1-Click Bundles */}
          <div className="rounded-2xl bg-[#0D2144]/85 border border-sky-300/20 p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm sm:text-base font-bold text-white">
                Paket Siap Kirim 1-Klik (Dari Bayi s.d. Lansia)
              </h2>
              <span className="text-[11px] text-sky-300">Klik untuk tambah ke keranjang</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {AID_QUICK_BUNDLES.map((bundle) => (
                <button
                  key={bundle.id}
                  type="button"
                  onClick={() => handleApplyBundle(bundle)}
                  className="text-left rounded-xl bg-[#08162E]/80 hover:bg-[#132F5E] border border-sky-300/20 hover:border-sky-300/50 p-3.5 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs sm:text-sm font-bold text-white">{bundle.title}</p>
                    <Plus className="w-4 h-4 text-sky-300 group-hover:scale-110 transition-transform shrink-0" />
                  </div>
                  <p className="mt-1 text-[11px] text-slate-300 leading-relaxed">
                    {bundle.subtitle}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Itemized Catalog */}
          <div className="rounded-2xl bg-[#0D2144]/85 border border-sky-300/20 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-sm sm:text-base font-bold text-white">
                  Pilih Barang Bantuan Secara Rinci
                </h2>
                <p className="text-xs text-slate-300">
                  Susu, vitamin, obat, perlengkapan bayi, beras, gula, minyak goreng &amp; kebutuhan lansia.
                </p>
              </div>
              <div className="relative w-full sm:w-56">
                <Search className="w-3.5 h-3.5 text-sky-200 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={itemQuery}
                  onChange={(e) => setItemQuery(e.target.value)}
                  placeholder="Cari susu, beras, obat..."
                  aria-label="Cari barang sembako atau logistik"
                  className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-[#08162E]/80 border border-sky-300/20 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-400"
                />
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setActiveCategory('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  activeCategory === 'all'
                    ? 'bg-sky-500 text-slate-950'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                Semua Usia
              </button>
              {AID_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    activeCategory === cat.id
                      ? 'bg-sky-500 text-slate-950'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Catalog Items */}
            <div className="divide-y divide-white/10 rounded-xl bg-[#08162E]/70 border border-sky-300/15 overflow-hidden">
              {filteredCatalog.length > 0 ? (
                filteredCatalog.map((item) => {
                  const qty = cart[item.id] ?? 0;
                  const catMeta = AID_CATEGORIES.find((c) => c.id === item.category);
                  return (
                    <div
                      key={item.id}
                      className="p-3.5 sm:px-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold text-sky-300">
                          {catMeta?.label} · {catMeta?.ageRange}
                        </p>
                        <h3 className="text-sm font-bold text-white">{item.name}</h3>
                        <p className="text-xs text-slate-300 mt-0.5">
                          {item.targetNote} · Satuan: {item.unit}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => adjustItem(item.id, -1)}
                          disabled={qty === 0}
                          aria-label={`Kurangi ${item.name}`}
                          className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-35 text-white flex items-center justify-center cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-10 text-center text-sm font-bold font-mono tabular-nums text-white">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => adjustItem(item.id, 1)}
                          aria-label={`Tambah 1 ${item.name}`}
                          className="w-8 h-8 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => adjustItem(item.id, 5)}
                          className="px-2.5 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-sky-200 cursor-pointer tabular-nums"
                        >
                          +5
                        </button>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="p-6 text-center text-xs text-slate-300">
                  Tidak ada barang yang cocok dengan pencarian &ldquo;{itemQuery}&rdquo;.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Volunteer Dispatch Form, Nota & History */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl bg-gradient-to-br from-[#F6FAFF] to-[#E3EEFD] text-[#0B2247] border border-white p-5 sm:p-6 space-y-4 shadow-xl">
            <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-300/70">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-[#0E7490]">
                  Keranjang Bantuan Relawan
                </p>
                <h2 className="text-lg font-bold text-[#0B2247]">
                  Siap Dikirim ke Posko
                </h2>
              </div>
              {cartEntries.length > 0 && (
                <button
                  type="button"
                  onClick={() => setCart({})}
                  className="text-xs font-semibold text-rose-700 hover:underline cursor-pointer whitespace-nowrap shrink-0"
                >
                  Kosongkan
                </button>
              )}
            </div>

            <div className="space-y-3">
              <div>
                <label htmlFor="aid-target" className="block text-xs font-bold text-[#14263D] mb-1">
                  Posko Tujuan
                </label>
                <select
                  id="aid-target"
                  value={targetPosko}
                  onChange={(e) => setTargetPosko(e.target.value as TargetPoskoMode)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs sm:text-sm font-semibold text-[#0B2247] focus:outline-none focus:border-[#0E7490]"
                >
                  <option value="all">Semua 3 Posko Sekaligus (Merata)</option>
                  {POSKO_INITIAL_STOCKS.map((p) => (
                    <option key={p.poskoId} value={p.poskoId}>
                      {p.poskoName} — {p.kecamatan}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="aid-donor" className="block text-xs font-bold text-[#14263D] mb-1">
                  Nama Tim Relawan / Pengirim (Non-PII)
                </label>
                <input
                  id="aid-donor"
                  type="text"
                  value={donorTeam}
                  onChange={(e) => setDonorTeam(e.target.value)}
                  placeholder="Contoh: Relawan Pemuda Tulungagung"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs sm:text-sm text-[#0B2247] focus:outline-none focus:border-[#0E7490]"
                />
              </div>

              <div>
                <label htmlFor="aid-note" className="block text-xs font-bold text-[#14263D] mb-1">
                  Catatan Pengantaran
                </label>
                <textarea
                  id="aid-note"
                  rows={2}
                  value={deliveryNote}
                  onChange={(e) => setDeliveryNote(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs sm:text-sm text-[#0B2247] focus:outline-none focus:border-[#0E7490]"
                />
              </div>
            </div>

            {/* Summary Items */}
            <div className="rounded-xl bg-white/85 border border-slate-300/80 p-3.5 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-[#0B2247]">
                <span>Daftar Barang Dipilih ({cartEntries.length} jenis)</span>
                <span className="font-mono tabular-nums text-[#0E7490]">
                  Total: {totalCartUnits * targetCount} unit
                </span>
              </div>
              {cartEntries.length > 0 ? (
                <ul className="space-y-1 max-h-44 overflow-y-auto pr-1 text-xs text-slate-700">
                  {cartEntries.map(({ item, qty }) => (
                    <li key={item.id} className="flex items-center justify-between gap-2">
                      <span className="truncate">{item.name}</span>
                      <span className="font-mono tabular-nums font-bold text-[#0B2247] whitespace-nowrap shrink-0">
                        {qty} {item.unit} {targetCount > 1 ? `× ${targetCount} posko` : ''}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-slate-500 italic">
                  Pilih barang di sebelah kiri atau gunakan Paket Siap Kirim 1-Klik.
                </p>
              )}
            </div>

            {/* Medical Note */}
            <div className="rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 flex items-start gap-2 text-[11px] text-amber-900 leading-relaxed">
              <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <span>
                Khusus paket <strong>Obat Dasar</strong> &amp; <strong>Susu Formula Bayi</strong>, distribusi di lapangan wajib diserahterimakan melalui petugas kesehatan posko.
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <button
                type="button"
                onClick={handleDispatchAid}
                disabled={cartEntries.length === 0}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B2247] hover:bg-[#143770] disabled:opacity-45 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Send className="w-4 h-4" />
                <span>Kirim Bantuan Sekarang</span>
              </button>

              <button
                type="button"
                onClick={() => handleCopyText('receipt', receiptPreviewText)}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-xs font-bold text-[#0B2247] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copiedId === 'receipt' ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-700" />
                    <span>Nota Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Salin Nota</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Dispatch Log */}
          <div className="rounded-2xl bg-[#0D2144]/85 border border-sky-300/20 p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Package className="w-4 h-4 text-sky-300" />
                <h3 className="text-sm font-bold text-white">
                  Riwayat Kirim Relawan (Simulasi)
                </h3>
              </div>
              <button
                type="button"
                onClick={onNavigateMonitoring}
                className="text-xs font-semibold text-sky-300 hover:text-white cursor-pointer"
              >
                Cek Monitoring →
              </button>
            </div>

            {dispatchLogs.length > 0 ? (
              <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                {dispatchLogs.map((log) => (
                  <div
                    key={log.id}
                    className="rounded-xl bg-[#08162E]/80 border border-sky-300/15 p-3 space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-sky-300">{log.donorTeam}</span>
                      <span className="text-slate-400 font-mono tabular-nums">{log.timestamp}</span>
                    </div>
                    <p className="text-xs font-semibold text-white">
                      {log.totalUnits} unit ke {log.targetLabel}
                    </p>
                    <p className="text-[11px] text-slate-300 leading-relaxed">{log.summaryText}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400">
                Belum ada pengiriman tercatat di sesi ini. Klik &ldquo;Kirim Bantuan Sekarang&rdquo; untuk melihat stok posko bertambah secara langsung.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
