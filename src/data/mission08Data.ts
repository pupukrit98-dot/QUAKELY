export interface TriagePathway {
  id: string;
  situation: string;
  urgencyLabel: string;
  urgencyTone: 'urgent' | 'priority' | 'guided';
  summary: string;
  immediateStep: string;
  avoidStep: string;
  destinationName: string;
  destinationContact: string;
  handoffNote: string;
}

export const MISSION08_TRIAGE_PATHWAYS: TriagePathway[] = [
  {
    id: 'medis-darurat',
    situation: 'Ada warga terluka, sesak napas, nyeri dada, atau pingsan',
    urgencyLabel: 'Rujukan Medis Segera',
    urgencyTone: 'urgent',
    summary: 'Kondisi fisik darurat selalu diprioritaskan sebelum pendampingan psikologis lanjutan.',
    immediateStep:
      'Pastikan lokasi aman dari reruntuhan, panggil petugas kesehatan posko atau hubungi PSC 119 / 112, dan jangan memindahkan korban cedera berat tanpa arahan medis.',
    avoidStep: 'Jangan memberi obat, makanan, atau minuman pada penyintas yang tidak sadar atau sesak napas.',
    destinationName: 'PSC 119 / RSUD dr. Iskak Tulungagung / Puskesmas Siaga',
    destinationContact: '119 atau 112 (IGD RSUD: (0355) 322609)',
    handoffNote: 'Sampaikan jumlah korban, keluhan utama, dan titik lokasi posko tanpa menyebar foto korban.',
  },
  {
    id: 'anak-terpisah',
    situation: 'Anak terpisah dari orang tua atau tampak kebingungan sendirian',
    urgencyLabel: 'Prioritas Perlindungan Anak',
    urgencyTone: 'priority',
    summary: 'Anak tanpa pendamping rentan terhadap kepanikan dan risiko keselamatan di area pengungsian.',
    immediateStep:
      'Dampingi anak di Ruang Aman Anak bersama minimal dua petugas/relawan, berikan air minum atau selimut, lalu laporkan segera ke Koordinator Posko dan meja pencarian keluarga.',
    avoidStep: 'Jangan mengunggah foto wajah anak ke media sosial umum dan jangan menjanjikan orang tua pasti datang hari itu.',
    destinationName: 'Koordinator Posko & Satgas Perlindungan Anak / Dinsos',
    destinationContact: 'SAPA 129 (Layanan Perlindungan Perempuan & Anak)',
    handoffNote: 'Catat ciri pakaian, perkiraan usia, dan lokasi terakhir ditemukan secara tertutup di buku koordinator.',
  },
  {
    id: 'psikologis-berat',
    situation: 'Penyintas terguncang hebat, disorientasi berat, atau ada risiko melukai diri',
    urgencyLabel: 'Rujukan Kesehatan Jiwa',
    urgencyTone: 'urgent',
    summary: 'Ketika reaksi melampaui dukungan psikologis awal (PFA), relawan wajib menghubungkan ke tenaga profesional.',
    immediateStep:
      'Temani dengan tenang di sudut aman yang tidak bising (jangan tinggalkan sendirian bila aman), minta persetujuan, dan segera hubungi koordinator posko serta layanan konseling profesional.',
    avoidStep: 'Jangan memaksa penyintas bercerita, jangan memberi label diagnosis, dan jangan menghakimi.',
    destinationName: 'Layanan Konseling SEJIWA & Psikolog Klinis Puskesmas/RSUD',
    destinationContact: '119 ext. 8 (SEJIWA Nasional)',
    handoffNote: 'Serahkan ringkasan perilaku yang teramati secara lisan/tertutup kepada tenaga kesehatan jiwa.',
  },
  {
    id: 'lansia-logistik',
    situation: 'Lansia, ibu hamil, atau keluarga membutuhkan obat rutin, alat bantu, atau logistik dasar',
    urgencyLabel: 'Koordinasi Posko & Logistik',
    urgencyTone: 'guided',
    summary: 'Kebutuhan dasar yang cepat terpenuhi sering kali langsung menurunkan rasa cemas penyintas.',
    immediateStep:
      'Dengarkan kebutuhan spesifik (selimut, popok, obat hipertensi/diabetes, kursi roda), lalu antarkan atau teruskan permintaan ke Relawan Logistik dan Tenaga Kesehatan Posko.',
    avoidStep: 'Jangan menunda pemenuhan kebutuhan kelompok rentan atau memberi obat tanpa resep/petugas medis.',
    destinationName: 'Meja Logistik Posko, Tagana Dinsos, & Puskesmas Kecamatan',
    destinationContact: 'BPBD Tulungagung: (0355) 321113 / Posko Kecamatan',
    handoffNote: 'Pastikan kelompok rentan (anak, lansia, ibu hamil, disabilitas) mendapat antrean prioritas.',
  },
  {
    id: 'info-resmi',
    situation: 'Warga cemas karena isu gempa susulan atau belum tahu arah evakuasi aman',
    urgencyLabel: 'Rujukan Informasi Resmi',
    urgencyTone: 'guided',
    summary: 'Kabar bohong memicu kepanikan massal; relawan berperan sebagai penyambung informasi terverifikasi.',
    immediateStep:
      'Arahkan warga ke papan pengumuman resmi posko dan jelaskan pembaruan dari BMKG atau BPBD dengan bahasa tenang yang mudah dimengerti anak hingga lansia.',
    avoidStep: 'Jangan meneruskan pesan berantai yang belum terkonfirmasi sumber resminya.',
    destinationName: 'BMKG, BPBD Kab. Tulungagung, & BNPB Call Center',
    destinationContact: 'BNPB 117 · BMKG (021) 6546315',
    handoffNote: 'Gunakan sumber resmi tertulis dan siaran radio lokal bila listrik atau sinyal seluler terganggu.',
  },
];

export const REFERRAL_FLOW_STEPS = [
  {
    step: '01',
    title: 'Kenali Tanda & Batas Kemampuan',
    desc: 'Bedakan mana yang cukup ditangani dengan dukungan awal di posko dan mana yang wajib dirujuk segera ke medis, psikolog, atau perlindungan anak.',
  },
  {
    step: '02',
    title: 'Minta Persetujuan Penyintas',
    desc: 'Jelaskan ke mana penyintas akan dihubungkan, siapa yang akan membantu, dan pastikan penyintas setuju serta merasa aman.',
  },
  {
    step: '03',
    title: 'Hubungi Instansi Jejaring Tujuan',
    desc: 'Koordinasikan via telepon resmi, HT/radio posko, atau antar langsung bersama rekan relawan agar penyintas tidak bingung mencari tempat.',
  },
  {
    step: '04',
    title: 'Serah Terima Aman Tanpa Bocor Data',
    desc: 'Sampaikan kebutuhan utama seperlunya kepada petugas penerima. Jangan menyebarkan identitas lengkap atau foto penyintas ke pihak yang tidak berwenang.',
  },
];

export type PartnerCategory =
  | 'Semua'
  | 'Kesehatan & Jiwa'
  | 'Kebencanaan & SAR'
  | 'Sosial & Anak'
  | 'Faskes Tulungagung';

export interface NetworkPartner {
  id: string;
  name: string;
  category: Exclude<PartnerCategory, 'Semua'>;
  role: string;
  coverage: string;
  hours: string;
  phone: string;
  dialable?: string;
  notes: string;
}

export const NETWORK_PARTNERS: NetworkPartner[] = [
  {
    id: 'sejiwa',
    name: 'Layanan Konseling SEJIWA (Kemenkes & Himpsi)',
    category: 'Kesehatan & Jiwa',
    role: 'Dukungan psikologis awal jarak jauh, skrining krisis kejiwaan, dan konsultasi lanjutan.',
    coverage: 'Nasional (bebas diakses dari Tulungagung)',
    hours: '24 Jam / Siaga Darurat',
    phone: '119 ext. 8',
    dialable: '119',
    notes: 'Cocok untuk warga atau relawan yang membutuhkan bimbingan psikolog profesional.',
  },
  {
    id: 'psc-119',
    name: 'Public Safety Center (PSC) 119 & Darurat Nasional',
    category: 'Kesehatan & Jiwa',
    role: 'Respons ambulans gawat darurat, evakuasi medis, dan triase trauma fisik.',
    coverage: 'Kab. Tulungagung & Nasional',
    hours: '24 Jam',
    phone: '119 / 112',
    dialable: '112',
    notes: 'Hubungi segera untuk cedera berat, sesak napas, atau penurunan kesadaran.',
  },
  {
    id: 'rsud-iskak',
    name: 'RSUD dr. Iskak Tulungagung (IGD & Klinik Jiwa)',
    category: 'Faskes Tulungagung',
    role: 'Rumah sakit rujukan utama Kabupaten Tulungagung untuk kegawatdaruratan medis & psikiatri.',
    coverage: 'Jl. Dr. Wahidin Sudiro Husodo, Kedungwaru, Tulungagung',
    hours: 'IGD 24 Jam',
    phone: '(0355) 322609',
    dialable: '0355322609',
    notes: 'Dekat dengan Posko Pendopo Utara (Kec. Kedungwaru) sebagai rujukan medis tingkat lanjut.',
  },
  {
    id: 'puskesmas-tulungagung',
    name: 'Puskesmas Jejaring (Tulungagung, Kedungwaru, Boyolangu)',
    category: 'Faskes Tulungagung',
    role: 'Pemeriksaan kesehatan dasar, obat rutin lansia/ibu hamil, dan layanan konseling tingkat pertama.',
    coverage: 'Kec. Tulungagung, Kedungwaru & Boyolangu',
    hours: '07.30 – 14.00 WIB (UGD 24 Jam pada Puskesmas Rawat Inap)',
    phone: 'Posko Kesehatan Kecamatan',
    notes: 'Koordinasi langsung melalui Koordinator Posko untuk rujukan warga sekitar kecamatan.',
  },
  {
    id: 'bpbd-tulungagung',
    name: 'BPBD Kabupaten Tulungagung',
    category: 'Kebencanaan & SAR',
    role: 'Komando penanganan darurat daerah, peta jalur evakuasi, dan koordinasi posko kecamatan.',
    coverage: 'Kabupaten Tulungagung, Jawa Timur',
    hours: 'Pusdalops 24 Jam',
    phone: '(0355) 321113',
    dialable: '0355321113',
    notes: 'Sumber resmi pembukaan posko pengungsian dan penyaluran logistik tingkat kabupaten.',
  },
  {
    id: 'bnpb-basarnas',
    name: 'BNPB (117) & BASARNAS SAR (115)',
    category: 'Kebencanaan & SAR',
    role: 'Pencarian & pertolongan korban tertimbun/terjebak serta pusat informasi darurat nasional.',
    coverage: 'Nasional',
    hours: '24 Jam',
    phone: '117 (BNPB) · 115 (BASARNAS)',
    dialable: '115',
    notes: 'Segera kontak jika ada laporan bangunan roboh dengan warga yang masih terjebak.',
  },
  {
    id: 'bmkg',
    name: 'BMKG — Informasi Gempa Bumi & Peringatan Dini',
    category: 'Kebencanaan & SAR',
    role: 'Pembaruan resmi magnitudo, pusat gempa, potensi susulan, dan peringatan dini tsunami.',
    coverage: 'Nasional (data stasiun regional Jawa Timur)',
    hours: '24 Jam Real-Time',
    phone: '(021) 6546315',
    dialable: '0216546315',
    notes: 'Gunakan hanya rilis BMKG sebagai dasar pengumuman situasi gempa di papan posko.',
  },
  {
    id: 'sapa-dinsos',
    name: 'Dinas Sosial Kab. Tulungagung, Tagana & SAPA 129',
    category: 'Sosial & Anak',
    role: 'Perlindungan anak terpisah, layanan perempuan rentan, dapur umum, dan bantuan sosial darurat.',
    coverage: 'Kab. Tulungagung & Nasional',
    hours: 'Siaga Bencana 24 Jam (SAPA 129)',
    phone: '129 (SAPA) / Tagana Posko',
    dialable: '129',
    notes: 'Wajib dilibatkan untuk kasus anak tanpa pendamping atau kerentanan sosial berat.',
  },
];
