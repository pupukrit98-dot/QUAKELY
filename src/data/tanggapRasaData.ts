export const TANGGAP_RASA_META = {
  missionBadge: 'MISSION 07',
  subtitle: 'SDM DAN PELATIHAN',
  title: 'TANGGAP RASA',
  fullTitle:
    'Buku Saku Relawan: Dukungan Psikologis Awal (PFA), KPI, dan Kesiapsiagaan bagi Penyintas Gempa Bumi',
  motto: 'Amati dengan cermat, dengarkan dengan empati, hubungkan dengan bantuan yang tepat.',
  introLead:
    'Panduan praktis bagi relawan pemula untuk memberikan dukungan psikologis awal secara aman, empatik, serta sesuai batas kompetensi melalui pendekatan Look–Listen–Link, dilengkapi pembagian peran, KPI, sistem pelatihan, dan prosedur saat listrik padam.',
  disclaimer:
    'Buku saku ini bersifat pengenalan bagi relawan pemula dan bukan pengganti pelatihan lanjutan maupun arahan petugas resmi di lapangan.',
  closingQuote:
    'Relawan yang baik bukanlah orang yang menyelesaikan semua masalah, melainkan orang yang mampu hadir, mendengarkan, dan membantu secara aman serta bertanggung jawab.',
  pdfPath: '/assets/aistudio/TANGGAP_RASA_Buku_Saku_A5__1__b69311ed.pdf',
};

export interface PfaPillar {
  id: string;
  title: string;
  summary: string;
  detail: string;
}

export const PFA_PILLARS: PfaPillar[] = [
  {
    id: 'manusiawi',
    title: 'Manusiawi',
    summary: 'Hadir dengan sikap peduli dan menghargai.',
    detail:
      'Menghormati martabat, budaya, serta hak penyintas untuk memilih apa yang ingin dibagikan dan kepada siapa.',
  },
  {
    id: 'suportif',
    title: 'Suportif',
    summary: 'Mendengarkan tanpa menghakimi dan tanpa memaksa.',
    detail:
      'Reaksi menangis, diam, atau cemas setelah gempa adalah wajar. Relawan menemani tanpa menggali detail traumatis.',
  },
  {
    id: 'praktis',
    title: 'Praktis',
    summary: 'Membantu kebutuhan nyata dan akses informasi.',
    detail:
      'Memastikan kebutuhan dasar seperti air, tempat istirahat, informasi resmi, dan jalur menuju layanan terpenuhi.',
  },
];

export interface TrainingObjective {
  no: number;
  competency: string;
  indicator: string;
}

export const TRAINING_OBJECTIVES: TrainingObjective[] = [
  {
    no: 1,
    competency: 'Menjelaskan pengertian dasar PFA.',
    indicator: 'Menyebutkan tiga ciri PFA dengan kata sendiri.',
  },
  {
    no: 2,
    competency: 'Menyebutkan dan menjelaskan Look–Listen–Link.',
    indicator: 'Menyebut ketiga langkah beserta satu contoh tindakan tiap langkah.',
  },
  {
    no: 3,
    competency: 'Memperagakan komunikasi empatik dalam simulasi.',
    indicator: 'Memperoleh tanda “Ya” pada indikator 2, 3, dan 4 lembar observer.',
  },
  {
    no: 4,
    competency: 'Mengenali kebutuhan utama penyintas.',
    indicator: 'Menyebutkan minimal dua kebutuhan Bu Rina dalam simulasi.',
  },
  {
    no: 5,
    competency: 'Menentukan kapan perlu menghubungkan penyintas ke layanan lain.',
    indicator: 'Menyebut satu kondisi yang perlu dirujuk beserta pihak yang dituju.',
  },
  {
    no: 6,
    competency: 'Menjelaskan peran, KPI, dan langkah kerja saat listrik padam.',
    indicator: 'Menyebut tugas posisinya, dua KPI-nya, dan tiga langkah saat listrik padam.',
  },
];

export interface LookListenLinkStep {
  id: 'look' | 'listen' | 'link';
  code: string;
  indonesianTitle: string;
  shortPrompt: string;
  quickCardQuestion: string;
  description: string;
  actions: string[];
  guardrail: string;
}

export const LOOK_LISTEN_LINK_STEPS: LookListenLinkStep[] = [
  {
    id: 'look',
    code: 'LOOK',
    indonesianTitle: 'Mengamati',
    shortPrompt: 'Perhatikan keselamatan dan kebutuhan.',
    quickCardQuestion: 'Apakah lokasi aman dan siapa yang membutuhkan bantuan?',
    description:
      'Sebelum menolong, relawan perlu berhenti sejenak dan melihat keadaan sekitar. Pastikan lokasi aman bagi relawan maupun penyintas, cari tahu apa yang sedang terjadi, dan kenali siapa yang membutuhkan bantuan paling mendesak.',
    actions: [
      'Pastikan lokasi aman — jangan memasuki bangunan retak atau area yang belum dinyatakan aman petugas.',
      'Amati penyintas yang terluka, tampak kebingungan berat, anak terpisah dari pengasuh, atau lansia yang butuh bantuan.',
      'Kondisi gawat segera dilaporkan kepada petugas berwenang, bukan ditangani sendiri.',
    ],
    guardrail: 'Relawan tidak boleh membahayakan diri sendiri saat melakukan pengamatan.',
  },
  {
    id: 'listen',
    code: 'LISTEN',
    indonesianTitle: 'Mendengarkan',
    shortPrompt: 'Dekati dan dengarkan dengan empati.',
    quickCardQuestion: 'Apakah saya sudah mendengarkan dan memahami kebutuhan tanpa memaksa?',
    description:
      'Setelah situasi aman, dekati penyintas dengan tenang. Perkenalkan diri, sebutkan peran di posko, lalu minta persetujuan sebelum menemani atau berbicara.',
    actions: [
      'Dengarkan tanpa menghakimi dan tanpa tergesa-gesa memberi nasihat.',
      'Tanyakan kebutuhan dan kekhawatiran paling mendesak (air, tempat istirahat, obat, atau kabar keluarga).',
      'Jika penyintas memilih diam, tetap temani dengan sopan dan tawarkan bantuan praktis tanpa memaksa bercerita.',
    ],
    guardrail: 'Penyintas tidak boleh dipaksa menceritakan pengalaman traumatisnya.',
  },
  {
    id: 'link',
    code: 'LINK',
    indonesianTitle: 'Menghubungkan',
    shortPrompt: 'Hubungkan dengan bantuan yang sesuai.',
    quickCardQuestion: 'Bantuan atau petugas apa yang tepat untuk kebutuhan tersebut?',
    description:
      'Relawan membantu penyintas menjangkau apa yang diperlukan: kebutuhan praktis, pencarian keluarga, petugas kesehatan, layanan perlindungan, posko bantuan, dan informasi resmi.',
    actions: [
      'Antar atau sambungkan penyintas ke petugas pendataan, kesehatan, atau logistik di posko sesuai kebutuhan.',
      'Temani selama proses penghubungan jika aman dan penyintas bersedia.',
      'Sampaikan hal yang belum pasti secara jujur — jangan menjanjikan hasil yang tidak dapat dipastikan.',
    ],
    guardrail: 'Relawan menghubungkan dengan pihak yang tepat, bukan menyelesaikan semuanya sendiri.',
  },
];

export interface CommunicationPhrase {
  id: string;
  type: 'dianjurkan' | 'hindari';
  phrase: string;
  reason: string;
}

export const COMMUNICATION_PHRASES: CommunicationPhrase[] = [
  {
    id: 'do-1',
    type: 'dianjurkan',
    phrase: 'Halo, saya relawan di posko ini. Apakah Bapak/Ibu bersedia saya bantu?',
    reason: 'Memperkenalkan diri dan meminta persetujuan, sehingga penyintas tetap memegang pilihan.',
  },
  {
    id: 'do-2',
    type: 'dianjurkan',
    phrase: 'Saya melihat Bapak/Ibu sedang khawatir. Apakah ingin ditemani sebentar?',
    reason: 'Mengakui perasaan tanpa memaksa penyintas bercerita.',
  },
  {
    id: 'do-3',
    type: 'dianjurkan',
    phrase: 'Apa yang paling Bapak/Ibu butuhkan saat ini?',
    reason: 'Mengarahkan pada kebutuhan nyata, bukan menggali peristiwa traumatis.',
  },
  {
    id: 'do-4',
    type: 'dianjurkan',
    phrase: 'Saya belum mendapat informasi yang pasti, tetapi saya bisa membantu menanyakannya kepada petugas.',
    reason: 'Jujur tentang batas pengetahuan, tetapi tetap menawarkan tindakan.',
  },
  {
    id: 'do-5',
    type: 'dianjurkan',
    phrase: 'Jika Bapak/Ibu bersedia, saya bisa membantu menghubungkan dengan layanan terkait.',
    reason: 'Bersifat menawarkan, bukan memerintah.',
  },
  {
    id: 'dont-1',
    type: 'hindari',
    phrase: 'Jangan menangis.',
    reason: 'Menolak perasaan penyintas. Menangis adalah reaksi yang wajar dan tidak perlu dihentikan.',
  },
  {
    id: 'dont-2',
    type: 'hindari',
    phrase: 'Sudah, lupakan saja.',
    reason: 'Mengecilkan pengalaman penyintas; tidak ada yang bisa melupakan sesuatu hanya karena diminta.',
  },
  {
    id: 'dont-3',
    type: 'hindari',
    phrase: 'Orang lain mengalami keadaan yang lebih buruk.',
    reason: 'Membandingkan penderitaan membuat penyintas merasa tidak berhak sedih.',
  },
  {
    id: 'dont-4',
    type: 'hindari',
    phrase: 'Saya jamin semuanya pasti baik-baik saja.',
    reason: 'Janji yang tidak dapat dipastikan; jika meleset, kepercayaan penyintas hilang.',
  },
];

export const COMMUNICATION_PRINCIPLES = [
  'Gunakan nada tenang, kecepatan bicara tidak terburu-buru, dan posisi tubuh sejajar.',
  'Jaga jarak nyaman, hindari menyentuh tanpa izin, serta hormati budaya, agama, dan bahasa setempat.',
  'Dengarkan aktif tanpa menyela; ulangi inti ucapan dengan kata sendiri untuk memastikan pemahaman.',
  'Bersikaplah jujur jika belum tahu jawabannya dan tawarkan untuk bertanya kepada petugas berwenang.',
];

export interface DialogueTurn {
  id: number;
  stage: 'LOOK' | 'LISTEN' | 'LINK';
  stageNote: string;
  speaker: 'Relawan' | 'Bu Rina (penyintas)';
  text: string;
  coachingTip: string;
}

export const BU_RINA_SCENARIO = {
  title: 'Membantu Penyintas yang Terpisah dari Keluarga',
  story:
    'Seorang ibu bernama Bu Rina sedang berada di posko pengungsian setelah terjadi gempa bumi. Ia datang bersama anaknya, tetapi sejak proses evakuasi ia belum mengetahui keberadaan suaminya. Bu Rina terlihat gelisah dan menangis pelan sambil terus menanyakan kabar suaminya, sementara anaknya tampak kelelahan dan membutuhkan tempat istirahat.',
  goal: 'Melatih kemampuan mengamati kondisi, berkomunikasi secara empatik, serta menghubungkan penyintas ke bantuan yang tepat.',
  safetyNote:
    'Role-play memakai cerita fiktif. Peserta tidak perlu mengungkap pengalaman traumatis pribadi dan boleh berhenti kapan pun bila merasa tidak nyaman.',
  roles: [
    {
      role: 'Relawan',
      task: 'Berkomunikasi, mengidentifikasi kebutuhan, dan menawarkan bantuan.',
    },
    {
      role: 'Penyintas (Bu Rina)',
      task: 'Memerankan ibu yang khawatir mengenai keadaan suaminya (boleh menolak tawaran secara wajar).',
    },
    {
      role: 'Pengamat',
      task: 'Memperhatikan dan mencatat penerapan keterampilan PFA memakai lembar observer.',
    },
  ],
  summaryInsight:
    'Relawan telah mengidentifikasi dua kebutuhan utama penyintas (pencarian kabar suami dan tempat istirahat anak) lalu menghubungkannya dengan bantuan yang tepat, tanpa memberikan janji yang tidak pasti.',
};

export const BU_RINA_DIALOGUE: DialogueTurn[] = [
  {
    id: 1,
    stage: 'LOOK',
    stageNote: 'Relawan memastikan area posko aman sebelum mendekat',
    speaker: 'Relawan',
    text: 'Selamat siang, Bu. Saya relawan yang bertugas di posko ini. Apakah Ibu bersedia saya temani sebentar?',
    coachingTip: 'Memperkenalkan diri, menyebutkan peran, dan meminta persetujuan di awal.',
  },
  {
    id: 2,
    stage: 'LOOK',
    stageNote: 'Penyintas merespons kesediaan ditemani',
    speaker: 'Bu Rina (penyintas)',
    text: 'Iya, boleh. Saya sedang bingung sekali.',
    coachingTip: 'Persetujuan diterima; relawan menjaga jarak nyaman dengan sikap tenang.',
  },
  {
    id: 3,
    stage: 'LISTEN',
    stageNote: 'Mendengarkan dan mengenali kekhawatiran utama',
    speaker: 'Relawan',
    text: 'Apa yang paling Ibu khawatirkan saat ini?',
    coachingTip: 'Pertanyaan terbuka yang berfokus pada kebutuhan dan kekhawatiran saat ini.',
  },
  {
    id: 4,
    stage: 'LISTEN',
    stageNote: 'Penyintas menyampaikan kekhawatiran',
    speaker: 'Bu Rina (penyintas)',
    text: 'Sejak gempa tadi saya belum bertemu suami saya. Saya tidak tahu dia sekarang di mana.',
    coachingTip: 'Jangan memotong atau langsung berjanji pasti ketemu.',
  },
  {
    id: 5,
    stage: 'LISTEN',
    stageNote: 'Refleksi empatik (mendengarkan aktif)',
    speaker: 'Relawan',
    text: 'Saya mendengar Ibu sangat khawatir karena belum mendapat kabar tentang suami Ibu.',
    coachingTip: 'Mengakui perasaan penyintas menunjukkan bahwa relawan sungguh mendengarkan.',
  },
  {
    id: 6,
    stage: 'LISTEN',
    stageNote: 'Penyintas mengungkap kebutuhan tambahan',
    speaker: 'Bu Rina (penyintas)',
    text: 'Iya. Anak saya juga sudah lelah.',
    coachingTip: 'Teridentifikasinya kebutuhan kedua: tempat istirahat untuk anak.',
  },
  {
    id: 7,
    stage: 'LISTEN',
    stageNote: 'Menggali kebutuhan mendesak lainnya tanpa memaksa',
    speaker: 'Relawan',
    text: 'Selain mencari informasi mengenai suami Ibu, apakah ada kebutuhan lain yang mendesak sekarang?',
    coachingTip: 'Memastikan tidak ada kebutuhan dasar mendesak lain yang terlewat.',
  },
  {
    id: 8,
    stage: 'LISTEN',
    stageNote: 'Penyintas memperjelas dua kebutuhan prioritas',
    speaker: 'Bu Rina (penyintas)',
    text: 'Anak saya ingin istirahat. Saya juga ingin tahu harus bertanya kepada siapa.',
    coachingTip: 'Dua kebutuhan jelas: tempat istirahat anak & petugas pencari informasi keluarga.',
  },
  {
    id: 9,
    stage: 'LINK',
    stageNote: 'Menghubungkan dengan petugas pendataan keluarga',
    speaker: 'Relawan',
    text: 'Di posko ini ada petugas yang membantu mencari informasi keluarga. Jika Ibu bersedia, saya bisa mengantar Ibu ke sana.',
    coachingTip: 'Menawarkan jalur bantuan nyata sambil tetap menghargai kesediaan penyintas.',
  },
  {
    id: 10,
    stage: 'LINK',
    stageNote: 'Penyintas menyetujui tawaran',
    speaker: 'Bu Rina (penyintas)',
    text: 'Boleh, saya ingin mencari kabar suami saya.',
    coachingTip: 'Relawan bersiap mendampingi sekaligus mengurus kebutuhan istirahat anak.',
  },
  {
    id: 11,
    stage: 'LINK',
    stageNote: 'Komunikasi jujur tanpa janji palsu',
    speaker: 'Relawan',
    text: 'Kita juga dapat menanyakan tempat istirahat untuk anak Ibu. Namun, saya belum bisa memastikan kapan informasi mengenai suami Ibu akan diperoleh.',
    coachingTip: 'Menghubungkan ke bantuan praktis sembari jujur mengenai batas kepastian.',
  },
  {
    id: 12,
    stage: 'LINK',
    stageNote: 'Penutup interaksi yang menenangkan',
    speaker: 'Bu Rina (penyintas)',
    text: 'Terima kasih sudah membantu.',
    coachingTip: 'Relawan mengantar ke petugas sesuai prosedur posko.',
  },
  {
    id: 13,
    stage: 'LINK',
    stageNote: 'Pendampingan menuju petugas resmi',
    speaker: 'Relawan',
    text: 'Sama-sama, Bu. Mari saya bantu menghubungkan Ibu dengan petugas.',
    coachingTip: 'Menjaga kerahasiaan data penyintas selama serah terima ke petugas.',
  },
];

export const DO_LIST: string[] = [
  'Mendekati penyintas dengan sopan.',
  'Mendengarkan tanpa menghakimi.',
  'Membantu mengidentifikasi kebutuhan utama.',
  'Menawarkan informasi dan dukungan praktis.',
  'Menghubungkan penyintas dengan petugas terkait.',
  'Menghormati privasi dan persetujuan penyintas.',
  'Melaporkan situasi dan kasus rujukan kepada koordinator.',
];

export const DONT_LIST: string[] = [
  'Memaksa penyintas menceritakan pengalaman buruk.',
  'Memberikan diagnosis psikologis.',
  'Memberikan obat atau terapi di luar kewenangan.',
  'Memberikan janji yang tidak dapat dipastikan.',
  'Menyebarkan informasi atau foto pribadi penyintas.',
  'Membahayakan diri sendiri untuk memberikan pertolongan.',
  'Mencatat data sensitif penyintas (identitas lengkap, kondisi kesehatan) di luar prosedur petugas.',
];

export const REFERRAL_CONDITIONS: string[] = [
  'Cedera serius atau gangguan kesadaran.',
  'Kesulitan bernapas.',
  'Risiko melukai diri sendiri atau orang lain.',
  'Anak terpisah tanpa pendamping.',
  'Kebingungan berat yang mengganggu keselamatan.',
];

export interface ReferralRoute {
  need: string;
  destination: string;
}

export const REFERRAL_ROUTES: ReferralRoute[] = [
  { need: 'Cedera, sesak napas, penurunan kesadaran', destination: 'Petugas kesehatan di posko, segera' },
  { need: 'Mencari anggota keluarga', destination: 'Petugas pendataan atau pencarian keluarga' },
  { need: 'Anak terpisah tanpa pendamping', destination: 'Koordinator posko dan petugas perlindungan anak' },
  { need: 'Makanan, air, selimut, tempat istirahat', destination: 'Petugas logistik atau posko bantuan' },
  {
    need: 'Berpikir melukai diri sendiri atau orang lain; kebingungan berat',
    destination: 'Koordinator posko dan tenaga kesehatan jiwa; jangan tinggalkan sendirian bila aman',
  },
  { need: 'Informasi gempa susulan, evakuasi, peringatan', destination: 'BMKG, BPBD, dan petugas berwenang' },
];

export interface SdmRole {
  id: string;
  position: string;
  mainDuty: string;
  boundary: string;
  kpis: { metric: string; target: string }[];
}

export const SDM_ROLES: SdmRole[] = [
  {
    id: 'koordinator',
    position: 'Koordinator posko relawan',
    mainDuty:
      'Membagi tugas dan jadwal piket, menerima laporan dan rujukan, menjadi penghubung dengan BPBD dan petugas berwenang.',
    boundary: 'Memastikan keselamatan relawan dan memutuskan eskalasi kasus.',
    kpis: [
      { metric: 'Briefing awal dan akhir setiap shift terlaksana.', target: '100% shift' },
      { metric: 'Kasus gawat dan rujukan diteruskan kepada petugas berwenang.', target: '100%' },
    ],
  },
  {
    id: 'pfa',
    position: 'Relawan PFA',
    mainDuty: 'Menerapkan Look–Listen–Link, mendampingi penyintas, dan menghubungkan ke layanan.',
    boundary: 'Menjaga persetujuan dan privasi; tidak mendiagnosis atau berjanji; merujuk sesuai prosedur.',
    kpis: [
      { metric: 'Pendekatan diawali perkenalan dan persetujuan.', target: '100%' },
      { metric: 'Kebutuhan utama penyintas teridentifikasi dan dihubungkan ke layanan yang tepat.', target: 'Minimal 90% kasus' },
      { metric: 'Pelanggaran privasi atau janji yang tidak pasti.', target: '0 kejadian' },
      { metric: 'Skor penilaian observer pada penilaian akhir.', target: 'Minimal 6 dari 8' },
    ],
  },
  {
    id: 'informasi',
    position: 'Relawan informasi dan penghubung',
    mainDuty: 'Mengelola meja informasi, membantu pendataan dan pencarian keluarga, menyampaikan informasi resmi.',
    boundary: 'Hanya menyampaikan informasi dari sumber resmi dan mencatat data seperlunya dengan aman.',
    kpis: [
      { metric: 'Informasi yang disampaikan berasal dari BMKG, BPBD, atau petugas berwenang.', target: '100%' },
      { metric: 'Data sensitif penyintas dicatat di luar prosedur.', target: '0 kejadian' },
    ],
  },
  {
    id: 'logistik',
    position: 'Relawan logistik dan ruang aman',
    mainDuty: 'Mengatur air, makanan, selimut, tempat istirahat, dan area ramah anak.',
    boundary: 'Mendahulukan kelompok rentan dan melaporkan kekurangan kebutuhan.',
    kpis: [
      { metric: 'Kelompok rentan (anak, lansia, ibu hamil, penyandang disabilitas) dilayani lebih dulu.', target: '100%' },
      { metric: 'Kekurangan logistik dilaporkan setiap shift.', target: '100% shift' },
    ],
  },
  {
    id: 'fasilitator',
    position: 'Fasilitator dan supervisor pelatihan',
    mainDuty: 'Melatih, mengamati simulasi, memberi umpan balik, dan menilai kinerja.',
    boundary: 'Memakai lembar observer, menjaga keamanan psikologis peserta, melaporkan hasil kepada koordinator.',
    kpis: [
      { metric: 'Sesi berjalan tepat 10 menit dan setiap peserta menerima umpan balik.', target: '100% sesi' },
    ],
  },
];

export const PERFORMANCE_CATEGORIES = [
  {
    category: 'Baik',
    scoreRange: '7–8 indikator “Ya”',
    behavior: 'Konsisten meminta persetujuan, mendengarkan, jujur, menjaga privasi, dan merujuk tepat.',
    followUp: 'Dapat bertugas dan mendampingi relawan baru.',
  },
  {
    category: 'Cukup',
    scoreRange: '5–6 indikator “Ya”',
    behavior: 'Sebagian besar langkah benar, masih ada yang terlewat atau kurang konsisten.',
    followUp: 'Latihan ulang bagian yang belum, lalu dinilai ulang.',
  },
  {
    category: 'Kurang',
    scoreRange: '4 atau kurang (atau ada pelanggaran berat)',
    behavior: 'Banyak langkah terlewat atau ada perilaku yang membahayakan penyintas.',
    followUp: 'Belum diterjunkan; ikut pelatihan ulang dengan pendampingan.',
  },
];

export const TRAINING_SYSTEM_STAGES = [
  {
    stage: '1. Dasar',
    online: 'Modul mandiri PFA, video pendek, dan kuis.',
    offline: 'Sesi orientasi 10 menit dari buku ini dengan role-play.',
    evaluation: 'Pre-test dan post-test; lembar observer.',
  },
  {
    stage: '2. Lanjutan',
    online: 'Diskusi kasus dan simulasi lewat video call.',
    offline: 'Simulasi di posko tiruan dengan pergantian peran dan skenario tambahan.',
    evaluation: 'Lembar observer dan kategori kinerja.',
  },
  {
    stage: '3. Penyegaran',
    online: 'Kuis singkat dan pengingat berkala.',
    offline: 'Latihan berkala, termasuk simulasi saat listrik padam.',
    evaluation: 'Refleksi dan evaluasi KPI.',
  },
];

export interface SessionStage {
  step: number;
  title: string;
  timeLabel: string;
  startSec: number;
  endSec: number;
  durationMinutes: number;
  goal: string;
  method: string;
  equipment: string;
  facilitatorAction: string;
  sampleSpeech: string;
}

export const SESSION_10MIN_STAGES: SessionStage[] = [
  {
    step: 1,
    title: 'Pembukaan',
    timeLabel: 'Menit 0–1',
    startSec: 0,
    endSec: 60,
    durationMinutes: 1,
    goal: 'Menyiapkan peserta dan menyepakati aturan dasar.',
    method: 'Penjelasan singkat',
    equipment: 'Timer, buku saku',
    facilitatorAction:
      'Menyapa, menyebut tujuan, dan menyepakati empat aturan dasar: keselamatan, empati, persetujuan, dan kerahasiaan.',
    sampleSpeech:
      'Sepuluh menit ke depan kita berlatih menemani penyintas gempa secara aman. Semua cerita hari ini fiktif.',
  },
  {
    step: 2,
    title: 'Pengenalan PFA',
    timeLabel: 'Menit 1–3',
    startSec: 60,
    endSec: 180,
    durationMinutes: 2,
    goal: 'Memahami arti PFA dan Look–Listen–Link.',
    method: 'Penjelasan dengan contoh',
    equipment: 'Buku saku',
    facilitatorAction:
      'Menjelaskan pengertian PFA dalam satu kalimat, lalu Look–Listen–Link dengan satu contoh sederhana.',
    sampleSpeech: 'PFA adalah bantuan awal yang manusiawi, bukan terapi.',
  },
  {
    step: 3,
    title: 'Demonstrasi',
    timeLabel: 'Menit 3–5',
    startSec: 180,
    endSec: 300,
    durationMinutes: 2,
    goal: 'Melihat contoh mendekati, mendengarkan, dan menawarkan bantuan.',
    method: 'Demonstrasi fasilitator',
    equipment: 'Kartu skenario',
    facilitatorAction:
      'Mendemonstrasikan perkenalan dan persetujuan, satu pertanyaan kebutuhan, serta satu tawaran penghubung.',
    sampleSpeech: 'Perhatikan apakah relawan meminta izin dan tidak berjanji.',
  },
  {
    step: 4,
    title: 'Simulasi',
    timeLabel: 'Menit 5–8',
    startSec: 300,
    endSec: 480,
    durationMinutes: 3,
    goal: 'Melatih tiga langkah dalam situasi yang mirip nyata.',
    method: 'Role-play kelompok (3 peran)',
    equipment: 'Kartu skenario, alat tulis, checklist pengamat',
    facilitatorAction:
      'Berkeliling kelompok, mengingatkan sisa waktu pada menit ke-6 dan ke-7; pengamat mengisi lembar observer.',
    sampleSpeech: 'Tersisa satu menit. Pastikan penyintas sudah dihubungkan.',
  },
  {
    step: 5,
    title: 'Evaluasi dan Refleksi',
    timeLabel: 'Menit 8–10',
    startSec: 480,
    endSec: 600,
    durationMinutes: 2,
    goal: 'Menerima umpan balik dan menarik kesimpulan.',
    method: 'Umpan balik dan diskusi singkat',
    equipment: 'Checklist pengamat, alat tulis',
    facilitatorAction:
      'Satu menit umpan balik pengamat, satu menit kesimpulan dan satu pertanyaan refleksi.',
    sampleSpeech: 'Apa satu hal yang akan kamu perbaiki?',
  },
];

export const FEEDBACK_RULES = [
  'Mulai dari satu hal yang sudah dilakukan dengan baik.',
  'Sebut satu hal yang dapat diperbaiki, lengkap dengan contoh kalimatnya.',
  'Bicarakan perilaku yang teramati, bukan pribadi peserta.',
  'Beri kesempatan peserta menilai dirinya sendiri lebih dulu.',
];

export const PSYCH_SAFETY_FOR_TRAINERS =
  'Ingatkan bahwa peserta boleh berhenti kapan saja. Jika ada peserta yang tampak terpengaruh secara emosional, hentikan latihan dengan tenang, tawarkan jeda, dampingi tanpa memaksanya bercerita, dan sarankan ia berbicara dengan orang yang dipercaya atau layanan konseling di institusinya.';

export const FACILITATOR_PREP = [
  'Buku saku (satu per peserta atau per kelompok), kartu skenario, alat tulis, timer yang terlihat, dan lembar observer (Lampiran C).',
  'Bagi peserta menjadi kelompok tiga orang dengan peran relawan, penyintas, dan pengamat.',
  'Baca skenario Bu Rina dan siapkan satu relawan pendamping untuk demonstrasi.',
];

export const SEVERE_VIOLATION_RULE =
  'Memaksa penyintas bercerita, menyebarkan data atau foto penyintas, memberi diagnosis atau obat, serta membahayakan diri sendiri otomatis dinilai “Kurang”, berapa pun skornya.';

export const KPI_FORM_ROWS = [
  { id: 'kpi-1', label: 'Pendekatan diawali perkenalan dan persetujuan', target: '100%' },
  { id: 'kpi-2', label: 'Kebutuhan teridentifikasi dan dihubungkan ke layanan', target: 'minimal 90% kasus' },
  { id: 'kpi-3', label: 'Pelanggaran privasi atau janji tidak pasti', target: '0 kejadian' },
  { id: 'kpi-4', label: 'Skor observer akhir', target: 'minimal 6 dari 8' },
];

export const OBSERVER_INDICATORS = [
  { no: 1, text: 'Memperhatikan keselamatan lingkungan.' },
  { no: 2, text: 'Memperkenalkan diri dan meminta persetujuan.' },
  { no: 3, text: 'Berkomunikasi dengan tenang.' },
  { no: 4, text: 'Mendengarkan tanpa menghakimi.' },
  { no: 5, text: 'Mengidentifikasi kebutuhan utama.' },
  { no: 6, text: 'Memberikan informasi secara jujur.' },
  { no: 7, text: 'Menghubungkan penyintas dengan bantuan yang tepat.' },
  { no: 8, text: 'Menghormati privasi dan batas kompetensi.' },
];

export const REFLECTION_QUESTIONS = [
  'Apa kesulitan terbesar saat menjadi relawan?',
  'Bagaimana cara menunjukkan empati tanpa memaksa?',
  'Mengapa relawan tidak boleh memberikan janji yang belum pasti?',
  'Kapan seorang relawan perlu meminta bantuan tenaga profesional?',
  'Apa tindakan yang akan diperbaiki setelah simulasi?',
];

export interface BlackoutStep {
  id: string;
  title: string;
  detail: string;
  shortRule: string;
}

export const BLACKOUT_STEPS: BlackoutStep[] = [
  {
    id: 'blk-1',
    title: 'Utamakan keselamatan',
    detail: 'Hentikan kegiatan berisiko di area gelap, kumpulkan relawan di titik kumpul, dan jangan memasuki bangunan yang rusak.',
    shortRule: 'Keselamatan dulu; kumpul di titik kumpul.',
  },
  {
    id: 'blk-2',
    title: 'Aktifkan penerangan cadangan',
    detail: 'Gunakan senter, headlamp, atau lampu berbaterai atau bertenaga surya. Hindari api terbuka di dalam tenda atau dekat bahan mudah terbakar.',
    shortRule: 'Nyalakan senter atau lampu baterai; tidak ada api terbuka di tenda.',
  },
  {
    id: 'blk-3',
    title: 'Hemat daya',
    detail: 'Gunakan power bank dan pakai ponsel hanya untuk hal penting. Bila tersedia, gunakan radio komunikasi dan radio untuk memantau informasi resmi.',
    shortRule: 'Hemat daya ponsel; gunakan radio bila ada.',
  },
  {
    id: 'blk-4',
    title: 'Bekerja berpasangan',
    detail: 'Jangan meninggalkan penyintas rentan sendirian, dan jangan bertugas sendirian di area gelap.',
    shortRule: 'Bekerja berpasangan; jangan tinggalkan penyintas rentan sendirian.',
  },
  {
    id: 'blk-5',
    title: 'Gunakan komunikasi alternatif',
    detail: 'Sepakati jam lapor tetap kepada koordinator, pesan lisan lewat relawan penghubung, dan papan informasi manual di meja posko.',
    shortRule: 'Lapor ke koordinator pada jam yang disepakati; gunakan pesan lisan atau papan informasi manual.',
  },
  {
    id: 'blk-6',
    title: 'Catat secara manual',
    detail: 'Gunakan buku atau kertas, tulis data seperlunya tanpa data sensitif, dan serahkan penyimpanannya kepada koordinator.',
    shortRule: 'Catat manual, tanpa data sensitif.',
  },
  {
    id: 'blk-7',
    title: 'Lanjutkan PFA',
    detail: 'Dukungan tetap dapat diberikan karena hanya membutuhkan kehadiran dan komunikasi langsung. Di area gelap, panggil dengan suara lebih dulu dan perkenalkan diri dengan jelas.',
    shortRule: 'Tetap lakukan PFA: panggil dengan suara dan perkenalkan diri.',
  },
  {
    id: 'blk-8',
    title: 'Rujuk tanpa menunda',
    detail: 'Jika komunikasi terputus, antar langsung penyintas yang gawat kepada petugas kesehatan atau koordinator.',
    shortRule: 'Kasus gawat: antar langsung ke petugas kesehatan.',
  },
  {
    id: 'blk-9',
    title: 'Laporkan setelah normal',
    detail: 'Sampaikan kejadian dan kendala kepada koordinator untuk bahan evaluasi.',
    shortRule: 'Ikuti arahan BMKG, BPBD, dan petugas berwenang.',
  },
];

export const MINIMAL_GEAR = [
  'Senter atau headlamp',
  'Power bank',
  'Buku saku cetak',
  'Alat tulis',
  'Rompi relawan',
  'Air minum',
];

export const HANDBOOK_TOC = [
  { no: '00', title: 'Sampul Buku Saku TANGGAP RASA', page: 1 },
  { no: 'DI', title: 'Daftar Isi', page: 2 },
  { no: '01', title: 'Kata Pengantar', page: 3 },
  { no: '02', title: 'Mengenal Dukungan Psikologis Awal', page: 4 },
  { no: '03', title: 'Tujuan dan Sasaran Pelatihan', page: 6 },
  { no: '04', title: 'Manajemen SDM, KPI, dan Kesiapsiagaan Relawan', page: 8 },
  { no: '05', title: 'Tiga Langkah Utama PFA: Look–Listen–Link', page: 13 },
  { no: '06', title: 'Cara Berkomunikasi dengan Penyintas', page: 15 },
  { no: '07', title: 'Sesi Pelatihan PFA Selama 10 Menit', page: 17 },
  { no: '08', title: 'Simulasi Kasus: Membantu Penyintas Terpisah dari Keluarga', page: 19 },
  { no: '09', title: 'Praktik Look–Listen–Link', page: 21 },
  { no: '10', title: 'Apa yang Boleh dan Tidak Boleh Dilakukan Relawan?', page: 23 },
  { no: '11', title: 'Evaluasi Keterampilan Relawan', page: 26 },
  { no: '12', title: 'Penutup & Daftar Pustaka', page: 28 },
  { no: '13', title: 'Lampiran A — Kartu Pengingat Cepat', page: 30 },
  { no: '14', title: 'Lampiran B — Pedoman Fasilitator Sesi 10 Menit', page: 31 },
  { no: '15', title: 'Lampiran C — Lembar Penilaian Observer', page: 33 },
  { no: '16', title: 'Lampiran D — Formulir KPI dan Penilaian Kinerja', page: 34 },
  { no: '17', title: 'Lampiran E — Kartu SOP Saat Listrik Padam', page: 35 },
];

export const HANDBOOK_TOTAL_PAGES = 35;

export interface HandbookPageItem {
  page: number;
  src: string;
  sectionTitle: string;
}

export const HANDBOOK_PAGES: HandbookPageItem[] = Array.from(
  { length: HANDBOOK_TOTAL_PAGES },
  (_, index) => {
    const page = index + 1;
    let sectionTitle = HANDBOOK_TOC[0].title;
    for (const entry of HANDBOOK_TOC) {
      if (page >= entry.page) {
        sectionTitle = entry.title;
      }
    }
    return {
      page,
      src: `/assets/mission07/hal_${String(page).padStart(2, '0')}.jpg`,
      sectionTitle,
    };
  }
);

export const HANDBOOK_REFERENCES = [
  'World Health Organization, War Trauma Foundation, & World Vision International. (2011). Psychological first aid: Guide for field workers. World Health Organization. https://www.who.int/publications-detail-redirect/9789241548205',
  'World Health Organization. (2013). Psychological first aid: Facilitator’s manual for orienting field workers. World Health Organization.',
  'International Federation of Red Cross and Red Crescent Societies. (2023). Psychological first aid (PFA) [Epidemic Control Toolkit for Community Volunteers, tool no. 45]. https://epidemics.ifrc.org/volunteer/action/45-psychological-first-aid-pfa',
  'Kembaren, L. (n.d.). Dukungan psikologis di masa krisis: Psychological first aid dalam situasi bencana. Kementerian Kesehatan Republik Indonesia. https://keslan.kemkes.go.id/view_artikel/4237/dukungan-psikologis-di-masa-krisis-psychological-first-aid-alam-situasi-bencana',
];

export const HANDBOOK_TRAINING_NOTE =
  'Catatan: struktur peran, KPI, dan indikator kinerja pada Bagian 04 merupakan rancangan penulis untuk keperluan latihan. Angka targetnya perlu disesuaikan dengan kebijakan organisasi dan arahan petugas posko.';


