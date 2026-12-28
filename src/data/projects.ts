import type { Project } from './types';

export const projects: Project[] = [
  {
    slug: 'catatan-keuangan-mahasiswa',
    placeholder: true,
    category: 'mobile',
    year: 2026,
    title: {
      id: 'Aplikasi pencatat pengeluaran harian mahasiswa',
      en: 'Student daily expense tracker app',
    },
    summary: {
      id: 'Aplikasi Flutter offline-first untuk mencatat transaksi harian dan memantau batas anggaran bulanan.',
      en: 'Offline-first Flutter app for logging daily spending and watching monthly budget limits.',
    },
    description: {
      id: 'Dirancang untuk membantu mahasiswa mencatat pemasukan dan pengeluaran tanpa bergantung pada koneksi internet. Data disimpan lokal menggunakan SQLite dengan ringkasan grafik kategori mingguan dan ekspor laporan CSV.',
      en: 'Built to help students record income and expenses without needing an internet connection. Transactions live locally in SQLite with weekly category charts and CSV report export.',
    },
    highlights: [
      {
        id: 'Penyimpanan lokal SQLite dengan pencarian transaksi instan',
        en: 'Local SQLite storage with instant transaction filtering',
      },
      {
        id: 'Pengingat batas anggaran per kategori pengeluaran',
        en: 'Per-category budget threshold alerts',
      },
      {
        id: 'Ekspor rekap bulanan ke berkas CSV',
        en: 'Monthly summary export to CSV files',
      },
    ],
    tech: ['Flutter', 'Dart', 'SQLite', 'Provider'],
  },
  {
    slug: 'analisis-ketepatan-pengiriman',
    placeholder: true,
    category: 'data',
    year: 2026,
    title: {
      id: 'Analisis pola keterlambatan pengiriman paket',
      en: 'Parcel delivery delay pattern analysis',
    },
    summary: {
      id: 'Eksplorasi dataset logistik publik menggunakan Python dan SQL untuk memetakan jalur yang rawan terlambat.',
      en: 'Exploratory analysis on a public logistics dataset using Python and SQL to identify delay-prone routes.',
    },
    description: {
      id: 'Mengolah dataset riwayat pengiriman publik untuk mencari hubungan antara jarak rute, cuaca ekstrem, dan waktu pemrosesan gudang terhadap keterlambatan paket.',
      en: 'Processed public shipment records to examine how route distance, heavy rain, and warehouse handling time correlate with late deliveries.',
    },
    highlights: [
      {
        id: 'Pembersihan nilai kosong dan normalisasi zona waktu dengan Pandas',
        en: 'Missing-value cleanup and timezone normalization in Pandas',
      },
      {
        id: 'Kueri agregasi SQL untuk menghitung median durasi tiap koridor',
        en: 'SQL aggregation queries for median transit duration per corridor',
      },
      {
        id: 'Notebook visualisasi perbandingan performa antar wilayah',
        en: 'Visual notebook comparing regional transit consistency',
      },
    ],
    tech: ['Python', 'Pandas', 'SQL', 'Matplotlib'],
  },
  {
    slug: 'agenda-kuliah-dan-tugas',
    placeholder: true,
    category: 'mobile',
    year: 2025,
    title: {
      id: 'Aplikasi jadwal kuliah dan pengingat tenggat tugas',
      en: 'Class schedule and assignment deadline planner',
    },
    summary: {
      id: 'Aplikasi mobile dengan notifikasi lokal dan sinkronisasi kelompok belajar berbasis Firebase.',
      en: 'Mobile planner with local notifications and Firebase-synced study group tasks.',
    },
    description: {
      id: 'Memudahkan mahasiswa mengatur jadwal kelas mingguan sekaligus membagi daftar tugas kelompok secara real-time. Dilengkapi pengingat otomatis sebelum tenggat pengumpulan.',
      en: 'Helps students organize weekly lecture slots while sharing group assignment checklists in real time, complete with automated reminders ahead of submission deadlines.',
    },
    highlights: [
      {
        id: 'Sinkronisasi daftar tugas kelompok melalui Cloud Firestore',
        en: 'Real-time group task checklists backed by Cloud Firestore',
      },
      {
        id: 'Notifikasi lokal terjadwal sebelum tenggat pengumpulan',
        en: 'Scheduled local reminders ahead of submission deadlines',
      },
      {
        id: 'Mode gelap dan terang mengikuti preferensi perangkat',
        en: 'Dark and light appearance synced with device preferences',
      },
    ],
    tech: ['Flutter', 'Dart', 'Firebase', 'Local Notifications'],
  },
  {
    slug: 'visualisasi-cuaca-sumbar',
    placeholder: true,
    category: 'web',
    year: 2025,
    title: {
      id: 'Dasbor tren curah hujan dan suhu harian Sumatera Barat',
      en: 'West Sumatra daily rainfall and temperature dashboard',
    },
    summary: {
      id: 'Aplikasi web interaktif untuk membandingkan histori curah hujan antar kota dan kabupaten.',
      en: 'Interactive web dashboard comparing historical rainfall across cities and regencies.',
    },
    description: {
      id: 'Menyajikan data observasi cuaca terbuka dalam bentuk grafik rentang waktu yang mudah difilter per bulan dan lokasi stasiun pengamatan.',
      en: 'Presents open weather observation records as filterable time-series charts organized by month and observation station.',
    },
    highlights: [
      {
        id: 'Filter rentang tanggal dan perbandingan dua kota sekaligus',
        en: 'Date-range filtering with side-by-side two-city comparison',
      },
      {
        id: 'Ringkasan hari hujan ekstrem per musim',
        en: 'Seasonal summary of heavy-rainfall days',
      },
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'REST API'],
  },
];
