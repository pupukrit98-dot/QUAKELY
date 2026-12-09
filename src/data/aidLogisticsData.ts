export type AidCategoryId =
  | 'bayi'
  | 'anak'
  | 'sembako'
  | 'kesehatan'
  | 'lansia';

export interface AidCategoryMeta {
  id: AidCategoryId;
  label: string;
  ageRange: string;
  description: string;
}

export interface AidCatalogItem {
  id: string;
  name: string;
  category: AidCategoryId;
  unit: string;
  targetNote: string;
  defaultPackQty: number;
}

export interface AidQuickBundle {
  id: string;
  title: string;
  subtitle: string;
  items: { itemId: string; qty: number }[];
}

export interface PoskoStockProfile {
  poskoId: string;
  poskoName: string;
  kecamatan: string;
  baselineStock: Record<string, number>;
  targetCapacity: Record<string, number>;
}

export const AID_CATEGORIES: AidCategoryMeta[] = [
  {
    id: 'bayi',
    label: 'Bayi & Balita',
    ageRange: '0–5 Tahun',
    description: 'Susu formula, MPASI, popok, minyak telon, dan selimut hangat.',
  },
  {
    id: 'anak',
    label: 'Anak & Remaja',
    ageRange: '6–17 Tahun',
    description: 'Susu UHT, biskuit energi, vitamin anak, dan perlengkapan sekolah/gambar.',
  },
  {
    id: 'sembako',
    label: 'Sembako Keluarga',
    ageRange: 'Semua Anggota Keluarga',
    description: 'Beras, gula pasir, minyak goreng, air mineral, dan lauk tahan lama.',
  },
  {
    id: 'kesehatan',
    label: 'Obat & Vitamin',
    ageRange: 'Kesehatan Umum',
    description: 'Vitamin C/D, obat penurun panas, oralit, P3K, antiseptik, dan masker.',
  },
  {
    id: 'lansia',
    label: 'Lansia & Rentan',
    ageRange: '60+ Tahun & Ibu Hamil',
    description: 'Susu tinggi kalsium, popok dewasa, minyak hangat, dan makanan lunak.',
  },
];

export const AID_CATALOG_ITEMS: AidCatalogItem[] = [
  // Bayi & Balita
  {
    id: 'susu-bayi',
    name: 'Susu Formula & MPASI Bayi',
    category: 'bayi',
    unit: 'kotak',
    targetNote: 'Bayi & balita (0–3 thn)',
    defaultPackQty: 4,
  },
  {
    id: 'popok-bayi',
    name: 'Popok Bayi (S–XL) & Tisu Basah',
    category: 'bayi',
    unit: 'pak',
    targetNote: 'Bayi di tenda keluarga',
    defaultPackQty: 5,
  },
  {
    id: 'minyak-telon',
    name: 'Minyak Telon & Selimut Bayi',
    category: 'bayi',
    unit: 'set',
    targetNote: 'Jaga kehangatan malam hari',
    defaultPackQty: 4,
  },

  // Anak & Remaja
  {
    id: 'susu-uht',
    name: 'Susu UHT & Biskuit Anak',
    category: 'anak',
    unit: 'paket',
    targetNote: 'Asupan gizi Ruang Ramah Anak',
    defaultPackQty: 6,
  },
  {
    id: 'alat-gambar-anak',
    name: 'Buku Gambar, Krayon & Alat Tulis',
    category: 'anak',
    unit: 'set',
    targetNote: 'Aktivitas bermain & pemulihan emosi',
    defaultPackQty: 5,
  },
  {
    id: 'sabun-sikat-anak',
    name: 'Paket Kebersihan Diri Anak/Remaja',
    category: 'anak',
    unit: 'paket',
    targetNote: 'Sabun, sikat gigi, handuk kecil',
    defaultPackQty: 5,
  },

  // Sembako Keluarga
  {
    id: 'beras-5kg',
    name: 'Beras Bersih (Karung 5 kg)',
    category: 'sembako',
    unit: 'karung',
    targetNote: 'Dapur umum & konsumsi keluarga',
    defaultPackQty: 4,
  },
  {
    id: 'minyak-goreng',
    name: 'Minyak Goreng (Kemasan 2 Liter)',
    category: 'sembako',
    unit: 'pouch',
    targetNote: 'Kebutuhan masak dapur posko',
    defaultPackQty: 4,
  },
  {
    id: 'gula-pasir',
    name: 'Gula Pasir, Teh & Kopi Hangat',
    category: 'sembako',
    unit: 'paket',
    targetNote: 'Minuman hangat warga & jaga malam',
    defaultPackQty: 4,
  },
  {
    id: 'lauk-air-mineral',
    name: 'Lauk Kaleng, Telur & Air Mineral Dus',
    category: 'sembako',
    unit: 'paket',
    targetNote: 'Air minum bersih & protein siap saji',
    defaultPackQty: 6,
  },

  // Obat-Obatan & Kesehatan
  {
    id: 'multivitamin',
    name: 'Multivitamin, Vitamin C & Suplemen',
    category: 'kesehatan',
    unit: 'strip/botol',
    targetNote: 'Jaga daya tahan anak hingga lansia',
    defaultPackQty: 6,
  },
  {
    id: 'obat-dasar',
    name: 'Obat Dasar (Demam, Maag, Oralit, Flu)',
    category: 'kesehatan',
    unit: 'paket',
    targetNote: 'Diserahkan ke petugas kesehatan posko',
    defaultPackQty: 4,
  },
  {
    id: 'p3k-masker',
    name: 'Kotak P3K, Antiseptik & Masker Medis',
    category: 'kesehatan',
    unit: 'set',
    targetNote: 'Penanganan luka ringan & pencegahan debu',
    defaultPackQty: 4,
  },

  // Lansia & Ibu Hamil/Rentan
  {
    id: 'susu-lansia',
    name: 'Susu Tinggi Kalsium & Bubur Lunak Lansia',
    category: 'lansia',
    unit: 'kaleng/pak',
    targetNote: 'Nutrisi mudah dicerna untuk lansia',
    defaultPackQty: 4,
  },
  {
    id: 'popok-dewasa',
    name: 'Popok Dewasa (M–XL) & Perlak',
    category: 'lansia',
    unit: 'pak',
    targetNote: 'Lansia dengan keterbatasan gerak',
    defaultPackQty: 4,
  },
  {
    id: 'hangat-lansia',
    name: 'Minyak Kayu Putih, Balsem & Koyo Hangat',
    category: 'lansia',
    unit: 'set',
    targetNote: 'Mengurangi pegal & dingin malam hari',
    defaultPackQty: 5,
  },
];

export const AID_QUICK_BUNDLES: AidQuickBundle[] = [
  {
    id: 'bundle-semua-usia',
    title: 'Paket Komplit Bayi s.d. Lansia',
    subtitle: 'Isi seimbang: susu bayi, beras, gula, minyak, vitamin, obat & kebutuhan lansia.',
    items: [
      { itemId: 'susu-bayi', qty: 3 },
      { itemId: 'popok-bayi', qty: 3 },
      { itemId: 'susu-uht', qty: 4 },
      { itemId: 'beras-5kg', qty: 3 },
      { itemId: 'minyak-goreng', qty: 3 },
      { itemId: 'gula-pasir', qty: 3 },
      { itemId: 'multivitamin', qty: 4 },
      { itemId: 'obat-dasar', qty: 2 },
      { itemId: 'susu-lansia', qty: 3 },
      { itemId: 'popok-dewasa', qty: 2 },
    ],
  },
  {
    id: 'bundle-bayi-anak',
    title: 'Paket Sayang Bayi & Anak',
    subtitle: 'Susu formula, popok, minyak telon, selimut, susu UHT & alat gambar.',
    items: [
      { itemId: 'susu-bayi', qty: 4 },
      { itemId: 'popok-bayi', qty: 5 },
      { itemId: 'minyak-telon', qty: 4 },
      { itemId: 'susu-uht', qty: 6 },
      { itemId: 'alat-gambar-anak', qty: 4 },
    ],
  },
  {
    id: 'bundle-sembako',
    title: 'Paket Sembako Dapur Posko',
    subtitle: 'Beras 5 kg, minyak goreng, gula pasir, lauk kaleng, dan air mineral.',
    items: [
      { itemId: 'beras-5kg', qty: 5 },
      { itemId: 'minyak-goreng', qty: 5 },
      { itemId: 'gula-pasir', qty: 5 },
      { itemId: 'lauk-air-mineral', qty: 6 },
    ],
  },
  {
    id: 'bundle-obat-lansia',
    title: 'Paket Obat, Vitamin & Lansia',
    subtitle: 'Vitamin, obat dasar, P3K, susu kalsium lansia, popok dewasa & minyak hangat.',
    items: [
      { itemId: 'multivitamin', qty: 6 },
      { itemId: 'obat-dasar', qty: 4 },
      { itemId: 'p3k-masker', qty: 4 },
      { itemId: 'susu-lansia', qty: 4 },
      { itemId: 'popok-dewasa', qty: 4 },
      { itemId: 'hangat-lansia', qty: 5 },
    ],
  },
];

export const POSKO_INITIAL_STOCKS: PoskoStockProfile[] = [
  {
    poskoId: 'posko-tulungagung',
    poskoName: 'Posko Balai Warga Kota',
    kecamatan: 'Kecamatan Tulungagung',
    baselineStock: {
      'susu-bayi': 10,
      'popok-bayi': 8,
      'minyak-telon': 9,
      'susu-uht': 14,
      'alat-gambar-anak': 12,
      'sabun-sikat-anak': 11,
      'beras-5kg': 14,
      'minyak-goreng': 11,
      'gula-pasir': 12,
      'lauk-air-mineral': 15,
      multivitamin: 9,
      'obat-dasar': 8,
      'p3k-masker': 10,
      'susu-lansia': 7,
      'popok-dewasa': 6,
      'hangat-lansia': 9,
    },
    targetCapacity: {
      'susu-bayi': 20,
      'popok-bayi': 20,
      'minyak-telon': 16,
      'susu-uht': 24,
      'alat-gambar-anak': 20,
      'sabun-sikat-anak': 20,
      'beras-5kg': 25,
      'minyak-goreng': 20,
      'gula-pasir': 20,
      'lauk-air-mineral': 25,
      multivitamin: 20,
      'obat-dasar': 16,
      'p3k-masker': 16,
      'susu-lansia': 18,
      'popok-dewasa': 16,
      'hangat-lansia': 16,
    },
  },
  {
    poskoId: 'posko-kedungwaru',
    poskoName: 'Posko Pendopo Utara',
    kecamatan: 'Kecamatan Kedungwaru',
    baselineStock: {
      'susu-bayi': 7,
      'popok-bayi': 6,
      'minyak-telon': 8,
      'susu-uht': 10,
      'alat-gambar-anak': 11,
      'sabun-sikat-anak': 9,
      'beras-5kg': 11,
      'minyak-goreng': 9,
      'gula-pasir': 10,
      'lauk-air-mineral': 12,
      multivitamin: 7,
      'obat-dasar': 7,
      'p3k-masker': 8,
      'susu-lansia': 8,
      'popok-dewasa': 5,
      'hangat-lansia': 7,
    },
    targetCapacity: {
      'susu-bayi': 18,
      'popok-bayi': 18,
      'minyak-telon': 14,
      'susu-uht': 20,
      'alat-gambar-anak': 18,
      'sabun-sikat-anak': 16,
      'beras-5kg': 22,
      'minyak-goreng': 18,
      'gula-pasir': 18,
      'lauk-air-mineral': 22,
      multivitamin: 18,
      'obat-dasar': 15,
      'p3k-masker': 15,
      'susu-lansia': 16,
      'popok-dewasa': 15,
      'hangat-lansia': 15,
    },
  },
  {
    poskoId: 'posko-boyolangu',
    poskoName: 'Posko Taman Warga Selatan',
    kecamatan: 'Kecamatan Boyolangu',
    baselineStock: {
      'susu-bayi': 5,
      'popok-bayi': 5,
      'minyak-telon': 6,
      'susu-uht': 8,
      'alat-gambar-anak': 9,
      'sabun-sikat-anak': 7,
      'beras-5kg': 8,
      'minyak-goreng': 6,
      'gula-pasir': 7,
      'lauk-air-mineral': 9,
      multivitamin: 6,
      'obat-dasar': 5,
      'p3k-masker': 6,
      'susu-lansia': 5,
      'popok-dewasa': 4,
      'hangat-lansia': 5,
    },
    targetCapacity: {
      'susu-bayi': 16,
      'popok-bayi': 16,
      'minyak-telon': 14,
      'susu-uht': 18,
      'alat-gambar-anak': 16,
      'sabun-sikat-anak': 15,
      'beras-5kg': 20,
      'minyak-goreng': 16,
      'gula-pasir': 16,
      'lauk-air-mineral': 20,
      multivitamin: 16,
      'obat-dasar': 14,
      'p3k-masker': 14,
      'susu-lansia': 16,
      'popok-dewasa': 14,
      'hangat-lansia': 14,
    },
  },
];
