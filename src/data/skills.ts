import type { SkillGroup, ToolkitItem } from './types';

export const toolkitItems: ToolkitItem[] = [
  {
    id: 'flutter',
    name: 'Flutter',
    category: { id: 'Mobile Utama', en: 'Core Mobile' },
    usage: {
      id: 'Kerangka utama untuk membangun antarmuka aplikasi Android dan iOS dari satu basis kode.',
      en: 'Primary framework for building Android and iOS interfaces from a single codebase.',
    },
  },
  {
    id: 'dart',
    name: 'Dart',
    category: { id: 'Bahasa Pemrograman', en: 'Language' },
    usage: {
      id: 'Menulis logika state, pemodelan data bertipe kuat, dan komunikasi API asinkron di Flutter.',
      en: 'Writing state logic, strongly typed models, and async API clients in Flutter.',
    },
  },
  {
    id: 'python',
    name: 'Python',
    category: { id: 'Olah Data', en: 'Data Analysis' },
    usage: {
      id: 'Pembersihan data mentah, otomasi skrip analisis, dan eksplorasi statistik.',
      en: 'Cleaning raw datasets, scripting analysis pipelines, and statistical exploration.',
    },
  },
  {
    id: 'pandas',
    name: 'Pandas',
    category: { id: 'Manipulasi Tabel', en: 'Dataframes' },
    usage: {
      id: 'Transformasi kolom, penanganan nilai kosong, dan penggabungan tabel berkapasitas besar.',
      en: 'Column transformations, missing-value handling, and multi-table joins.',
    },
  },
  {
    id: 'sql',
    name: 'SQL',
    category: { id: 'Basis Data', en: 'Database' },
    usage: {
      id: 'Menyusun kueri agregasi, join relasional, dan ekstraksi metrik terstruktur.',
      en: 'Writing aggregation queries, relational joins, and structured metric extraction.',
    },
  },
  {
    id: 'sqlite',
    name: 'SQLite',
    category: { id: 'Penyimpanan Lokal', en: 'Local Storage' },
    usage: {
      id: 'Basis data tertanam untuk fitur aplikasi mobile yang tetap berjalan tanpa internet.',
      en: 'Embedded database powering offline-first mobile app features.',
    },
  },
  {
    id: 'firebase',
    name: 'Firebase',
    category: { id: 'Layanan Backend', en: 'Backend Services' },
    usage: {
      id: 'Autentikasi pengguna dan sinkronisasi koleksi dokumen real-time lewat Firestore.',
      en: 'User authentication and real-time document syncing with Cloud Firestore.',
    },
  },
  {
    id: 'react',
    name: 'React',
    category: { id: 'Antarmuka Web', en: 'Web UI' },
    usage: {
      id: 'Merakit komponen dasbor data dan halaman web interaktif berbasis state.',
      en: 'Composing interactive data dashboards and stateful web interfaces.',
    },
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: { id: 'Keamanan Tipe', en: 'Type Safety' },
    usage: {
      id: 'Menjaga kontrak data dan properti komponen tetap konsisten saat aplikasi berkembang.',
      en: 'Keeping data contracts and component props predictable across builds.',
    },
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: { id: 'Sistem Gaya', en: 'Styling' },
    usage: {
      id: 'Menerjemahkan token desain dan tata letak responsif langsung ke kelas utilitas.',
      en: 'Mapping design tokens and responsive layouts directly into utility classes.',
    },
  },
  {
    id: 'gsap',
    name: 'GSAP',
    category: { id: 'Koreografi Gerak', en: 'Motion' },
    usage: {
      id: 'Mengatur timeline animasi berbasis scroll dan transisi antarlapisan secara presisi.',
      en: 'Driving scroll-scrubbed timelines and layered stage transitions.',
    },
  },
  {
    id: 'git',
    name: 'Git',
    category: { id: 'Kontrol Versi', en: 'Version Control' },
    usage: {
      id: 'Melacak riwayat perubahan fitur dan kolaborasi cabang kode bersama tim.',
      en: 'Tracking feature history and collaborating across code branches.',
    },
  },
  {
    id: 'figma',
    name: 'Figma',
    category: { id: 'Perancangan UI', en: 'UI Design' },
    usage: {
      id: 'Menyusun wireframe layar aplikasi, prototipe alur pengguna, dan komponen sistem desain.',
      en: 'Wireframing mobile screens, user flows, and reusable interface components.',
    },
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'mobile',
    featured: true,
    title: {
      id: 'Pengembangan Mobile',
      en: 'Mobile Development',
    },
    description: {
      id: 'Membangun aplikasi Android dan iOS dari satu basis kode dengan state management terstruktur, penyimpanan lokal, dan integrasi REST API.',
      en: 'Building Android and iOS apps from a single codebase with structured state management, local storage, and REST API integration.',
    },
    items: [
      { name: 'Flutter', iconKey: 'flutter' },
      { name: 'Dart', iconKey: 'dart' },
      { name: 'Firebase', iconKey: 'firebase' },
      { name: 'SQLite', iconKey: 'sqlite' },
      { name: 'REST API' },
      { name: 'Clean Architecture' },
    ],
  },
  {
    id: 'data',
    title: {
      id: 'Pengolahan & Analisis Data',
      en: 'Data Processing & Analysis',
    },
    description: {
      id: 'Pembersihan tabel, kueri relasional, analisis eksploratif, dan visualisasi metrik.',
      en: 'Table cleaning, relational queries, exploratory analysis, and metric visualization.',
    },
    items: [
      { name: 'Python', iconKey: 'python' },
      { name: 'Pandas', iconKey: 'pandas' },
      { name: 'SQL', iconKey: 'sql' },
      { name: 'Exploratory Analysis' },
      { name: 'Data Cleaning' },
    ],
  },
  {
    id: 'web',
    title: {
      id: 'Web & Perangkat Kerja',
      en: 'Web & Workflow Tools',
    },
    description: {
      id: 'Antarmuka web responsif, animasi terukur, kontrol versi, dan kolaborasi desain.',
      en: 'Responsive web interfaces, choreographed motion, version control, and design handoff.',
    },
    items: [
      { name: 'React', iconKey: 'react' },
      { name: 'TypeScript', iconKey: 'typescript' },
      { name: 'Tailwind CSS', iconKey: 'tailwind' },
      { name: 'GSAP', iconKey: 'gsap' },
      { name: 'Git', iconKey: 'git' },
      { name: 'Figma', iconKey: 'figma' },
    ],
  },
];
