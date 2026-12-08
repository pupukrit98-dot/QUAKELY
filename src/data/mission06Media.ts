export type Mission06Tab = 'p' | 'b';

export interface Mission06MediaItem {
  id: string;
  tab: Mission06Tab;
  group: string;
  title: string;
  src: string;
}

export const MISSION06_TAB_LABELS: Record<Mission06Tab, string> = {
  p: '1. Program Psikososial (SOLVIA)',
  b: '2. Layanan Bimbingan (ARUNA)',
};

export const MISSION06_MEDIA: Mission06MediaItem[] = [
  {
    id: 'm06-01',
    tab: 'p',
    group: 'Ruang Aman Anak',
    title: 'Kesepakatan Ruang Aman Kita',
    src: '/assets/mission06/media_01.jpg',
  },
  {
    id: 'm06-02',
    tab: 'p',
    group: 'Ruang Aman Anak',
    title: 'Kontak Layanan Lanjutan',
    src: '/assets/mission06/media_02.jpg',
  },
  {
    id: 'm06-03',
    tab: 'p',
    group: 'Orang Tua & Warga',
    title: 'PFA: Lihat, Dengar, Hubungkan',
    src: '/assets/mission06/media_03.jpg',
  },
  {
    id: 'm06-04',
    tab: 'p',
    group: 'Orang Tua & Warga',
    title: 'Reaksi Wajar Setelah Gempa Bumi',
    src: '/assets/mission06/media_04.jpg',
  },
  {
    id: 'm06-05',
    tab: 'b',
    group: 'Anak 6–12',
    title: 'Kartu Tiga Aturan',
    src: '/assets/mission06/media_05.jpg',
  },
  {
    id: 'm06-06',
    tab: 'b',
    group: 'Anak 6–12',
    title: 'Bintang Pindah ke Kampung Baru',
    src: '/assets/mission06/media_06.jpg',
  },
  {
    id: 'm06-07',
    tab: 'b',
    group: 'Anak 6–12',
    title: 'Kartu Kebutuhan Bergambar',
    src: '/assets/mission06/media_07.jpg',
  },
  {
    id: 'm06-08',
    tab: 'b',
    group: 'Anak 6–12',
    title: 'Papan Pos & Kartu Langkah Kecilku',
    src: '/assets/mission06/media_08.jpg',
  },
  {
    id: 'm06-09',
    tab: 'b',
    group: 'Anak 6–12',
    title: 'Kartu Cek Bintang (Pertemuan 1)',
    src: '/assets/mission06/media_09.jpg',
  },
  {
    id: 'm06-10',
    tab: 'b',
    group: 'Anak 6–12',
    title: 'Kartu Ekspresi & Gerak (Pertemuan 2)',
    src: '/assets/mission06/media_10.jpg',
  },
  {
    id: 'm06-11',
    tab: 'b',
    group: 'Anak 6–12',
    title: 'Cara Menenangkan Diri & Hari Bintang',
    src: '/assets/mission06/media_11.jpg',
  },
  {
    id: 'm06-12',
    tab: 'b',
    group: 'Anak 6–12',
    title: 'Hariku & Kartu Kejutan Hari',
    src: '/assets/mission06/media_12.jpg',
  },
  {
    id: 'm06-13',
    tab: 'b',
    group: 'Anak 6–12',
    title: 'Bintang Haus & Memanggil Bantuan',
    src: '/assets/mission06/media_13.jpg',
  },
  {
    id: 'm06-14',
    tab: 'b',
    group: 'Anak 6–12',
    title: 'Pohon Dukunganku',
    src: '/assets/mission06/media_14.jpg',
  },
  {
    id: 'm06-15',
    tab: 'b',
    group: 'Remaja 13–18',
    title: 'Lembar Kebutuhan Diriku & Peta Kendali',
    src: '/assets/mission06/media_15.jpg',
  },
  {
    id: 'm06-16',
    tab: 'b',
    group: 'Remaja 13–18',
    title: 'Reaksi Setelah Gempa & Menenangkan Diri',
    src: '/assets/mission06/media_16.jpg',
  },
  {
    id: 'm06-17',
    tab: 'b',
    group: 'Remaja 13–18',
    title: 'Kartu Skenario & Kontak Bantuan',
    src: '/assets/mission06/media_17.jpg',
  },
  {
    id: 'm06-18',
    tab: 'b',
    group: 'Dewasa Awal 19–35',
    title: 'Menu Jeda 2 Menit',
    src: '/assets/mission06/media_18.jpg',
  },
  {
    id: 'm06-19',
    tab: 'b',
    group: 'Dewasa Awal 19–35',
    title: 'Kartu Saku ARUNA',
    src: '/assets/mission06/media_19.jpg',
  },
  {
    id: 'm06-20',
    tab: 'b',
    group: 'Dewasa Awal 19–35',
    title: 'Formula Meminta Bantuan',
    src: '/assets/mission06/media_20.jpg',
  },
  {
    id: 'm06-21',
    tab: 'b',
    group: 'Dewasa Awal 19–35',
    title: 'Peta Dukungan & Direktori Layanan',
    src: '/assets/mission06/media_21.jpg',
  },
  {
    id: 'm06-22',
    tab: 'b',
    group: 'Evaluasi',
    title: 'Evaluasi Singkat Kegiatan ARUNA',
    src: '/assets/mission06/media_22.jpg',
  },
  {
    id: 'm06-23',
    tab: 'b',
    group: 'Dewasa Madya 36–59',
    title: 'Kartu Keluarga Pak Budi',
    src: '/assets/mission06/media_23.jpg',
  },
  {
    id: 'm06-24',
    tab: 'b',
    group: 'Dewasa Madya 36–59',
    title: 'Tebak Gaya Peran',
    src: '/assets/mission06/media_24.jpg',
  },
  {
    id: 'm06-25',
    tab: 'b',
    group: 'Dewasa Madya 36–59',
    title: 'Pilihan Strategi & Contoh Jadwal',
    src: '/assets/mission06/media_25.jpg',
  },
  {
    id: 'm06-26',
    tab: 'b',
    group: 'Dewasa Madya 36–59',
    title: 'Jadwal Harian Keluarga',
    src: '/assets/mission06/media_26.jpg',
  },
  {
    id: 'm06-27',
    tab: 'b',
    group: 'Dewasa Madya 36–59',
    title: 'Kartu Pesan & Peta Dukungan Keluarga',
    src: '/assets/mission06/media_27.jpg',
  },
  {
    id: 'm06-28',
    tab: 'b',
    group: 'Lansia',
    title: 'Mulai Beradaptasi & Kita Tidak Sendiri',
    src: '/assets/mission06/media_28.jpg',
  },
  {
    id: 'm06-29',
    tab: 'b',
    group: 'Lansia',
    title: 'Peta Tempat Tinggal Sementara',
    src: '/assets/mission06/media_29.jpg',
  },
  {
    id: 'm06-30',
    tab: 'b',
    group: 'Lansia',
    title: 'Kegiatan Hari Ini',
    src: '/assets/mission06/media_30.jpg',
  },
  {
    id: 'm06-31',
    tab: 'b',
    group: 'Lansia',
    title: 'Informasi Layanan Bantuan',
    src: '/assets/mission06/media_31.jpg',
  },
];
