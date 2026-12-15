# 🎮 MLBB Draft Pick Overlay (No-API / Offline Ready)

Aplikasi web simulasi **Draft Pick Mobile Legends: Bang Bang (MLBB)** yang ringan, cepat, dan berjalan sepenuhnya secara lokal tanpa bergantung pada API eksternal. Dirancang khusus untuk kebutuhan *live streaming* melalui **OBS Studio** pada acara turnamen e-sport sekolah (*classmeeting*) maupun kompetisi komunitas lainnya.

---

## ✨ Fitur Utama

* **100% Tanpa API (Offline Ready):** Menggunakan database lokal berbasis array objek di JavaScript Vanilla, sehingga bebas dari masalah *rate-limit*, gangguan koneksi server eksternal, atau keterlambatan pemuatan data.
* **Database Lengkap Season 42:** Mencakup **133 Hero** terbaru hingga Season 42 dengan ejaan yang sudah dirapikan.
* **Sistem Pick & Ban (20 Slot):**
  * **10 Slot Pick:** Masing-masing 5 slot untuk *First Side* (Slot 1–5) dan *Second Side* (Slot 11–15).
  * **10 Slot Ban:** Masing-masing 5 slot *ban* untuk kedua tim (Slot 6–10 dan Slot 16–20) dengan indikator visual khusus (`.is-banned`).
  * **Filter Pencarian & Anti-Duplikat:** Pencarian hero *real-time* melalui *dropdown* dengan opsi untuk menyembunyikan hero yang sudah dipilih/di-*ban* di slot lain.
  * **Animasi Transisi:** Efek animasi halus (`fly-in` dan `fly-out`) saat memilih atau mengganti hero.
* **Manajemen Pertandingan & Tim:**
  * Kustomisasi nama turnamen secara *real-time*.
  * Pengaturan nama tim, nama kelas/asal tim, serta 10 *nickname* pemain.
  * **Win Indicator (BO1 / BO3):** Fitur *checkbox* untuk menampilkan/menyembunyikan ikon kemenangan pada masing-masing sisi.
  * **Quick Switch & Reset:** Tombol cepat untuk menukar posisi sisi (*First Side* $\leftrightarrow$ *Second Side*) beserta seluruh data pemain/skor, serta tombol *reset* terpisah untuk hero, *nickname*, dan informasi tim.
* **Auto-Save (`localStorage`):** Menyimpan otomatis nama turnamen, nama tim, kelas, *nickname* pemain, dan status kemenangan ke penyimpanan browser (`mlbb_classmeeting_draft_v2`) agar data tidak hilang saat halaman di-*refresh*.

---

## 🛠️ Teknologi yang Digunakan

* **HTML5** — Struktur semantik antarmuka *overlay* dan panel kontrol.
* **Tailwind CSS** — Styling tata letak yang responsif dan modern.
* **Vanilla JavaScript (ES6+)** — Logika pemilihan hero, manipulasi DOM, animasi, serta manajemen penyimpanan lokal (`localStorage`).

---

## 📁 Struktur Direktori Proyek

Pastikan struktur folder aset gambar hero sesuai dengan path yang didefinisikan pada variabel `heroes` di dalam file JavaScript:

```text
mlbb-draft-pick/
├── index.html               # Halaman utama & antarmuka draft pick
├── script.js                # Logika draft pick & database 133 hero
├── style.css                # Animasi kustom (fly-in, fly-out, is-banned)
├── README.md                # Dokumentasi proyek
└── Assets/
    └── HeroPick/            # Folder aset gambar hero (format .png)
        ├── aamon.png
        ├── akai.png
        ├── ...
        └── zilong.png
```

---

## 🚀 Cara Penggunaan

### 1. Menjalankan Secara Lokal

1. *Clone* atau unduh seluruh file proyek ke komputer Anda.
2. Pastikan seluruh aset gambar hero berada di dalam folder `Assets/HeroPick/` sesuai nama file pada array `heroes`.
3. Buka file `index.html` langsung menggunakan browser modern (Google Chrome, Microsoft Edge, atau Firefox), atau jalankan menggunakan ekstensi **Live Server** di VS Code.

### 2. Integrasi dengan OBS Studio

1. Buka **OBS Studio**, lalu tambahkan *Source* baru pada *Scene* Anda dengan memilih **Browser** (atau **Window Capture** jika ingin menampilkan panel kontrol di layar terpisah).
2. Jika menggunakan **Browser Source**:
   * Centang opsi **Local file** dan arahkan ke file `index.html` (atau masukkan URL *localhost* jika menggunakan Live Server).
   * Atur resolusi layar sesuai kebutuhan *canvas* streaming Anda (misalnya `1920 x 1080`).
3. Klik kanan pada *Browser Source* $\rightarrow$ pilih **Interact** untuk mulai mengoperasikan kontrol *draft pick*, mengisi nama tim, *nickname*, dan memilih hero selama siaran berlangsung.

---

## 👨‍💻 Tim Pengembang

Proyek ini dikembangkan dan didukung oleh:

* **Vincent Genesius** — *Lead Developer*
* **Quinlen Medelline** — *Project Support & Contributor*
* **Ethan Jonathan** — *Project Support & Contributor*

---

## 📝 Lisensi & Catatan

Proyek ini dibuat untuk keperluan edukasi, hiburan, dan dukungan teknis acara turnamen e-sport. Seluruh nama dan aset karakter *Mobile Legends: Bang Bang* adalah hak cipta milik **Moonton**.