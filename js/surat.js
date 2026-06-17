(function () {
  function renderStats(letters) {
    const stats = [
      { label: "Total Surat", value: letters.length, note: "Seluruh surat dummy" },
      { label: "Draft / Diajukan", value: letters.filter((item) => ["Draft", "Diajukan"].includes(item.status)).length, note: "Menunggu proses lanjut" },
      { label: "Diproses / Disetujui", value: letters.filter((item) => ["Diproses", "Disetujui"].includes(item.status)).length, note: "Sedang berjalan" },
      { label: "Ditolak / Arsip", value: letters.filter((item) => ["Ditolak", "Arsip"].includes(item.status)).length, note: "Riwayat surat" }
    ];

    document.getElementById("letterStats").innerHTML = stats.map((item) => `
      <article class="card stat-card">
        <span class="stat-label">${item.label}</span>
        <strong class="stat-value">${item.value}</strong>
        <small>${item.note}</small>
      </article>
    `).join("");
  }

  function renderDetail(letter) {
    const container = document.getElementById("letterDetail");
    container.classList.remove("empty-state");
    container.innerHTML = `
      <div class="letter-sheet">
        <div class="letter-head">
          <img class="brand-logo" data-logo-key="rw" alt="Logo RW 015" src="${window.PortalApp.getLogoState().rw || window.PortalApp.getDefaultLogoPath()}">
          <div>
            <h3>${window.PortalApp.getSettingsState().title}</h3>
            <p>${window.PortalApp.getSettingsState().subtitle}</p>
            <small>Template kop surat digital RW 015</small>
          </div>
        </div>
        <p><strong>Nomor Surat:</strong> ${letter.number}</p>
        <p><strong>Jenis Surat:</strong> ${letter.type}</p>
        <p><strong>Nama Pemohon:</strong> ${letter.applicant}</p>
        <p><strong>RT Asal:</strong> ${letter.rt}</p>
        <p><strong>Tanggal Pengajuan:</strong> ${window.PortalApp.formatDate(letter.submittedAt)}</p>
        <p><strong>Status:</strong> ${window.PortalApp.renderStatusPill(letter.status)}</p>
        <p><strong>Keterangan:</strong> ${letter.detail}</p>
        <div class="toolbar">
          <button class="button button-primary" type="button" id="printLetterButton">Cetak Dummy</button>
        </div>
      </div>
    `;

    document.getElementById("printLetterButton").addEventListener("click", () => {
      window.print();
    });
  }

  function initSurat() {
    if (document.body.dataset.page !== "surat") {
      return;
    }

    const letters = window.PORTAL_DUMMY_DATA.letters;
    renderStats(letters);

    document.getElementById("letterTableBody").innerHTML = letters.map((letter, index) => `
      <tr>
        <td>${letter.number}</td>
        <td>${letter.type}</td>
        <td>${letter.applicant}</td>
        <td>${letter.rt}</td>
        <td>${window.PortalApp.formatDate(letter.submittedAt)}</td>
        <td>${window.PortalApp.renderStatusPill(letter.status)}</td>
        <td>
          <div class="toolbar">
            <button class="button button-outline" type="button" data-letter-index="${index}">Lihat Detail</button>
            <button class="button button-primary" type="button" data-print-index="${index}">Cetak Dummy</button>
          </div>
        </td>
      </tr>
    `).join("");

    document.querySelectorAll("[data-letter-index]").forEach((button) => {
      button.addEventListener("click", () => {
        renderDetail(letters[Number(button.dataset.letterIndex)]);
      });
    });

    document.querySelectorAll("[data-print-index]").forEach((button) => {
      button.addEventListener("click", () => {
        renderDetail(letters[Number(button.dataset.printIndex)]);
        window.print();
      });
    });
  }

  window.addEventListener("DOMContentLoaded", initSurat);
}());
