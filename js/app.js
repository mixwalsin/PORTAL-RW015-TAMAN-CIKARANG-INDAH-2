(function () {
  // Modul inti untuk navigasi, branding, autentikasi dummy, dan pengaturan LocalStorage.
  const STORAGE_KEYS = {
    session: "portal-rw015-session",
    logos: "portal-rw015-logos",
    settings: "portal-rw015-settings"
  };

  const MENU_ITEMS = [
    {
      title: "Dashboard",
      href: "dashboard.html",
      icon: "📊",
      page: "dashboard",
      children: ["Ringkasan RW", "Statistik RT 001–007", "Data Belum Lengkap", "BPJS Aktif", "Akses Cepat"]
    },
    {
      title: "Adminduk RW",
      href: "adminduk.html",
      icon: "🧾",
      page: "adminduk",
      children: ["Dashboard Adminduk", "Data RT 001", "Data RT 002", "Data RT 003", "Data RT 004", "Data RT 005", "Data RT 006", "Data RT 007", "Tambah Warga", "Edit Data Warga", "Filter RT", "Sinkron Database RW"]
    },
    {
      title: "Surat Menyurat",
      href: "surat.html",
      icon: "✉️",
      page: "surat",
      children: ["Daftar Surat", "Tambah Surat", "Edit Surat", "Status Surat", "Detail Surat", "Arsip Surat", "Template Kop Surat", "Surat Pengantar RT", "Surat Pengantar RW"]
    },
    {
      title: "Agenda & Rapat",
      href: "agenda.html",
      icon: "🗓️",
      page: "agenda",
      children: ["Agenda Kegiatan", "Tambah Agenda", "Hasil Rapat", "Kalender RW", "Detail Rapat"]
    },
    {
      title: "Organizer Kegiatan",
      href: "kegiatan.html",
      icon: "🎯",
      page: "kegiatan",
      children: ["Pemuda & Olahraga", "Lingkungan & Sosial", "Pembangunan & Peralatan", "Kerohanian", "Humas", "Security Perumahan"]
    },
    {
      title: "Dokumentasi",
      href: "dokumentasi.html",
      icon: "🖼️",
      page: "dokumentasi",
      children: ["Gallery Kegiatan", "Upload Dokumentasi", "Preview Foto", "Filter Kategori", "Arsip Dokumentasi"]
    },
    {
      title: "Pengurus RW 015",
      href: "pengurus.html",
      icon: "👥",
      page: "pengurus",
      children: ["Struktur Pengurus", "Ketua RW", "Sekretaris", "Bendahara", "Seksi-Seksi", "Security"]
    },
    {
      title: "Pengaturan",
      href: "pengaturan.html",
      icon: "⚙️",
      page: "pengaturan",
      children: ["Upload Logo RW", "Upload Logo RT 001–RT 007", "Ganti Judul Aplikasi", "Ganti Password", "Informasi Publik", "Reset Logo"]
    }
  ];

  const DEFAULT_SETTINGS = {
    title: window.PORTAL_DUMMY_DATA.profile.title,
    subtitle: window.PORTAL_DUMMY_DATA.profile.subtitle,
    publicInfo: window.PORTAL_DUMMY_DATA.profile.publicInfo,
    adminPassword: "rw015"
  };

  function getBase() {
    return document.body.dataset.base || "";
  }

  function getDefaultLogoPath() {
    return `${getBase()}assets/logo/logo-rw-default.svg`;
  }

  function readJson(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    window.localStorage.setItem(key, JSON.stringify(value));
  }

  function getLogoState() {
    const baseState = { rw: null };
    for (let index = 1; index <= 7; index += 1) {
      baseState[`rt${String(index).padStart(3, "0")}`] = null;
    }
    return readJson(STORAGE_KEYS.logos, baseState);
  }

  function getSettingsState() {
    return { ...DEFAULT_SETTINGS, ...readJson(STORAGE_KEYS.settings, {}) };
  }

  function initStorage() {
    if (!window.localStorage.getItem(STORAGE_KEYS.logos)) {
      writeJson(STORAGE_KEYS.logos, getLogoState());
    }

    if (!window.localStorage.getItem(STORAGE_KEYS.settings)) {
      writeJson(STORAGE_KEYS.settings, DEFAULT_SETTINGS);
    }
  }

  function applyBranding() {
    const settings = getSettingsState();
    const logos = getLogoState();
    const rwLogo = logos.rw || getDefaultLogoPath();

    document.querySelectorAll(".app-title").forEach((element) => {
      element.textContent = settings.title;
    });

    document.querySelectorAll(".app-subtitle").forEach((element) => {
      element.textContent = settings.subtitle;
    });

    const publicInfoText = document.getElementById("publicInfoText");
    if (publicInfoText) {
      publicInfoText.textContent = settings.publicInfo;
    }

    document.querySelectorAll("[data-logo-key]").forEach((image) => {
      const key = image.dataset.logoKey;
      image.src = logos[key] || rwLogo;
    });
  }

  function enforceAuth() {
    const requiresAuth = document.body.dataset.requiresAuth === "true";
    const page = document.body.dataset.page;
    const session = readJson(STORAGE_KEYS.session, null);
    const dashboardUrl = `${getBase()}admin/dashboard.html`;
    const loginUrl = `${getBase()}login.html`;

    if (requiresAuth && !session) {
      window.location.href = loginUrl;
      return;
    }

    if (page === "login" && session) {
      window.location.href = dashboardUrl;
    }
  }

  function buildSidebar() {
    const sidebar = document.getElementById("sidebarMenu");
    if (!sidebar) {
      return;
    }

    const currentPage = document.body.dataset.page;
    const groups = MENU_ITEMS.map((item) => `
      <div class="sidebar-group ${item.page === currentPage ? "active" : ""}">
        <a href="${item.href}">
          <span class="menu-icon">${item.icon}</span>
          <span>${item.title}</span>
        </a>
        <ul class="sidebar-submenu">
          ${item.children.map((child) => `<li>${child}</li>`).join("")}
        </ul>
      </div>
    `).join("");

    sidebar.innerHTML = `
      <div class="sidebar-brand">
        <img class="brand-logo" data-logo-key="rw" alt="Logo RW 015">
        <div>
          <p class="brand-kicker">Portal Admin</p>
          <h2 class="app-title">ADMINISTRASI RW 015</h2>
          <p class="app-subtitle">Perumahan Taman Cikarang Indah 2</p>
        </div>
      </div>
      <nav class="sidebar-menu">
        ${groups}
      </nav>
    `;

    applyBranding();
  }

  function formatDate(dateString) {
    return new Intl.DateTimeFormat("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    }).format(new Date(dateString));
  }

  function statusClass(label) {
    const value = label.toLowerCase();
    if (["disetujui", "aktif", "lengkap", "arsip"].includes(value)) {
      return "success";
    }

    if (["diproses", "diajukan", "draft"].includes(value)) {
      return "pending";
    }

    if (["ditolak", "tidak aktif", "belum lengkap"].includes(value)) {
      return "danger";
    }

    return "info";
  }

  function renderStatusPill(label) {
    return `<span class="status-pill ${statusClass(label)}">${label}</span>`;
  }

  function setupLoginForm() {
    const form = document.getElementById("loginForm");
    if (!form) {
      return;
    }

    const message = document.getElementById("loginMessage");

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(form);
      const username = String(formData.get("username") || "").trim();
      const password = String(formData.get("password") || "").trim();
      const settings = getSettingsState();

      if (username === "admin" && password === settings.adminPassword) {
        writeJson(STORAGE_KEYS.session, {
          username: "admin",
          loggedInAt: new Date().toISOString()
        });
        message.textContent = "Login berhasil. Mengalihkan ke dashboard...";
        window.setTimeout(() => {
          window.location.href = `${getBase()}admin/dashboard.html`;
        }, 600);
        return;
      }

      message.textContent = "Username atau password dummy tidak sesuai.";
    });
  }

  function setupLogoutButtons() {
    document.querySelectorAll(".logout-button").forEach((button) => {
      button.addEventListener("click", () => {
        window.localStorage.removeItem(STORAGE_KEYS.session);
        window.location.href = `${getBase()}login.html`;
      });
    });
  }

  function renderPublicPage() {
    if (document.body.dataset.page !== "public") {
      return;
    }

    const { announcements, agendas, contacts } = window.PORTAL_DUMMY_DATA;

    const announcementsTarget = document.getElementById("publicAnnouncements");
    if (announcementsTarget) {
      announcementsTarget.innerHTML = announcements.map((item) => `
        <article class="stack-item">
          <h4>${item.title}</h4>
          <p>${item.text}</p>
        </article>
      `).join("");
    }

    const agendaTarget = document.getElementById("publicAgenda");
    if (agendaTarget) {
      agendaTarget.innerHTML = agendas.slice(0, 3).map((item) => `
        <article class="stack-item">
          <h4>${item.title}</h4>
          <small>${formatDate(item.date)} • ${item.place}</small>
          <p>${item.description}</p>
        </article>
      `).join("");
    }

    const contactsTarget = document.getElementById("publicContacts");
    if (contactsTarget) {
      contactsTarget.innerHTML = contacts.map((contact) => `
        <article class="card contact-card">
          <span class="eyebrow">${contact.role}</span>
          <h3>${contact.name}</h3>
          <p>Kontak dummy: ${contact.contact}</p>
        </article>
      `).join("");
    }
  }

  function setupDummyActionButtons() {
    document.querySelectorAll("[data-dummy-action]").forEach((button) => {
      button.addEventListener("click", () => {
        window.alert(`${button.dataset.dummyAction} masih berupa simulasi lokal pada project awal.`);
      });
    });
  }

  function updateSettingsMessage(text) {
    const message = document.getElementById("settingsMessage");
    if (message) {
      message.textContent = text;
    }
  }

  function renderLogoManager() {
    const container = document.getElementById("logoManager");
    if (!container) {
      return;
    }

    const logos = getLogoState();
    const entries = [{ key: "rw", label: "Logo RW" }];
    for (let index = 1; index <= 7; index += 1) {
      const key = `rt${String(index).padStart(3, "0")}`;
      entries.push({ key, label: `Logo RT ${String(index).padStart(3, "0")}` });
    }

    container.innerHTML = entries.map((entry) => `
      <article class="logo-card">
        <img src="${logos[entry.key] || getDefaultLogoPath()}" alt="${entry.label}">
        <h3>${entry.label}</h3>
        <input type="file" accept="image/*" data-logo-upload="${entry.key}">
        <button class="button button-outline" type="button" data-logo-reset="${entry.key}">Reset ${entry.label}</button>
      </article>
    `).join("");

    container.querySelectorAll("[data-logo-upload]").forEach((input) => {
      input.addEventListener("change", (event) => {
        const file = event.target.files && event.target.files[0];
        if (!file) {
          return;
        }

        const reader = new FileReader();
        reader.onload = () => {
          // Simpan hasil upload sebagai data URL agar bisa langsung dipakai pada GitHub Pages.
          const current = getLogoState();
          current[event.target.dataset.logoUpload] = String(reader.result);
          writeJson(STORAGE_KEYS.logos, current);
          renderLogoManager();
          applyBranding();
          updateSettingsMessage("Logo berhasil disimpan ke LocalStorage.");
        };
        reader.readAsDataURL(file);
      });
    });

    container.querySelectorAll("[data-logo-reset]").forEach((button) => {
      button.addEventListener("click", () => {
        const current = getLogoState();
        current[button.dataset.logoReset] = null;
        writeJson(STORAGE_KEYS.logos, current);
        renderLogoManager();
        applyBranding();
        updateSettingsMessage("Logo berhasil direset.");
      });
    });
  }

  function setupSettingsPage() {
    if (document.body.dataset.page !== "pengaturan") {
      return;
    }

    const settings = getSettingsState();
    document.getElementById("appTitleInput").value = settings.title;
    document.getElementById("appSubtitleInput").value = settings.subtitle;
    document.getElementById("publicInfoInput").value = settings.publicInfo;

    renderLogoManager();

    document.getElementById("settingsForm").addEventListener("submit", (event) => {
      event.preventDefault();
      const nextSettings = {
        ...getSettingsState(),
        title: document.getElementById("appTitleInput").value.trim(),
        subtitle: document.getElementById("appSubtitleInput").value.trim(),
        publicInfo: document.getElementById("publicInfoInput").value.trim()
      };
      writeJson(STORAGE_KEYS.settings, nextSettings);
      applyBranding();
      updateSettingsMessage("Judul aplikasi dan informasi publik berhasil disimpan.");
    });

    document.getElementById("passwordForm").addEventListener("submit", (event) => {
      event.preventDefault();
      const passwordInput = document.getElementById("passwordInput");
      const password = passwordInput.value.trim();

      if (!password) {
        updateSettingsMessage("Masukkan password baru untuk melakukan perubahan.");
        return;
      }

      writeJson(STORAGE_KEYS.settings, {
        ...getSettingsState(),
        adminPassword: password
      });

      passwordInput.value = "";
      updateSettingsMessage("Password dummy berhasil diperbarui.");
    });

    document.getElementById("resetAllLogos").addEventListener("click", () => {
      const resetState = getLogoState();
      Object.keys(resetState).forEach((key) => {
        resetState[key] = null;
      });
      writeJson(STORAGE_KEYS.logos, resetState);
      renderLogoManager();
      applyBranding();
      updateSettingsMessage("Semua logo berhasil direset ke default.");
    });
  }

  window.PortalApp = {
    formatDate,
    renderStatusPill,
    getLogoState,
    getSettingsState,
    getDefaultLogoPath
  };

  window.addEventListener("DOMContentLoaded", () => {
    initStorage();
    enforceAuth();
    buildSidebar();
    applyBranding();
    setupLoginForm();
    setupLogoutButtons();
    setupDummyActionButtons();
    renderPublicPage();
    setupSettingsPage();
  });
}());
