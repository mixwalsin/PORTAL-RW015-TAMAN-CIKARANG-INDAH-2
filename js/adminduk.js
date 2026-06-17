(function () {
  function renderStats(residents) {
    const total = residents.length;
    const bpjsActive = residents.filter((item) => item.bpjs === "Aktif").length;
    const complete = residents.filter((item) => item.completeness === "Lengkap").length;
    const rented = residents.filter((item) => item.houseStatus === "Kontrak").length;

    document.getElementById("admindukStats").innerHTML = [
      { label: "Data Warga Dummy", value: total, note: "Basis tabel adminduk" },
      { label: "BPJS Aktif", value: bpjsActive, note: "Dari data yang tampil" },
      { label: "Data Lengkap", value: complete, note: "Status administrasi aman" },
      { label: "Status Rumah Kontrak", value: rented, note: "Monitoring hunian" }
    ].map((item) => `
      <article class="card stat-card">
        <span class="stat-label">${item.label}</span>
        <strong class="stat-value">${item.value}</strong>
        <small>${item.note}</small>
      </article>
    `).join("");
  }

  function renderTable(residents) {
    document.getElementById("residentTableBody").innerHTML = residents.map((resident) => `
      <tr>
        <td>${resident.nik}</td>
        <td>${resident.name}</td>
        <td>${resident.rt}</td>
        <td>${resident.kk}</td>
        <td>${resident.houseStatus}</td>
        <td>${resident.residentStatus}</td>
        <td>${window.PortalApp.renderStatusPill(resident.bpjs)}</td>
        <td>${window.PortalApp.renderStatusPill(resident.completeness)}</td>
      </tr>
    `).join("");
  }

  function initAdminduk() {
    if (document.body.dataset.page !== "adminduk") {
      return;
    }

    const allResidents = window.PORTAL_DUMMY_DATA.residents;
    const filter = document.getElementById("rtFilter");
    const search = document.getElementById("residentSearch");

    const rtOptions = [...new Set(allResidents.map((item) => item.rt))];
    filter.innerHTML += rtOptions.map((rt) => `<option value="${rt}">${rt}</option>`).join("");

    function update() {
      const rtValue = filter.value;
      const keyword = search.value.trim().toLowerCase();

      // Filter tetap menggunakan data dummy lokal agar aman tanpa data warga asli.
      const filtered = allResidents.filter((resident) => {
        const matchRt = rtValue === "all" || resident.rt === rtValue;
        const matchKeyword = !keyword || resident.name.toLowerCase().includes(keyword) || resident.nik.includes(keyword);
        return matchRt && matchKeyword;
      });

      renderStats(filtered);
      renderTable(filtered);
    }

    filter.addEventListener("change", update);
    search.addEventListener("input", update);
    update();
  }

  window.addEventListener("DOMContentLoaded", initAdminduk);
}());
