import type { Profile } from './types';

export const profile: Profile = {
  fullName: 'Fahmi Surya Utama',
  brandName: 'Fahmi Surya',
  firstName: 'FAHMI',
  lastName: 'SURYA UTAMA',
  shortName: 'FAHMI SURYA',
  role: {
    id: 'Mobile Developer & Data Enthusiast',
    en: 'Mobile Developer & Data Enthusiast',
  },
  bio: {
    id: 'Mahasiswa Informatika yang membangun aplikasi mobile Flutter serta mengolah data dengan Python dan SQL.',
    en: 'Informatics student building Flutter mobile apps and analyzing structured data with Python and SQL.',
  },
  aboutHeadingLine1: {
    id: 'APLIKASI MOBILE',
    en: 'MOBILE APPS',
  },
  aboutHeadingLine2: {
    id: '& OLAH DATA.',
    en: '& DATA WORK.',
  },
  aboutLead: {
    id: 'Merancang aplikasi lintas platform yang rapi sekaligus mengubah tabel data mentah menjadi keputusan yang mudah dibaca.',
    en: 'Building structured cross-platform apps while turning raw data tables into clear, readable findings.',
  },
  aboutBody: [
    {
      id: 'Saya menempuh studi S1 Informatika di Padang dengan fokus pada rekayasa aplikasi mobile Flutter serta pengolahan dataset relasional.',
      en: 'I am an undergraduate Informatics student in Padang focusing on Flutter mobile engineering and relational dataset analysis.',
    },
    {
      id: 'Dalam pengerjaan proyek mandiri maupun laboratorium, saya terbiasa menata state aplikasi, membersihkan data menggunakan Python dan SQL, lalu menyajikannya ke antarmuka yang responsif.',
      en: 'Across coursework and independent builds, I structure clean mobile state, clean raw tables with Python and SQL, and present results in responsive interfaces.',
    },
  ],
  location: {
    id: 'Padang, Indonesia',
    en: 'Padang, Indonesia',
  },
  available: true,
  email: 'fahmisuryautama7@gmail.com',
  emailPlaceholder: false,
  cvUrl: null,
  portraitSrc: '/images/foto-fahmi.png',
  portraitWidth: 861,
  portraitHeight: 1184,
  heroSkillSummary: ['Flutter', 'Python', 'React', 'SQL', 'GSAP'],
  socials: {
    github: 'https://github.com/zencyntax',
    linkedin: 'https://www.linkedin.com/in/fahmisuryautama',
    instagram: 'https://www.instagram.com/fahmisuryaa_',
  },
};
