# Dashboard Batik Banyumasan

- Dashboard: https://dashboard-batik-banyumasan.vercel.app
- Repositori: https://github.com/miarosianaa/dashboard-visualisasi-batik-banyumasan

## Judul dan tujuan

Judul: Dashboard Visualisasi Dataset Batik Banyumasan.

Dashboard ini bertujuan menampilkan ringkasan isi dataset Batik Banyumasan dalam bentuk grafik,
sehingga jumlah citra per motif, perbandingan citra asli dengan hasil augmentasi, serta ukuran
berkas dapat dilihat tanpa harus membuka folder dataset. Dashboard dibangun dengan HTML, CSS,
JavaScript, dan Chart.js tanpa framework maupun proses build, dan dibuat untuk memenuhi tugas mata
kuliah Visualisasi Data pada pertemuan 14.

## Sumber dan deskripsi dataset

Dataset yang digunakan adalah Batik Banyumasan v2 yang dipublikasikan di Mendeley Data dengan DOI
[10.17632/vsjrkhs9km.2](https://data.mendeley.com/datasets/vsjrkhs9km/2). Dataset berisi citra motif
batik khas Banyumas yang digunakan untuk penelitian klasifikasi motif dengan metode transfer
learning.

Dataset terdiri atas 11 motif, yaitu Angguran, Ayam Puger, Jahe Lumbon, Jahe Puger, Jahe Srimpang,
Lumbon, Madu Bronto, Pring Sedapur, Puger Galar, Puger Telu Bal, dan Wit Lumbon. Setiap motif
memiliki 52 citra asli, kemudian ditambah hasil augmentasi dari 8 teknik (ChannelShuffle,
ElasticTransform, FDA, Flip, RandomGridShuffle, RandomRotate90, Sharpen, dan Transpose) sehingga
berjumlah 468 berkas per motif. Total keseluruhan 5.148 citra berukuran 512 x 512 piksel dengan
ukuran berkas sekitar 1 GB.

Angka yang ditampilkan pada dashboard diperoleh dari pembacaan berkas citra, yaitu jumlah berkas
dan ukuran berkas pada setiap motif. Hasil pembacaan disimpan pada `js/data.js` agar halaman tidak
perlu memuat seluruh citra.

## Penjelasan visualisasi

1. Bar chart rata-rata ukuran berkas per motif. Menampilkan rata-rata ukuran berkas setiap
   motif dalam satuan KB. Nilai tertinggi pada Madu Bronto (232,1 KB) dan terendah pada Jahe
   Srimpang (172,7 KB). Grafik dapat diurutkan berdasarkan abjad atau nilai.
2. Pie chart komposisi dataset. Membandingkan jumlah citra asli dengan citra hasil augmentasi.
   Citra asli berjumlah 572 (11,1%) dan citra augmentasi 4.576 (88,9%).
3. Line chart sebaran ukuran berkas. Menunjukkan jumlah citra pada setiap rentang ukuran 50 KB,
   dengan garis terpisah untuk seluruh citra, citra asli, dan citra augmentasi. Puncaknya berada
   pada rentang 150 sampai 200 KB sebanyak 2.541 citra.
4. Doughnut chart jenis augmentasi. Menampilkan jumlah citra untuk setiap teknik augmentasi.
   Kedelapan teknik masing-masing menghasilkan 572 citra.
5. Horizontal bar chart total ukuran per motif. Menampilkan total ukuran berkas setiap motif
   dalam satuan MB. Ukuran terbesar pada Madu Bronto (106,1 MB) dan terkecil pada Jahe Srimpang
   (78,9 MB).
6. Grouped bar chart rentang ukuran berkas. Menampilkan ukuran berkas terkecil dan terbesar
   pada setiap motif untuk melihat variasi ukuran di dalam satu motif.

Selain keenam visualisasi tersebut, terdapat lima kartu ringkasan pada bagian atas halaman yang
memuat total citra, jumlah motif, jumlah citra asli, jumlah citra augmentasi, dan total ukuran
dataset. Di bagian bawah terdapat tabel ringkasan yang dapat diurutkan melalui judul kolom serta
disaring melalui kotak pencarian.

## Struktur berkas

```
index.html
css/style.css
js/data.js
js/app.js
screenshot/
README.md
```

`js/data.js` berisi data agregat per motif, sedangkan `js/app.js` menginisialisasi visualisasi,
kartu ringkasan, dan tabel.

## Menjalankan secara lokal

Chart.js dimuat dari CDN, sehingga `index.html` dapat langsung dibuka melalui peramban. Apabila
diperlukan server lokal:

```bash
python -m http.server 8000
```

Kemudian buka http://localhost:8000.

## Tautan deployment

Dashboard dideploy melalui Vercel dan dapat diakses pada https://dashboard-batik-banyumasan.vercel.app,
sedangkan source code tersimpan pada https://github.com/miarosianaa/dashboard-visualisasi-batik-banyumasan.
Proses deployment dilakukan dengan mengimpor repositori ke Vercel, memilih framework
preset Other, serta mengosongkan build command dan output directory. Deployment juga dapat
dilakukan melalui CLI:

```bash
npx vercel --prod
```

## Tangkapan layar

Tampilan desktop:

![Tampilan desktop](screenshot/dashboard-desktop.png)

Tampilan ponsel:

![Tampilan ponsel](screenshot/dashboard-mobile.png)
