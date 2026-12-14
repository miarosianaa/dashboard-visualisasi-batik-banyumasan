# Dashboard Visualisasi Data — Dataset Batik Banyumasan

Tugas **Visualisasi Data — Pertemuan 14** (tugas mandiri).
Dashboard berbasis web yang memvisualisasikan dataset citra **Batik Banyumasan** menggunakan
**HTML, CSS, JavaScript, dan Chart.js**. Tidak memakai framework/build tool apa pun, sehingga
dapat langsung di-deploy sebagai situs statis (Vercel).

## Demo

- **Dashboard (Vercel):** https://dashboard-batik-banyumasan.vercel.app
- **Repository:** https://github.com/mirosianaa/dashboard-visualisasi-batik-banyumasan

## Dataset

| Keterangan | Nilai |
|---|---|
| Nama dataset | Batik Banyumasan v2 |
| Sumber | [Mendeley Data — DOI: 10.17632/vsjrkhs9km.2](https://data.mendeley.com/datasets/vsjrkhs9km/2) |
| Jumlah motif | 11 motif batik Banyumasan |
| Citra asli | 572 citra (52 citra per motif) |
| Citra augmentasi | 4.576 citra (8 teknik augmentasi × 572 citra) |
| Total citra | 5.148 citra |
| Resolusi | 512 × 512 piksel |
| Total ukuran | 1.016,8 MB |

Motif: Angguran, Ayam Puger, Jahe Lumbon, Jahe Puger, Jahe Srimpang, Lumbon, Madu Bronto,
Pring Sedapur, Puger Galar, Puger Telu Bal, Wit Lumbon.

Seluruh angka pada dashboard **dihitung langsung dari berkas citra dataset** (jumlah berkas dan
ukuran berkas per motif), lalu disimpan sebagai `js/data.js` agar halaman tidak perlu memuat
gambarnya satu per satu.

## Jenis chart yang digunakan

| No | Chart | Library | Data yang ditampilkan |
|---|---|---|---|
| 1 | **Bar Chart** | Chart.js `bar` | Rata-rata ukuran berkas (KB) per motif, bisa diurutkan abjad/nilai |
| 2 | **Pie Chart** | Chart.js `pie` | Komposisi dataset: citra asli vs citra augmentasi |
| 3 | **Line Chart** | Chart.js `line` | Distribusi ukuran berkas: jumlah citra per rentang ukuran (KB) |
| 4 | **Doughnut Chart** | Chart.js `doughnut` | Jumlah citra per teknik augmentasi (8 teknik) |
| 5 | **Horizontal Bar Chart** | Chart.js `bar` (`indexAxis: y`) | Total ukuran dataset (MB) per motif |
| 6 | **Grouped Bar Chart** | Chart.js `bar` | Ukuran berkas terkecil & terbesar per motif |

Minimal tiga jenis chart yang diminta (bar, line, pie) sudah terpenuhi.

## Fitur

- 5 kartu ringkasan (total citra, jumlah motif, citra asli, citra augmentasi, total ukuran).
- Enam visualisasi Chart.js dengan tooltip interaktif dan legend yang bisa diklik.
- Tombol pengurutan pada bar chart (abjad ↔ nilai).
- Tabel ringkasan dataset: bisa diurutkan dengan klik judul kolom dan difilter lewat kotak pencarian.
- Tampilan responsif: grid 3 kolom di desktop, 2 kolom di tablet, 1 kolom di ponsel;
  label motif otomatis dipendekkan di layar sempit agar tidak bertumpuk.

## Struktur proyek

```
dashboard-batik-banyumasan/
├── index.html          # struktur halaman
├── css/
│   └── style.css       # tema, layout, dan media query responsif
├── js/
│   ├── data.js         # dataset hasil ekstraksi (agregat per motif)
│   └── app.js          # inisialisasi 6 chart, KPI, tabel (sort + cari)
├── screenshot/
│   ├── dashboard-desktop.png
│   └── dashboard-mobile.png
└── README.md
```

## Cara menjalankan secara lokal

Chart.js dimuat dari CDN, jadi cukup buka `index.html` di browser. Bila ingin memakai server lokal:

```bash
# Python 3
python -m http.server 8000

# atau Node.js
npx serve .
```

Lalu buka <http://localhost:8000>.

## Deploy ke Vercel

1. Buka [vercel.com](https://vercel.com), pilih **Add New → Project**, lalu import repository GitHub ini.
   (Untuk auto-deploy setiap `git push`, hubungkan akun Vercel ke GitHub lebih dulu.)
2. Framework preset: **Other** (situs statis), Build Command dan Output Directory dibiarkan kosong.
3. Klik **Deploy**. Vercel akan menyajikan `index.html` sebagai halaman utama.

Alternatif lewat CLI:

```bash
npm i -g vercel
vercel --prod
```

## Teknologi

- HTML5 semantik
- CSS3 (custom properties, CSS grid, media query)
- JavaScript (ES6, tanpa framework)
- [Chart.js 4.4.1](https://www.chartjs.org/) via jsDelivr CDN

## Tangkapan layar

**Desktop**

![Tampilan desktop](screenshot/dashboard-desktop.png)

**Ponsel (390 px)**

![Tampilan ponsel](screenshot/dashboard-mobile.png)

---

Dibuat oleh **Mia Rosiana Santoso (2311102204)** — S1 Teknik Informatika, Telkom University Kampus Purwokerto.
