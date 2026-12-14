/* Dashboard Visualisasi Data — Dataset Batik Banyumasan
   Semua angka bersumber dari DATASET (js/data.js) yang dihitung langsung dari berkas citra. */

(function () {
  "use strict";

  const D = DATASET;
  const M = D.motifs;

  const C = {
    accent: "#7b3f2e",
    accent2: "#b07d4a",
    accent3: "#3f5b4a",
    accent4: "#2f4858",
    soft: "#cbb9a6",
    ink: "#221d1a",
    grid: "#eae4dc"
  };

  Chart.defaults.font.family = getComputedStyle(document.body).fontFamily;
  Chart.defaults.font.size = 11;
  Chart.defaults.color = "#6b625c";
  Chart.defaults.plugins.legend.labels.usePointStyle = true;
  Chart.defaults.plugins.legend.labels.boxWidth = 8;
  Chart.defaults.plugins.tooltip.backgroundColor = "rgba(34,29,26,.92)";
  Chart.defaults.plugins.tooltip.padding = 10;
  Chart.defaults.plugins.tooltip.cornerRadius = 8;
  Chart.defaults.maintainAspectRatio = false;

  const NARROW = window.matchMedia("(max-width: 720px)").matches;

  // Di layar sempit, nama motif dipendekkan agar label sumbu X tidak bertumpuk.
  function shortMotif(nama) {
    if (!NARROW) return nama;
    return nama
      .replace(/^Ayam /, "A. ")
      .replace(/^Jahe /, "J. ")
      .replace(/^Madu /, "M. ")
      .replace(/^Pring /, "P. ")
      .replace(/^Puger /, "P. ")
      .replace(/^Wit /, "W. ");
  }

  const nf = new Intl.NumberFormat("id-ID");
  const fmt = (n) => nf.format(n);

  /* ---------------- KPI ---------------- */
  const kpiData = [
    { label: "Total Citra", value: fmt(D.meta.total_citra), note: "berkas citra" },
    { label: "Jumlah Motif", value: fmt(D.meta.motif), note: "kelas motif batik" },
    { label: "Citra Asli", value: fmt(D.meta.total_asli), note: "52 citra / motif" },
    { label: "Citra Augmentasi", value: fmt(D.meta.total_aug), note: D.meta.jenis_augmentasi + " teknik augmentasi" },
    { label: "Total Ukuran", value: fmt(D.meta.total_mb) + " MB", note: "seluruh dataset" }
  ];

  document.getElementById("kpis").innerHTML = kpiData
    .map(
      (k) => `<div class="kpi">
        <div class="kpi-label">${k.label}</div>
        <div class="kpi-value">${k.value}</div>
        <div class="kpi-note">${k.note}</div>
      </div>`
    )
    .join("");

  /* ---------------- 1. Bar: rata-rata ukuran per motif ---------------- */
  const barCanvas = document.getElementById("barChart");
  let barSortedByValue = false;

  const barChart = new Chart(barCanvas, {
    type: "bar",
    data: {
      labels: M.map((m) => shortMotif(m.motif)),
      datasets: [
        {
          label: "Rata-rata ukuran berkas (KB)",
          data: M.map((m) => m.mean_kb),
          backgroundColor: C.accent,
          hoverBackgroundColor: "#5b3326",
          borderRadius: 6,
          maxBarThickness: 46
        }
      ]
    },
    options: {
      layout: { padding: { bottom: 4 } },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            title: (items) => M.find((m) => shortMotif(m.motif) === items[0].label)?.motif || items[0].label,
            label: (ctx) => ` ${ctx.parsed.y} KB rata-rata`
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { autoSkip: true, maxRotation: 45, minRotation: 45, font: { size: 10 } }
        },
        y: { beginAtZero: true, grid: { color: C.grid }, title: { display: true, text: "KB" } }
      }
    }
  });

  function renderBar() {
    const rows = barSortedByValue
      ? [...M].sort((a, b) => b.mean_kb - a.mean_kb)
      : [...M].sort((a, b) => a.motif.localeCompare(b.motif));
    barChart.data.labels = rows.map((m) => shortMotif(m.motif));
    barChart.data.datasets[0].data = rows.map((m) => m.mean_kb);
    barChart.update();
  }

  document.getElementById("sortBtn").addEventListener("click", (e) => {
    barSortedByValue = !barSortedByValue;
    e.target.textContent = barSortedByValue ? "Urut: Nilai" : "Urut: Abjad";
    renderBar();
  });

  /* ---------------- 2. Pie: asli vs augmentasi ---------------- */
  new Chart(document.getElementById("pieChart"), {
    type: "pie",
    data: {
      labels: ["Citra asli (572)", "Citra augmentasi (4.576)"],
      datasets: [
        {
          data: [D.meta.total_asli, D.meta.total_aug],
          backgroundColor: [C.accent3, C.accent2],
          borderColor: "#fff",
          borderWidth: 3,
          hoverOffset: 8
        }
      ]
    },
    options: {
      plugins: {
        legend: { position: "bottom" },
        tooltip: {
          callbacks: {
            label: (ctx) => {
              const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
              const pct = ((ctx.parsed / total) * 100).toFixed(1).replace(".", ",");
              return ` ${ctx.label}: ${fmt(ctx.parsed)} citra (${pct}%)`;
            }
          }
        }
      }
    }
  });

  /* ---------------- 3. Line: distribusi ukuran berkas ---------------- */
  new Chart(document.getElementById("lineChart"), {
    type: "line",
    data: {
      labels: D.distribusi.label,
      datasets: [
        {
          label: "Seluruh citra",
          data: D.distribusi.total,
          borderColor: C.accent4,
          backgroundColor: "rgba(47,72,88,.10)",
          fill: true,
          tension: 0.35,
          pointRadius: 4,
          pointHoverRadius: 6,
          borderWidth: 2.5
        },
        {
          label: "Citra asli",
          data: D.distribusi.asli,
          borderColor: C.accent3,
          backgroundColor: "transparent",
          tension: 0.35,
          pointRadius: 4,
          pointHoverRadius: 6,
          borderWidth: 2,
          borderDash: [6, 4]
        },
        {
          label: "Citra augmentasi",
          data: D.distribusi.aug,
          borderColor: C.accent2,
          backgroundColor: "transparent",
          tension: 0.35,
          pointRadius: 4,
          pointHoverRadius: 6,
          borderWidth: 2,
          borderDash: [2, 3]
        }
      ]
    },
    options: {
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: { position: "bottom" },
        tooltip: { callbacks: { label: (ctx) => ` ${ctx.dataset.label}: ${fmt(ctx.parsed.y)} citra` } }
      },
      scales: {
        x: { grid: { display: false }, title: { display: true, text: "Rentang ukuran berkas (KB)" } },
        y: { beginAtZero: true, grid: { color: C.grid }, title: { display: true, text: "Jumlah citra" } }
      }
    }
  });

  /* ---------------- 4. Doughnut: jenis augmentasi ---------------- */
  new Chart(document.getElementById("doughnutChart"), {
    type: "doughnut",
    data: {
      labels: D.augmentasi.map((a) => a.nama),
      datasets: [
        {
          data: D.augmentasi.map((a) => a.jumlah),
          backgroundColor: [
            "#7b3f2e", "#a15a3c", "#b07d4a", "#c9a06a",
            "#3f5b4a", "#5d7a63", "#2f4858", "#54738a"
          ],
          borderColor: "#fff",
          borderWidth: 2,
          hoverOffset: 6
        }
      ]
    },
    options: {
      cutout: "52%",
      plugins: {
        legend: { position: "bottom", labels: { boxWidth: 8, font: { size: 10 } } },
        tooltip: { callbacks: { label: (ctx) => ` ${ctx.label}: ${fmt(ctx.parsed)} citra` } }
      }
    }
  });

  /* ---------------- 5. Horizontal bar: total MB per motif ---------------- */
  const bySize = [...M].sort((a, b) => a.total_mb - b.total_mb);
  new Chart(document.getElementById("hbarChart"), {
    type: "bar",
    data: {
      labels: bySize.map((m) => m.motif),
      datasets: [
        {
          label: "Total ukuran (MB)",
          data: bySize.map((m) => m.total_mb),
          backgroundColor: C.accent2,
          hoverBackgroundColor: C.accent,
          borderRadius: 6,
          maxBarThickness: 22
        }
      ]
    },
    options: {
      indexAxis: "y",
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: (ctx) => ` ${ctx.parsed.x} MB` } }
      },
      scales: {
        x: { beginAtZero: true, max: 110, ticks: { stepSize: 20 }, grid: { color: C.grid }, title: { display: true, text: "MB" } },
        y: { grid: { display: false } }
      }
    }
  });

  /* ---------------- 6. Bar: rentang min–maks per motif ---------------- */
  new Chart(document.getElementById("rangeChart"), {
    type: "bar",
    data: {
      labels: M.map((m) => shortMotif(m.motif)),
      datasets: [
        {
          label: "Terkecil (KB)",
          data: M.map((m) => m.min_kb),
          backgroundColor: "#a08a72",
          borderRadius: 4,
          maxBarThickness: 18
        },
        {
          label: "Terbesar (KB)",
          data: M.map((m) => m.max_kb),
          backgroundColor: C.accent4,
          borderRadius: 4,
          maxBarThickness: 18
        }
      ]
    },
    options: {
      layout: { padding: { bottom: 4 } },
      plugins: {
        legend: { position: "bottom" },
        tooltip: {
          callbacks: {
            title: (items) => M.find((m) => shortMotif(m.motif) === items[0].label)?.motif || items[0].label,
            label: (ctx) => ` ${ctx.dataset.label}: ${ctx.parsed.y} KB`
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { autoSkip: true, maxRotation: 45, minRotation: 45, font: { size: 10 } }
        },
        y: { beginAtZero: true, grid: { color: C.grid }, title: { display: true, text: "KB" } }
      }
    }
  });

  /* ---------------- Tabel: sort + cari ---------------- */
  const tbody = document.querySelector("#tbl tbody");
  const search = document.getElementById("search");
  let sortKey = "motif";
  let sortAsc = true;

  function renderTable() {
    const q = search.value.trim().toLowerCase();
    let rows = M.filter((m) => m.motif.toLowerCase().includes(q));
    rows = rows.sort((a, b) => {
      const va = a[sortKey];
      const vb = b[sortKey];
      if (typeof va === "string") return sortAsc ? va.localeCompare(vb) : vb.localeCompare(va);
      return sortAsc ? va - vb : vb - va;
    });

    tbody.innerHTML = rows
      .map(
        (m) => `<tr>
          <td>${m.motif}</td>
          <td class="num">${fmt(m.total)}</td>
          <td class="num">${fmt(m.asli)}</td>
          <td class="num">${m.total_mb.toFixed(1).replace(".", ",")}</td>
          <td class="num">${m.mean_kb.toFixed(1).replace(".", ",")}</td>
          <td class="num">${m.min_kb.toFixed(1).replace(".", ",")}</td>
          <td class="num">${m.max_kb.toFixed(1).replace(".", ",")}</td>
        </tr>`
      )
      .join("");

    if (!rows.length) {
      tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:#6b625c">Motif tidak ditemukan.</td></tr>`;
    }
  }

  document.querySelectorAll("#tbl th").forEach((th) => {
    th.addEventListener("click", () => {
      const key = th.dataset.key;
      if (!key) return;
      if (sortKey === key) sortAsc = !sortAsc;
      else {
        sortKey = key;
        sortAsc = key === "motif";
      }
      renderTable();
    });
  });

  search.addEventListener("input", renderTable);

  renderTable();
})();
