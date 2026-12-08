export interface PractitionerDoDont {
  id: string;
  topic: string;
  doAction: string;
  doExample: string;
  dontAction: string;
  dontExample: string;
}

export interface PracticeStep {
  step: string;
  title: string;
  shortGoal: string;
  durationHint: string;
  fieldActions: string[];
  sampleDialogue: string;
  cautionNote: string;
}

export type AgeAudienceKey = 'anak' | 'remaja' | 'dewasa' | 'lansia';

export interface AgeGuidance {
  key: AgeAudienceKey;
  label: string;
  ageRange: string;
  commonReactions: string[];
  comfortableApproach: string[];
  helpfulPhrases: string[];
  referralSign: string;
}

export interface GroundingPrompt {
  count: string;
  sense: string;
  instruction: string;
}

export const PRACTITIONER_PRINCIPLES = [
  {
    num: '01',
    title: 'Utamakan Keselamatan & Rasa Aman',
    desc: 'Pastikan lokasi bebas dari ancaman reruntuhan atau benda jatuh sebelum memulai percakapan. Kehadiran Anda yang tenang membantu tubuh penyintas merasa lebih aman.',
  },
  {
    num: '02',
    title: 'Menghargai Hak & Tidak Memaksa',
    desc: 'Penyintas berhak memilih apakah ingin berbicara atau diam sejenak. Tidak semua orang siap menceritakan ulang kejadian gempa secara rinci.',
  },
  {
    num: '03',
    title: 'Sederhana, Jelas, & Tidak Menggurui',
    desc: 'Gunakan kalimat pendek dengan nada suara lembut dan bahasa sehari-hari yang akrab agar mudah dipahami anak-anak maupun orang tua yang sedang lelah.',
  },
  {
    num: '04',
    title: 'Jaga Kerahasiaan & Kenali Batas Peran',
    desc: 'Relawan dan praktisi lapangan memberi dukungan awal, bukan diagnosis klinis. Jika ada cedera fisik berat atau krisis jiwa, segera sambungkan ke layanan profesional.',
  },
];

export const PRACTITIONER_DO_DONT: PractitionerDoDont[] = [
  {
    id: 'hadir',
    topic: 'Cara Memulai Pertemuan',
    doAction: 'Perkenalkan diri dengan tenang, sebutkan peran Anda, dan tanyakan kebutuhan mendesak lebih dulu.',
    doExample: '“Selamat siang Ibu, saya Rini dari tim relawan posko. Apakah Ibu sudah mendapat air minum atau tempat duduk yang nyaman?”',
    dontAction: 'Langsung meminta penyintas menceritakan kronologi gempa dari awal hingga akhir.',
    dontExample: '“Coba ceritakan persisnya tadi rumah Ibu roboh bagaimana dan siapa saja yang berteriak?”',
  },
  {
    id: 'validasi',
    topic: 'Menanggapi Rasa Takut atau Tangis',
    doAction: 'Akui bahwa rasa kaget, gemetar, atau sedih adalah reaksi wajar setelah peristiwa berat.',
    doExample: '“Wajar sekali kalau Bapak masih merasa kaget setelah guncangan tadi. Saat ini Bapak berada di tempat yang aman, saya temani di sini.”',
    dontAction: 'Menyuruh berhenti menangis, membandingkan musibah, atau memberi janji yang belum pasti.',
    dontExample: '“Sudah jangan nangis, yang lain rumahnya lebih parah kok. Pasti besok semuanya sudah kembali normal.”',
  },
  {
    id: 'mendengar',
    topic: 'Saat Penyintas Diam atau Terbatas Kata',
    doAction: 'Beri ruang hening yang nyaman, duduk sejajar dengan jarak sopan, dan tunjukkan kesiapan mendampingi.',
    doExample: '“Tidak apa-apa kalau belum ingin cerita sekarang. Saya duduk di dekat sini dulu ya, kalau butuh sesuatu tinggal beri tahu.”',
    dontAction: 'Terus bertanya bertubi-tubi, menyela pembicaraan, atau sibuk melihat ponsel.',
    dontExample: '“Ayo dong cerita biar lega, kalau dipendam nanti malah tambah stres lho.”',
  },
  {
    id: 'informasi',
    topic: 'Menyampaikan Informasi Situasi',
    doAction: 'Sampaikan informasi yang pasti dan berasal dari sumber resmi posko/BMKG dengan jujur bila ada hal yang belum diketahui.',
    doExample: '“Untuk pembagian selimut dijadwalkan pukul 16.00 di tenda depan. Soal kondisi jalan desa sebelah, saya cek dulu ke koordinator ya.”',
    dontAction: 'Mengarang jawaban agar penyintas tenang atau meneruskan kabar angin yang belum terverifikasi.',
    dontExample: '“Katanya nanti malam ada gempa lebih besar lagi, tapi tenang saja di sini aman kok.”',
  },
];

export const PRACTICE_STEPS: PracticeStep[] = [
  {
    step: '01',
    title: 'Persiapan Diri & Cek Keamanan Area',
    shortGoal: 'Memastikan praktisi tenang, tahu layanan yang tersedia, dan lokasi aman untuk berkomunikasi.',
    durationHint: '1–2 menit sebelum mendekat',
    fieldActions: [
      'Tarik napas pelan beberapa kali agar suara dan gestur Anda tidak ikut tergesa-gesa.',
      'Kenali letak tenda kesehatan, air minum, toilet, dan meja koordinator di posko.',
      'Pastikan jalur keluar aman dan area berbicara cukup tenang, tidak menghalangi lalu-lalang evakuasi.',
    ],
    sampleDialogue:
      'Catat dalam hati: “Saya hadir untuk membantu sesuai kemampuan, mendengar dengan sabar, dan menghubungkan bila perlu bantuan lanjutan.”',
    cautionNote:
      'Jika Anda sendiri sedang pusing, sangat lelah, atau panik, ambil jeda 5 menit dan serahkan pendampingan awal kepada rekan satu tim.',
  },
  {
    step: '02',
    title: 'Mendekati dengan Sopan & Penuh Hormat',
    shortGoal: 'Membangun rasa aman pertama tanpa membuat penyintas terkejut atau terintimidasi.',
    durationHint: '1–2 menit awal',
    fieldActions: [
      'Dekati dari arah depan agar terlihat jelas, sejajarkan posisi mata (berjongkok bila berbicara dengan anak atau duduk sejajar dengan lansia).',
      'Perkenalkan nama dan tujuan Anda dengan suara lembut.',
      'Tanyakan kebutuhan fisik sederhana lebih dahulu: air minum, selimut, alas duduk, atau tempat teduh.',
    ],
    sampleDialogue:
      '“Permisi Bapak/Ibu, saya [Nama], relawan pendamping di posko ini. Bolehkah saya duduk sebentar di sini untuk memastikan keadaan Bapak/Ibu nyaman?”',
    cautionNote:
      'Hindari menyentuh bahu atau memeluk tanpa izin, terutama pada anak yang belum mengenal Anda atau penyintas yang masih sangat terkejut.',
  },
  {
    step: '03',
    title: 'Mendengarkan Aktif Tanpa Menghakimi',
    shortGoal: 'Memberi tempat aman bagi penyintas untuk menyampaikan kekhawatiran atau memilih diam.',
    durationHint: '5–10 menit sesuai kesiapan warga',
    fieldActions: [
      'Dengarkan dengan kontak mata yang ramah dan anggukan perlahan, tanpa menyela.',
      'Ulangi poin penting dengan singkat untuk memastikan Anda memahami maksudnya dengan benar.',
      'Validasi perasaannya tanpa melabeli gangguan jiwa atau memaksa membuka trauma lama.',
    ],
    sampleDialogue:
      '“Jadi yang paling membuat Ibu khawatir saat ini adalah kabar anak di sekolah dan obat rutin yang tertinggal di rumah, ya Bu.”',
    cautionNote:
      'Jangan memaksa detail kejadian gempa bila penyintas tampak semakin sesak, gemetar hebat, atau menutup wajah.',
  },
  {
    step: '04',
    title: 'Bantu Langkah Praktis & Hubungkan Bantuan',
    shortGoal: 'Mengubah rasa bingung menjadi satu langkah nyata yang dapat segera ditangani.',
    durationHint: '3–5 menit',
    fieldActions: [
      'Bantu penyintas menentukan 1–2 prioritas paling mendesak saat ini (misalnya menghubungi keluarga atau memeriksa luka ringan).',
      'Berikan informasi jadwal dan lokasi layanan posko secara jelas dan tertulis bila perlu.',
      'Dampingi atau sambungkan ke tenaga medis, layanan anak, atau psikolog jika kondisi melampaui dukungan awal.',
    ],
    sampleDialogue:
      '“Mari kita mulai dari satu hal dulu ya, Pak. Saya antar ke meja kesehatan untuk cek tekanan darah, setelah itu kita bantu hubungi keluarga.”',
    cautionNote:
      'Jangan meninggalkan penyintas yang masih disorientasi berat sendirian ketika diarahkan ke meja layanan lain.',
  },
  {
    step: '05',
    title: 'Menutup Pertemuan & Perawatan Diri Praktisi',
    shortGoal: 'Mengakhiri sesi dengan hangat, jelas siapa yang bisa dihubungi lagi, lalu menjaga energi tim.',
    durationHint: '1–2 menit penutup',
    fieldActions: [
      'Rangkum langkah berikutnya yang sudah disepakati dan tunjukkan ke mana penyintas dapat melapor bila butuh bantuan lagi.',
      'Ucapkan terima kasih dan apresiasi ketabahan penyintas dengan tulus.',
      'Setelah selesai bertugas, lakukan peregangan, minum air, dan ceritakan beban lapangan pada koordinator tanpa membocorkan identitas warga.',
    ],
    sampleDialogue:
      '“Saya izin lanjut membantu di tenda sebelah ya Bu. Kalau nanti Ibu butuh sesuatu lagi, Ibu bisa memanggil petugas berrompi biru di meja depan.”',
    cautionNote:
      'Hindari menghilang tiba-tiba tanpa pamit agar penyintas tidak merasa ditinggalkan atau makin cemas.',
  },
];

export const AGE_AUDIENCES: AgeGuidance[] = [
  {
    key: 'anak',
    label: 'Anak-Anak',
    ageRange: 'Usia 6–12 Tahun',
    commonReactions: [
      'Menempel terus pada orang tua dan takut ditinggal sebentar saja.',
      'Menjadi sangat pendiam, enggan bermain, atau justru rewel dan mudah kaget mendengar suara keras.',
      'Mengeluh sakit perut atau pusing meskipun tidak ada luka fisik.',
    ],
    comfortableApproach: [
      'Berbicara dengan posisi tubuh sejajar tinggi mata anak dan gunakan suara yang ramah.',
      'Ajak melakukan kegiatan konkret yang menenangkan seperti menggambar, mewarnai, atau bermain tebak benda di sekitar.',
      'Pastikan anak tetap bersama orang tua/wali; jika terpisah, dampingi bersama minimal dua petugas di Ruang Aman Anak.',
    ],
    helpfulPhrases: [
      '“Kaget karena tanah bergoyang tadi memang bikin takut ya. Sekarang kamu di tempat aman bersama kakak dan Ibu.”',
      '“Sambil menunggu, mau pilih krayon warna apa untuk menggambar rumah atau makanan kesukaanmu?”',
    ],
    referralSign:
      'Segera koordinasikan ke Satgas Perlindungan Anak / Dinsos (SAPA 129) bila anak tanpa pendamping keluarga, atau ke tenaga kesehatan bila terus muntah, lesu ekstrem, atau sesak.',
  },
  {
    key: 'remaja',
    label: 'Remaja',
    ageRange: 'Usia 13–18 Tahun',
    commonReactions: [
      'Terlihat tegar atau menutup diri agar tidak merepotkan orang tua, padahal cemas memikirkan sekolah dan teman.',
      'Sulit tidur, mudah tersinggung, atau terus memantau media sosial tentang isu gempa susulan.',
      'Merasa bersalah karena tidak sempat menyelamatkan barang atau hewan peliharaan.',
    ],
    comfortableApproach: [
      'Perlakukan sebagai rekan bicara yang setara, hindari nada menggurui atau meremehkan perasaannya.',
      'Beri kesempatan berkontribusi ringan dan aman di posko (misal menata buku bacaan anak) agar rasa kendali dirinya pulih.',
      'Ajak memilah informasi resmi dari BMKG/BPBD agar tidak termakan rumor menakutkan di media sosial.',
    ],
    helpfulPhrases: [
      '“Wajar kalau kamu kepikiran soal sekolah dan teman-teman. Ada informasi apa yang paling ingin kamu pastikan sekarang?”',
      '“Kalau butuh waktu tenang dulu atau mau ngobrol sambil bantu di pojok baca, kabari ya.”',
    ],
    referralSign:
      'Hubungkan ke konselor sekolah/psikolog puskesmas atau layanan SEJIWA 119 ext. 8 bila muncul menarik diri berkepanjangan, keputusasaan berat, atau ucapan ingin menyakiti diri.',
  },
  {
    key: 'dewasa',
    label: 'Orang Tua & Dewasa',
    ageRange: 'Usia 19–59 Tahun',
    commonReactions: [
      'Beban pikiran berlapis memikirkan keselamatan keluarga, kondisi rumah, pekerjaan, dan logistik harian.',
      'Sulit fokus mengambil keputusan sederhana atau merasa gagal melindungi keluarga.',
      'Otot tegang, jantung berdebar, dan kelelahan karena kurang tidur.',
    ],
    comfortableApproach: [
      'Bantu memecah masalah besar menjadi satu langkah kecil yang bisa dilakukan hari ini.',
      'Dengarkan kekhawatirannya tanpa menyalahkan keputusan yang sempat diambil saat panik.',
      'Berikan informasi tertulis atau jadwal jelas mengenai posko, kesehatan, dan bantuan keluarga.',
    ],
    helpfulPhrases: [
      '“Bapak/Ibu sudah melakukan yang terbaik untuk membawa keluarga ke tempat aman. Mari kita urutkan satu per satu kebutuhan yang paling mendesak.”',
      '“Tidak apa-apa bergantian menjaga tenda dengan tetangga atau relawan supaya Bapak/Ibu bisa istirahat 15 menit.”',
    ],
    referralSign:
      'Rujuk ke layanan medis bila ada nyeri dada/hipertensi kambuh, atau ke konselor/psikolog bila mengalami serangan panik berulang yang mengganggu fungsi dasar.',
  },
  {
    key: 'lansia',
    label: 'Lansia',
    ageRange: 'Usia 60+ Tahun',
    commonReactions: [
      'Kebingungan dengan lingkungan baru di pengungsian, terutama saat pencahayaan redup.',
      'Cemas memikirkan obat rutin (darah tinggi, gula darah, jantung), kacamata, atau alat bantu jalan.',
      'Cenderung sungkan meminta bantuan karena tidak ingin merepotkan keluarga muda.',
    ],
    comfortableApproach: [
      'Berbicara dengan tempo lebih pelan, artikulasi jelas, volume cukup tanpa membentak, dan gunakan bahasa daerah yang akrab bila memungkinkan.',
      'Sediakan tempat duduk yang empuk, alas hangat, pencahayaan cukup, serta akses mudah ke toilet.',
      'Periksa secara proaktif kebutuhan obat harian dan pastikan ada pendamping saat berjalan di area tidak rata.',
    ],
    helpfulPhrases: [
      '“Mbah, monggo duduk di tempat yang rata dan hangat sebelah sini. Ada obat rutin yang biasa diminum pagi atau malam hari?”',
      '“Jangan sungkan nggih, Mbah. Saya bantu cek ke meja kesehatan supaya obatnya tetap aman.”',
    ],
    referralSign:
      'Prioritaskan pemeriksaan langsung ke tenaga kesehatan posko atau Puskesmas/RSUD bila tampak kebingungan mendadak, sesak, lemas berat, atau obat rutin terputus.',
  },
];

export const GROUNDING_54321: GroundingPrompt[] = [
  {
    count: '5',
    sense: 'Hal yang Dilihat',
    instruction: 'Ajak penyintas melihat sekeliling pelan-pelan dan sebutkan 5 benda nyata di sekitar posko (misalnya warna atap tenda, botol air, pohon, tas, kursi).',
  },
  {
    count: '4',
    sense: 'Hal yang Disentuh',
    instruction: 'Minta merasakan 4 sensasi sentuhan yang aman: telapak kaki menyentuh tanah/tikar, tangan memegang kain baju, udara sejuk, atau sandaran kursi.',
  },
  {
    count: '3',
    sense: 'Suara yang Didengar',
    instruction: 'Dengarkan 3 suara di sekitar saat ini tanpa menilai baik/buruk, misalnya suara langkah kaki, angin, atau percakapan pelan petugas.',
  },
  {
    count: '2',
    sense: 'Aroma yang Tercium',
    instruction: 'Sadari 2 aroma di sekitar, atau bila sulit, ingat 2 aroma yang menenangkan seperti teh hangat atau minyak kayu putih.',
  },
  {
    count: '1',
    sense: 'Napas Tenang & Satu Hal Aman',
    instruction: 'Tarik napas pelan 4 hitungan, embuskan perlahan 6 hitungan, lalu ingat satu hal yang sudah aman saat ini.',
  },
];

export const SELF_CARE_CHECKLIST = [
  {
    id: 'sc-1',
    text: 'Saya sudah minum air putih cukup dan makan sebelum mendampingi warga.',
  },
  {
    id: 'sc-2',
    text: 'Saya bekerja bersama rekan/tim dan saling mengabari lokasi tugas.',
  },
  {
    id: 'sc-3',
    text: 'Saya mengenal batas peran relawan dan siap merujuk jika muncul kasus darurat medis atau psikologis berat.',
  },
  {
    id: 'sc-4',
    text: 'Saya menjaga kerahasiaan cerita warga dan tidak mengunggah foto penyintas ke media sosial.',
  },
  {
    id: 'sc-5',
    text: 'Saya menyempatkan istirahat bergilir serta berbagi cerita ringan (debrief) dengan koordinator setelah sesi selesai.',
  },
];
