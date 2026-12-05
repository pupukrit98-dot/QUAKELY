export type MissionIconKey =
  | 'sop'
  | 'guide'
  | 'program'
  | 'counseling'
  | 'assessment'
  | 'media'
  | 'training'
  | 'network'
  | 'monitoring';

export type MissionCategory =
  | 'Standar & Panduan'
  | 'Layanan & Asesmen'
  | 'Edukasi & SDM'
  | 'Jejaring & Evaluasi';

export interface MissionItem {
  id: string;
  code: string;
  groupNumber: number;
  groupLabel: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  url: string;
  category: MissionCategory;
  iconKey: MissionIconKey;
  keywords: string[];
  isFullSpan?: boolean;
  embedHint?: string;
}

export const MISSIONS: MissionItem[] = [
  {
    id: 'mission-01',
    code: 'MISSION 01',
    groupNumber: 1,
    groupLabel: 'Kelompok 1',
    title: 'SOP dan Protokol',
    shortDesc: 'Standar operasional prosedur & protokol respons awal darurat psikososial.',
    fullDesc:
      'Kumpulan standar operasional prosedur (SOP), alur triase psikologis awal, serta protokol keselamatan tim lapangan saat fase tanggap darurat gempa bumi.',
    url: 'https://script.google.com/macros/s/AKfycbx1J4iRfvFlmyywfpJKO4sIDSs_40zvmeQ_D-b_hvlI8MnSDsAJ8lBwYflJVsOvmfj69A/exec',
    category: 'Standar & Panduan',
    iconKey: 'sop',
    keywords: ['sop', 'protokol', 'prosedur', 'standar', 'darurat', 'mission 01', 'kelompok 1'],
  },
  {
    id: 'mission-02',
    code: 'MISSION 02',
    groupNumber: 2,
    groupLabel: 'Kelompok 2',
    title: 'Panduan Praktisi',
    shortDesc: 'Buku saku, langkah intervensi PFA, dan panduan pendamping lapangan.',
    fullDesc:
      'Panduan praktis bagi relawan, konselor, dan tenaga kesehatan dalam menerapkan Psychological First Aid (PFA) secara aman, empatik, dan terstruktur.',
    url: 'https://script.google.com/macros/s/AKfycbwsBODGJvSqAoy3uKUSeXomiJBO00T89Sg7tqqONN29zAje1vxg4HQeB1Y1h-nakePA/exec',
    category: 'Standar & Panduan',
    iconKey: 'guide',
    keywords: ['panduan', 'praktisi', 'pfa', 'relawan', 'konselor', 'mission 02', 'kelompok 2'],
  },
  {
    id: 'mission-03',
    code: 'MISI 03',
    groupNumber: 3,
    groupLabel: 'Kelompok 3',
    title: 'Program Psikososial',
    shortDesc: 'Rancangan intervensi komunitas, ruang ramah anak, & pemulihan kolektif.',
    fullDesc:
      'Portal program dukungan psikososial terpadu untuk penyintas lintas usia, termasuk aktivitas kelompok, ruang ramah anak, dan penguatan ketangguhan warga.',
    url: 'https://script.google.com/macros/s/AKfycbzAUXiGbzf4o2cXPaf5_NftKO9qY4NwDDMB7MT10peF0DJeZRCPmSYU99F4cqhVOGnb/exec',
    category: 'Layanan & Asesmen',
    iconKey: 'program',
    keywords: ['program', 'psikososial', 'komunitas', 'anak', 'pemulihan', 'misi 03', 'kelompok 3'],
  },
  {
    id: 'mission-04',
    code: 'MISI 04',
    groupNumber: 4,
    groupLabel: 'Kelompok 4',
    title: 'Layanan Bimbingan',
    shortDesc: 'Akses konseling individu, bimbingan keluarga, dan dukungan emosi.',
    fullDesc:
      'Layanan bimbingan dan konseling terarah bagi individu maupun keluarga terdampak untuk mengelola stres pasca-bencana dan memulihkan rasa aman.',
    url: 'https://script.google.com/macros/s/AKfycbxlHVRfivjm_3vcJ8-4mxpAOwY91s4tOCTQLYcjWphhqQABid6pXENK_fBoKVLj-Ham/exec',
    category: 'Layanan & Asesmen',
    iconKey: 'counseling',
    keywords: ['bimbingan', 'konseling', 'individu', 'keluarga', 'trauma', 'misi 04', 'kelompok 4'],
  },
  {
    id: 'mission-05',
    code: 'MISI 05',
    groupNumber: 5,
    groupLabel: 'Kelompok 5',
    title: 'Asesmen Kebutuhan',
    shortDesc: 'Peta peduli & asesmen cepat kondisi psikososial wilayah terdampak gempa.',
    fullDesc:
      'Aplikasi Asesmen Gempa Care Map untuk memetakan tingkat kerentanan, kebutuhan mendesak, dan sebaran posko dukungan psikososial secara interaktif.',
    url: 'https://asesmen-gempa-care-map.lovable.app/',
    category: 'Layanan & Asesmen',
    iconKey: 'assessment',
    keywords: ['asesmen', 'kebutuhan', 'gempa', 'peta', 'care map', 'misi 05', 'kelompok 5'],
  },
  {
    id: 'mission-06',
    code: 'MISI 06',
    groupNumber: 6,
    groupLabel: 'Kelompok 6',
    title: 'Media dan Edukasi',
    shortDesc: 'Materi psikoedukasi, infografis siaga bencana, dan kampanye publik.',
    fullDesc:
      'Repositori media edukasi kesiapsiagaan gempa, modul literasi kesehatan mental pasca-bencana, serta materi sosialisasi ramah masyarakat.',
    url: 'https://script.google.com/macros/s/AKfycbz8FV7T1CvSPOiHCBa8_EKCvjRcqiqoZcFukPyRkxKzgccSVi_VFRLKSziZlfxDeZlj/exec',
    category: 'Edukasi & SDM',
    iconKey: 'media',
    keywords: ['media', 'edukasi', 'sosialisasi', 'infografis', 'kampanye', 'misi 06', 'kelompok 6'],
  },
  {
    id: 'mission-07',
    code: 'MISI 07',
    groupNumber: 7,
    groupLabel: 'Kelompok 7',
    title: 'SDM dan Pelatihan',
    shortDesc: 'Peningkatan kapasitas relawan, jadwal pelatihan, dan direktori fasilitator.',
    fullDesc:
      'Manajemen sumber daya manusia kebencanaan, kurikulum pelatihan kompetensi psikososial, serta penguatan kesiapan fasilitator dan tim siaga.',
    url: 'https://script.google.com/macros/s/AKfycbzE8kvg3JdKkWZ01Fg4IWKZPtjSeBa4BaGx2DkS25mDCanI6w21wja-khwF04XW1NmR/exec',
    category: 'Edukasi & SDM',
    iconKey: 'training',
    keywords: ['sdm', 'pelatihan', 'relawan', 'kapasitas', 'fasilitator', 'misi 07', 'kelompok 7'],
  },
  {
    id: 'mission-08',
    code: 'MISI 08',
    groupNumber: 8,
    groupLabel: 'Kelompok 8',
    title: 'Jejaring dan Rujukan',
    shortDesc: 'Koordinasi lintas instansi, fasilitas layanan lanjutan, dan jalur rujukan.',
    fullDesc:
      'Direktori jejaring kolaborasi antarlembaga, rumah sakit, puskesmas, dan mekanisme rujukan kasus psikologis yang membutuhkan penanganan spesialis.',
    url: 'https://script.google.com/macros/s/AKfycbz5CORLq0Y88c2lV30-mYH5BiPRYhwCf0_Yvmk5ctrlDGSEWWTpdNl6aOjjtHzBUaiO/exec',
    category: 'Jejaring & Evaluasi',
    iconKey: 'network',
    keywords: ['jejaring', 'rujukan', 'koordinasi', 'bantuan', 'kontak', 'misi 08', 'kelompok 8'],
  },
  {
    id: 'mission-10',
    code: 'MISI 10',
    groupNumber: 10,
    groupLabel: 'Kelompok 10',
    title: 'Monitoring dan Evaluasi',
    shortDesc: 'Pelaporan capaian layanan, evaluasi dampak program, dan indikator pemulihan.',
    fullDesc:
      'Sistem pemantauan dan evaluasi berkala terhadap seluruh intervensi psikososial, pelaporan progres lapangan, dan pengukuran efektivitas pemulihan.',
    url: 'https://script.google.com/macros/s/AKfycbynlAN_gUvXZBLxRi9E7GhjORM987g6lOQM-wh7_IQsdpn3wAPXCL86X-RsL1wtzEVLxQ/exec',
    category: 'Jejaring & Evaluasi',
    iconKey: 'monitoring',
    keywords: ['monitoring', 'evaluasi', 'monev', 'laporan', 'capaian', 'misi 10', 'kelompok 10'],
    isFullSpan: true,
  },
];

export interface ActivityPoint {
  label: string;
  value: number;
  sessions: number;
}

export const WEEKLY_ACTIVITY: ActivityPoint[] = [
  { label: 'Sen', value: 68, sessions: 142 },
  { label: 'Sel', value: 89, sessions: 176 },
  { label: 'Rab', value: 82, sessions: 164 },
  { label: 'Kam', value: 122, sessions: 215 },
  { label: 'Jum', value: 98, sessions: 184 },
  { label: 'Sab', value: 131, sessions: 229 },
  { label: 'Min', value: 148, sessions: 268 },
];

export const MONTHLY_ACTIVITY: ActivityPoint[] = [
  { label: 'Mgg 1', value: 94, sessions: 290 },
  { label: 'Mgg 2', value: 112, sessions: 318 },
  { label: 'Mgg 3', value: 106, sessions: 304 },
  { label: 'Mgg 4', value: 141, sessions: 336 },
];

export interface ServiceBreakdown {
  id: string;
  label: string;
  percent: number;
  count: number;
  color: string;
  relatedMissionId: string;
}

export const PSYCHOSOCIAL_BREAKDOWN: ServiceBreakdown[] = [
  {
    id: 'individu',
    label: 'Konseling Individu',
    percent: 42,
    count: 524,
    color: '#38BDF8',
    relatedMissionId: 'mission-04',
  },
  {
    id: 'kelompok',
    label: 'Dukungan Kelompok',
    percent: 33,
    count: 412,
    color: '#60A5FA',
    relatedMissionId: 'mission-03',
  },
  {
    id: 'edukasi',
    label: 'Edukasi & Sosialisasi',
    percent: 25,
    count: 312,
    color: '#2563EB',
    relatedMissionId: 'mission-06',
  },
];

export interface ImportantNotice {
  id: string;
  title: string;
  summary: string;
  timeAgo: string;
  severity: 'waspada' | 'info' | 'pembaruan';
  source: string;
  actionLabel: string;
  targetMissionId: string;
}

export const IMPORTANT_NOTICES: ImportantNotice[] = [
  {
    id: 'notice-1',
    title: 'Peringatan Dini Gempa',
    summary: 'Tetap waspada dan ikuti arahan resmi dari BMKG serta cek kesiapan jalur evakuasi.',
    timeAgo: '2 jam yang lalu',
    severity: 'waspada',
    source: 'BMKG & Pusat Siaga',
    actionLabel: 'Buka Asesmen Peta (Misi 05)',
    targetMissionId: 'mission-05',
  },
  {
    id: 'notice-2',
    title: 'Pembaruan Protokol Respons Awal',
    summary: 'SOP triase psikologis dan formulir pendampingan darurat Kelompok 1 telah diperbarui.',
    timeAgo: '5 jam yang lalu',
    severity: 'pembaruan',
    source: 'Tim Protokol · Misi 01',
    actionLabel: 'Lihat SOP & Protokol (Misi 01)',
    targetMissionId: 'mission-01',
  },
  {
    id: 'notice-3',
    title: 'Rekap Pelaporan Lapangan Mingguan',
    summary: 'Fasilitator daerah diminta memperbarui log layanan melalui portal Monitoring & Evaluasi.',
    timeAgo: '1 hari yang lalu',
    severity: 'info',
    source: 'Divisi Monev · Misi 10',
    actionLabel: 'Buka Monitoring (Misi 10)',
    targetMissionId: 'mission-10',
  },
];

export const EMERGENCY_CONTACTS = [
  {
    name: 'BNPB Call Center',
    number: '117',
    desc: 'Pusat informasi & koordinasi tanggap darurat bencana nasional 24 jam.',
  },
  {
    name: 'Layanan Konseling SEJIWA',
    number: '119 ext. 8',
    desc: 'Layanan dukungan psikologis awal dan rujukan kesehatan jiwa.',
  },
  {
    name: 'BMKG Info Gempa',
    number: '(021) 6546315',
    desc: 'Pemantauan aktivitas seismik, peringatan dini tsunami, dan info resmi.',
  },
  {
    name: 'BASARNAS SAR',
    number: '115',
    desc: 'Evakuasi darurat serta pencarian dan pertolongan korban bencana.',
  },
];

export type PoskoStatus = 'Buka & Melayani' | 'Siaga Terjadwal';

export interface TulungagungPosko {
  id: string;
  name: string;
  kecamatan: string;
  address: string;
  hours: string;
  status: PoskoStatus;
  totalActivities: number;
  childrenActivities: number;
  parentActivities: number;
  elderlyActivities: number;
  friendlyNote: string;
  highlights: string[];
  lat: number;
  lng: number;
}

export const TULUNGAGUNG_POSKOS: TulungagungPosko[] = [
  {
    id: 'posko-tulungagung',
    name: 'Posko Balai Warga Kota',
    kecamatan: 'Kecamatan Tulungagung',
    address: 'Jl. Ahmad Yani No. 18, Kec. Tulungagung, Kab. Tulungagung, Jawa Timur (Data Fiktif)',
    hours: 'Setiap hari · 08.00 – 20.00 WIB',
    status: 'Buka & Melayani',
    totalActivities: 48,
    childrenActivities: 18,
    parentActivities: 16,
    elderlyActivities: 14,
    friendlyNote: 'Tersedia ruang bermain anak yang aman, tempat duduk nyaman untuk lansia, dan sudut tenang keluarga.',
    highlights: ['Ruang Ramah Anak', 'Obrolan Tenang Orang Tua', 'Pojok Sapa Lansia'],
    lat: -8.0657,
    lng: 111.9024,
  },
  {
    id: 'posko-kedungwaru',
    name: 'Posko Pendopo Utara',
    kecamatan: 'Kecamatan Kedungwaru',
    address: 'Jl. Pahlawan No. 42, Kec. Kedungwaru, Kab. Tulungagung, Jawa Timur (Data Fiktif)',
    hours: 'Setiap hari · 08.00 – 19.00 WIB',
    status: 'Buka & Melayani',
    totalActivities: 39,
    childrenActivities: 15,
    parentActivities: 13,
    elderlyActivities: 11,
    friendlyNote: 'Akses jalan datar ramah kursi roda & lansia, dilengkapi kegiatan mendongeng untuk anak-anak.',
    highlights: ['Akses Ramah Lansia', 'Cerita & Gambar Anak', 'Pendampingan Keluarga'],
    lat: -8.0462,
    lng: 111.9128,
  },
  {
    id: 'posko-boyolangu',
    name: 'Posko Taman Warga Selatan',
    kecamatan: 'Kecamatan Boyolangu',
    address: 'Jl. Raya Boyolangu No. 27, Kec. Boyolangu, Kab. Tulungagung, Jawa Timur (Data Fiktif)',
    hours: 'Senin – Sabtu · 09.00 – 17.00 WIB',
    status: 'Siaga Terjadwal',
    totalActivities: 31,
    childrenActivities: 12,
    parentActivities: 10,
    elderlyActivities: 9,
    friendlyNote: 'Melayani sesi kelompok warga, senam ringan untuk orang tua & lansia, serta permainan edukasi anak.',
    highlights: ['Senam & Sapa Lansia', 'Kelompok Dukung Warga', 'Permainan Edukasi'],
    lat: -8.1065,
    lng: 111.8942,
  },
];

export const AGE_GROUP_GUIDES = [
  {
    group: 'Untuk Anak-Anak',
    title: 'Bermain, Menggambar & Merasa Aman',
    desc: 'Kegiatan sederhana seperti menggambar perasaan, mendengar dongeng, dan bermain bersama teman agar hati kembali tenang.',
    actionLabel: 'Lihat Program Anak (Misi 03)',
    targetMissionId: 'mission-03',
  },
  {
    group: 'Untuk Orang Tua',
    title: 'Tenangkan Diri & Dampingi Keluarga',
    desc: 'Panduan singkat membantu anak yang masih kaget pascagempa, serta ruang berbagi cerita antarorang tua tanpa rasa sungkan.',
    actionLabel: 'Buka Layanan Bimbingan (Misi 04)',
    targetMissionId: 'mission-04',
  },
  {
    group: 'Untuk Lansia',
    title: 'Pendampingan Hangat & Ritme Santai',
    desc: 'Obrolan santai dengan bahasa daerah yang akrab, latihan napas pelan, dan pengecekan kebutuhan harian di posko terdekat.',
    actionLabel: 'Cek Peta & Jejaring (Misi 08)',
    targetMissionId: 'mission-08',
  },
];

