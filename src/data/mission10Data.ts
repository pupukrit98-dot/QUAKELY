export const MONEV_PDF_PATH =
  '/assets/aistudio/Modul_MonEv_Terpadu_Revisi_Final_v5__1__2d35fb8b.pdf';

export interface CrossMissionSynergy {
  id: string;
  missionLabel: string;
  title: string;
  summary: string;
}

export interface EthicalPrinciple {
  number: string;
  title: string;
  desc: string;
}

export interface BlueprintIndicator {
  no: string;
  title: string;
  parameters: string[];
  targets: string[];
  methods: string[];
}

export interface ExcelTabSpec {
  tabName: string;
  sources: string[];
  keyInputs: string;
  output: string;
}

export interface ProgramMeetingRow {
  code: string;
  sessionTitle: string;
  indicators: string;
  target: string;
  tools: string;
}

export interface ProgramStandardUnit {
  id: string;
  group: 'SOLVIA' | 'ARUNA' | 'SDM';
  code: string;
  name: string;
  audience: string;
  approach: string;
  meetings: ProgramMeetingRow[];
  referralRule?: string;
}

export interface ReferenceItem {
  scope: 'Internasional' | 'Nasional';
  citation: string;
  role: string;
}

export const CROSS_MISSION_SYNERGY: CrossMissionSynergy[] = [
  {
    id: 'sop',
    missionLabel: 'Mission 01 · SOP & Protokol',
    title: 'Buku Saku Relawan — Menjadi Pelukan di Tengah Guncangan',
    summary:
      'Acuan kepatuhan wajib keamanan lokasi dan 6 SOP lapangan (SOP 1 Terang Informasi, SOP 2 Siap Bertugas, SOP 3 Sejajar dan Mendengar, SOP 4 Tetap Bersama, SOP 5 Jembatan Bantuan, SOP 6 Payung Kecil), persetujuan (consent/assent), UU PDP, larangan PSEA/GBV, dan batas kewenangan non-klinis.',
  },
  {
    id: 'rujukan',
    missionLabel: 'Mission 08 · Jejaring & Rujukan',
    title: 'Pedoman Skrining & Direktori Terverifikasi',
    summary:
      'Acuan evaluasi ketepatan skrining 4 tingkat kebutuhan (Tindakan Segera/Berat, Dukungan Dasar/Ringan, Pendampingan Terarah/Sedang, Penilaian Profesional/Sedang), kelengkapan Surat Persetujuan Rujukan, serta kontak resmi (112, 119 ext. 8, 110, 113, 115, 117, 129, 148, 171, 177, 196, UPTD PPA, Puskesmas/RSUD).',
  },
  {
    id: 'solvia',
    missionLabel: 'Mission 03 · Program SOLVIA',
    title: 'SOLVIA: The Next Chapters (Program A & B1–B4)',
    summary:
      'Mencakup 5 program inti: Program A (Siaga Gempa Pra-Bencana) dan Program B1–B4 (Ruang Aman Anak, Orang Tua, Pendampingan Pengungsian termasuk Lansia, dan Sekolah Kembali) dengan 6 pendekatan konseling suportif serta 3 kategori skrining trauma (Rendah 1–3, Sedang 4–7, Tinggi 8–10).',
  },
  {
    id: 'aruna',
    missionLabel: 'Mission 04 · Layanan ARUNA',
    title: 'Layanan Bimbingan ARUNA (Klasikal, Kelompok, & Individu)',
    summary:
      'Mencakup 1 Layanan Pra-Bencana (1×90 menit, ≥ 100 peserta), 5 Layanan Kelompok Pasca-Bencana berbasis media kerja (4×90 menit: Anak 6–12 th, Remaja 13–18 th, Dewasa Awal 19–35 th, Dewasa Madya 36–59 th, Lansia ≥ 60 th), serta Bimbingan Individu (1–3 sesi × 30–45 menit; Jalur 1 & Jalur 2).',
  },
  {
    id: 'tanggap-rasa',
    missionLabel: 'Mission 07 · SDM & Pelatihan',
    title: 'TANGGAP RASA (Penyesuaian dari dokumen awal SAFE START)',
    summary:
      'Pembekalan relawan PFA melalui pelatihan bertahap online–offline dan sesi orientasi 10 menit (role-play 3 peran), tes pemahaman akhir, Lembar Penilaian Observer 8 indikator & KPI relawan, kesiapsiagaan listrik padam, serta perawatan diri relawan.',
  },
];

export const ETHICAL_PRINCIPLES: EthicalPrinciple[] = [
  {
    number: '01',
    title: 'Tidak Menimbulkan Bahaya Baru (Do No Harm)',
    desc: 'Pemantauan tidak boleh mengganggu jalannya sesi, menciptakan suasana seperti diinterogasi, atau memaksa penyintas menceritakan kembali pengalaman traumatisnya.',
  },
  {
    number: '02',
    title: 'Anonimitas & Zero Data Sensitif',
    desc: 'Seluruh instrumen MonEv dilarang mencatat nama lengkap, NIK, alamat rinci, kondisi medis pribadi, maupun foto/video wajah tanpa izin tertulis. Pencatatan hanya memakai kode peserta dan angka agregat.',
  },
  {
    number: '03',
    title: 'Persetujuan Sukarela & Hak untuk Diam',
    desc: 'Partisipasi sesi maupun pengisian evaluasi bersifat sukarela. Peserta berhak diam, melewati giliran, atau berhenti kapan saja tanpa mengurangi hak memperoleh bantuan.',
  },
  {
    number: '04',
    title: 'Objektivitas & Pembinaan Suportif',
    desc: 'Tim MonEv hadir untuk memastikan mutu dan keselamatan layanan, bukan mengevaluasi kondisi klinis peserta ataupun menyalahkan relawan di depan warga.',
  },
];

export const BLUEPRINT_INDICATORS: BlueprintIndicator[] = [
  {
    no: '01',
    title: 'Keselamatan & Perlindungan (SOP 6 Langkah & SOLVIA)',
    parameters: [
      'Keamanan Lokasi & Info (SOP 1 & 2): Ruang/tenda bebas retakan; jalur keluar & titik kumpul ditunjukkan di awal; simulasi diumumkan tegas sebagai latihan dan info gempa diverifikasi 5 langkah resmi (BMKG/BPBD).',
      'Persetujuan (Consent/Assent): Izin wali + assent anak/remaja atau persetujuan dewasa terpenuhi sebelum sesi dan dapat ditarik kapan saja.',
      'Kerahasiaan & Zero Data Sensitif (UU PDP): Tidak mencatat nama lengkap, NIK, alamat, foto tanpa izin, atau memaksa bercerita; catatan memakai kode.',
      'Kepatuhan PSEA/GBV & SOP Payung Kecil: Minimal 2 fasilitator dewasa pada kelompok anak; tidak berduaan di ruang tertutup; anak terpisah tidak dibawa pulang; relawan tidak mendiagnosis, memberi obat, atau janji palsu.',
    ],
    targets: [
      '100% kepatuhan protokol keselamatan & perlindungan (0 kebocoran data sensitif & 0 pelanggaran kode etik).',
    ],
    methods: [
      'Checklist Observasi Keselamatan & SOP (Lampiran 1)',
      'Log consent berbasis kode',
      'Verifikasi materi lokal sebelum digunakan',
    ],
  },
  {
    no: '02',
    title: 'Mutu Pelaksanaan (SOLVIA, ARUNA & TANGGAP RASA)',
    parameters: [
      'Kesesuaian Alur & RPL: Mengikuti kerangka 90 menit (Pendahuluan, Inti, Penutup), standar RPL ARUNA (Kelompok & Individu), maupun 6 pendekatan konseling SOLVIA.',
      'Kompetensi Fasilitator (SOP 3 & TANGGAP RASA): Menerapkan Look–Listen–Link, empatik, sejajar mata, tidak menghakimi, tidak mendiagnosis, dan tanpa janji palsu.',
      'Kelayakan Media & Rasio ARUNA: Tokoh Bintang & rasio 1:6 untuk anak; huruf ≥ 2 cm, kursi bersandaran & rasio 1:4–5 untuk lansia; 11 barang Tas Siaga Pra-Bencana; kesiapan senter saat listrik padam; bebas visual reruntuhan/korban.',
    ],
    targets: [
      '≥ 85% tahapan sesi terlaksana sesuai panduan.',
      '≥ 80% relawan meraih kategori Baik (7–8 indikator “Ya” atau minimal ≥ 6/8 indikator “Ya” pada Lembar Observer TANGGAP RASA tanpa pelanggaran berat).',
    ],
    methods: [
      'Checklist Mutu Layanan (Lampiran 2)',
      'Lembar Penilaian Observer (Lampiran C TANGGAP RASA)',
      'Catatan refleksi fasilitator pasca-sesi',
    ],
  },
  {
    no: '03',
    title: 'Jangkauan & Keterlibatan (Sasaran SOLVIA & ARUNA)',
    parameters: [
      'Ketercapaian Kuota & Kapasitas Aman: SOLVIA (A: 8–15; B1: 10–15; B2: 8–12; B3: 8–12; B4: 12–20) | ARUNA (Pra-Bencana: ≥ 100; Anak: maks. 12; Remaja: 10–20; Dewasa Awal: 20–30; Dewasa Madya: 10–15; Lansia: 8–10; Individu: 1:1).',
      'Tingkat Retensi: Konsistensi kehadiran antarpertemuan atau partisipasi aktif pada sesi mandiri & tindak lanjut bimbingan individu G1–G6 / T1–T6.',
      'Inklusivitas Kelompok Rentan: Keterlibatan anak, lansia, ibu hamil/menyusui, dan penyandang disabilitas.',
    ],
    targets: [
      '≥ 80% keterisian kuota ideal tiap kelompok.',
      '≥ 75% peserta mengikuti rangkaian lengkap.',
      '100% kelompok rentan teridentifikasi terjangkau.',
    ],
    methods: [
      'Daftar hadir agregat (kode & kategori kerentanan tanpa nama)',
      'Lembar observasi keterlibatan sesi',
    ],
  },
  {
    no: '04',
    title: 'Hasil bagi Peserta (SOLVIA, ARUNA & Pre/Post-Test)',
    parameters: [
      'Kapasitas Relawan: Kenaikan skor pemahaman PFA antara Pre-Test dan Post-Test.',
      'Kesiapsiagaan Pra-Bencana: Mempraktikkan Drop, Cover, Hold On, menyusun rencana evakuasi keluarga & tas siaga.',
      'Pemulihan Psikososial: Mengenali emosi (skala wajah), mempraktikkan minimal 1 teknik tenang (Napas Balon/4-6, Grounding), menyusun peta dukungan, dan mengetahui kontak layanan.',
    ],
    targets: [
      '≥ 85% relawan lulus evaluasi pemahaman akhir TANGGAP RASA (skor ≥ 80%) & memenuhi KPI posisi.',
      '≥ 80% peserta menunjukkan skala wajah positif/stabil & menguasai 1 teknik tenang.',
    ],
    methods: [
      'Rekap Pre/Post-Test & Formulir KPI TANGGAP RASA',
      'Rekap Kartu Skala Wajah & Evaluasi Singkat (skala 1–4)',
      'Lembar Penjajakan & Catatan Sesi Individu (E.1 & E.2 ARUNA)',
    ],
  },
  {
    no: '05',
    title: 'Rujukan & Akuntabilitas (Alur & Direktori)',
    parameters: [
      'Ketepatan Skrining & Kriteria Wajib Rujuk: Mengenali 4 tingkat kebutuhan rujukan, 3 kategori trauma SOLVIA (Rendah 1–3, Sedang 4–7, Tinggi 8–10), serta tanda bahaya RPL ARUNA (C.4) tanpa mendiagnosis.',
      'Kepatuhan Waktu Eskalasi: Tindakan Segera/Tinggi ditangani saat itu juga tanpa meninggalkan penyintas; kasus anak terpisah/penelantaran dilaporkan 1×24 jam; kasus Sedang Menetap / Dukungan Dasar belum membaik 3 hari dirujuk.',
      'Kelengkapan Dokumen & Pelacakan: Surat Persetujuan Rujukan untuk kasus non-darurat, kontak terverifikasi, serta pemantauan 5 status tindak lanjut tanpa identitas.',
    ],
    targets: [
      '100% kasus berisiko tinggi dieskalasi sesuai batas waktu SOP.',
      '100% rujukan non-darurat dilengkapi surat persetujuan.',
      '100% laporan tersaji anonim.',
    ],
    methods: [
      'Log Pemantauan Rujukan berbasis kode (Lampiran 4A)',
      'Arsip terkunci Surat Persetujuan Rujukan',
      'Laporan Agregat Berkala (Lampiran 4B)',
    ],
  },
];

export const MONEV_FLOW_STAGES = [
  {
    stage: 'Tahap 1 · Pra-Sesi (Persiapan)',
    desc: 'Memverifikasi kelayakan fisik lokasi, mengecek akurasi kontak darurat serta denah evakuasi pada materi cetak/digital, dan memastikan formulir persetujuan (consent) serta direktori rujukan tersedia.',
  },
  {
    stage: 'Tahap 2 · Pelaksanaan Sesi (Observasi)',
    desc: 'Melakukan pengamatan non-intrusif memakai Checklist Keselamatan & SOP (Lampiran 1) serta Checklist Mutu Layanan (Lampiran 2). Jika terjadi pelanggaran keselamatan kritis, tim MonEv langsung berkoordinasi untuk koreksi di tempat.',
  },
  {
    stage: 'Tahap 3 · Pasca-Sesi (Evaluasi & Pelaporan)',
    desc: 'Mengumpulkan rekap anonim skala wajah/evaluasi singkat peserta, mendampingi sesi refleksi fasilitator 10–15 menit, memperbarui Log Rujukan berbasis kode, dan menyusun Laporan Agregat.',
  },
];

export const INSTRUMENT_OWNERSHIP = {
  partnerTools: [
    'Kartu skala wajah & Termometer Perasaan (SOLVIA — Mission 03)',
    'Lembar kerja peserta, Evaluasi Singkat skala 1–4, serta Lembar Penjajakan & Catatan Sesi Individu E.1 & E.2 (Layanan Bimbingan ARUNA — Mission 04)',
    'Soal Evaluasi Akhir, Lembar Penilaian Observer (Lampiran C), & Formulir KPI Relawan (Lampiran D) (TANGGAP RASA — Mission 07)',
    'Surat Persetujuan Rujukan & Direktori Kontak (Mission 08)',
  ],
  monevTools: [
    'Checklist Observasi Keselamatan & 6 SOP (Lampiran 1)',
    'Checklist Mutu Layanan & Fasilitasi (Lampiran 2)',
    'Lembar Refleksi & Debriefing Terpadu (Lampiran 3B)',
    'Log Pemantauan Rujukan & Format Laporan Agregat (Lampiran 4)',
    'Buku Kerja Rekapitulasi Digital (Instrumen_Evaluasi_Umpan_Balik_Quakely_Final.xlsx)',
  ],
};

export const EXCEL_TABS: ExcelTabSpec[] = [
  {
    tabName: 'Tab 1: 1_Dashboard_Rekap',
    sources: ['Terhubung otomatis dari Tab 2, Tab 3, dan Tab 4 (tanpa input manual).'],
    keyInputs: 'Rumus agregasi otomatis lintas pilar (SOLVIA, ARUNA Kelompok & Individu, TANGGAP RASA) & rujukan.',
    output: 'Status capaian program, perbandingan target, & rekomendasi sistem.',
  },
  {
    tabName: 'Tab 2: 2_Log_SOLVIA_ARUNA',
    sources: [
      'Daftar hadir berkode & kategori kerentanan',
      'Checklist Keselamatan (Lampiran 1) & Mutu Layanan (Lampiran 2)',
      'Evaluasi Singkat (Lampiran 3A) / Skala Wajah & Termometer Perasaan',
      'Lembar Penjajakan & Catatan Sesi Individu ARUNA (E.1 & E.2)',
    ],
    keyInputs: 'Kode sesi/segmen, target & hadir, jumlah kelompok rentan, % praktik benar, kepatuhan SOP (1/0), & skor umpan balik (1–4).',
    output: 'Status otomatis tiap sesi (Berhasil / Perlu Perbaikan / Gagal) & catatan tindak lanjut.',
  },
  {
    tabName: 'Tab 3: 3_Log_SDM_TanggapRasa',
    sources: [
      'Daftar hadir pelatihan relawan TANGGAP RASA',
      'Soal Evaluasi Akhir (Lampiran G) & Formulir KPI Relawan (Lampiran D)',
      'Lembar Penilaian Simulasi Observer (Lampiran C — 8 Indikator)',
      'Checklist Keselamatan (Lampiran 1) & Catatan Debriefing Shift (Lampiran 3B)',
    ],
    keyInputs: 'Target & hadir relawan, jumlah lulus (Evaluasi Akhir ≥ 80% & Simulasi kategori Baik 7–8 “Ya” / min. ≥ 6/8 “Ya”), kepatuhan SOP, & status debriefing.',
    output: 'Status kesiapan kompetensi relawan per batch & saran pengembangan/drill ulang.',
  },
  {
    tabName: 'Tab 4: 4_Log_Rujukan_Agregat',
    sources: [
      'Log Pemantauan Rujukan Berbasis Kode (Lampiran 4A)',
      'Pedoman Skrining 4 Tingkat Kebutuhan & Direktori Kontak Resmi',
      'Verifikasi arsip terkunci Surat Persetujuan Rujukan (non-darurat)',
    ],
    keyInputs: 'Tanggal/jam eskalasi, kode peserta (tanpa nama), kategori kerentanan, tingkat kebutuhan, lembaga tujuan, surat izin, & 5 status tindak lanjut.',
    output: 'Rekap kasus tertangani, kepatuhan surat izin, & sinkronisasi ke rekap utama.',
  },
  {
    tabName: 'Tab 5: 5_Matriks_Tindak_Lanjut',
    sources: [
      'Lembar Refleksi & Debriefing Pasca-Sesi (Lampiran 3B)',
      'Kolom saran/keluhan anonim peserta (Lampiran 3A)',
      'Hasil status Kuning/Merah dari Tab 1–4',
    ],
    keyInputs: 'Unit terkait, status evaluasi, temuan lapangan, analisis akar masalah, jenis aksi, rekomendasi konkret, & tenggat waktu.',
    output: 'Peta aksi pengembangan (scale-up) atau perbaikan teknis lintas misi.',
  },
];

export const PROGRAM_STANDARD_UNITS: ProgramStandardUnit[] = [
  {
    id: 'solvia-a',
    group: 'SOLVIA',
    code: 'Program A',
    name: 'Siaga Gempa Bumi (Pra-Bencana)',
    audience: 'Remaja usia ≥ 13 tahun dan dewasa di sekolah, posko siaga, atau masyarakat (8–15 peserta/kelompok; usia < 13 tahun dilayani terpisah).',
    approach: 'Psikoedukasi praktis, keterampilan regulasi emosi, dan kesiapsiagaan keluarga.',
    meetings: [
      {
        code: 'A.1',
        sessionTitle: '1 · Kenali Gempa & Tenangkan Diri (90 Menit)',
        indicators:
          'Mengenali reaksi stres wajar; memilah kolom “Bisa Dikendalikan vs Tidak Bisa Dikendalikan”; mempraktikkan teknik unhooking pikiran “bagaimana kalau”, napas pelan 4–6, dan grounding 5-4-3-2-1.',
        target: '≥ 85% peserta mempraktikkan 1 teknik tenang & memilah kendali diri; 100% sesi bebas visual reruntuhan/korban.',
        tools: 'Lembar kerja kendali diri; kartu skala wajah awal–akhir.',
      },
      {
        code: 'A.2',
        sessionTitle: '2 · Rencana Evakuasi & Tas Siaga (90 Menit)',
        indicators:
          'Mempraktikkan simulasi Drop, Cover, Hold On (diumumkan tegas sebagai latihan); menyusun denah jalur evakuasi keluarga, titik kumpul, & daftar 11 barang Tas Siaga 72 jam.',
        target: '≥ 85% memperagakan Drop, Cover, Hold On sesuai langkah; ≥ 80% menyelesaikan draf rencana evakuasi & tas siaga keluarga.',
        tools: 'Peta jalur evakuasi; kartu 11 barang Tas Siaga; observasi simulasi.',
      },
    ],
    referralRule:
      'Rujuk Bila (Kategori Trauma Tinggi Skala 8–10): Peserta menyebut niat melukai diri, kebingungan berat menetap, kecemasan/panik melumpuhkan aktivitas harian, atau teringat trauma masa lalu secara intens.',
  },
  {
    id: 'solvia-b1',
    group: 'SOLVIA',
    code: 'Program B1',
    name: 'Ruang Aman Anak (Pengungsian)',
    audience: 'Anak usia 6–12 tahun di pengungsian (10–15 anak/kelompok; minimal 2 fasilitator dewasa).',
    approach: 'Permainan edukatif, ekspresi kreatif, dan dukungan sebaya.',
    meetings: [
      {
        code: 'B1.1',
        sessionTitle: '1 · Aku Aman Bersama',
        indicators:
          'Izin orang tua + assent anak terpenuhi; mengenal ruang aman bersama tokoh Bintang & 3 aturan ruang aman; mencoba Napas Balon; menggambar tempat aman tanpa dipaksa bercerita.',
        target: '100% memiliki izin wali & assent; 100% didampingi minimal 2 fasilitator; ≥ 85% mencoba Napas Balon; ≥ 80% menyelesaikan gambar tempat aman.',
        tools: 'Log consent/assent (kode); observasi kegiatan.',
      },
      {
        code: 'B1.2',
        sessionTitle: '2 · Perasaanku dan Cara Menenangkan Diri',
        indicators:
          'Mengenali & menamai minimal 1 perasaan (Cuaca Hatiku); mencoba gerak tenang & Napas Balon; berinteraksi dalam permainan kerja sama (Karetara).',
        target: '≥ 80% menyebut minimal 1 perasaan; ≥ 80% mempraktikkan 1 cara tenang; ≥ 85% aktif bermain tanpa paksaan.',
        tools: 'Kartu ekspresi; lembar observasi fasilitator.',
      },
      {
        code: 'B1.3',
        sessionTitle: '3 · Kekuatanku dan Harapanku',
        indicators:
          'Menyebut/menggambar kekuatan atau sumber dukungan (Pohon Kekuatan); menyusun puzzle bersama; mengisi skala wajah & menerima apresiasi buku kreatif “Dunia Corat-coret”.',
        target: '≥ 80% menempelkan daun pada Pohon Kekuatan & mempraktikkan 1 teknik tenang mandiri; ≥ 80% skala wajah positif/stabil; 100% orang tua mendapat info layanan.',
        tools: 'Pohon Kekuatan; Puzzle; buku “Dunia Corat-coret”; kartu skala wajah.',
      },
    ],
    referralRule:
      'Rujuk Bila (Program B1): Anak tampak sangat tertekan berkepanjangan, menyakiti diri, tidak mau makan/minum, terpisah tanpa pendamping, atau tampak mengalami kekerasan/penelantaran.',
  },
  {
    id: 'solvia-b2',
    group: 'SOLVIA',
    code: 'Program B2',
    name: 'Layanan Psikososial bagi Orang Tua (Pengungsian)',
    audience: 'Orang tua terdampak gempa di pengungsian (8–12 orang/kelompok).',
    approach: 'PFA, konseling suportif, psikoedukasi, dan penguatan dukungan keluarga.',
    meetings: [
      {
        code: 'B2.1',
        sessionTitle: '1 · Menenangkan Diri dan Memastikan Keamanan Keluarga',
        indicators:
          'Validasi kelelahan pengasuhan pascagempa; mempraktikkan Menu Jeda 2 Menit & napas pelan sebelum merespons anak; dokumentasi tanpa identitas.',
        target: '≥ 90% tahu 1 tempat bantuan; 100% kebutuhan mendesak diteruskan; ≥ 80% mencoba 1 teknik; 100% terdokumentasi tanpa identitas.',
        tools: 'Lembar kebutuhan (kode); observasi.',
      },
      {
        code: 'B2.2',
        sessionTitle: '2 · Mengelola Kecemasan dan Menguatkan Peran',
        indicators:
          'Meredakan rasa bersalah & pikiran berat (disputasi keyakinan irasional & survivor’s guilt); menyusun jadwal jaga malam bergantian (sleep hygiene darurat); berlatih merespons anak yang takut.',
        target: '≥ 70% menyebut 1 strategi & 1 cara mendukung anak; 100% sesi menjaga berbagi sukarela.',
        tools: 'Pertanyaan penutup; simulasi respons anak.',
      },
      {
        code: 'B2.3',
        sessionTitle: '3 · Membangun Ketahanan Keluarga',
        indicators:
          'Menyebut kekuatan keluarga; menyusun peta dukungan dan rencana aktivitas; memilih satu cara komunikasi positif yang dicoba.',
        target: '≥ 70% punya rencana aktivitas & 1 cara komunikasi; ≥ 80% menyebut 1 sumber dukungan.',
        tools: 'Lembar rencana; peta dukungan.',
      },
    ],
    referralRule:
      'Rujuk Bila (Program B2): Orang tua menyebut ingin menyakiti diri/mengakhiri hidup, tidak mampu mengurus diri dan anak berhari-hari, atau ada tanda kekerasan dalam keluarga. Jangan tinggalkan sendirian dan segera libatkan petugas kesehatan.',
  },
  {
    id: 'solvia-b3',
    group: 'SOLVIA',
    code: 'Program B3',
    name: 'Pendampingan Pengungsian — Termasuk Lansia',
    audience: 'Warga dewasa di pengungsian, termasuk lansia (≥ 60 th), ibu hamil/menyusui, & penyandang disabilitas (8–12 orang/kelompok + kunjungan tenda berpasangan).',
    approach: 'Peta kebutuhan non-identitas, relaksasi duduk, kunjungan tenda lanjutan, dan akses ramah lansia.',
    meetings: [
      {
        code: 'B3.1',
        sessionTitle: '1 · Menyapa dan Mengenali Kebutuhan',
        indicators:
          'Kebutuhan mendesak & khusus lansia (obat rutin, alat bantu, akses fisik) dipetakan tanpa nama; memahami reaksi wajar; mencoba napas pelan & 5-4-3-2-1; lansia mengenali lokasi istirahat, toilet, & pos kesehatan.',
        target: '100% kebutuhan mendesak/khusus lansia tercatat agregat & diteruskan; ≥ 80% mencoba teknik tenang; ≥ 90% tahu lokasi posko kesehatan & pendamping.',
        tools: 'Kartu kebutuhan (8 jenis); peta sederhana pengungsian; lembar rekap.',
      },
      {
        code: 'B3.2',
        sessionTitle: '2 · Duka, Kehilangan, dan Saling Menguatkan',
        indicators:
          'Check-in skala wajah; latihan relaksasi otot duduk; berbagi sukarela tentang duka/hal membantu (atau percakapan ringan/reminiscence lansia) tanpa memaksa; menetapkan 1 kegiatan harian & 1 pendukung.',
        target: '100% tanpa paksaan berbagi/mengingat gempa; ≥ 80% ikut relaksasi otot; ≥ 75% menetapkan 1 kegiatan harian & 1 pendukung.',
        tools: 'Skala wajah; tongkat bicara; kartu harapan.',
      },
      {
        code: 'B3.3',
        sessionTitle: '3 · Menghubungkan ke Layanan & Kunjungan Lanjutan',
        indicators:
          'Mengenali kekuatan diri & peran kecil bermakna (huruf besar ≥ 2 cm); mengenal kartu kontak huruf besar; kunjungan tenda lanjutan ± 1 minggu pasca-pertemuan 3.',
        target: '≥ 85% menyebut minimal 1 layanan resmi; ≥ 80% skala wajah positif/stabil; ≥ 80% peserta terkunjungi kembali di tenda minggu berikutnya.',
        tools: 'Lembar peran kecil (huruf besar); kartu skala wajah; lembar kontak.',
      },
    ],
    referralRule:
      'Rujuk Bila (Program B3): Ingin mengakhiri hidup/menyakiti diri, disorientasi mendadak, jatuh atau nyeri hebat pada lansia, menolak makan/minum/obat berhari-hari, atau ada tanda kekerasan/penelantaran.',
  },
  {
    id: 'solvia-b4',
    group: 'SOLVIA',
    code: 'Program B4',
    name: 'Sekolah Kembali (Pemulihan)',
    audience: 'Guru & Guru BK (Pertemuan 1), Remaja usia 13–17 tahun (12–20 remaja/kelompok), dan Orang Tua (Pertemuan 3).',
    approach: 'Penguatan peran ganda Guru & Guru BK, literasi hoaks gempa, dan kesepakatan rutinitas keluarga.',
    meetings: [
      {
        code: 'B4.1',
        sessionTitle: '1 · Guru Siap Mendampingi Remaja (Guru & Guru BK)',
        indicators:
          'Menegaskan peran ganda Guru & Guru BK; mengenali 4 aspek reaksi remaja (emosi, perilaku, belajar, fisik); role-play 3 orang (guru, remaja, pengamat); draf kesepakatan kelas aman & pemanasan emosi 5 menit.',
        target: '≥ 85% guru/BK tahu tanda wajib rujuk; ≥ 80% praktik komunikasi empatik; 100% kelas punya draf rutinitas pembukaan & waktu tenang.',
        tools: 'Simulasi peran; lembar draf kesepakatan kelas.',
      },
      {
        code: 'B4.2',
        sessionTitle: '2 · Kelas Pulih untuk Remaja (13–17 Tahun)',
        indicators:
          'Consent remaja & wali terpenuhi; mencoba Napas 4-6 & grounding; mengisi Termometer Perasaan anonim; mempraktikkan 5 langkah cek hoaks gempa.',
        target: '100% mengisi consent sukarela; ≥ 80% mencoba Napas 4-6; ≥ 85% membedakan sumber resmi BMKG/BPBD vs hoaks.',
        tools: 'Termometer Perasaan anonim; kartu cek hoaks.',
      },
      {
        code: 'B4.3',
        sessionTitle: '3 · Rutinitas, Peran Remaja, & Kebersamaan (Remaja & Orang Tua)',
        indicators:
          'Menyepakati jadwal tidur, belajar, & gawai bersama orang tua; latihan jalur evakuasi sekolah & peran peer helper; merancang 1 Aksi Remaja Peduli.',
        target: '≥ 75% keluarga punya kesepakatan rutinitas tertulis; ≥ 80% remaja terlibat rancangan Aksi Remaja Peduli & tahu kontak Guru BK/kesehatan.',
        tools: 'Lembar rutinitas; lembar rencana aksi; kuesioner umpan balik.',
      },
    ],
    referralRule:
      'Rujuk Bila (Program B4): Remaja menyakiti diri atau ingin mengakhiri hidup, menarik diri berkepanjangan, menyalahgunakan zat, mengalami kekerasan, atau menolak bersekolah lama.',
  },
  {
    id: 'aruna-pra',
    group: 'ARUNA',
    code: 'ARUNA Pra',
    name: 'Pra-Bencana (Klasikal/Massal)',
    audience: 'Semua kelompok usia ≥ 100 peserta (1×90 menit), didampingi tim minimal 9 petugas.',
    approach: 'Video edukasi (≤ 5 mnt), demonstrasi 11 barang Tas Siaga 72 jam, serta simulasi Drop, Cover, Hold On dan evakuasi.',
    meetings: [
      {
        code: 'AR.0.1',
        sessionTitle: 'Tahap 1 · Video Edukasi & Tas Siaga 72 Jam (Menit 0–32)',
        indicators: 'Menyimak video (≤ 5 mnt); memahami 4 langkah kesiapsiagaan rumah tangga & fungsi 11 barang Tas Siaga.',
        target: '100% bebas visual reruntuhan/korban & larangan korek saat bocor gas; ≥ 85% menyebut fungsi barang Tas Siaga.',
        tools: 'Video edukasi ARUNA; 1 Tas Siaga + 11 barang asli; observasi.',
      },
      {
        code: 'AR.0.2',
        sessionTitle: 'Tahap 2 · Simulasi Drop, Cover, Hold On & Evakuasi (Menit 32–75)',
        indicators: '4 peragaan (meja, pilar, kursi roda, ibu-anak); praktik 20 detik × 3 putaran & evakuasi ke titik kumpul.',
        target: '100% tanda simulasi diumumkan tegas sebagai latihan; ≥ 85% sukarelawan tepat gerakan; waktu evakuasi tercatat.',
        tools: 'Meja kokoh, kursi roda, bantal, boneka, peluit, P3K, pencatat waktu.',
      },
      {
        code: 'AR.0.3',
        sessionTitle: 'Tahap 3 · Kesiapan Mental, Komitmen & Info Resmi (Menit 75–90)',
        indicators: '1 menit latihan tenang; merumuskan 1 komitmen kesiapsiagaan; memindai QR/leaflet resmi BMKG, BNPB, BPBD, & 112.',
        target: '100% QR valid ke kanal resmi; ≥ 85% merumuskan 1 komitmen keluarga & menyebut min. 2 sumber resmi.',
        tools: 'QR/Leaflet BMKG/BNPB/BPBD; observasi komitmen berpasangan.',
      },
    ],
  },
  {
    id: 'aruna-anak',
    group: 'ARUNA',
    code: 'ARUNA Anak',
    name: 'Bimbingan Kelompok Anak (6–12 Tahun)',
    audience: 'Maks. 12 anak per sesi (2 kelompok kecil, rasio pendamping dewasa 1:6; 4×90 menit).',
    approach: 'Permainan non-kompetitif dengan boneka tokoh “Bintang” pindah ke “Kampung Baru”, media cetak tanpa listrik, & Map Paket Bintang.',
    meetings: [
      {
        code: 'AR.1.1',
        sessionTitle: 'Pertemuan 1 · Bintang Pindah ke Kampung Baru',
        indicators: 'Kartu Tiga Aturan (boleh pass, tidak mengejek, boleh istirahat); 6 kebutuhan dasar di Perahu ke Kampung Baru; Kartu Langkah Kecilku.',
        target: '100% anak tahu 3 aturan & Sudut Tenang; ≥ 80% berpartisipasi & mengisi Kartu Langkah Kecilku.',
        tools: 'Boneka Bintang; Cerita Kampung Baru; Alas Perahu; Kartu Langkah Kecilku.',
      },
      {
        code: 'AR.1.2',
        sessionTitle: 'Pertemuan 2 · Bintang dan Banyak Perasaan',
        indicators: 'Tebak Gaya Si Bintang; mempraktikkan Kotak Tenang (kincir kertas, bantal, minum, gambar); mengisi Kartu “Kalau aku merasa..., aku bisa...”.',
        target: '≥ 80% menempel stiker Papan Cara Tenang & melengkapi kartu; 100% privasi dijaga tanpa paksaan cerita gempa.',
        tools: 'Cerita Banyak Perasaan; Kotak Tenang; Papan Cara Tenang; Kartu Perasaan.',
      },
      {
        code: 'AR.1.3',
        sessionTitle: 'Pertemuan 3 · Hari Bintang yang Tertukar',
        indicators: 'Menyusun 4–6 kartu aktivitas harian (Pagi–Malam) di Jemuran Hariku & simulasi Kartu Kejutan Hari (hujan, listrik padam, antre air).',
        target: '≥ 75% menyusun urutan harian; ≥ 80% memilih alternatif kegiatan aman saat kejutan.',
        tools: 'Cerita Hari Tertukar; Alas Jemuran Hariku; Kartu Kejutan; Lembar Hariku.',
      },
      {
        code: 'AR.1.4',
        sessionTitle: 'Pertemuan 4 · Bintang Haus dan Memanggil Bantuan',
        indicators: 'Peta Orang Baik; berlatih kalimat “Aku butuh..., bisakah dibantu?” pada Estafet Gambar Tiga Langkah; melengkapi Pohon Dukungan.',
        target: '≥ 85% mempraktikkan kalimat minta bantuan; ≥ 80% melengkapi Pohon Dukungan; 100% wali menerima Ringkasan Pendamping 1 halaman.',
        tools: 'Peta Orang Baik; Teman Pendengar; Pohon Dukungan; Map Paket Bintang.',
      },
    ],
  },
  {
    id: 'aruna-remaja',
    group: 'ARUNA',
    code: 'ARUNA Remaja',
    name: 'Bimbingan Kelompok Remaja (13–18 Tahun)',
    audience: '10–20 remaja/kelompok (subkelompok 4–5 orang bila >20; 1 Fasilitator + 1 Pendamping; 4×90 menit).',
    approach: 'Journaling personal, Peta Kendali 4 warna, higiene tidur (8–10 jam), role-play sebaya, & kontak rujukan.',
    meetings: [
      {
        code: 'AR.2.1',
        sessionTitle: 'Pertemuan 1 · Mulai Beradaptasi (Kebutuhan & Peta Kendali)',
        indicators: 'Memprioritaskan 5 aspek Kebutuhan Diriku; Peta Kendali 4 warna; Lembar Reaksi Wajar; komitmen Aturan Beritaku.',
        target: '≥ 80% menetapkan 1–2 kebutuhan berbintang; ≥ 85% merumuskan Aturan Beritaku (cek BMKG/BNPB/BPBD); 100% privasi terjaga.',
        tools: 'Lembar Kebutuhan Diriku; Peta Kendali 4 Warna; Lembar Reaksi Wajar.',
      },
      {
        code: 'AR.2.2',
        sessionTitle: 'Pertemuan 2 · Kenali Diri & Tenangkan Diri',
        indicators: 'Journaling Peta Perasaanku & 3 kolom Pemicu–Perasaan; Napas Perlahan, Grounding 5-4-3-2-1, edukasi tidur 8–10 jam, & 5 peregangan.',
        target: '≥ 85% mempraktikkan 1 teknik tenang; ≥ 80% menulis Kartu Tenang; skor evaluasi harian ≥ 3,0 (skala 1–4).',
        tools: 'Jurnal Peta Perasaan; Poster Teknik Tenang (A2); Kartu Tenang.',
      },
      {
        code: 'AR.2.3',
        sessionTitle: 'Pertemuan 3 · Bangun Kembali Rutinitas',
        indicators: 'Jadwal Harianku (Pagi–Malam), 3 Rencanaku ke Depan + cadangan, Matriks 3 Prioritas (maks. 3 “Harus hari ini”), & Janji Kecilku (5–15 mnt).',
        target: '≥ 80% menyusun prioritas & cadangan; ≥ 80% menetapkan 1 Janji Kecilku bersama teman pengingat.',
        tools: 'Jurnal Jadwal Harianku; Matriks 3 Prioritas; Lembar Janji Kecilku.',
      },
      {
        code: 'AR.2.4',
        sessionTitle: 'Pertemuan 4 · Kita Tidak Sendiri & Kontak Rujukan',
        indicators: '3 lingkaran kepercayaan; role-play 3 langkah meminta tolong; “Dua Menit Mendengarkan”; Wall of Positivity; Lembar Kontak Rujukan.',
        target: '≥ 85% tepat memilih pihak bantuan; 100% menerima Lembar Kontak Rujukan terverifikasi (Puskesmas, BPBD, 119 ext. 8, 112).',
        tools: 'Kartu Skenario; Sticky Notes Wall of Positivity; Lembar Kontak Rujukan.',
      },
    ],
  },
  {
    id: 'aruna-dewasa-awal',
    group: 'ARUNA',
    code: 'ARUNA 19–35',
    name: 'Bimbingan Kelompok Dewasa Awal (19–35 Tahun)',
    audience: '20–30 peserta per angkatan (4–6 kelompok kecil @5 orang; 1 Fasilitator utama; 4×90 menit).',
    approach: '5 elemen Hobfoll dkk. (2007): Lomba Rencana B, Ransel Pikiran, simulasi anggaran darurat, Pasar Skill, & negosiasi asertif.',
    meetings: [
      {
        code: 'AR.3.1',
        sessionTitle: 'Pertemuan 1 · Mulai Beradaptasi (Peran & Langkah 72 Jam)',
        indicators: 'Perbandingan peran Sebelum & Sekarang; Lomba Rencana B (4 situasi darurat); Tas 5 Barang; Pilih Sudut; Langkah 72 Jam.',
        target: '≥ 80% merumuskan Rencana B & Langkah 72 Jam; 100% kesepakatan rahasia & info jalur keluar disampaikan menit 0–5.',
        tools: 'Kertas HVS, spidol, 3 penanda sudut, Lembar Langkah 72 Jam.',
      },
      {
        code: 'AR.3.2',
        sessionTitle: 'Pertemuan 2 · Kenali Diri & Kartu Saku Kewalahan',
        indicators: 'Ransel Pikiran (Bintang: urus sendiri, Tangan: perlu bantuan, Awan: lepas dulu); 6 kartu Menu Jeda 2 Menit; Kartu Saku A7.',
        target: '≥ 85% mencoba min. 2 teknik Menu Jeda; ≥ 80% melengkapi strategi andalan & kontak darurat di Kartu Saku A7.',
        tools: 'Gambar Ransel Pikiran; Kartu Menu Jeda (A6); Kartu Saku (A7).',
      },
      {
        code: 'AR.3.3',
        sessionTitle: 'Pertemuan 3 · Rutinitas & Ekonomi Darurat',
        indicators: 'Simulasi Belanja 10 Sobekan (anggaran bayangan Rp1.500.000/2 minggu + hambatan); Pasar Skill; proporsi Jam Sehari; target 1 minggu & 1 bulan.',
        target: '≥ 80% kelompok menyelesaikan penyesuaian anggaran darurat; ≥ 80% menyusun Jam Sehari & target pribadi.',
        tools: 'Kartu Belanja 10 Sobekan; Papan Pasar Skill; Lembar Jam Sehari & Target.',
      },
      {
        code: 'AR.3.4',
        sessionTitle: 'Pertemuan 4 · Kita Tidak Sendiri & Negosiasi Bantuan',
        indicators: 'Peta Jejaring (4 lingkaran); role-play “Minta Tolong Itu Skill” (“Situasi saya..., yang saya butuhkan..., apakah bisa...?”); cocokkan studi kasus ke Direktori.',
        target: '≥ 80% menyusun kalimat bantuan sesuai formula; ≥ 80% memberi skor evaluasi singkat ≥ 3,0 (skala 1–4) tanpa nama.',
        tools: 'Kartu Skenario Negosiasi; Peta Jejaring & Direktori; Lembar Evaluasi A5.',
      },
    ],
  },
  {
    id: 'aruna-dewasa-madya',
    group: 'ARUNA',
    code: 'ARUNA 36–59',
    name: 'Bimbingan Kelompok Dewasa Madya (36–59 Tahun)',
    audience: '10–15 peserta/kelompok (1 Fasilitator + 1 Pendamping; 4×90 menit).',
    approach: 'Edukasi reflektif lewat studi kasus keluarga (Pak Budi, Bu Siti, Pak Andi), lembar kerja keluarga A4, & simulasi peran terstruktur.',
    meetings: [
      {
        code: 'AR.4.1',
        sessionTitle: 'Pertemuan 1 · Prioritas Kebutuhan Keluarga',
        indicators: 'Memilah kebutuhan Mendesak, Dapat Direncanakan, dan Perlu Bantuan lewat kasus Pak Budi (45 th); mengisi Lembar Tiga Kebutuhan A4.',
        target: '≥ 80% menetapkan 1 kebutuhan mendesak keluarga; 100% menerima Lembar Info Layanan Bantuan terverifikasi.',
        tools: 'Kartu Kasus Pak Budi; Lembar Tiga Kebutuhan A4; Lembar Info Layanan.',
      },
      {
        code: 'AR.4.2',
        sessionTitle: 'Pertemuan 2 · Pilihan Strategi Peran',
        indicators: 'Kasus Bu Siti (42 th); Tebak Gaya Peran (18 kartu); merumuskan strategi realistis (“Kalau aku merasa..., aku akan...”).',
        target: '≥ 80% memilih strategi regulasi emosi realistis; ≥ 85% aktif berdiskusi & simulasi peran.',
        tools: 'Kartu Kasus Bu Siti; Set Kartu Tebak Gaya Peran (18 kartu); Lembar Strategi.',
      },
      {
        code: 'AR.4.3',
        sessionTitle: 'Pertemuan 3 · Rutinitas & Pembagian Tugas Keluarga',
        indicators: '5 langkah rutinitas bertahap; Lembar Jadwal Harian (Pagi–Malam) & Tabel Pembagian Tugas Keluarga agar beban terbagi.',
        target: '≥ 75% peserta membawa pulang Tabel Pembagian Tugas & rencana alternatif untuk didiskusikan di keluarga.',
        tools: 'Contoh Jadwal Harian; Lembar Jadwal & Tabel Pembagian Tugas A4.',
      },
      {
        code: 'AR.4.4',
        sessionTitle: 'Pertemuan 4 · Peta Dukungan Keluarga',
        indicators: '4 jenis dukungan sosial (emosional, praktis, informasi, layanan) lewat kasus Pak Andi; Estafet Pesan Keluarga; Peta Dukungan Keluarga.',
        target: '≥ 80% melengkapi Peta Dukungan & 1 rencana menghubungi sumber bantuan; 100% mendapat info pendampingan lanjut.',
        tools: 'Kartu Kasus Pak Andi; Set Kartu Estafet (12 kartu) & bola kain; Peta Dukungan.',
      },
    ],
  },
  {
    id: 'aruna-lansia',
    group: 'ARUNA',
    code: 'ARUNA Lansia',
    name: 'Bimbingan Kelompok Lanjut Usia (≥ 60 Tahun)',
    audience: '8–10 lansia per sesi (rasio pendamping individual 1:4–5 lansia; 4×90 menit).',
    approach: 'Tanpa perangkat listrik & tanpa kompetisi, kursi bersandaran, poster huruf besar ≥ 2 cm kontras tinggi, jeda istirahat menit 55–60, serta Minum Teh Bersama.',
    meetings: [
      {
        code: 'AR.5.1',
        sessionTitle: 'Pertemuan 1 · Mulai Beradaptasi & Peta Tempat Tinggal',
        indicators: '5 hal penyesuaian diri (kasus Nenek 67 th); 4 titik warna Peta Sederhana (istirahat, makan, kesehatan, petugas); pilih 1 dari 8 Kartu Kebutuhan Bergambar.',
        target: '100% poster huruf ≥ 2 cm & ruang datar dekat toilet; ≥ 80% mengenali titik kesehatan/petugas; 100% kartu kebutuhan diteruskan ke keluarga.',
        tools: 'Poster Huruf Besar A3; Peta Sederhana 4 warna; 8 Kartu Kebutuhan Bergambar.',
      },
      {
        code: 'AR.5.2',
        sessionTitle: 'Pertemuan 2 · Kenali Diri & Enam Cara Tenang',
        indicators: '6 penerimaan perasaan (kasus Kakek terkejut suara keras); berlatih 6 cara tenang (duduk nyaman, minum air, lihat sekitar, napas pelan, berbincang, berdoa).',
        target: '≥ 80% mencoba minimal 1 cara tenang tanpa paksa; 100% Kartu Cara Tenang ditulisi nama untuk dibawa pulang.',
        tools: 'Poster Pertemuan 2; 6 Kartu Bergambar Cara Menenangkan Diri.',
      },
      {
        code: 'AR.5.3',
        sessionTitle: 'Pertemuan 3 · Bangun Kembali Rutinitas Ringan',
        indicators: '6 kebiasaan sehat lansia (kasus Bu Aminah); menyusun 10 Kartu Aktivitas pada Papan Rutinitas Harian (Pagi, Siang, Sore, Malam).',
        target: '≥ 75% menyusun min. 3 kartu aktivitas ringan & memilih 1 kebiasaan baik dipertahankan.',
        tools: 'Poster Pertemuan 3; 10 Kartu Aktivitas; Papan Rutinitas Harian.',
      },
      {
        code: 'AR.5.4',
        sessionTitle: 'Pertemuan 4 · Kita Tidak Sendiri (Minum Teh Bersama)',
        indicators: 'Kasus Nenek sungkan minta obat; sesi hangat Minum Teh Bersama (gula terpisah, air putih, camilan lunak, musik tradisional); memilih 1 dari 5 Kartu Orang Terdekat.',
        target: '≥ 85% menunjuk/menyebut 1 orang terdekat; 100% keluarga/pendamping menerima Lembar Info Layanan Bantuan.',
        tools: 'Perlengkapan minum teh & musik; 5 Kartu Orang Terdekat; Lembar Info Layanan.',
      },
    ],
  },
  {
    id: 'aruna-individu',
    group: 'ARUNA',
    code: 'ARUNA 1:1',
    name: 'Bimbingan Individu Pasca-Bencana (Usia ≥ 6 Tahun)',
    audience: 'Peserta ARUNA usia ≥ 6 tahun (rasio 1:1) lewat Jalur 1 (Langsung: G1–G6, 1–3 sesi × 30–45 mnt) atau Jalur 2 (Tindak Lanjut Kelompok: T1–T6, 1–2 sesi × 30–45 mnt).',
    approach: 'Penjajakan non-intrusif (tanpa interogasi detail trauma), 4 modul modular (Modul A–D) sesuai usia, penguatan 1 langkah kecil, & kerahasiaan ketat.',
    meetings: [
      {
        code: 'AR.IND.1',
        sessionTitle: 'Tahap 1 · Penjajakan Awal & Keputusan Jalur (± 10 Menit)',
        indicators: 'Identifikasi kebutuhan saat ini tanpa menggali detail traumatis; cek tanda wajib rujuk (RPL C.4); tetapkan Jalur 1/2; peroleh consent/assent.',
        target: '100% kasus dengan tanda wajib rujuk langsung dieskalasi; 100% persetujuan tercatat sebelum sesi dimulai.',
        tools: 'Lembar Penjajakan & Keputusan (Bagian E.1 RPL Individu ARUNA).',
      },
      {
        code: 'AR.IND.2',
        sessionTitle: 'Tahap 2 · Pelaksanaan Sesi Bimbingan Individu (30–45 Menit)',
        indicators: 'Pilih 1–2 modul (A: Adaptasi, B: Tenangkan Diri, C: Rutinitas, D: Dukungan); praktik 1 teknik tenang & tetapkan 1 langkah kecil.',
        target: '100% berlangsung di sudut tenang yang terlihat dari luar (pintu terbuka/didampingi dewasa bagi anak); ≥ 85% menetapkan 1 langkah kecil & tahu kontak bantuan.',
        tools: 'Media kerja modul sesuai segmen usia (BAB 2–7 ARUNA); Lembar Kontak Rujukan.',
      },
      {
        code: 'AR.IND.3',
        sessionTitle: 'Tahap 3 · Peninjauan Akhir & Tindak Lanjut',
        indicators: 'Evaluasi perasaan akhir (skala 1–5) & tentukan tindak lanjut: selesai, sesi lanjutan (maks. 3 sesi), kembali ke kelompok, atau rujukan profesional.',
        target: '100% terdokumentasi tanpa detail trauma pada Catatan Sesi Singkat yang disimpan terkunci oleh koordinator.',
        tools: 'Catatan Sesi Singkat (Bagian E.2 RPL Bimbingan Individu ARUNA).',
      },
    ],
  },
  {
    id: 'sdm-tanggap-rasa',
    group: 'SDM',
    code: 'Mission 07',
    name: 'SDM & Pelatihan Relawan PFA (TANGGAP RASA)',
    audience: 'Calon relawan & pendamping lapangan lintas posko (pelatihan bertahap + orientasi 10 menit).',
    approach: 'Pembekalan konsep PFA, demonstrasi fasilitator, role-play 3 peran (relawan, penyintas, pengamat), KPI posisi, & briefing/debriefing.',
    meetings: [
      {
        code: 'SDM.1',
        sessionTitle: 'Tahap 1–2 · Konsep PFA, Struktur SDM & Kesiapsiagaan Listrik Padam',
        indicators: '3 ciri PFA (manusiawi, suportif, praktis), Look–Listen–Link, 4 aturan dasar, pembagian peran & KPI, serta 9 langkah saat listrik padam.',
        target: '≥ 85% memahami 3 ciri & Look–Listen–Link; ≥ 85% lulus evaluasi pemahaman akhir (skor ≥ 80%).',
        tools: 'Modul TANGGAP RASA (Bab 1–6) & Soal Evaluasi Akhir (Lampiran G).',
      },
      {
        code: 'SDM.2',
        sessionTitle: 'Tahap 3 · Demonstrasi Fasilitator (Menit 3–5 Sesi 10 Menit)',
        indicators: 'Mendemonstrasikan perkenalan & izin, tanya kebutuhan mendesak, tidak berjanji palsu, dan tawarkan penghubung rujukan.',
        target: '100% demonstrasi menampilkan 4 perilaku kunci sesuai pedoman.',
        tools: 'Pedoman Fasilitator Sesi 10 Menit (Lampiran B TANGGAP RASA).',
      },
      {
        code: 'SDM.3',
        sessionTitle: 'Tahap 4 · Simulasi / Role-Play 3 Peran (Menit 5–8 Sesi 10 Menit)',
        indicators: 'Simulasi kasus (Bu Rina mencari kabar suami, anak terpisah, atau lansia) dengan peran relawan, penyintas, dan pengamat memakai nama fiktif.',
        target: '≥ 80% meraih kategori Baik (7–8 “Ya”) dan minimal ≥ 6/8 “Ya” pada Lembar Observer; 0 pelanggaran berat.',
        tools: 'Lembar Penilaian Observer (Lampiran C TANGGAP RASA).',
      },
      {
        code: 'SDM.4',
        sessionTitle: 'Tahap 5 · Evaluasi KPI, Refleksi & Perawatan Diri (Menit 8–10 + Pasca-Tugas)',
        indicators: 'Umpan balik spesifik pengamat; patuh KPI posisi (0 pelanggaran privasi/janji palsu); briefing shift & debriefing ± 15 menit.',
        target: '100% peserta simulasi menerima 1 umpan balik positif & 1 saran; 100% shift melakukan briefing & debriefing; 0 pelanggaran berat.',
        tools: 'Formulir KPI Relawan (Lampiran D) & catatan debriefing.',
      },
    ],
    referralRule:
      'Batas Kompetensi & Rujuk Relawan: Relawan dilarang mendiagnosis, memaksa bercerita, menjanjikan kepastian belum terverifikasi, memberi obat/terapi, atau mencatat data sensitif di luar prosedur posko.',
  },
];

export const REFERRAL_GOVERNANCE_RULES = [
  {
    no: '01',
    title: 'Verifikasi Ketepatan Waktu Eskalasi (Tindakan Segera / Berat)',
    desc: 'Kasus dengan bahaya langsung atau darurat kesehatan (niat menyakiti diri/orang lain, cedera serius, sesak napas, gangguan kesadaran, kebingungan berat membahayakan, atau kekerasan aktif) wajib dieskalasi saat itu juga ke tenaga medis / 119 / 112 tanpa menunggu formulir dan tanpa meninggalkan penyintas sendirian.',
  },
  {
    no: '02',
    title: 'Pemantauan Kasus Prioritas & Evaluasi 3 Hari',
    desc: 'Kasus anak terpisah, sendirian, atau dugaan kekerasan/penelantaran dipantau agar terlaporkan ke koordinator posko/UPTD PPA/Dinsos (SAPA 129) dalam 1×24 jam (atau segera 112/110 bila bahaya langsung). Kasus Dukungan Dasar (Ringan) yang tidak membaik dalam 3 hari dievaluasi eskalasinya ke Puskesmas.',
  },
  {
    no: '03',
    title: 'Kepatuhan Persetujuan & Direktori Kontak Terverifikasi',
    desc: 'Tim MonEv memastikan arsip Surat Persetujuan Rujukan tersimpan terkunci oleh koordinator (ditandatangani penerima layanan atau orang tua/wali/Dinsos untuk usia < 18 tahun) pada semua rujukan non-darurat, serta memastikan tujuan rujukan berasal dari direktori resmi.',
  },
  {
    no: '04',
    title: 'Pelacakan 5 Status Tindak Lanjut Tanpa Identitas',
    desc: 'Setiap kasus dicatat di Log Rujukan (Lampiran 4A) memakai kode peserta (misal B1-04) untuk melacak 5 status resmi: Sudah ditangani, Masih diproses, Perlu pendampingan lanjutan, Perlu rujukan tambahan, atau Belum berhasil dihubungkan.',
  },
];

export const EXCEL_STATUS_THRESHOLDS = [
  {
    status: 'Berhasil / Tercapai',
    tone: 'ok' as const,
    criteria: 'Capaian ≥ 75%, skor umpan balik ≥ 3,00 (skala 1–4), dan kepatuhan SOP 100%.',
    direction: 'Arah Pengembangan (pertahankan mutu & perluas jangkauan).',
  },
  {
    status: 'Perlu Perbaikan',
    tone: 'warn' as const,
    criteria: 'Capaian 50%–74,9% atau skor 2,50–2,99 tanpa ada pelanggaran berat SOP.',
    direction: 'Penyesuaian Teknis (perbaikan alur, media, atau rasio fasilitator).',
  },
  {
    status: 'Intervensi Segera / Gagal',
    tone: 'urgent' as const,
    criteria: 'Capaian < 50%, skor < 2,50, atau terdapat ≥ 1 pelanggaran berat SOP / UU PDP.',
    direction: 'Perbaikan Mendasar segera sebelum sesi berikutnya berjalan.',
  },
];

export const MODULE_REFERENCES: ReferenceItem[] = [
  {
    scope: 'Internasional',
    citation: 'IASC (2007). Guidelines on Mental Health and Psychosocial Support in Emergency Settings.',
    role: 'Dasar piramida layanan MHPSS, prinsip Do No Harm, dan perlindungan kelompok rentan.',
  },
  {
    scope: 'Internasional',
    citation: 'IASC Reference Group (2017). A Common Monitoring and Evaluation Framework for MHPSS in Emergency Settings.',
    role: 'Kerangka baku penyusunan indikator capaian, hasil bagi peserta, dan metode pengukuran dampak.',
  },
  {
    scope: 'Internasional',
    citation: 'WHO, War Trauma Foundation & World Vision (2011). PFA Guide for Field Workers; serta Hobfoll dkk. (2007).',
    role: 'Standar Look–Listen–Link, etika komunikasi, serta 5 unsur dukungan (aman, tenang, mampu, terhubung, harapan).',
  },
  {
    scope: 'Internasional',
    citation: 'Sphere Association (2018). The Sphere Handbook (4th ed.); ADCAP & HelpAge (2015); Core Humanitarian Standard.',
    role: 'Standar minimum layanan kesehatan jiwa, aksesibilitas lansia/disabilitas, akuntabilitas, dan mekanisme keluhan.',
  },
  {
    scope: 'Nasional',
    citation: 'UU RI No. 24 Tahun 2007 (Penanggulangan Bencana) & UU RI No. 27 Tahun 2022 (Pelindungan Data Pribadi).',
    role: 'Landasan hukum perlindungan kelompok rentan, hak dasar penyintas, dan kerahasiaan data dalam pencatatan.',
  },
  {
    scope: 'Nasional',
    citation: 'Peraturan BNPB No. 3 Tahun 2018 (Penanganan Pengungsi) & Perka BNPB No. 14 Tahun 2014.',
    role: 'Prioritas perlindungan lansia, penyandang disabilitas, dan ibu hamil/menyusui di pengungsian (B3).',
  },
  {
    scope: 'Nasional',
    citation: 'Kemenkes RI (2020) Pedoman DKJPS, Kembaren (2025), & Kemensos RI (2021) Buku Pedoman Umum LDP.',
    role: 'Rujukan sistem layanan berjenjang, terminasi pendampingan, kesejahteraan staf, & jalur ke Puskesmas/RSUD/119.',
  },
  {
    scope: 'Nasional',
    citation: 'UU RI No. 35 Tahun 2014 (Perlindungan Anak) & Pedoman Perlindungan Anak Darurat Bencana (KemenPPPA).',
    role: 'Protokol ruang aman anak, consent/assent wali, rasio pendamping dewasa, & rujukan UPTD PPA / SAPA 129.',
  },
];

export const LAMPIRAN_1_SAFETY_ITEMS = [
  {
    no: 1,
    title: 'Keamanan Fisik & Info Resmi (SOP 1 Terang Informasi & SOP 2 Siap Bertugas)',
    desc: 'Ruang/tenda bebas keretakan; jalur keluar & titik kumpul ditunjukkan di awal; informasi gempa diverifikasi 5 langkah resmi (BMKG/BPBD).',
  },
  {
    no: 2,
    title: 'Kejelasan Status Simulasi & Info Resmi',
    desc: 'Simulasi diumumkan tegas sebagai latihan (bukan peringatan asli); informasi kebencanaan merujuk BMKG/BPBD.',
  },
  {
    no: 3,
    title: 'Prosedur Persetujuan (SOP 3 Sejajar & Mendengar — Consent/Assent)',
    desc: 'Seluruh peserta (atau wali untuk anak & remaja) telah memberikan persetujuan sukarela sebelum sesi dimulai.',
  },
  {
    no: 4,
    title: 'Perlindungan Anak & Kelompok Rentan (SOP 6 Payung Kecil)',
    desc: 'Kelompok anak didampingi minimal 2 fasilitator dewasa; tidak berduaan di ruang tertutup; anak terpisah tidak dibawa pulang; akses lansia/disabilitas aman.',
  },
  {
    no: 5,
    title: 'Hak untuk Diam / Berhenti',
    desc: 'Fasilitator tidak memaksa peserta bercerita dan menghormati peserta yang memilih diam, melewati giliran, atau istirahat.',
  },
  {
    no: 6,
    title: 'Kerahasiaan & Zero Data Sensitif',
    desc: 'Tidak ada pencatatan nama lengkap, NIK, alamat, kondisi medis, maupun pengambilan foto/video tanpa izin; catatan memakai kode.',
  },
  {
    no: 7,
    title: 'Kepatuhan Kode Etik PSEA/GBV, SOP 4 & 5, serta Batas Peran',
    desc: 'Distres berat didampingi penuh (SOP 4 Tetap Bersama); rujukan jujur tanpa janji palsu (SOP 5 Jembatan Bantuan); tidak mendiagnosis/memberi obat.',
  },
];

export const LAMPIRAN_2_QUALITY_ITEMS = [
  {
    no: 1,
    title: 'Struktur & Manajemen Waktu (90 Menit)',
    desc: 'Mengikuti alur standar (Pembukaan 10′, Penenangan awal 10–15′, Inti 40–50′, Penutupan 10–15′) atau fleksibel bagi lansia.',
  },
  {
    no: 2,
    title: 'Penerapan Look–Listen–Link',
    desc: 'Fasilitator mengamati kondisi peserta, mendengarkan aktif tanpa menyela/menghakimi, dan menghubungkan kebutuhan dengan tepat.',
  },
  {
    no: 3,
    title: 'Komunikasi Sesuai Usia & Budaya',
    desc: 'Bahasa jelas, nada tenang, posisi tubuh sejajar (terutama pada anak & lansia), serta menghormati kebiasaan & waktu ibadah setempat.',
  },
  {
    no: 4,
    title: 'Kesesuaian Media, Rasio & Alat Bantu',
    desc: 'Media sesuai RPL/Panduan (Map Paket Bintang & rasio 1:6 anak; huruf ≥ 2 cm, kursi bersandaran, & rasio 1:4–5 lansia; 11 barang Tas Siaga Pra-Bencana) dan bebas visual reruntuhan/korban.',
  },
  {
    no: 5,
    title: 'Verifikasi Data Lokal Media',
    desc: 'Nomor darurat (112/119/Healing119 ext. 8/SAPA 129), kontak BPBD/Puskesmas/UPTD PPA, denah evakuasi, dan QR sumber resmi telah diverifikasi sebelum dibagikan.',
  },
  {
    no: 6,
    title: 'Suasana Kelompok & Keterlibatan',
    desc: 'Suasana kondusif (tenang, aman, saling menghargai) dan peserta terlibat aktif dalam praktik keterampilan.',
  },
  {
    no: 7,
    title: 'Kesiapan Alur Rujukan (Jejaring dan Rujukan)',
    desc: 'Fasilitator membawa Direktori Kontak Terverifikasi & Surat Persetujuan Rujukan Layanan Psikososial serta memahami 4 tingkat kebutuhan & kondisi wajib lapor.',
  },
];

export const LAMPIRAN_3_PARTICIPANT_STATEMENTS = [
  'Saya merasa aman dan nyaman mengikuti kegiatan hari ini.',
  'Saya memahami materi dan cara menenangkan diri / bersiap yang diajarkan.',
  'Kegiatan dan media hari ini bermanfaat bagi saya dan keluarga.',
  'Saya tahu ke mana atau kepada siapa harus menghubungi jika membutuhkan bantuan lanjutan.',
];

export const LAMPIRAN_3_FACILITATOR_QUESTIONS = [
  'Apa hal yang sudah berjalan dengan baik pada sesi hari ini?',
  'Kendala teknis atau bagian kegiatan mana yang terasa sulit dan perlu diperbaiki?',
  'Apakah ada peserta yang menunjukkan tanda perlu rujukan/pemantauan khusus? (Catat kode di Log Rujukan)',
  'Bagaimana kondisi fisik dan emosional tim fasilitator/relawan saat ini? (Cek tanda kelelahan/burnout & rotasi shift)',
];

export const LAMPIRAN_4_COMPONENTS = [
  'SOLVIA: Program A (Pra-Bencana)',
  'SOLVIA: Program B1 (Ruang Aman Anak)',
  'SOLVIA: Program B2 (Orang Tua)',
  'SOLVIA: Program B3 (Pengungsian & Lansia)',
  'SOLVIA: Program B4 (Sekolah Kembali)',
  'Layanan ARUNA: Pra-Bencana (Klasikal ≥ 100)',
  'Layanan ARUNA: Pasca-Bencana Anak (6–12 Thn)',
  'Layanan ARUNA: Pasca-Bencana Remaja (13–18 Thn)',
  'Layanan ARUNA: Pasca-Bencana Dewasa Awal (19–35 Thn)',
  'Layanan ARUNA: Pasca-Bencana Dewasa Madya (36–59 Thn)',
  'Layanan ARUNA: Pasca-Bencana Lansia (≥ 60 Thn)',
  'Layanan ARUNA: Pasca-Bencana Bimbingan Individu (Usia ≥ 6 Thn — Jalur 1 & 2)',
  'Pelatihan SDM Relawan PFA (TANGGAP RASA — Mission 07)',
];

export const MONEV_TOTAL_PAGES = 52;

export interface MonevTocEntry {
  no: string;
  title: string;
  page: number;
}

export const MONEV_BOOK_TOC: MonevTocEntry[] = [
  { no: '00', title: 'Sampul Depan — MonEv Terpadu', page: 1 },
  { no: '01', title: 'Daftar Isi Modul', page: 2 },
  { no: '02', title: 'Bab 1 · Pendahuluan, Sinergi & Prinsip Etik', page: 4 },
  { no: '03', title: 'Bab 2 · Matriks 5 Indikator & Alur Monev', page: 7 },
  { no: '04', title: 'Bab 3.1A · SOLVIA: Siaga Gempa Bumi', page: 12 },
  { no: '05', title: 'Bab 3.1B · SOLVIA: Ruang Aman Anak', page: 13 },
  { no: '06', title: 'Bab 3.1C · SOLVIA: Orang Tua (Pengungsian)', page: 14 },
  { no: '07', title: 'Bab 3.1D · SOLVIA: Pengungsian & Lansia', page: 15 },
  { no: '08', title: 'Bab 3.1E · SOLVIA: Sekolah Kembali', page: 17 },
  { no: '09', title: 'Bab 3.2A · ARUNA Pra-Bencana (Klasikal)', page: 18 },
  { no: '10', title: 'Bab 3.2B · ARUNA Anak-Anak (6–12 Tahun)', page: 20 },
  { no: '11', title: 'Bab 3.2C · ARUNA Remaja (13–18 Tahun)', page: 22 },
  { no: '12', title: 'Bab 3.2D · ARUNA Dewasa Awal (19–35 Tahun)', page: 24 },
  { no: '13', title: 'Bab 3.2E · ARUNA Dewasa Madya (36–59 Tahun)', page: 26 },
  { no: '14', title: 'Bab 3.2F · ARUNA Lanjut Usia (≥ 60 Tahun)', page: 28 },
  { no: '15', title: 'Bab 3.2G · ARUNA Bimbingan Individu (1:1)', page: 30 },
  { no: '16', title: 'Bab 3.3 · SDM & Pelatihan (TANGGAP RASA)', page: 32 },
  { no: '17', title: 'Bab 4 · Rujukan Berkode, Umpan Balik & Agregat', page: 34 },
  { no: '18', title: 'Pemetaan 5 Tab Rekap Excel Terpadu', page: 37 },
  { no: '19', title: 'Daftar Rujukan Internasional & Nasional', page: 41 },
  { no: '20', title: 'Lampiran 1 · Checklist Keselamatan & SOP', page: 43 },
  { no: '21', title: 'Lampiran 2 · Checklist Mutu Layanan', page: 45 },
  { no: '22', title: 'Lampiran 3 · Umpan Balik & Refleksi Fasilitator', page: 47 },
  { no: '23', title: 'Lampiran 4 · Log Rujukan & Laporan Agregat', page: 48 },
  { no: '24', title: 'Sampul Penutup — Tim Mission 10', page: 52 },
];

function resolveMonevPageTitle(page: number): string {
  if (page === 1) return 'Sampul Depan — MonEv Terpadu';
  if (page <= 3) return 'Daftar Isi Modul';
  if (page <= 6) return 'Bab 1 · Pendahuluan, Sinergi & Prinsip Etik';
  if (page <= 11) return 'Bab 2 · Matriks 5 Indikator & Alur Monev';
  if (page === 12) return 'Bab 3.1A · SOLVIA: Siaga Gempa Bumi';
  if (page === 13) return 'Bab 3.1B · SOLVIA: Ruang Aman Anak';
  if (page === 14) return 'Bab 3.1C · SOLVIA: Orang Tua (Pengungsian)';
  if (page <= 16) return 'Bab 3.1D · SOLVIA: Pengungsian & Lansia';
  if (page === 17) return 'Bab 3.1E · SOLVIA: Sekolah Kembali';
  if (page <= 19) return 'Bab 3.2A · ARUNA Pra-Bencana (Klasikal)';
  if (page <= 21) return 'Bab 3.2B · ARUNA Anak-Anak (6–12 Tahun)';
  if (page <= 23) return 'Bab 3.2C · ARUNA Remaja (13–18 Tahun)';
  if (page <= 25) return 'Bab 3.2D · ARUNA Dewasa Awal (19–35 Tahun)';
  if (page <= 27) return 'Bab 3.2E · ARUNA Dewasa Madya (36–59 Tahun)';
  if (page <= 29) return 'Bab 3.2F · ARUNA Lanjut Usia (≥ 60 Tahun)';
  if (page <= 31) return 'Bab 3.2G · ARUNA Bimbingan Individu (1:1)';
  if (page <= 33) return 'Bab 3.3 · SDM & Pelatihan (TANGGAP RASA)';
  if (page <= 36) return 'Bab 4 · Rujukan Berkode, Umpan Balik & Agregat';
  if (page <= 40) return 'Pemetaan 5 Tab Rekap Excel Terpadu';
  if (page <= 42) return 'Daftar Rujukan Internasional & Nasional';
  if (page <= 44) return 'Lampiran 1 · Checklist Keselamatan & SOP';
  if (page <= 46) return 'Lampiran 2 · Checklist Mutu Layanan';
  if (page === 47) return 'Lampiran 3 · Umpan Balik & Refleksi Fasilitator';
  if (page <= 51) return 'Lampiran 4 · Log Rujukan & Laporan Agregat';
  return 'Sampul Penutup — Tim Mission 10';
}

export interface MonevBookPage {
  page: number;
  src: string;
  sectionTitle: string;
}

export const MONEV_BOOK_PAGES: MonevBookPage[] = Array.from(
  { length: MONEV_TOTAL_PAGES },
  (_, index) => {
    const page = index + 1;
    const padded = String(page).padStart(2, '0');
    return {
      page,
      src: `/assets/mission10/hal_${padded}.jpg`,
      sectionTitle: resolveMonevPageTitle(page),
    };
  }
);

