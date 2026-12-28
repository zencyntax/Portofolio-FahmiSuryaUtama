# Design System & UI/UX Specification — Editorial Dark-Crimson Portfolio

Dokumen ini menjadi panduan visual, struktur tata letak, anatomi komponen antarmuka, dan spesifikasi animasi untuk website portofolio pribadi bergaya **Editorial Dark-Crimson Modern**.

---

## 1. Konsep & Arah Visual

* **Tema Utama:** *Editorial Bold Minimalist* (Dark-first dengan dukungan Light Mode).
* **Ciri Khas:** Tipografi display raksasa dua warna (**PORTFOLIO**) di *hero section* yang ditimpa oleh foto potret PNG transparan dengan efek *rim-light* merah crimson dan kedalaman *mouse parallax*.
* **Nuansa:** Modern, dinamis, kontras tinggi, dan tajam.
* **Tekstur Latar:** *Subtle Editorial Grid* (`46px × 46px`) yang dipadukan dengan *ambient crimson glow* lembut dan aksen dekoratif *crosshair* (`+`).

---

## 2. Palet Warna (Color Tokens)

### Dark Mode (Default)

| Token | Hex / Value | Penggunaan |
| :--- | :--- | :--- |
| `--bg-main` | `#0B0B0D` | Latar belakang utama (Obsidian) |
| `--bg-card` | `#141418` | Latar belakang modal & permukaan solid |
| `--glass-bg` | `rgba(20, 20, 24, 0.72)` | Kartu *glassmorphism* & navbar |
| `--glass-border` | `rgba(255, 255, 255, 0.10)` | Garis tepi halus komponen |
| `--text-main` | `#F4F4F6` | Teks utama & judul |
| `--text-muted` | `#A3A3A3` | Deskripsi & label sekunder |
| `--accent-crimson` | `#D92626` | Aksen utama, tombol CTA, kata `PORT`, badge |
| `--accent-crimson-dark` | `#991B1B` | Hover state & gradasi aksen |
| `--grid-line` | `rgba(255, 255, 255, 0.045)` | Garis grid latar belakang |

### Light Mode

| Token | Hex / Value | Penggunaan |
| :--- | :--- | :--- |
| `--bg-main` | `#F6F6F4` | Latar belakang utama (Light Paper) |
| `--glass-bg` | `rgba(255, 255, 255, 0.78)` | Kartu *glassmorphism* & navbar |
| `--glass-border` | `rgba(17, 17, 20, 0.09)` | Garis tepi komponen |
| `--text-main` | `#111114` | Teks utama & kata `FOLIO` |
| `--grid-line` | `rgba(17, 17, 20, 0.055)` | Garis grid latar belakang |

---

## 3. Tipografi

| Peran | Font Family | Weight | Skala Ukuran | Penggunaan |
| :--- | :--- | :--- | :--- | :--- |
| **Giant Display** | `Anton` | `400` (Uppercase) | `clamp(5rem, 20.5vw, 18.5rem)` | Teks latar raksasa **PORTFOLIO** |
| **Heading / Section** | `Anton` | `400` (Uppercase) | `2.25rem – 4.2rem` | Judul utama hero & judul tiap section |
| **Script Accent** | `Caveat` | `600 – 700` | `1.875rem – 2.25rem` | Teks sapaan aksen (*"Hello, I'm"*) |
| **Body & UI** | `Plus Jakarta Sans` | `400, 500, 600, 700, 800` | `0.75rem – 1rem` | Paragraf, tombol, kartu, navigasi |
| **Label / Meta** | `Monospace` | `600` (Tracking `0.2em`) | `0.6875rem – 0.75rem` | Penomoran section (`01 / ...`), label teknis |

---

## 4. Struktur Halaman & Tata Letak

### A. Sticky Navbar (`height: 64px`)

* **Permukaan:** *Glassmorphism* (`backdrop-filter: blur(14px)`) dengan garis batas bawah tipis (`1px solid var(--glass-border)`).
* **Kiri:** Monogram/logo tipografi bold dengan aksen warna crimson.
* **Tengah (Desktop):** Daftar navigasi horizontal berjarak rapat, dengan satu menu sorotan (*highlight*) berbentuk *pill* berbingkai crimson + *micro-badge*.
* **Kanan:** Tombol CTA sekunder berbentuk *pill* dengan ikon panah diagonal (`↗`), tombol toggle **Dark/Light Mode**, serta tombol menu *hamburger* khusus perangkat mobile.

---

### B. Hero Section — Spesifikasi Detail (`min-height: 100vh`)

Hero Section dirancang sebagai *focal point* utama dengan komposisi **3-Layer Editorial** di dalam kontainer `max-w-7xl` yang responsif:

#### 1. Layer 0 — Background & Giant Typography (`z-0`)
* **Ambient Glow:** Tiga *radial blur blob* berwarna crimson beropasitas rendah (`15%–20%`, `blur(110px–130px)`) di bagian atas tengah, kiri bawah, dan kanan tengah untuk menciptakan atmosfer sinematik.
* **Decorative Marks:** Aksen tanda silang/tambah (`+` dan `+ +`) berfont *monospace* di beberapa sudut layar dengan opasitas rendah.
* **Giant Text (`PORTFOLIO`):** Ditempatkan tepat di tengah vertikal (*center-aligned*), memenuhi lebar layar secara horizontal (`white-space: nowrap`, `line-height: 0.84`).
  * Kata **`PORT`** menggunakan warna solid **Crimson (`#D92626`)** dengan opasitas `90%`.
  * Kata **`FOLIO`** menggunakan warna kontras tinggi (**Putih `#F4F4F6`** pada Dark Mode, **Hitam `#111114`** pada Light Mode).

#### 2. Layer 1 — Center Transparent Portrait (`z-10` / tengah)
* **Posisi:** Foto potret PNG transparan (*cutout*) diletakkan di tengah-bawah panggung hero, menimpa tepat di area pertemuan huruf **`T`** dan **`F`** sehingga menciptakan ilusi kedalaman editorial.
* **Efek Pencahayaan (*Rim-Light*):** Menggunakan kombinasi dua lapis `drop-shadow`:
  * Lapisan 1: pendaran merah crimson (`0 0 28px rgba(217, 38, 38, 0.28)`) agar subjek menyatu dengan latar merah-hitam.
  * Lapisan 2: bayangan gelap lembut di bagian bawah (`0 22px 34px rgba(0, 0, 0, 0.72)`) untuk memisahkan subjek dari teks latar.
* **Proporsi:** Tinggi foto dibatasi proporsional (`max-height: 500px` di desktop) dengan `object-fit: contain` agar tidak terpotong.

#### 3. Layer 2 — Foreground 12-Column Editorial Grid (`z-20`)
Di atas teks raksasa dan sejajar dengan foto potret, elemen informasi dibagi menjadi **3 kolom asimetris**:
* **Kolom Kiri (`lg:col-span-4`) — Identitas & Aksi:**
  * *Micro-label* monospace di paling atas sebagai penanda section.
  * Sapaan pendek berfont *script* (`Caveat`) berwarna crimson tepat di atas nama utama.
  * Nama utama berukuran sangat besar (`Anton`, uppercase, *tight leading* `0.94`) dengan titik akhir berwarna crimson.
  * Subjudul peran (*tagline*) uppercase berwarna crimson dengan *letter-spacing* lebar (`0.14em`).
  * Paragraf perkenalan singkat maksimal 2–3 baris (`max-w-sm`) dengan warna teks sekunder agar tidak mendominasi visual.
  * **Kelompok Tombol CTA:**
    * Tombol Primer: latar solid crimson (`#D92626`), teks putih, sudut membulat (`rounded-xl`), *shadow* crimson halus, dan efek naik saat *hover*.
    * Tombol Sekunder: latar *glassmorphism* dengan border tipis yang berubah menjadi crimson saat *hover*.
    * Tautan tersier (unduh dokumen/CV) bergaya minimalis dengan ikon kecil di bawah tombol utama.
* **Kolom Tengah (`lg:col-span-5`) — Ruang Potret:**
  * Berfungsi sebagai area panggung bagi foto potret PNG agar memiliki ruang bernapas yang lega tanpa tertutupi teks informasi.
* **Kolom Kanan (`lg:col-span-3`) — 3 Kartu Ringkas (*Summary Stack*):**
  * Tiga kartu *glassmorphism* tersusun vertikal dengan jarak seragam (`space-y-3.5`).
  * Setiap kartu memiliki anatomi identik: baris atas berisi penomoran monospace crimson (`01 / ...`, `02 / ...`, `03 / ...`) + ikon kecil di kanan, diikuti judul tebal (`font-bold`) dan satu baris keterangan singkat berwarna *muted*.
  * Seluruh kartu bersifat interaktif (*clickable anchor*) dengan efek *hover* border crimson dan sedikit terangkat (`-translate-y-0.5`).

#### 4. Hero Bottom Bar
* Garis pemisah tipis di bagian paling bawah layar hero (`border-t`) yang membagi tiga area horizontal:
  * **Kiri:** Indikator status aktif (*dot* hijau beranimasi *pulse*) + teks lokasi/ketersediaan.
  * **Tengah:** Petunjuk *scroll* minimalis dengan ikon panah bawah (`↓`).
  * **Kanan:** Tautan teks singkat menuju media sosial (uppercase, *tracking* lebar).

---

### C. Section About & Skills

* **Tata Letak:** Grid 12 kolom yang dipisahkan garis tipis di bagian atas.
  * **Sisi Kiri (5 kolom):** Blok narasi teks dengan hierarki *micro-label* monospace crimson → judul display 2 baris → paragraf ringkas.
  * **Sisi Kanan (7 kolom):** Grid 3 kolom berisi kartu *glassmorphism* berukuran seragam.
* **Anatomi Kartu:** Kotak ikon beraksen latar crimson transparan (`bg-crimson/15`), judul kategori, dan kumpulan *tag/pill* kecil berbingkai halus.

---

### D. Section Projects

* **Header Section:** Tata letak *flex* antara judul di sisi kiri dan keterangan instruksi singkat di sisi kanan.
* **Tata Letak Grid:** 4 kolom (Desktop), 2 kolom (Tablet), 1 kolom (Mobile) dengan jarak seragam.
* **Anatomi Kartu:** Permukaan *glassmorphism* dengan sudut `rounded-2xl`, berisi kotak ikon + *badge* kategori di baris atas, judul + deskripsi singkat di tengah, serta baris *tag* di bagian bawah yang dipisahkan garis tipis.
* **Interaksi:** *Hover* mengangkat kartu (`-translate-y-1.5`) dengan sorotan border crimson; klik kartu membuka **Detail Modal** berlatar *backdrop blur*.

---

### E. Section Sertifikat

* **Header & Kontrol:** Judul section sejajar dengan tombol aksi primer di kanan, diikuti baris **Filter Pill** horizontal di bawahnya (status aktif menggunakan latar solid crimson, status non-aktif menggunakan *glassmorphism*).
* **Tata Letak Grid:** 3 kolom (Desktop), 2 kolom (Tablet), 1 kolom (Mobile).
* **Anatomi Kartu:** Terbagi dua bagian—area *thumbnail/preview* di atas (rasio lanskap dengan bingkai halus) dan area informasi di bawah (label kategori, tahun, judul, penerbit, serta tombol aksi *Preview*).
* **Interaksi:** Klik kartu membuka **Preview Modal** berukuran besar agar dokumen sertifikat terlihat jelas.

---

### F. Section Experience

* **Tata Letak:** Grid 2 kolom sejajar pada layar desktop (1 kolom pada mobile).
* **Anatomi Kartu:** Kartu *glassmorphism* dengan aksen garis vertikal tebal di sisi kiri (`border-left: 4px solid #D92626`), baris meta periode + ikon di atas, judul utama, subjudul, dan deskripsi singkat.

---

### G. Section Contact & Footer

* **Tata Letak Contact:** Grid 12 kolom asimetris:
  * **Kiri (5 kolom):** Judul ajakan + tumpukan tombol tautan cepat (*quick-link cards*) bergaya *glassmorphism* dengan ikon di kiri dan panah diagonal (`↗`) di kanan.
  * **Kanan (7 kolom):** Kontainer *glassmorphism* berisi formulir input (latar transparan tipis, *focus border* crimson) dan tombol kirim solid crimson + notifikasi *toast* mengambang di pojok kanan bawah.
* **Footer:** Baris minimalis satu tingkat dengan garis pemisah atas, berisi informasi hak cipta di kiri dan tautan navigasi cepat di kanan.

---

## 5. Spesifikasi Animasi & Interaksi (Framer Motion / GSAP)

| Elemen | Jenis Animasi | Detail Teknis |
| :--- | :--- | :--- |
| **Hero Entrance** | *Staggered Fade-Up* | Elemen kolom kiri muncul berurutan (`stagger: 0.08s`), teks `PORTFOLIO` *scale-in* halus (`0.95 → 1`), foto PNG *slide-up* (`y: 40 → 0`). |
| **Hero Parallax** | *Mouse Move Tracking* | Teks `PORTFOLIO` bergerak berlawanan arah kursor (`-22px, -12px`), sedangkan foto PNG bergerak searah kursor (`+16px, +8px`) untuk efek 3D. |
| **Section Reveal** | *Scroll Trigger* | Setiap section muncul dengan transisi `opacity: 0 → 1` dan `translateY: 28px → 0` saat ~12% elemen masuk *viewport*. |
| **Cards Hover** | *Micro-interaction* | Kartu terangkat `-6px`, warna border berubah ke `crimson/70`, durasi `300ms ease`. |
| **Modal & Filter** | *AnimatePresence* | Transisi *backdrop blur* + *scale* (`0.95 → 1`) saat membuka modal atau memfilter daftar kartu. |

---

## 6. Panduan Aset & Responsivitas

* **Foto PNG Hero:** Wajib menggunakan gambar berlatar transparan (*cutout*) resolusi tinggi (minimal tinggi `800px`) agar tepi subjek tetap tajam saat diberi efek *rim-light* crimson.
* **Breakpoints:**
  * **Mobile (`< 640px`):** Urutan Hero berubah menjadi *Foto PNG di atas → Identitas & CTA → 3 Kartu Ringkas*; ukuran teks `PORTFOLIO` mengecil proporsional (`5rem`).
  * **Tablet (`640px – 1024px`):** Grid 2 kolom untuk seluruh koleksi kartu.
  * **Desktop (`≥ 1024px`):** Tata letak penuh 12 kolom dengan batas lebar kontainer `1280px` (`max-w-7xl`).