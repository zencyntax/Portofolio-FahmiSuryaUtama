import type { Project } from './types';

export const projects: Project[] = [
  {
    slug: 'siaga-gunung',
    placeholder: false,
    title: {
      id: 'Siaga Gunung: Info Aktivitas & Mitigasi Gunung Api',
      en: 'Siaga Gunung: Volcano Activity & Preparedness App',
    },
    summary: {
      id: 'Aplikasi Flutter lintas platform (Android & Web) dan backend FastAPI untuk memantau aktivitas 69+ gunung api Indonesia beserta peta topografi 3D dan edukasi mitigasi.',
      en: 'Cross-platform Flutter app (Android & Web) with a FastAPI backend tracking 69+ Indonesian volcanoes, 3D relief maps, and disaster preparedness guides.',
    },
    description: {
      id: 'Menghadirkan informasi status gunung api dari MAGMA Indonesia (PVMBG) secara real-time, dilengkapi peta interaktif zona bahaya KRB I-III, visualisasi topografi 3D langsung di perangkat, deteksi gunung terdekat via GPS, serta checklist Tas Siaga Bencana 72 jam.',
      en: 'Delivers real-time volcano status updates from MAGMA Indonesia (PVMBG), interactive KRB I-III hazard zone maps, on-device 3D terrain relief rendering, GPS nearest-volcano detection, and a 72-hour emergency bag checklist.',
    },
    highlights: [
      {
        id: 'Pemantauan status 69+ gunung api Indonesia real-time dengan filter wilayah, pencarian cepat, dan favorit lokal.',
        en: 'Real-time monitoring of 69+ Indonesian volcanoes with regional filters, instant search, and local favorites.',
      },
      {
        id: 'Peta OpenStreetMap interaktif + topografi 3D on-device (Canvas.drawVertices + AWS Terrain Tiles) lengkap dengan overlay zona KRB.',
        en: 'Interactive OpenStreetMap and on-device 3D relief terrain (Canvas.drawVertices + AWS Terrain Tiles) with KRB hazard zone overlays.',
      },
      {
        id: 'Backend FastAPI + BeautifulSoup4 dengan caching, proteksi anomali data, serta modul edukasi mitigasi BNPB/PVMBG.',
        en: 'FastAPI + BeautifulSoup4 backend with caching, anomaly protection, and BNPB/PVMBG disaster mitigation modules.',
      },
    ],
    category: 'mobile',
    tech: ['Flutter', 'Dart', 'Riverpod', 'FastAPI', 'Python'],
    demoUrl: 'https://siaga-gunung.netlify.app/',
    repoUrl: 'https://github.com/yusqohid/siaga-gunung',
    year: 2026,
  },
  {
    slug: 'nagari-sinyamu',
    placeholder: false,
    title: {
      id: 'Website Resmi Nagari Sinyamu',
      en: 'Nagari Sinyamu Official Portal',
    },
    summary: {
      id: 'Portal web resmi Nagari Sinyamu, Kab. Sijunjung sebagai pusat informasi pemerintahan, publikasi berita, agenda kegiatan, layanan pengaduan, dan promosi UMKM lokal.',
      en: 'Official web portal for Nagari Sinyamu, Sijunjung Regency, serving as a hub for governance info, news, events, citizen reports, and local UMKM promotion.',
    },
    description: {
      id: 'Dibangun untuk memudahkan warga dan pengunjung mengakses profil nagari, struktur pemerintahan, katalog produk UMKM lokal beserta halaman detailnya, pengumuman agenda, serta saluran pengaduan masyarakat dalam satu antarmuka web responsif.',
      en: 'Built to help residents and visitors access nagari profiles, governance structure, a local UMKM catalog with detail pages, community events, and citizen reporting in one responsive web portal.',
    },
    highlights: [
      {
        id: 'Halaman profil nagari, sambutan Wali Nagari, struktur pemerintahan, dan ringkasan statistik nagari.',
        en: 'Nagari profile pages, Wali Nagari welcome section, governance directory, and nagari overview statistics.',
      },
      {
        id: 'Katalog promosi UMKM unggulan nagari beserta detail produk, publikasi berita, agenda, dan formulir pengaduan.',
        en: 'Featured local UMKM directory with product detail pages, news publication, event schedule, and citizen feedback page.',
      },
      {
        id: 'Dibangun dengan Laravel, Vite, Bootstrap 5, dan animasi AOS yang responsif di desktop maupun ponsel.',
        en: 'Built with Laravel, Vite, Bootstrap 5, and AOS scroll animations across desktop and mobile viewports.',
      },
    ],
    category: 'web',
    tech: ['Laravel', 'Bootstrap 5', 'Vite', 'AOS'],
    image: '/images/projects/nagari-sinyamu.png',
    demoUrl: 'https://nagarisinyamu.com/',
    year: 2026,
  },
  {
    slug: 'velong',
    placeholder: false,
    title: {
      id: 'Velong: Pelacak Olahraga & Hidrasi Harian',
      en: 'Velong: Daily Exercise & Hydration Tracker',
    },
    summary: {
      id: 'Aplikasi mobile lintas platform berbasis Flutter dan Supabase untuk mencatat rutinitas olahraga serta memantau target asupan air harian.',
      en: 'Cross-platform Flutter and Supabase mobile app for logging daily workouts and tracking hydration goals.',
    },
    description: {
      id: 'Dirancang untuk membantu pengguna membangun kebiasaan aktif dan menjaga asupan cairan setiap hari melalui pencatatan sesi olahraga dan progres hidrasi yang tersinkronisasi dengan skema database Supabase.',
      en: 'Designed to help users build consistent movement habits and stay hydrated daily through structured workout logs and hydration progress backed by a Supabase schema.',
    },
    highlights: [
      {
        id: 'Antarmuka mobile Flutter lintas platform untuk pencatatan aktivitas olahraga dan target hidrasi harian.',
        en: 'Cross-platform Flutter mobile interface for logging daily exercise sessions and hydration targets.',
      },
      {
        id: 'Struktur skema database Supabase (PostgreSQL) untuk menyimpan riwayat aktivitas dan progres pengguna.',
        en: 'Structured Supabase (PostgreSQL) database schema for persisting user activity logs and daily progress.',
      },
    ],
    category: 'mobile',
    tech: ['Flutter', 'Dart', 'Supabase', 'SQL'],
    repoUrl: 'https://github.com/zencyntax/Velong',
    year: 2026,
  },
];
