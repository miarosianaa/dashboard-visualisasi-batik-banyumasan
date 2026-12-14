// Data hasil ekstraksi langsung dari dataset Batik Banyumasan (5.148 berkas citra)
const DATASET = {
  "meta": {
    "judul": "Dashboard Visualisasi Dataset Batik Banyumasan",
    "sumber": "Mendeley Data — Batik Banyumasan v2 (DOI: 10.17632/vsjrkhs9km.2)",
    "total_citra": 5148,
    "motif": 11,
    "total_asli": 572,
    "total_aug": 4576,
    "total_mb": 1016.8,
    "dimensi": "512 x 512 piksel",
    "jenis_augmentasi": 8
  },
  "motifs": [
    {
      "motif": "Angguran",
      "total": 468,
      "asli": 52,
      "mean_kb": 199.2,
      "min_kb": 148.3,
      "max_kb": 295.5,
      "total_mb": 91.0
    },
    {
      "motif": "Ayam Puger",
      "total": 468,
      "asli": 52,
      "mean_kb": 196.3,
      "min_kb": 145.9,
      "max_kb": 280.2,
      "total_mb": 89.7
    },
    {
      "motif": "Jahe Lumbon",
      "total": 468,
      "asli": 52,
      "mean_kb": 198.7,
      "min_kb": 134.6,
      "max_kb": 304.7,
      "total_mb": 90.8
    },
    {
      "motif": "Jahe Puger",
      "total": 468,
      "asli": 52,
      "mean_kb": 208.8,
      "min_kb": 136.3,
      "max_kb": 295.4,
      "total_mb": 95.4
    },
    {
      "motif": "Jahe Srimpang",
      "total": 468,
      "asli": 52,
      "mean_kb": 172.7,
      "min_kb": 100.9,
      "max_kb": 287.3,
      "total_mb": 78.9
    },
    {
      "motif": "Lumbon",
      "total": 468,
      "asli": 52,
      "mean_kb": 215.0,
      "min_kb": 159.0,
      "max_kb": 303.7,
      "total_mb": 98.3
    },
    {
      "motif": "Madu Bronto",
      "total": 468,
      "asli": 52,
      "mean_kb": 232.1,
      "min_kb": 164.3,
      "max_kb": 327.3,
      "total_mb": 106.1
    },
    {
      "motif": "Pring Sedapur",
      "total": 468,
      "asli": 52,
      "mean_kb": 182.9,
      "min_kb": 93.3,
      "max_kb": 279.3,
      "total_mb": 83.6
    },
    {
      "motif": "Puger Galar",
      "total": 468,
      "asli": 52,
      "mean_kb": 191.5,
      "min_kb": 134.5,
      "max_kb": 286.6,
      "total_mb": 87.5
    },
    {
      "motif": "Puger Telu Bal",
      "total": 468,
      "asli": 52,
      "mean_kb": 205.6,
      "min_kb": 146.0,
      "max_kb": 295.4,
      "total_mb": 94.0
    },
    {
      "motif": "Wit Lumbon",
      "total": 468,
      "asli": 52,
      "mean_kb": 221.9,
      "min_kb": 139.3,
      "max_kb": 315.3,
      "total_mb": 101.4
    }
  ],
  "augmentasi": [
    {
      "nama": "ChannelShuffle",
      "jumlah": 572
    },
    {
      "nama": "ElasticTransform",
      "jumlah": 572
    },
    {
      "nama": "FDA",
      "jumlah": 572
    },
    {
      "nama": "Flip",
      "jumlah": 572
    },
    {
      "nama": "RandomGridShuffle",
      "jumlah": 572
    },
    {
      "nama": "RandomRotate90",
      "jumlah": 572
    },
    {
      "nama": "Sharpen",
      "jumlah": 572
    },
    {
      "nama": "Transpose",
      "jumlah": 572
    }
  ],
  "distribusi": {
    "label": [
      "50-100",
      "100-150",
      "150-200",
      "200-250",
      "250-300",
      "300-350"
    ],
    "asli": [
      0,
      16,
      278,
      254,
      24,
      0
    ],
    "aug": [
      4,
      171,
      2263,
      1683,
      415,
      40
    ],
    "total": [
      4,
      187,
      2541,
      1937,
      439,
      40
    ]
  }
};
