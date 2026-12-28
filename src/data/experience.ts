import type { Experience } from './types';

export const experiences: Experience[] = [
  {
    id: 'exp-lab-assistant',
    placeholder: true,
    kind: 'asisten',
    start: '2026',
    role: {
      id: 'Asisten Praktikum Pemrograman Mobile',
      en: 'Mobile Programming Lab Assistant',
    },
    org: {
      id: 'Laboratorium Informatika Kampus (Contoh)',
      en: 'University Informatics Laboratory (Sample)',
    },
    description: {
      id: 'Mendampingi sesi praktikum mingguan mahasiswa, meninjau tugas struktur widget Flutter, dan membantu debugging koneksi API.',
      en: 'Guided weekly undergraduate lab sessions, reviewed Flutter widget architecture assignments, and assisted with API debugging.',
    },
  },
  {
    id: 'exp-student-org',
    placeholder: true,
    kind: 'organisasi',
    start: '2025',
    end: '2026',
    role: {
      id: 'Anggota Divisi Riset & Teknologi',
      en: 'Research & Technology Division Member',
    },
    org: {
      id: 'Himpunan Mahasiswa Informatika (Contoh)',
      en: 'Informatics Student Association (Sample)',
    },
    description: {
      id: 'Mengelola kelompok belajar rutin seputar dasar pengolahan data Python serta memelihara situs informasi kegiatan himpunan.',
      en: 'Facilitated biweekly Python data study groups and maintained the student association event information site.',
    },
  },
  {
    id: 'exp-data-intern',
    placeholder: true,
    kind: 'magang',
    start: '2025',
    end: '2025',
    role: {
      id: 'Peserta Proyek Studi Independen Analisis Data',
      en: 'Independent Study Data Analytics Participant',
    },
    org: {
      id: 'Program Kampus & Mitra Industri (Contoh)',
      en: 'Campus & Industry Partner Track (Sample)',
    },
    description: {
      id: 'Menyelesaikan proyek akhir tim berupa pembersihan dataset transaksi ritel, penyusunan kueri SQL, dan presentasi temuan mingguan.',
      en: 'Completed a team capstone cleaning retail transaction tables, writing SQL summary queries, and presenting weekly findings.',
    },
  },
  {
    id: 'exp-tech-event',
    placeholder: true,
    kind: 'kepanitiaan',
    start: '2024',
    end: '2024',
    role: {
      id: 'Koordinator Teknis Lokakarya Pemrograman',
      en: 'Programming Workshop Technical Coordinator',
    },
    org: {
      id: 'Pekan Teknologi Mahasiswa (Contoh)',
      en: 'Student Tech Week Committee (Sample)',
    },
    description: {
      id: 'Menyiapkan modul latihan awal, repositori starter proyek, dan kebutuhan teknis ruang praktik bagi peserta lokakarya.',
      en: 'Prepared starter repositories, hands-on worksheet guides, and lab environment setup for workshop participants.',
    },
  },
];
