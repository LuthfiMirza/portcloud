# 🚀 PortCloud — Easy to Build, Ready to Shine!

Aplikasi web modern **mobile-first** untuk manajemen pengalaman karier, pembuatan **Portofolio Profesional** & **CV ATS Friendly** (dengan fitur download PDF asli), video pembelajaran Tips & Trick, serta alur langganan Pro.

Didesain **100% presisi (pixel-accurate)** berdasarkan 26 layar mockup resmi di `PortCloud - Mockup (Betul)`.

🔗 **GitHub Repository:** [https://github.com/LuthfiMirza/portcloud](https://github.com/LuthfiMirza/portcloud)

---

## 📱 Pemetaan 26 Layar Mockup

| No | Layar Mockup | Rute Web App | Fitur & Deskripsi |
| :-: | :--- | :--- | :--- |
| 1 | `Log in Page.png` | `/login` | Login form, password toggle, ilustrasi karakter puzzle, Google auth. |
| 2 | `Sign in Page.png` | `/register` | Registrasi akun baru (6 field + checkbox S&K). |
| 3 | `3.png` | `/forgot-password` | Form lupa kata sandi + kirim instruksi email. |
| 4 | `4.png` | `/verify-otp` | 6 input digit OTP auto-focus + timer mundur `04:59` live. |
| 5 | `5.png` | `/` (Beranda) | Hero card *"Hai Najwa!"*, counter statistik dinamis, list pengalaman & portofolio terbaru. |
| 6 | `6.png` | `/pro` | Penjelasan fitur Pro, ilustrasi Mahkota 3D, pilihan 5 paket harga (1 Hari - Lifetime). |
| 7 | `7.png` | `/pro/payment` | Ringkasan pesanan + 5 pilihan metode pembayaran (QRIS, GoPay, DANA, ShopeePay, VA). |
| 8 | `8.png` | `/pro/payment/process` | Scan QR Code QRIS + hitung mundur kedaluwarsa + panduan langkah pembayaran. |
| 9 | `9.png` | `/pro/payment/success` | Mahkota Ungu 3D, konfeti perayaan, detail struk transaksi, aktivasi status Pro. |
| 10 | `10.png` | `/profil` | Kartu profil Najwa, progress bar 100%, data lengkap, chip keahlian + modal edit profil & toggle demo Free/Pro. |
| 11 | `11.png` | `/pengalaman` | Arsip Pengalaman + search bar, filter chip kategori, sorting, kartu pengalaman, modal detail. |
| 12 | `12.png` | `/pengalaman/tambah` | Form tambah pengalaman + counter deskripsi 0/300 + unggah bukti (PDF/JPG/PNG). |
| 13 | `13.png` | `/portofolio` | Katalog portofolio, filter kategori, tombol FAB `+` Buat Portofolio. |
| 14 | `14.png` | `/portofolio/buat` (Step 1) | Stepper wizard: Pilih Tujuan (Pekerjaan, Magang, Volunteer, Beasiswa). |
| 15 | `15.png` | `/portofolio/buat` (Step 2) | Stepper wizard: Multi-select checklist pengalaman tersimpan. |
| 16 | `16.png` | `/portofolio/buat` (Step 3) | Stepper wizard: Pilih template desain (Minimalis, Simple, Soft-Pink). |
| 17 | `17.png` | `/portofolio/buat` (Step 4) | Preview interaktif 5 halaman slide (Cover, About, Marcom, HRGA, Contact) + kartu rincian. |
| 18 | `18.png` | `/portofolio/download` | Ilustrasi Cloud PDF 3D, **Download PDF asli** multi-halaman + fitur bagikan link. |
| 19 | `19.png` | `/cv-ats` (Free State) | Paywall blur overlay dengan dialog upgrade ke Pro. |
| 20 | `20.png` | `/cv-ats` (Pro State) | Dashboard CV ATS, banner Pro, template rekomendasi, riwayat CV ATS. |
| 21 | `21.png` | `/cv-ats/buat` (Step 1) | Wizard CV ATS: Pilih Tujuan. |
| 22 | `22.png` | `/cv-ats/buat` (Step 2) | Wizard CV ATS: Pilih Pengalaman. |
| 23 | `23.png` | `/cv-ats/preview` | Tampilan standar CV ATS dokumen lengkap + **Download PDF asli** + bagikan. |
| 24 | `24.png` | `/tips` (Free State) | Paywall blur overlay dengan dialog upgrade ke Pro. |
| 25 | `25.png` | `/tips` (Pro State) | Katalog Video Tips & Trick dunia kerja + search & filter kategori. |
| 26 | `26.png` | `/tips/[id]` | Pemutar video interaktif dengan seekbar, info materi, thumbs-up 3D, dan form rating review bintang 1–5. |

---

## 🛠️ Tech Stack

- **Framework:** [Next.js 15 (App Router)](https://nextjs.org/) + React 19 + TypeScript
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **PDF Export:** [jsPDF](https://github.com/parallax/jsPDF)
- **Effects:** [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti)
- **State Management:** React Context + `localStorage` persistence

---

## ⚡ Cara Menjalankan di Lokal (Development)

1. Pastikan sudah menginstall **Node.js** (v18+ / v20+ / v24+).
2. Clone repository & install dependencies:
   ```bash
   git clone https://github.com/LuthfiMirza/portcloud.git
   cd portcloud
   npm install
   ```
3. Jalankan server lokal:
   ```bash
   npm run dev
   ```
4. Buka di browser: [http://localhost:3000](http://localhost:3000).

---

## 🌐 Cara Deploy Live ke Vercel (Gratis & 1-Klik)

Repositori ini sudah dioptimalkan untuk zero-config deployment di Vercel:

1. Buka [vercel.com](https://vercel.com) dan login menggunakan akun **GitHub** kamu (`LuthfiMirza`).
2. Klik tombol **"Add New..."** → pilih **"Project"**.
3. Di daftar repositori GitHub, cari dan klik tombol **"Import"** pada `LuthfiMirza/portcloud`.
4. Pada halaman konfigurasi:
   - **Framework Preset:** Next.js (otomatis terdeteksi)
   - **Root Directory:** `./`
   - Tidak perlu mengubah build command atau environment variables apapun.
5. Klik **"Deploy"**.
6. Dalam ±1 menit, aplikasi PortCloud kamu sudah live dan mendapatkan URL publik aktif (misal `https://portcloud.vercel.app`)!
