(function () {
  function renderDashboard() {
    if (document.body.dataset.page !== "dashboard") {
      return;
    }

    const { rtStats, agendas, announcements } = window.PORTAL_DUMMY_DATA;
    // Agregasi cepat untuk kartu statistik utama dashboard.
    const totals = rtStats.reduce((accumulator, item) => ({
      residents: accumulator.residents + item.residents,
      families: accumulator.families + item.families,
      bpjsActive: accumulator.bpjsActive + item.bpjsActive,
      incomplete: accumulator.incomplete + item.incomplete
    }), { residents: 0, families: 0, bpjsActive: 0, incomplete: 0 });

    const statsTarget = document.getElementById("dashboardStats");
    statsTarget.innerHTML = [
      { label: "Total Warga", value: totals.residents, note: "Akumulasi RT 001–RT 007" },
      { label: "Total KK", value: totals.families, note: "Monitoring keluarga" },
      { label: "BPJS Aktif", value: totals.bpjsActive, note: "Status kepesertaan dummy" },
      { label: "Data Belum Lengkap", value: totals.incomplete, note: "Perlu tindak lanjut" }
    ].map((item) => `
      <article class="card stat-card">
        <span class="stat-label">${item.label}</span>
        <strong class="stat-value">${item.value}</strong>
        <small>${item.note}</small>
      </article>
    `).join("");

    const maxResidents = Math.max(...rtStats.map((item) => item.residents));
    document.getElementById("residentChart").innerHTML = rtStats.map((item) => `
      <div class="chart-row">
        <strong>${item.code}</strong>
        <div class="chart-track">
          <div class="chart-fill" style="width:${(item.residents / maxResidents) * 100}%"></div>
        </div>
        <span>${item.residents}</span>
      </div>
    `).join("");

    document.getElementById("rtSummaryTable").innerHTML = rtStats.map((item) => `
      <tr>
        <td>${item.code}</td>
        <td>${item.residents}</td>
        <td>${item.families}</td>
        <td>${item.bpjsActive}</td>
        <td>${item.incomplete}</td>
      </tr>
    `).join("");

    document.getElementById("quickAccess").innerHTML = [
      { title: "Adminduk RW", href: "adminduk.html", text: "Kelola data warga dummy" },
      { title: "Surat Menyurat", href: "surat.html", text: "Pantau status surat" },
      { title: "Agenda & Rapat", href: "agenda.html", text: "Lihat agenda terdekat" },
      { title: "Pengaturan", href: "pengaturan.html", text: "Kelola logo dan identitas" }
    ].map((item) => `
      <a class="card" href="${item.href}">
        <span class="eyebrow">Akses Cepat</span>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </a>
    `).join("");

    document.getElementById("nearestAgenda").innerHTML = agendas.slice(0, 2).map((item) => `
      <article class="stack-item">
        <h4>${item.title}</h4>
        <small>${window.PortalApp.formatDate(item.date)} • ${item.place}</small>
        <p>${item.description}</p>
      </article>
    `).join("");

    document.getElementById("announcementList").innerHTML = announcements.map((item) => `
      <article class="stack-item">
        <h4>${item.title}</h4>
        <p>${item.text}</p>
      </article>
    `).join("");
  }

  window.addEventListener("DOMContentLoaded", renderDashboard);
}());
