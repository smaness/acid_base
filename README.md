# 🧪 Lab Maya Praktikum Asam Basa

Aplikasi web laboratorium maya interaktif untuk praktikum kimia **Asam Basa** tingkat SMP/SMA. Dibuat menggunakan **HTML, CSS, dan JavaScript murni** (tanpa framework/build step) sehingga sangat ringan dan langsung siap ditampilkan di **GitHub Pages**.

## ✨ Fitur Utama

1. **Uji Indikator & pH (Identifikasi Larutan)**
   - 11 larutan uji (HCl 0,1 M, Air Jeruk Nipis, Asam Cuka, Air Soda, Air Hujan, Aquades, Larutan Garam NaCl, Soda Kue, Air Sabun, Amonia 0,1 M, dan NaOH 0,1 M).
   - **Tantangan Larutan Misteri (Sampel X)** untuk melatih siswa mengidentifikasi sifat larutan.
   - **Kertas Lakmus Merah & Biru** dengan animasi celup dan perubahan warna.
   - **Indikator Cair (Pipet Tetes)**: Fenolftalein (PP), Metil Merah (MM), Bromtimol Biru (BTB), dan indikator alami **Ekstrak Kubis Ungu**.
   - **pH Meter Digital** lengkap dengan skala pH 0–14, konsentrasi `[H⁺]`, `[OH⁻]`, dan `pOH`.

2. **Simulasi Titrasi Asam–Basa**
   - Pilihan analit **HCl (Asam Kuat)** atau **CH₃COOH (Asam Lemah)** 25,0 mL dititrasi dengan **NaOH 0,10 M**.
   - Visualisasi buret, keran, tetesan titran, dan perubahan warna labu Erlenmeyer secara real-time.
   - **Kurva Titrasi Real-Time** (`pH` vs `Volume NaOH`) dengan pita trayek indikator.
   - Latihan menghitung molaritas analit (`Mₐ × Vₐ = Mᵦ × Vᵦ`) dengan pengecekan jawaban otomatis.

3. **Data Pengamatan & Laporan**
   - Tabel pengamatan tersimpan otomatis di browser (`localStorage`).
   - Ekspor data ke **CSV** atau **Cetak Laporan Praktikum** langsung dari browser.

4. **Ringkasan Materi & Kuis Evaluasi**
   - Rangkuman teori asam basa, skala pH, dan trayek warna indikator.
   - 5 soal evaluasi interaktif dengan skor dan pembahasan langsung.

---

## 🚀 Cara Menampilkan di GitHub Pages

### Cara 1: Upload Langsung lewat Website GitHub (Paling Mudah)
1. Login ke akun GitHub Anda, lalu klik **New repository**.
2. Beri nama repository, misalnya `lab-maya-asam-basa`, pilih **Public**, lalu klik **Create repository**.
3. Klik **uploading an existing file**, lalu seret/pilih semua file proyek ini (`index.html`, `style.css`, `app.js`, `README.md`) dan klik **Commit changes**.
4. Buka tab **Settings** → menu **Pages** di sebelah kiri.
5. Pada bagian **Build and deployment** → **Source**, pilih **Deploy from a branch**.
6. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
7. Tunggu 1–2 menit, lalu buka alamat web Anda di:
   `https://<username-github-anda>.github.io/lab-maya-asam-basa/`

### Cara 2: Menggunakan Git CLI
```bash
git init
git add .
git commit -m "Inisialisasi Lab Maya Praktikum Asam Basa"
git branch -M main
git remote add origin https://github.com/<username-anda>/lab-maya-asam-basa.git
git push -u origin main
```
Setelah itu, aktifkan **GitHub Pages** di **Settings → Pages → Branch: `main` / `(root)`**.

---

## 📁 Struktur File

```text
lab-maya-asam-basa/
├── index.html   # Struktur halaman & tampilan alat lab SVG
├── style.css    # Desain UI, responsif & animasi praktikum
├── app.js       # Engine simulasi kimia, kurva titrasi, tabel & kuis
└── README.md    # Dokumentasi & panduan deploy GitHub Pages
```
