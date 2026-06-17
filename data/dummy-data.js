(function () {
  // Seluruh data di bawah ini merupakan data dummy lokal untuk simulasi awal portal RW.
  const rtStats = [
    { code: "RT 001", residents: 168, families: 34, bpjsActive: 152, incomplete: 16 },
    { code: "RT 002", residents: 175, families: 36, bpjsActive: 158, incomplete: 14 },
    { code: "RT 003", residents: 180, families: 38, bpjsActive: 162, incomplete: 13 },
    { code: "RT 004", residents: 160, families: 32, bpjsActive: 145, incomplete: 18 },
    { code: "RT 005", residents: 158, families: 31, bpjsActive: 141, incomplete: 19 },
    { code: "RT 006", residents: 180, families: 37, bpjsActive: 163, incomplete: 14 },
    { code: "RT 007", residents: 229, families: 47, bpjsActive: 211, incomplete: 24 }
  ];

  const residentNames = [
    "Arga Pratama", "Sekar Lestari", "Bima Andanu", "Nala Kirana", "Raka Mahesa", "Tirta Mahardika", "Gita Larasati",
    "Rani Puspita", "Damar Panji", "Sinta Maharani", "Bayu Cendana", "Ayu Paramita", "Rizky Anindita", "Fajar Ramadhan",
    "Nadia Permata", "Yoga Prasetya", "Banyu Wijaya", "Putri Andini", "Galih Wicaksana", "Tari Puspaningrum", "Lintang Saputra"
  ];

  const residents = residentNames.map((name, index) => {
    const rtNumber = String((index % 7) + 1).padStart(3, "0");
    const statusRumah = ["Milik Sendiri", "Kontrak", "Keluarga"][index % 3];
    const statusWarga = ["Tetap", "Pindahan", "Pendatang"][index % 3];
    const bpjs = index % 4 === 0 ? "Tidak Aktif" : "Aktif";
    const kelengkapan = index % 5 === 0 ? "Belum Lengkap" : "Lengkap";

    return {
      nik: `3215${String(index + 1).padStart(12, "0")}`,
      name,
      rt: `RT ${rtNumber}`,
      kk: `3275${String(index + 100).padStart(12, "0")}`,
      houseStatus: statusRumah,
      residentStatus: statusWarga,
      bpjs,
      completeness: kelengkapan
    };
  });

  const letters = [
    { number: "RW015/SK/001/VI/2026", type: "Surat Pengantar Domisili", applicant: "Arga Pratama", rt: "RT 001", submittedAt: "2026-06-16", status: "Disetujui", detail: "Pengantar domisili untuk kebutuhan administrasi sekolah." },
    { number: "RW015/SK/002/VI/2026", type: "Surat Pengantar Usaha", applicant: "Sekar Lestari", rt: "RT 002", submittedAt: "2026-06-17", status: "Diproses", detail: "Permohonan surat pengantar usaha rumahan." },
    { number: "RW015/SK/003/VI/2026", type: "Surat Keterangan Tidak Mampu", applicant: "Bima Andanu", rt: "RT 003", submittedAt: "2026-06-18", status: "Diajukan", detail: "Surat keterangan untuk pengajuan bantuan pendidikan." },
    { number: "RW015/SK/004/VI/2026", type: "Surat Pengantar Nikah", applicant: "Nala Kirana", rt: "RT 004", submittedAt: "2026-06-18", status: "Draft", detail: "Draft surat pengantar pernikahan berbasis data dummy." },
    { number: "RW015/SK/005/VI/2026", type: "Surat Keterangan Usaha", applicant: "Raka Mahesa", rt: "RT 005", submittedAt: "2026-06-19", status: "Ditolak", detail: "Permohonan ditolak karena kelengkapan dummy belum sesuai." },
    { number: "RW015/SK/006/VI/2026", type: "Surat Pengantar RT", applicant: "Tirta Mahardika", rt: "RT 006", submittedAt: "2026-06-20", status: "Arsip", detail: "Dokumen contoh arsip surat pengantar RT." }
  ];

  const agendas = [
    { title: "Jumat Bersih Lingkungan", date: "2026-06-20", place: "Area Taman Utama", description: "Kerja bakti bersama seluruh RT untuk menjaga kebersihan lingkungan." },
    { title: "Rapat Koordinasi Pengurus RW", date: "2026-06-22", place: "Balai Warga RW 015", description: "Pembahasan agenda bulanan dan tindak lanjut administrasi warga." },
    { title: "Sosialisasi Administrasi Digital", date: "2026-06-24", place: "Aula Serbaguna", description: "Pengenalan sistem administrasi digital untuk pengurus RT dan RW." },
    { title: "Turnamen Futsal Pemuda", date: "2026-06-28", place: "Lapangan Komplek", description: "Kegiatan pemuda dan olahraga untuk mempererat kebersamaan warga." }
  ];

  const announcements = [
    { title: "Iuran kebersihan bulan Juni", text: "Pembayaran iuran kebersihan dilakukan paling lambat tanggal 25 setiap bulan." },
    { title: "Pendataan ulang adminduk", text: "Warga diminta melengkapi dokumen dummy untuk simulasi update administrasi RW." },
    { title: "Patroli keamanan malam", text: "Koordinasi ronda malam ditingkatkan untuk menjaga keamanan lingkungan perumahan." }
  ];

  const contacts = [
    { role: "Ketua RW", name: "Pengurus Dummy 01", contact: "0812-0000-0001" },
    { role: "Sekretaris", name: "Pengurus Dummy 02", contact: "0812-0000-0002" },
    { role: "Bendahara", name: "Pengurus Dummy 03", contact: "0812-0000-0003" },
    { role: "Humas", name: "Pengurus Dummy 04", contact: "0812-0000-0004" }
  ];

  window.PORTAL_DUMMY_DATA = {
    profile: {
      title: "ADMINISTRASI RW 015",
      subtitle: "Perumahan Taman Cikarang Indah 2",
      publicInfo: "Portal administrasi dan informasi warga RW 015 dengan nuansa rapi, elegan, dan profesional."
    },
    rtStats,
    residents,
    letters,
    agendas,
    announcements,
    contacts
  };
}());
