# Dashboard Batik Banyumasan

Dashboard ini dibuat untuk memenuhi tugas mata kuliah Visualisasi Data pada pertemuan 14.
Halaman menampilkan isi dataset batik Banyumasan yang digunakan pada penelitian skripsi penulis.
Dashboard dibangun dengan HTML, CSS, JavaScript, dan Chart.js tanpa framework maupun proses build,
sehingga dapat dijalankan sebagai situs statis.

- Dashboard: https://dashboard-batik-banyumasan.vercel.app
- Repositori: https://github.com/miarosianaa/dashboard-visualisasi-batik-banyumasan

## Dataset

Dataset yang digunakan adalah Batik Banyumasan v2 yang dipublikasikan di Mendeley Data dengan DOI
[10.17632/vsjrkhs9km.2](https://data.mendeley.com/datasets/vsjrkhs9km/2). Dataset terdiri atas 11
motif. Setiap motif memiliki 52 citra asli, kemudian ditambah hasil augmentasi dari 8 teknik
sehingga berjumlah 468 berkas per motif. Total keseluruhan 5.148 citra berukuran 512 x 512 piksel
dengan ukuran berkas sekitar 1 GB.

Motif yang tercakup: Angguran, Ayam Puger, Jahe Lumbon, Jahe Puger, Jahe Srimpang, Lumbon,
Madu Bronto, Pring Sedapur, Puger Galar, Puger Telu Bal, dan Wit Lumbon.

Angka yang ditampilkan pada dashboard diperoleh dari pembacaan berkas citra, yaitu jumlah berkas
dan ukuran berkas pada setiap motif. Hasil pembacaan disimpan pada `js/data.js` agar halaman tidak
perlu memuat seluruh citra.

## Visualisasi

Dashboard memuat enam visualisasi:

1. Bar chart rata-rata ukuran berkas per motif, dengan pilihan pengurutan berdasarkan abjad atau
   nilai.
2. Pie chart perbandingan jumlah citra asli dan citra hasil augmentasi.
3. Line chart sebaran ukuran berkas, yaitu jumlah citra pada setiap rentang ukuran.
4. Doughnut chart jumlah citra pada setiap teknik augmentasi.
5. Horizontal bar chart total ukuran berkas setiap motif dalam satuan MB.
6. Bar chart berdampingan yang menampilkan ukuran berkas terkecil dan terbesar setiap motif.

Selain visualisasi tersebut, terdapat lima kartu ringkasan pada bagian atas halaman dan tabel yang
dapat diurutkan melalui judul kolom serta disaring melalui kotak pencarian.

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

## Deployment

Dashboard telah dideploy melalui Vercel dan dapat diakses pada tautan di bagian awal. Langkah
deployment dilakukan dengan mengimpor repositori ini ke Vercel, memilih framework preset Other,
serta mengosongkan build command dan output directory. Deployment juga dapat dilakukan melalui CLI:

```bash
npx vercel --prod
```

## Tangkapan layar

Tampilan desktop:

![Tampilan desktop](screenshot/dashboard-desktop.png)

Tampilan ponsel:

![Tampilan ponsel](screenshot/dashboard-mobile.png)

Mia Rosiana Santoso, 2311102204
