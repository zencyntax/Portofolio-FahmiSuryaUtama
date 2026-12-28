# Product Requirements Document (PRD): Web Portofolio Fahmi Surya Utama

| Atribut | Detail |
| :--- | :--- |
| **Nama Produk** | Web Portofolio Pribadi Fahmi Surya Utama |
| **Versi Dokumen** | 2.1 |
| **Tanggal** | 28 Desember 2026 |
| **Target Pengguna** | Recruiter, HR teknis, dosen/pembimbing, dan calon kolaborator proyek |
| **Bahasa Konten** | Dwi-bahasa: Indonesia (`id`) dan Inggris (`en`) dengan toggle instan |
| **Tema Visual** | Editorial Dark-Crimson + Sentuhan Compact macOS & Koreografi Scroll Interaktif |
| **Referensi Desain** | `DESAIN.md`, `Kabir Sen Portfolio.html` (adaptasi mekanik gerak & nav), dan filter `antislop.md` (Mode DURING) |

---

## 1. Ringkasan Eksekutif & Tujuan Produk

Membangun website portofolio pribadi single-page untuk mahasiswa Informatika yang berfokus pada pengembangan aplikasi mobile (Flutter), analisis data (Python, SQL), dan antarmuka web interaktif. Versi 2.1 memadukan identitas kontras tinggi **Editorial Dark-Crimson** dengan:
1. **Floating 3-Island Pill Navbar** yang ringan dan bersih (Brand Pill hanya bertuliskan `Fahmi Surya`, kapsul navigasi tengah dengan *sliding pill* aktif/hover, dan klaster kontrol kanan).
2. **Hero yang lega & clean** dengan potret cutout resolusi tinggi (`861 x 1184 px` Retina), teks latar raksasa *slot-machine roll* (`PORTFOLIO` <-> `DEVELOPER`), serta **Compact Rounded Widgets & Mini-Dock bergaya Apple / macOS** di kanan bawah.
3. **Koreografi Scroll di seluruh section:** *Word-by-Word Blur Scrub*, *SVG Watch-Dial Radial Toolkit*, *Sticky Project Card Deck + Curved Parabolic Picker + Mini UI Mockups*, *Scroll Fan-Out 3D Certificate Folder*, *Dynamic SVG Bezier Experience Node Graph*, serta *Footer Stretching Giant Letters* + jam lokal live `WIB`.

### Arah Desain & Liveliness Dials
- **Design Read:** Portofolio personal mahasiswa Informatika untuk recruiter dan calon kolaborator, dengan gaya Editorial Bold dark-crimson dipadukan presisi widget macOS dan panggung scroll interaktif.
- **ENERGY 3 (Bold):** Tipografi display raksasa dua warna (`PORTFOLIO`) + potret tajam ber-rim-light crimson.
- **RHYTHM 3 (Varied):** Setiap section menyajikan pengalaman tata letak dan interaksi yang berbeda (Hero 3-layer + mini-dock, Watch-Dial Toolkit, Sticky Project Deck, 3D Folder + Filter Grid, Bezier Node Graph, Contact Form + Kinetic Stretching Footer).
- **MOTION 3 (Choreographed):** Gerak huruf *slot-roll*, *difference cursor* + tombol magnetik, *scroll-scrub* multi-tahap, dan transisi kurva tanpa loop otomatis abadi > 5 detik.

---

## 2. Keputusan Desain & Standar Kualitas (R-37, R-25 & Masukan v2.1)

1. **Brand Pill Tanpa Monogram `F`:** Pulau kiri pada Navbar (dan header menu mobile) hanya menampilkan teks **`Fahmi Surya`** tanpa lingkaran/badge `[F]`.
2. **Hero Clean & Compact macOS Widgets:**
   - Sisi kiri Hero diringkas menjadi 1 baris tombol aksi kapsul (`Lihat Karya` + status CV ringkas).
   - Kanan bawah Hero menggunakan 2 kapsul status mungil (`4 Karya · Mobile & Data`, `6 Sertifikat · Terdata`) + 1 **Mini-Dock 5 ikon teknologi** (`Flutter`, `Python`, `React`, `SQL`, `GSAP`) dengan efek *dock magnification* saat kursor melintas, permukaan *specular hairline* (`.macos-pill`), dan lebar ringkas (`<= 224px`) sehingga tidak menutupi huruf `FOLIO`.
3. **Sistem Hover Desktop (`pointer: fine`):**
   - **Difference Cursor (`34px -> 60px`):** Lingkaran + titik tengah `mix-blend-mode: difference` yang membesar saat melewati elemen interaktif tanpa menyembunyikan `cursor: pointer` native OS (patuh R-39).
   - **Magnetic Hover:** Tarikan halus mengikuti kursor pada Brand Pill dan CTA utama.
   - **Hover Kontekstual:** Geser mikro per huruf pada kata latar Hero, peredupan ikon saudara pada Watch-Dial Toolkit, dan rotasi `45deg` pada tombol panah 3D Folder.
4. **Tanpa Animasi Loop Abadi > 5 Detik (R-19 & R-39):** Seluruh rotasi cincin, pergeseran kartu proyek, pembukaan map sertifikat, dan peregangan huruf footer digerakkan oleh posisi scroll atau klik/hover pengguna.
5. **Kontras Warna WCAG AA (R-25):** Mempertahankan `--accent-text` (`#F05252` di Dark Mode, `#B91C1C` di Light Mode), `--on-accent: #FFFFFF`, dan `--border-control` (`>= 3:1`) di kedua tema.
6. **Layout Mobile Khusus (`< 1024px`, R-03):** Panggung sticky tinggi (`300vh+`) hanya aktif di desktop; pada layar tablet/mobile otomatis berganti ke interaksi ramah sentuh (grid tombol ikon di About, kartu sticky bertingkat di Projects, dan tab peran terhubung di Experience) dengan `0px` horizontal overflow hingga lebar `320px`.

---

## 3. Spesifikasi Fungsional per Komponen & Section

### 3.1 Global Chrome & Navigasi
- **Scroll Progress Bar (`2px`):** Garis tipis di puncak layar (`scaleX(0 -> 1)`) bergradasi dari `--text-main` ke `--accent`.
- **Difference Cursor:** Aktif khusus perangkat mouse (`(hover: hover) and (pointer: fine)`) saat `prefers-reduced-motion: no-preference`.
- **Floating 3-Island Header (`fixed top-0`):**
  1. **Kiri:** Kapsul glass `Fahmi Surya` dengan efek magnetik.
  2. **Tengah (Desktop `>= 1024px`):** Kapsul glass berisi 6 menu (`Home`, `About`, `Projects`, `Sertifikat`, `Experience`, `Contact`) dengan kapsul merah solid yang berpindah mulus (`layoutId="nav-active-pill"`) dan kapsul bayangan saat hover (`layoutId="nav-hover-pill"`).
  3. **Kanan:** `LangToggle` (`ID | EN`), `ThemeToggle` (`Dark | Light`), kapsul `Hubungi Saya` dengan titik hijau ketersediaan, serta tombol kapsul `Menu` pada `< 1024px`.

### 3.2 Hero Section (`#home`)
- **Potret Resolusi Tinggi:** `public/images/foto-fahmi.png` (`861 x 1184 px`, transparan 32-bit, `fetchPriority="high"`), tajam di layar Retina dengan *rim-light* crimson.
- **Slot-Machine Giant Wordmark:** Kata raksasa 9 huruf (`PORTFOLIO` <-> `DEVELOPER`, 4 huruf pertama crimson dan 5 huruf berikutnya kontras `--folio`) yang muncul dengan gulungan vertikal per huruf (`translateY(108% -> 0)`), dapat diklik untuk berganti kata, merespons hover per huruf, serta bergerak naik saat di-scroll keluar Hero.
- **Identitas & Compact macOS Widgets:** Sapaan `Caveat`, `<h1>` `FAHMI SURYA UTAMA.`, peran, bio 2 baris, CTA kapsul, serta 2 pill ringkas + 1 Mini-Dock 5 ikon teknologi di kanan bawah.

### 3.3 About & Skills (`#about`): Narrative WordScrub + SVG Watch-Dial Toolkit
- **Kiri (5 kolom):** `HeadingReveal`, kalimat pembuka dengan `WordScrub` (kata demi kata unblur & naik mengikuti scroll), bio, dan ringkasan 3 kelompok bidang.
- **Kanan (7 kolom):**
  - **Desktop:** Cincin SVG 72-tick yang berputar mengikuti scroll, dikelilingi 13 tombol ikon teknologi. Hover/fokus/klik pada ikon memperbesar ikon aktif, meredupkan ikon lain, dan menampilkan detail pemakaian tool di pusat cincin.
  - **Mobile/Tablet:** Grid tombol ikon 3-4 kolom (`min-h-16`) dengan panel kartu detail aktif di bawahnya.

### 3.4 Projects (`#projects`): Sticky Card Deck + Curved Picker + Mini UI Mockups
- **Mini UI Mockups (`ProjectMockup.tsx`):** Pratinjau antarmuka langsung di dalam jendela kartu (bingkai smartphone Flutter miring untuk proyek mobile, grafik area/bar SVG untuk proyek analisis data dan dasbor web).
- **Desktop:** Track `~372vh` dengan panggung `sticky h-svh`. Di kiri terdapat tumpukan kartu proyek yang berganti mulus mengikuti scroll; di kanan terdapat **Curved Parabolic Project Picker** dengan ikon status dinamis (nomor -> panah aktif -> centang selesai) dan klik-untuk-lompat. Tombol `Baca Detail Proyek` membuka `Modal` lengkap.
- **Mobile/Tablet:** Tumpukan kartu `sticky` bertingkat dengan pratinjau mockup dan akses modal detail.

### 3.5 Sertifikat (`#certificates`): Scroll Fan-Out 3D Folder + Filterable Archive
- **3D Editorial Folder (`CertificateFolder.tsx`):** Map folder interaktif di pembuka section; saat di-scroll ke tengah layar, 3 kartu sertifikat unggulan menyembul keluar membentuk kipas (`translate + rotate`). Klik kartu langsung membuka Lightbox; tombol bulat panah kanan bawah berputar `45deg` saat hover dan menggulir ke daftar lengkap.
- **Arsip Lengkap:** `FilterPills` (`Semua`, `Mobile`, `Data`, `Cloud`, `Web`), empty state kategori `Cloud` dengan tombol reset, pratinjau 3-state (`CertPreview`), dan Lightbox dengan navigasi tombol serta keyboard `ArrowLeft`/`ArrowRight`.

### 3.6 Experience (`#experience`): Dynamic SVG Bezier Node Graph
- **Desktop:** Track `~308vh` dengan panggung `sticky h-svh`. Lima kartu atribut di kiri (`Peran`, `Institusi`, `Periode`, `Fokus Kegiatan`, `Kategori & Status`) terhubung lewat **5 kurva cubic Bezier SVG dinamis** menuju node potret Fahmi di tengah, lalu keluar menuju kartu institusi di kanan, dilengkapi garis progres bawah, titik indikator peran, dan tombol `›` untuk berpindah pengalaman via klik/keyboard.
- **Mobile/Tablet:** Barisan tab pemilih peran di atas + node foto terhubung garis putus-putus ke 5 kartu atribut vertikal.

### 3.7 Contact (`#contact`) & Kinetic Footer
- **Contact:** Badge avatar ketersediaan, pengantar `WordScrub`, kartu salin email magnetik + `Toast`, dan formulir Formspree berlabel jelas dengan validasi ikon+teks serta fallback `mailto:`.
- **Kinetic Footer:** Tautan email, jam lokal live **`Padang, Indonesia · HH:MM WIB`**, navigasi cepat, serta tipografi raksasa **`FAHMI SURYA`** yang meregang vertikal per huruf (`scaleY` gelombang elastis) saat pengguna mencapai dasar halaman.

---

## 4. Kriteria Penerimaan & Verifikasi

1. `npx tsc -b --noEmit`, `npm run lint`, audit bebas em dash/buzzword + kontras 25 pasangan warna WCAG AA, dan `npm run build` lolos `0` error & `0` warning.
2. Pengujian click-through browser (`http://127.0.0.1:5173`) memverifikasi:
   - Potret Hero tajam (`naturalWidth = 861`, `naturalHeight = 1184`).
   - Brand Pill hanya menampilkan `Fahmi Surya` tanpa `F`.
   - Hero tampil lega dengan 2 pill ringkas + 1 Mini-Dock di kanan bawah, serta klik teks raksasa menggulirkan `PORTFOLIO` <-> `DEVELOPER`.
   - Seluruh interaksi scroll & klik di `About` (Watch-Dial), `Projects` (Sticky Deck + Picker + Modal), `Certificates` (3D Folder + Filter + Lightbox), `Experience` (Bezier Graph + tombol `›`), `Contact` (Validasi + Fallback + Copy Toast), dan `Footer` (Stretching `FAHMI SURYA` + jam WIB) berjalan dengan `0` console error.
   - Dark & Light Mode, toggle ID/EN, keyboard/Escape, serta `0px` horizontal overflow di `320x700` dan `375x812` terverifikasi penuh.
