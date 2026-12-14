# Dashboard Batik Banyumasan

Tugas Visualisasi Data pertemuan 14. Isinya dashboard web buat nampilin isi dataset batik
Banyumasan yang saya pakai di skripsi. Dibuat pakai HTML, CSS, JavaScript, dan Chart.js, tanpa
framework, jadi bisa langsung diupload sebagai situs statis.

- Dashboard: https://dashboard-batik-banyumasan.vercel.app
- Repository: https://github.com/miarosianaa/dashboard-visualisasi-batik-banyumasan

## Dataset

Datasetnya dataset publik Batik Banyumasan v2 dari Mendeley Data
(DOI: [10.17632/vsjrkhs9km.2](https://data.mendeley.com/datasets/vsjrkhs9km/2)).
Isinya 11 motif, tiap motif 52 foto asli, terus ditambah hasil augmentasi 8 teknik jadi 468 file
per motif. Total 5.148 citra, semuanya 512 x 512 piksel, kurang lebih 1 GB.

Motifnya: Angguran, Ayam Puger, Jahe Lumbon, Jahe Puger, Jahe Srimpang, Lumbon, Madu Bronto,
Pring Sedapur, Puger Galar, Puger Telu Bal, Wit Lumbon.

Angka yang tampil di dashboard saya hitung sendiri dari file citranya, yaitu jumlah file dan ukuran
file per motif. Hasilnya saya simpan di `js/data.js` supaya halaman nggak perlu memuat gambarnya
satu per satu.

## Chart yang dibuat

1. Bar chart: rata-rata ukuran file per motif. Bisa diurutkan abjad atau nilai.
2. Pie chart: jumlah citra asli dibanding hasil augmentasi.
3. Line chart: sebaran ukuran file, berapa citra di tiap rentang ukuran.
4. Doughnut chart: jumlah citra per teknik augmentasi.
5. Horizontal bar chart: total ukuran tiap motif dalam MB.
6. Bar chart berdampingan: ukuran file terkecil dan terbesar tiap motif.

Selain chart, ada 5 kartu ringkasan di bagian atas dan tabel yang bisa diurutkan lewat judul kolom
serta dicari lewat kotak pencarian.

## Struktur file

```
index.html
css/style.css
js/data.js
js/app.js
screenshot/
README.md
```

`data.js` isinya data agregat per motif, `app.js` yang bikin chart, kartu ringkasan, dan tabelnya.

## Cara buka

Chart.js diambil dari CDN, jadi `index.html` bisa langsung dibuka di browser. Kalau mau lewat server
lokal:

```bash
python -m http.server 8000
```

Terus buka http://localhost:8000.

## Deploy

Sudah saya deploy ke Vercel, linknya ada di atas. Langkahnya import repo ini ke Vercel, framework
preset pilih Other, build command dan output directory dikosongkan. Kalau lewat CLI:

```bash
npx vercel --prod
```

## Screenshot

Desktop:

![Tampilan desktop](screenshot/dashboard-desktop.png)

HP:

![Tampilan di HP](screenshot/dashboard-mobile.png)

Mia Rosiana Santoso, 2311102204
