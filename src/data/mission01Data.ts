export type AgeReaderMode = 'semua' | 'anak_remaja' | 'warga_lansia' | 'relawan';

export interface SopStepItem {
  number: number;
  keyword: string;
  action: string;
  plainMeaning: string;
  actor?: string;
  duration?: string;
}

export interface SopSection {
  id: string;
  sopNumber: string;
  title: string;
  subtitle: string;
  sourcePages: string;
  targetAudience: string;
  goal: string;
  ageFriendlySummary: {
    anak_remaja: string;
    warga_lansia: string;
    relawan: string;
  };
  whenToUseLabel: string;
  triggers: string[];
  steps: SopStepItem[];
  allowedActions: string[];
  forbiddenActions: string[];
  specialWarning?: string;
  referralChain: string[];
  totalStandardTime: string;
  legalBasis: string;
}

export interface CorePrincipleItem {
  id: string;
  title: string;
  shortRule: string;
  everydayExample: string;
}

export interface PhraseComparison {
  say: string;
  avoid: string;
}

export interface EmergencyHotline {
  number: string;
  agency: string;
  purpose: string;
}

export const MISSION01_INTRO = {
  bookTitle: 'Menjadi Pelukan di Tengah Guncangan',
  bookSubtitle: 'Panduan SOP & Protokol Dukungan Psikososial Awal di Pengungsian Gempa Bumi',
  sourcePages: '54 Halaman Buku Saku Asli Kelompok 1',
  openingMessage:
    'Di pengungsian, setiap orang butuh rasa aman terlebih dahulu sebelum nasihat. Panduan ini disusun dengan bahasa yang tenang agar anak-anak, remaja, orang tua, lansia, maupun relawan tahu apa yang harus dilakukan, siapa yang harus dihubungi, dan bagaimana saling menjaga dengan aman.',
  beforeAfterNotes: [
    {
      label: 'Sebelum Menolong',
      text: 'Siapkan diri, kenali situasi sekitar, dan pahami batas tugas agar tetap aman.',
    },
    {
      label: 'Setelah Menolong',
      text: 'Laporkan kondisi umum ke koordinator posko, catat seperlunya tanpa data sensitif, dan istirahat.',
    },
    {
      label: 'Prinsip Utama',
      text: 'Hadir dengan tenang lebih penting daripada merangkai kata-kata yang indah.',
    },
  ],
};

export const SAFETY_WARNINGS: string[] = [
  'Keselamatan utama: evakuasi selalu mengikuti arahan resmi BPBD, BMKG, dan petugas posko berwenang.',
  'Jangan pernah menjadikan skenario simulasi atau latihan sebagai peringatan dini gempa/tsunami yang sebenarnya.',
  'Dukungan psikologis awal bersifat pertolongan pertama, tidak menggantikan penanganan dokter, psikolog, atau psikiater.',
  'Jangan mencatat, memotret, atau menyebarkan data pribadi sensitif penyintas (nama lengkap, NIK, atau foto wajah tanpa izin).',
];

export const CORE_PRINCIPLES: CorePrincipleItem[] = [
  {
    id: 'lihat',
    title: '1. LIHAT',
    shortRule: 'Amati keamanan lokasi, kebutuhan dasar (air, makanan, selimut), dan tanda kecemasan berat.',
    everydayExample:
      'Bagi warga & keluarga: pastikan tempat duduk jauh dari tembok retak atau kabel jatuh sebelum membantu orang lain.',
  },
  {
    id: 'dengar',
    title: '2. DENGAR',
    shortRule:
      'Dekati dengan sopan, perkenalkan diri, tanyakan kebutuhan utama, dan dengarkan tanpa memaksa bercerita.',
    everydayExample:
      'Untuk anak & lansia: duduk sejajar agar tidak menakutkan, bicara pelan dengan kalimat pendek yang ramah.',
  },
  {
    id: 'hubungkan',
    title: '3. HUBUNGKAN',
    shortRule:
      'Bantu warga mendapat air bersih, makanan, bertemu keluarga, informasi resmi, dan layanan lanjutan bila perlu.',
    everydayExample:
      'Bukan menyelesaikan semua masalah sendirian, melainkan mengantar atau menyambungkan warga ke posko yang tepat.',
  },
];

export const AGE_READER_MODES: {
  id: AgeReaderMode;
  label: string;
  shortDesc: string;
}[] = [
  {
    id: 'semua',
    label: 'Semua Usia',
    shortDesc: 'Bahasa sederhana agar mudah dipahami anak, orang tua, lansia, dan relawan.',
  },
  {
    id: 'anak_remaja',
    label: 'Anak & Remaja',
    shortDesc: 'Cara tetap tenang, mengecek berita gempa yang benar, dan meminta bantuan orang dewasa.',
  },
  {
    id: 'warga_lansia',
    label: 'Orang Tua & Lansia',
    shortDesc: 'Hak rasa aman di posko, perlindungan keluarga, dan mengenali tanda bahaya.',
  },
  {
    id: 'relawan',
    label: 'Relawan & Petugas',
    shortDesc: 'Detail syarat bertugas, batas peran, mutu baku waktu, dan alur komando posko.',
  },
];

export const SOP_SECTIONS: SopSection[] = [
  {
    id: 'sop-1',
    sopNumber: 'SOP 01',
    title: 'Terang Informasi',
    subtitle: 'Verifikasi Berita Gempa & Cegah Hoaks',
    sourcePages: 'Hal. 10–14',
    targetAudience: 'Semua warga, remaja pengguna media sosial, keluarga di posko, & relawan informasi',
    goal: 'Memastikan kabar gempa atau tsunami benar-benar berasal dari sumber resmi sebelum dibagikan ke warga atau pengungsi.',
    ageFriendlySummary: {
      anak_remaja:
        'Jika melihat pesan gempa susulan atau ramalan gempa di WhatsApp/TikTok, jangan langsung disebarkan. Tanyakan ke orang tua atau cek bersama lewat InfoBMKG.',
      warga_lansia:
        'Bapak/Ibu tidak perlu cemas oleh kabar burung di grup pesan. Gempa tidak bisa diramal jam atau tempatnya; tunggu pengumuman resmi dari posko, BPBD, atau BMKG.',
      relawan:
        'Relawan wajib menahan pesan berantai selama maksimal 3 menit untuk pencatatan sumber, mencocokkan ke BMKG/BPBD, menentukan status (Terkonfirmasi / Belum Terkonfirmasi / Hoaks), dan melapor ke koordinator.',
    },
    whenToUseLabel: 'Kabar yang perlu diperiksa kebenarannya',
    triggers: [
      'Kabar gempa susulan besar atau tsunami masuk lewat WhatsApp, media sosial, atau telepon.',
      'Pesan berantai tidak menyebut sumber instansi resmi yang jelas.',
      'Berita berisi "prediksi" atau ramalan jam dan lokasi gempa yang akan terjadi.',
    ],
    steps: [
      {
        number: 1,
        keyword: 'TAHAN',
        action: 'Jangan langsung teruskan pesan; catat isi, pengirim/sumber, dan waktu pesan diterima.',
        plainMeaning: 'Berhenti sejenak sebelum jari menekan tombol "Bagikan" agar kepanikan tidak menyebar.',
        actor: 'Relawan / Warga',
        duration: '2–3 menit',
      },
      {
        number: 2,
        keyword: 'CEK BMKG',
        action: 'Periksa kanal resmi BMKG (bmkg.go.id, aplikasi InfoBMKG, @infoBMKG, atau @LastQuake terverifikasi).',
        plainMeaning: 'Cocokkan waktu gempa, kekuatan magnitudo, kedalaman, lokasi, dan apakah ada peringatan tsunami.',
        actor: 'Relawan',
        duration: '5 menit',
      },
      {
        number: 3,
        keyword: 'COCOKKAN',
        action: 'Konfirmasi dengan petugas BPBD, posko utama, atau pemerintah daerah setempat.',
        plainMeaning: 'Pastikan informasi kondisi di daerah sekitar sesuai dengan catatan petugas di lapangan.',
        actor: 'Relawan & Sumber Resmi',
        duration: '2 menit',
      },
      {
        number: 4,
        keyword: 'PUTUSKAN STATUS',
        action: 'Tetapkan status kabar menjadi: TERKONFIRMASI, BELUM TERKONFIRMASI, atau HOAKS.',
        plainMeaning: 'Bila belum terbukti atau hoaks, beri tanda jangan disebarkan agar keluarga lain tidak takut.',
        actor: 'Relawan',
        duration: '1 menit',
      },
      {
        number: 5,
        keyword: 'LAPOR & SAMPAIKAN',
        action: 'Laporkan hasil ke koordinator, lalu sampaikan berita resmi dengan bahasa tenang dan mudah dimengerti.',
        plainMeaning: 'Gunakan papan informasi atau pengeras suara posko supaya lansia dan anak-anak mendengar jelas.',
        actor: 'Koordinator & Relawan',
        duration: '15 menit',
      },
    ],
    allowedActions: [
      'Meneruskan pengumuman resmi dari BMKG, BPBD, dan Posko Induk.',
      'Menenangkan warga dengan bahasa sederhana dan faktual.',
    ],
    forbiddenActions: [
      'Menerbitkan atau mencabut peringatan dini tsunami secara sepihak.',
      'Menyatakan kondisi "sudah aman" atas nama pribadi tanpa arahan petugas berwenang.',
      'Menyebarkan kabar gempa yang belum diverifikasi ke grup WhatsApp atau media sosial.',
    ],
    specialWarning:
      'CATATAN KHUSUS: Gempa tidak dapat diprediksi oleh siapa pun. Namun, jika terasa guncangan gempa kuat atau lama di dekat pantai, JANGAN menunggu verifikasi—segera evakuasi mandiri menjauhi pantai menuju tempat tinggi!',
    referralChain: ['Relawan / Warga', 'Koordinator Posko', 'BPBD Daerah', 'BMKG Pusat'],
    totalStandardTime: 'Total Mutu Baku: ±31 menit',
    legalBasis: 'UU No. 24 Tahun 2007 tentang Penanggulangan Bencana · IASC (2007) · WHO PFA (2011)',
  },
  {
    id: 'sop-2',
    sopNumber: 'SOP 02',
    title: 'Siap Bertugas',
    subtitle: 'Syarat, Persiapan, & Ketentuan Relawan',
    sourcePages: 'Hal. 15–21',
    targetAudience: 'Relawan baru, pendamping posko, & warga yang ingin mengetahui tanda petugas resmi',
    goal: 'Memastikan setiap relawan sehat, terlatih, dikenal posko, aman, dan memahami batas perannya sebelum mendampingi warga.',
    ageFriendlySummary: {
      anak_remaja:
        'Kenali relawan resmi dari rompi dan kartu tanda pengenal yang mereka pakai. Jika perlu bantuan di tenda pengungsian, dekati kakak relawan yang mengenakan identitas posko.',
      warga_lansia:
        'Setiap relawan wajib bekerja berpasangan, dilarang meminta imbalan atau memberi obat sembarangan, dan selalu melapor ke Koordinator Posko.',
      relawan:
        'Lakukan pendaftaran, cek syarat sehat jasmani–rohani, ikuti briefing PFA, kenali jalur evakuasi, bawa perlengkapan tas siaga, dan catat jam masuk–keluar shift.',
    },
    whenToUseLabel: 'Waktu pelaksanaan & syarat dasar',
    triggers: [
      'Sebelum berangkat menuju lokasi bencana atau posko.',
      'Sebelum memulai pergantian jam jaga (shift).',
      'Saat berpindah lokasi tenda atau area pengungsian.',
      '5 Syarat wajib: sehat jasmani–rohani, terdaftar resmi, ikut briefing PFA, paham kode etik, dan memakai tanda pengenal/rompi.',
    ],
    steps: [
      {
        number: 1,
        keyword: 'LAPOR',
        action: 'Daftar/lapor ke koordinator posko dan ikuti pengarahan (briefing) situasi terbaru.',
        plainMeaning: 'Pastikan seluruh tim tahu siapa yang bertugas hari ini dan kondisi area terbaru.',
        actor: 'Relawan & Koordinator',
        duration: '20 menit',
      },
      {
        number: 2,
        keyword: 'PELAJARI LOKASI',
        action: 'Kenali jalur evakuasi, titik kumpul aman, posko kesehatan, ruang anak, dan letak toilet.',
        plainMeaning: 'Bila anak atau lansia bertanya arah toilet, tempat minum, atau jalan keluar aman, kita bisa langsung menunjukkan.',
        actor: 'Relawan',
        duration: '15 menit',
      },
      {
        number: 3,
        keyword: 'SIAPKAN TAS',
        action: 'Bawa tas tugas: air minum, makanan ringan, P3K pribadi, masker, alat tulis, power bank, dan daftar kontak.',
        plainMeaning: 'Relawan membawa perlengkapannya sendiri agar tidak membebani persediaan untuk warga terdampak.',
        actor: 'Relawan',
        duration: '15 menit',
      },
      {
        number: 4,
        keyword: 'PASTIKAN KONDISI DIRI',
        action: 'Pastikan cukup tidur, sehat secara fisik, dan tidak sedang mengalami krisis pribadi yang berat.',
        plainMeaning: 'Orang yang tubuh dan pikirannya cukup istirahat bisa mendampingi warga lain dengan jauh lebih sabar.',
        actor: 'Koordinator & Relawan',
        duration: '10 menit',
      },
      {
        number: 5,
        keyword: 'BERTUGAS BERPASANGAN',
        action: 'Jalankan tugas minimal berdua (buddy system), catat jam masuk–keluar, dan ikuti evaluasi selesai shift.',
        plainMeaning: 'Bekerja berdua membuat keamanan warga (terutama anak & lansia) dan keselamatan relawan sama-sama terjaga.',
        actor: 'Relawan & Posko',
        duration: '5 menit',
      },
    ],
    allowedActions: [
      'Membantu kebutuhan dasar warga (air, selimut, arah layanan).',
      'Memberi dukungan awal dengan sopan dan ramah.',
      'Memprioritaskan kelompok rentan: anak, lansia, ibu hamil/menyusui, serta penyandang disabilitas.',
    ],
    forbiddenActions: [
      'Bekerja di luar area atau di luar peran yang ditugaskan.',
      'Memotret, merekam, atau mengunggah foto/video penyintas ke media sosial tanpa izin.',
      'Menjanjikan bantuan barang atau hasil yang belum pasti.',
      'Menerima uang atau imbalan dalam bentuk apa pun dari penyintas.',
      'Memberikan obat-obatan medis tanpa kewenangan dokter/perawat.',
    ],
    specialWarning:
      'CATATAN PENTING POSKO: Selalu catat nama koordinator jaga dan jam briefing harian. Jangan bertugas sendirian di area tertutup.',
    referralChain: ['Relawan Lapangan', 'Koordinator Relawan', 'Komando Posko Pengungsian'],
    totalStandardTime: 'Total Mutu Baku Persiapan: ±66 menit',
    legalBasis: 'UU No. 24 Tahun 2007 tentang Penanggulangan Bencana · IASC (2007) · WHO PFA (2011)',
  },
  {
    id: 'sop-3',
    sopNumber: 'SOP 03',
    title: 'Sejajar dan Mendengar',
    subtitle: 'Dukungan Psikologis Awal (PFA)',
    sourcePages: 'Hal. 22–28',
    targetAudience: 'Semua warga yang saling menguatkan, keluarga, dan relawan pendamping',
    goal: 'Membantu warga yang kaget, sedih, atau cemas agar kembali merasa aman, tenang, dan terhubung dengan keluarga maupun bantuan.',
    ageFriendlySummary: {
      anak_remaja:
        'Menangis, kaget, atau susah tidur setelah gempa itu wajar. Kamu tidak harus pura-pura kuat; ceritakan perasaanmu pada orang yang kamu percaya saat kamu sudah siap.',
      warga_lansia:
        'Tidak perlu malu bila merasa gemetar, pusing, atau tidak nafsu makan. Duduklah di tempat teduh bersama keluarga atau relawan, tarik napas pelan, dan sampaikan kebutuhan harian.',
      relawan:
        'Terapkan alur 5 langkah Siapkan Diri → Lihat → Dengar → Tenangkan → Hubungkan. Jangan memaksa penyintas mengulang cerita sedihnya dan dilarang keras memberi diagnosis psikologis.',
    },
    whenToUseLabel: 'Tanda warga atau anak butuh ditemani',
    triggers: [
      'Menangis tersedu-sedu atau terus-menerus.',
      'Tubuh gemetar setelah guncangan.',
      'Melamun kosong atau terlihat panik.',
      'Sulit tidur di malam hari.',
      'Menarik diri dan diam menyendiri.',
      'Kebingungan mencari anggota keluarga.',
      'Menolak atau tidak mau makan.',
    ],
    steps: [
      {
        number: 1,
        keyword: 'SIAPKAN DIRI',
        action: 'Tarik napas tenang sejenak, rapikan sikap, dan periksa apakah lokasi sekitar sudah aman.',
        plainMeaning: 'Bila pendamping terlihat panik, orang yang dibantu ikut cemas; ketenangan kita menularkan rasa aman.',
        actor: 'Relawan',
        duration: '5 menit',
      },
      {
        number: 2,
        keyword: 'LIHAT',
        action: 'Amati kondisi keselamatan, apakah ada luka fisik, kebutuhan mendesak (minum/selimut), serta tingkat kecemasan.',
        plainMeaning: 'Perhatikan kebutuhan paling mendasar sebelum mulai banyak bertanya.',
        actor: 'Relawan',
        duration: '5 menit',
      },
      {
        number: 3,
        keyword: 'DENGAR',
        action: 'Dekati sejajar pandangan mata, perkenalkan diri dengan lembut, tanya kebutuhannya, dan dengarkan tanpa memaksa cerita.',
        plainMeaning: 'Duduk sama rendah (terutama dengan anak atau lansia duduk) agar terasa setara, akrab, dan menghormati.',
        actor: 'Relawan',
        duration: '20 menit',
      },
      {
        number: 4,
        keyword: 'TENANGKAN',
        action: 'Bantu kebutuhan praktis (air minum, makanan, selimut, pertemukan keluarga) serta berikan kabar faktual yang menenangkan.',
        plainMeaning: 'Segelas air hangat, selimut, atau kabar tentang keluarga sering jauh lebih menenangkan daripada ceramah panjang.',
        actor: 'Relawan',
        duration: '15 menit',
      },
      {
        number: 5,
        keyword: 'HUBUNGKAN',
        action: 'Sambungkan dengan layanan lanjutan (kesehatan, ruang ramah anak, atau tim psikososial) bila keluhan berlanjut.',
        plainMeaning: 'Catat secukupnya dan arahkan ke petugas yang tepat lewat koordinator.',
        actor: 'Koordinator & Tim Psikososial',
        duration: '10–30 menit',
      },
    ],
    allowedActions: [
      'Menemani dengan sabar dan kehadiran yang hangat.',
      'Mendengarkan penuh perhatian bila penyintas ingin bercerita.',
      'Membantu kebutuhan dasar seperti air, selimut, atau pencarian tenda keluarga.',
    ],
    forbiddenActions: [
      'Mendiagnosis penyakit jiwa atau memberikan sesi terapi mendalam.',
      'Memaksa penyintas menceritakan kejadian gempa yang traumatis atau menghakimi perasaannya.',
      'Memberikan janji palsu ("besok pasti rumah langsung dibangun lagi").',
      'Menyebarkan cerita pribadi warga kepada orang lain.',
      'Berkata "Kamu harus kuat!" atau meremehkan rasa sedihnya.',
    ],
    specialWarning:
      'ATURAN SENTUHAN: Sentuhan di bahu atau pelukan HANYA boleh dilakukan jika penyintas mengizinkan dan sesuai norma budaya, usia, serta gender.',
    referralChain: ['Relawan Pendamping', 'Koordinator Posko', 'Tim Psikososial / Puskesmas'],
    totalStandardTime: 'Total Mutu Baku: ±101 menit (termasuk lanjutan)',
    legalBasis: 'UU No. 24 Tahun 2007 · Pedoman IASC (2007) · WHO Psychological First Aid (2011)',
  },
  {
    id: 'sop-4',
    sopNumber: 'SOP 04',
    title: 'Tetap Bersama',
    subtitle: 'Respons Situasi Distres Berat',
    sourcePages: 'Hal. 29–35',
    targetAudience: 'Keluarga di posko, relawan terlatih, & tim medis darurat',
    goal: 'Menjaga keselamatan seseorang yang mengalami guncangan batin sangat berat sampai tenaga medis atau kesehatan jiwa tiba.',
    ageFriendlySummary: {
      anak_remaja:
        'Jika melihat teman atau orang dewasa sangat ketakutan sampai tidak bisa bicara, berteriak terus, atau ingin menyakiti diri: JANGAN ditinggal sendirian, segera panggil orang dewasa atau petugas posko.',
      warga_lansia:
        'Ketika ada anggota keluarga yang linglung berat, pingsan, atau histeris berkepanjangan, singkirkan barang tajam di dekatnya, temani dengan tenang, dan segera hubungi petugas kesehatan.',
      relawan:
        'Prioritas utama adalah keselamatan nyawa & keamanan lokasi (Amankan → Tetap Bersama → Cek Medis Cepat → Tenangkan → Lapor & Rujuk ke tenaga ahli / Healthline Kemenkes 119 ext. 8).',
    },
    whenToUseLabel: 'Tanda gawat yang harus segera ditemani',
    triggers: [
      'Tidak merespons saat dipanggil atau terlihat sangat bingung (linglung berat).',
      'Tiba-tiba membeku dan tidak bisa berbicara sama sekali.',
      'Panik atau histeris hebat yang berlangsung lama dan tidak mereda.',
      'Bicara melantur, atau melihat/mendengar hal yang sebenarnya tidak ada.',
      'Melakukan tindakan yang membahayakan diri sendiri atau orang lain.',
      'Mengucapkan keinginan untuk mengakhiri hidup atau ingin mati.',
      'Tidak mampu sama sekali merawat diri sendiri atau mengurus anaknya.',
    ],
    steps: [
      {
        number: 1,
        keyword: 'AMANKAN',
        action: 'Amankan area sekitar dan jauhkan benda berbahaya (benda tajam, kaca, kompor, atau sumber api).',
        plainMeaning: 'Pastikan tempat aman terlebih dahulu supaya tidak ada yang terluka.',
        actor: 'Relawan / Warga',
        duration: '2 menit',
      },
      {
        number: 2,
        keyword: 'TETAP BERSAMA',
        action: 'Tetap tenang, jaga jarak aman namun hangat, dan JANGAN tinggalkan penyintas sendirian.',
        plainMeaning: 'Kehadiran satu orang yang tenang di sampingnya mencegah bahaya dan membuat rasa takut tidak memuncak.',
        actor: 'Relawan',
        duration: '1 menit (terus-menerus)',
      },
      {
        number: 3,
        keyword: 'CEK MEDIS CEPAT',
        action: 'Periksa tanda cedera fisik atau penurunan kesadaran. Jika darurat medis, panggil tim medis seketika.',
        plainMeaning: 'Pastikan ia bukan sedang mengalami sesak napas, benturan kepala, gula darah turun, atau luka fisik.',
        actor: 'Relawan & Tim Medis',
        duration: '2–10 menit',
      },
      {
        number: 4,
        keyword: 'TENANGKAN',
        action: 'Gunakan kalimat sangat pendek, ajak bernapas pelan bersama, atau ajak menyebut benda aman di sekitar.',
        plainMeaning: 'Contoh: "Tarik napas pelan... lihat tas biru di depan kita... kaki Bapak menapak lantai."',
        actor: 'Relawan',
        duration: '15 menit',
      },
      {
        number: 5,
        keyword: 'LAPOR & RUJUK',
        action: 'Laporkan segera ke koordinator dan hubungkan ke tenaga kesehatan jiwa profesional / Puskesmas / RS.',
        plainMeaning: 'Situasi distres berat harus ditangani dokter, perawat jiwa, atau psikolog.',
        actor: 'Koordinator & Tenaga Jiwa',
        duration: '5–30 menit',
      },
    ],
    allowedActions: [
      'Menemani terus hingga tenaga kesehatan atau keluarga inti mendampingi dengan aman.',
      'Menjaga keamanan fisik lingkungan sekitar.',
      'Menghubungi layanan profesional secepat mungkin.',
    ],
    forbiddenActions: [
      'Meninggalkan penyintas sendirian di tenda atau ruangan tertutup.',
      'Mendiagnosis gangguan jiwa atau memberikan obat penenang sendiri.',
      'Melakukan konseling mendalam atau memarahi/membentak saat panik.',
    ],
    specialWarning:
      'PENTING (TANDA BUNUH DIRI): Jika penyintas menyebut ingin mati atau menyakiti diri, tanyakan dengan tenang dan langsung tanpa menghakimi, JANGAN tinggalkan sedetik pun, dan segera rujuk ke tenaga profesional atau Healthline Kemenkes 119 ext. 8.',
    referralChain: ['Relawan', 'Koordinator Posko', 'Tenaga Kesehatan Jiwa (119 ext. 8)', 'Puskesmas / RSUD'],
    totalStandardTime: 'Total Mutu Baku: ±77 menit hingga ditangani tenaga ahli',
    legalBasis: 'UU No. 24 Tahun 2007 · Pedoman IASC (2007) · WHO PFA (2011)',
  },
  {
    id: 'sop-5',
    sopNumber: 'SOP 05',
    title: 'Jembatan Bantuan',
    subtitle: 'Alur Rujukan Layanan yang Aman & Rahasia',
    sourcePages: 'Hal. 36–42',
    targetAudience: 'Semua warga pencari layanan, keluarga, koordinator posko, & relawan pendamping',
    goal: 'Menghubungkan penyintas ke layanan yang tepat (kesehatan, kejiwaan, perlindungan, pencarian keluarga, atau logistik) secara aman dan menjaga kerahasiaan.',
    ageFriendlySummary: {
      anak_remaja:
        'Kalau butuh periksa dokter, mencari keluarga yang terpisah, atau butuh perlindungan, beri tahu petugas agar dibantu menuju posko yang tepat.',
      warga_lansia:
        'Bapak/Ibu berhak tahu akan dibawa ke layanan mana dan diminta persetujuannya terlebih dahulu. Cerita pribadi Bapak/Ibu dijaga kerahasiaannya.',
      relawan:
        'Ikuti 5 langkah Kenali → Minta Persetujuan → Pilih Layanan → Antar/Serah Terima seperlunya → Tindak Lanjut & Umpan Balik ke koordinator.',
    },
    whenToUseLabel: '5 Kebutuhan yang harus segera dirujuk',
    triggers: [
      'Kebutuhan medis (luka, sakit kronis kambuh, ibu hamil butuh periksa, obat rutin habis).',
      'Kebutuhan kesehatan jiwa atau trauma berat yang berkepanjangan.',
      'Kebutuhan perlindungan (ancaman kekerasan, kelompok rentan tanpa pendamping).',
      'Anggota keluarga masih terpisah pascagempa.',
      'Kebutuhan dasar tidak terpenuhi (susu bayi, popok lansia, selimut, air bersih).',
    ],
    steps: [
      {
        number: 1,
        keyword: 'KENALI KEBUTUHAN',
        action: 'Dengarkan keluhan dengan empati, kenali kebutuhan paling utama, dan catat informasi awal seperlunya.',
        plainMeaning: 'Tentukan mana yang paling mendesak lebih dulu—misalnya luka fisik atau obat yang habis.',
        actor: 'Relawan',
        duration: '10 menit',
      },
      {
        number: 2,
        keyword: 'MINTA PERSETUJUAN',
        action: 'Jelaskan pilihan bantuan yang tersedia dan minta persetujuan penyintas (kecuali ada bahaya serius mengancam nyawa).',
        plainMeaning: 'Menghormati keputusan penyintas agar ia merasa memegang kendali atas hidupnya sendiri.',
        actor: 'Relawan',
        duration: '5 menit',
      },
      {
        number: 3,
        keyword: 'PILIH LAYANAN',
        action: 'Pilih tujuan tepat: Posko Kesehatan/Puskesmas/RS, Tim Psikososial, Posko Perlindungan/Dinsos, atau Layanan Pencarian Keluarga.',
        plainMeaning: 'Pastikan warga diantar ke pintu bantuan yang benar agar tidak kelelahan berpindah-pindah tempat.',
        actor: 'Koordinator & Relawan',
        duration: '15 menit',
      },
      {
        number: 4,
        keyword: 'ANTAR & SERAH TERIMA',
        action: 'Dampingi penyintas atau lakukan serah terima ke petugas tujuan dengan membagikan informasi seperlunya saja.',
        plainMeaning: 'Jangan menceritakan hal pribadi yang tidak berkaitan dengan bantuan yang dibutuhkan.',
        actor: 'Relawan & Layanan Tujuan',
        duration: '30 menit',
      },
      {
        number: 5,
        keyword: 'TINDAK LANJUT',
        action: 'Pastikan layanan benar-benar diterima, pantau kondisi penyintas, dan laporkan umpan balik ke koordinator.',
        plainMeaning: 'Mengecek kembali apakah Bapak/Ibu sudah tertangani dengan baik.',
        actor: 'Relawan & Koordinator',
        duration: '15 menit',
      },
    ],
    allowedActions: [
      'Menghubungkan warga ke layanan resmi yang sesuai.',
      'Mengantar penyintas dengan aman dan menjaga kerahasiaan ceritanya.',
    ],
    forbiddenActions: [
      'Menjanjikan hasil layanan di luar wewenang petugas penerima rujukan.',
      'Membocorkan rahasia medis atau masalah keluarga penyintas ke pihak yang tidak berkepentingan.',
      'Memaksa rujukan tanpa persetujuan (kecuali kondisi gawat membahayakan nyawa).',
    ],
    specialWarning:
      'PRINSIP RAHASIA: Bagikan informasi hanya yang diperlukan kepada petugas penerima layanan. Hormati privasi dan martabat penyintas.',
    referralChain: ['1. Relawan', '2. Koordinator Posko', '3. Layanan Tujuan', '4. Umpan Balik Selesai'],
    totalStandardTime: 'Total Mutu Baku: ±105 menit',
    legalBasis: 'UU No. 24 Tahun 2007 · Pedoman IASC (2007) · WHO PFA (2011)',
  },
  {
    id: 'sop-6',
    sopNumber: 'SOP 06',
    title: 'Payung Kecil',
    subtitle: 'Perlindungan Anak di Pengungsian',
    sourcePages: 'Hal. 43–47',
    targetAudience: 'Anak-anak, orang tua, seluruh warga sekitar tenda, & relawan pendamping anak',
    goal: 'Menjaga anak-anak tetap aman, hangat, didengarkan sesuai usianya, dan terlindungi dari keterpisahan maupun segala bentuk kekerasan.',
    ageFriendlySummary: {
      anak_remaja:
        'Jangan ikut pergi dengan orang asing meski dijanjikan makanan atau mainan. Kalau terpisah dari Ayah/Ibu atau ada yang membuatmu tidak nyaman, segera temui kakak petugas di Posko Perlindungan Anak.',
      warga_lansia:
        'Bila menemukan anak menangis sendirian di pengungsian, JANGAN membawanya pulang ke rumah sendiri! Temani di tempat ramai yang terlihat orang dewasa lain dan segera lapor Posko Perlindungan Anak.',
      relawan:
        'Patuhi 5 langkah Dekati Sejajar Mata → Jangan Tinggalkan Sendirian (terlihat orang dewasa lain) → Dengarkan Jujur Sesuai Usia → Lapor Posko Anak (Jangan bawa pulang!) → Lindungi & Lapor Dugaan Kekerasan tanpa menginterogasi.',
    },
    whenToUseLabel: 'Tanda bahaya atau kerentanan pada anak',
    triggers: [
      'Anak terlihat sendirian atau terpisah dari orang tua/keluarganya.',
      'Anak menangis terus-menerus atau mendadak diam membisu berlebihan.',
      'Anak sering mengompol kembali atau menempel terus karena sangat takut.',
      'Anak mengalami mimpi buruk berulang pascagempa.',
      'Terlihat tanda-tanda kekerasan fisik, bentakan kasar, atau eksploitasi.',
      'Ada orang asing mencurigakan yang membujuk atau mengajak anak pergi.',
    ],
    steps: [
      {
        number: 1,
        keyword: 'DEKATI',
        action: 'Berjongkok sejajar tinggi mata anak, sapa lembut, dan pastikan anak hangat (selimut/jaket) serta aman.',
        plainMeaning: 'Biar anak tidak takut melihat orang dewasa yang terlalu tinggi dan suara keras.',
        actor: 'Relawan / Warga Dewasa',
        duration: '5 menit',
      },
      {
        number: 2,
        keyword: 'TEMANI (TERLIHAT ORANG LAIN)',
        action: 'JANGAN tinggalkan anak sendirian, dan pastikan posisi pendampingan selalu berada di tempat terbuka yang terlihat orang dewasa lain.',
        plainMeaning: 'Aturan ruang aman terbuka melindungi anak sekaligus menjaga transparansi pendamping.',
        actor: 'Relawan',
        duration: '10 menit',
      },
      {
        number: 3,
        keyword: 'DENGARKAN',
        action: 'Dengarkan anak dengan bahasa sederhana, hangat, dan jujur sesuai usianya tanpa berbohong.',
        plainMeaning: 'Boleh bilang: "Sekarang kita di tenda aman, Ibu/Bapak sedang dicari petugas, kakak temani di sini."',
        actor: 'Relawan',
        duration: '10 menit',
      },
      {
        number: 4,
        keyword: 'LAPOR POSKO ANAK',
        action: 'Laporkan anak terpisah ke Posko Perlindungan Anak agar dicatat dan dicari keluarganya. DILARANG membawa anak pulang.',
        plainMeaning: 'Membawa anak pulang pribadi tanpa pencatatan posko justru menghambat pertemuan dengan orang tuanya.',
        actor: 'Posko Perlindungan Anak',
        duration: '15 menit',
      },
      {
        number: 5,
        keyword: 'LINDUNGI & LAPOR KEKERASAN',
        action: 'Jika ada dugaan kekerasan atau eksploitasi: JANGAN menginterogasi anak, segera lindungi, dan lapor ke koordinator/berwenang.',
        plainMeaning: 'Anak tidak boleh ditanyai berulang-ulang agar tidak trauma lagi; cukup amankan dan lapor ke unit perlindungan (SAPA 129).',
        actor: 'Koordinator & Pihak Berwenang',
        duration: '5–30 menit',
      },
    ],
    allowedActions: [
      'Mendekati sejajar mata dan memastikan kehangatan serta keamanan anak.',
      'Menemani di tempat terbuka yang terlihat orang dewasa lain.',
      'Melaporkan anak terpisah atau dugaan kekerasan ke Posko Perlindungan Anak.',
    ],
    forbiddenActions: [
      'Meninggalkan anak sendirian atau membawa anak ke ruangan tertutup berdua saja.',
      'Membawa anak terpisah pulang ke rumah pribadi tanpa prosedur posko resmi.',
      'Menginterogasi anak berulang-ulang ketika muncul dugaan kekerasan.',
    ],
    specialWarning:
      'ATURAN EMAS PAYUNG KECIL: JANGAN membawa anak pulang & bila ada dugaan kekerasan, JANGAN menginterogasi—segera lindungi dan lapor ke koordinator serta SAPA KemenPPPA (129).',
    referralChain: ['Relawan / Warga', 'Koordinator Posko', 'Posko Perlindungan Anak / SAPA 129', 'Pihak Berwenang'],
    totalStandardTime: 'Total Mutu Baku: ±87 menit',
    legalBasis:
      'UU No. 24 Tahun 2007 · UU No. 35 Tahun 2014 jo. UU No. 23 Tahun 2002 Perlindungan Anak · UU No. 12 Tahun 2022 TPKS',
  },
];

export const PHRASE_COMPARISONS: PhraseComparison[] = [
  {
    say: 'Saya di sini bersama Anda.',
    avoid: 'Sudah, jangan menangis.',
  },
  {
    say: 'Anda aman sekarang.',
    avoid: 'Masih untung Anda selamat.',
  },
  {
    say: 'Apa yang Anda butuhkan saat ini?',
    avoid: 'Saya tahu persis perasaan Anda.',
  },
  {
    say: 'Tidak apa-apa merasa seperti ini.',
    avoid: 'Ceritakan semuanya dari awal.',
  },
];

export const ETHICS_AND_PRIVACY = {
  allowed: [
    'Minta izin sebelum bertanya atau mencatat apa pun.',
    'Bagikan informasi hanya yang diperlukan kepada pihak berwenang terkait.',
    'Hormati pilihan, batas diri, dan martabat penyintas.',
    'Kenakan tanda pengenal dan rompi resmi saat bertugas.',
  ],
  forbidden: [
    'Memotret atau merekam penyintas tanpa izin yang jelas.',
    'Mengunggah cerita, wajah, atau identitas penyintas ke media sosial.',
    'Menjanjikan bantuan di luar kewenangan posko.',
    'Menerima uang atau hadiah dari penyintas.',
    'Menghakimi perasaan atau memaksa seseorang bercerita.',
  ],
  privacyRule:
    'Rahasia penyintas dijaga penuh sesuai perlindungan data pribadi, kecuali ditemukan bahaya serius bagi keselamatan dirinya atau orang lain—jika terjadi, segera laporkan ke koordinator posko.',
};

export const SELF_CARE_GUIDE = {
  warningSigns: [
    'Sulit tidur atau merasa terlalu lelah berkepanjangan',
    'Mudah marah atau tiba-tiba menangis tanpa sebab jelas',
    'Merasa mati rasa, hampa, atau putus asa',
    'Sering sakit kepala dan badan terasa nyeri',
    'Sulit fokus dan sering lupa hal sederhana',
    'Ingin menghindar dari orang lain atau terus merasa bersalah',
  ],
  recoverySteps: [
    'Istirahat dan tidur teratur sesuai jadwal pergantian shift.',
    'Pastikan makan bergizi, cukup minum air putih, dan bergerak ringan.',
    'Lakukan napas pelan: tarik napas 4 hitungan, lalu hembuskan 6 hitungan.',
    'Bercerita dengan rekan satu tim atau koordinator, serta ikuti sesi debriefing.',
    'Minta bantuan tenaga profesional jika keluhan lelah emosional bertahan lebih dari 2 minggu.',
  ],
};

export const EMERGENCY_HOTLINES: EmergencyHotline[] = [
  { number: '112', agency: 'Darurat Nasional', purpose: 'Semua jenis keadaan darurat lintas instansi' },
  { number: '119', agency: 'Ambulans / Kemenkes', purpose: 'Darurat medis (Healthline Kesehatan Jiwa: 119 ext. 8)' },
  { number: '110', agency: 'Polisi', purpose: 'Tindak kekerasan, kejahatan, dan ancaman keamanan' },
  { number: '113', agency: 'Pemadam Kebakaran', purpose: 'Kebakaran dan penyelamatan darurat' },
  { number: '115', agency: 'Basarnas', purpose: 'Pencarian dan pertolongan korban bencana' },
  { number: '117', agency: 'BNPB', purpose: 'Informasi dan koordinasi penanggulangan bencana' },
  { number: '129', agency: 'SAPA KemenPPPA', purpose: 'Laporan & perlindungan kekerasan perempuan dan anak' },
  { number: '148', agency: 'LPSK', purpose: 'Perlindungan saksi dan korban' },
];

export const READINESS_CHECKLIST = [
  {
    id: 'cek-info',
    label: 'Cek ulang kabar gempa hanya dari kanal resmi BMKG / BPBD sebelum dibagikan ke warga.',
  },
  {
    id: 'cek-izin',
    label: 'Selalu minta izin sebelum bertanya, menyentuh bahu, mencatat kebutuhan, atau merujuk warga.',
  },
  {
    id: 'cek-anak',
    label: 'Jika mendampingi anak terpisah, temani di area terbuka terlihat orang dewasa lain dan lapor Posko Anak.',
  },
  {
    id: 'cek-privasi',
    label: 'Tidak memotret wajah penyintas atau mencatat data sensitif (NIK/identitas lengkap) di catatan lapangan.',
  },
  {
    id: 'cek-diri',
    label: 'Berpasangan saat bertugas, tahu nama Koordinator Posko, dan sempatkan minum serta istirahat.',
  },
];
