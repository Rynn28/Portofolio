/**
 * ══════════════════════════════════════════════════════════════════
 *  📋  FILE KONFIGURASI PORTOFOLIO — EDIT DATA ANDA DI SINI
 * ══════════════════════════════════════════════════════════════════
 *
 *  Cara menggunakan:
 *  1. Ganti semua teks placeholder (ditandai "...") dengan data Anda.
 *  2. Tambah/hapus item di dalam array [] sesuai kebutuhan.
 *  3. Simpan file, lalu buka index.html di browser.
 *
 * ══════════════════════════════════════════════════════════════════
 */

const PROFILE_DATA = {

  // ─── INFORMASI PRIBADI ──────────────────────────────────────────
  personal: {
    namaLengkap: "Muhammad Ryan Nur Laily",
    judulProfesional: "Full-Stack Developer · Mobile Developer & UI/UX Designer",
    ringkasanBio:
      "Lulusan baru Manajemen Informatika dari Politeknik Negeri Jember (IPK 3.77/4.00) dengan pengalaman magang langsung dalam mengembangkan, menguji, dan men-debug aplikasi Web serta Mobile. Terbiasa menjembatani desain UI/UX (Figma), manajemen basis data, integrasi Machine Learning, hingga strategi Digital Marketing berbasis SEO.",
    sorotanFokus: [
      { judul: "Web & Mobile Development", deskripsi: "Membangun aplikasi responsif dan cross-platform menggunakan Laravel, Node.js, dan Flutter." },
      { judul: "UI/UX & Prototyping", deskripsi: "Merancang antarmuka yang bersih, intuitif, dan berpusat pada pengguna menggunakan Figma." },
      { judul: "Database & Machine Learning", deskripsi: "Mengelola basis data relasional/NoSQL serta mengintegrasikan model prediktif ke dalam aplikasi." },
      { judul: "Digital Marketing & SEO", deskripsi: "Riset keyword organik dan pemanfaatan AI untuk meningkatkan visibilitas konten digital." },
    ],
    statusKetersediaan: "Terbuka untuk Peluang Kerja & Kolaborasi",
    fotoProfilUrl: "assets/Ryan.jpg.jpeg", // Taruh path foto Anda, misal: "assets/foto-profil.jpg"
    lokasi: "Jember, Jawa Timur, Indonesia",
  },

  // ─── PENDIDIKAN ─────────────────────────────────────────────────
  pendidikan: [
    {
      institusi: "Politeknik Negeri Jember",
      jurusan: "Jurusan Teknologi Informasi",
      gelar: "Diploma III / A.Md.Kom. — Manajemen Informatika",
      ipk: "3.77 / 4.00",
      periode: "Agt 2023 – 2026",
      deskripsi:
        "Berfokus pada rekayasa perangkat lunak berbasis web dan mobile, perancangan basis data, serta penerapan data mining untuk solusi sistem informasi terapan.",
      mataKuliahRelevan: [
        "Pemrograman Web & Mobile",
        "Basis Data",
        "Algoritma",
        "Sistem Informasi",
        "Data Mining",
      ],
    },
    // Tambah pendidikan lain jika ada:
    // {
    //   institusi: "SMA ...",
    //   jurusan: "IPA",
    //   gelar: "",
    //   ipk: "",
    //   periode: "2020 – 2023",
    //   mataKuliahRelevan: [],
    // },
  ],

  // ─── PENGALAMAN KERJA ───────────────────────────────────────────
  pengalaman: [
    {
      posisi: "Digital Marketing",
      perusahaan: "PT Piranhamas Group",
      periode: "Agt 2025 – Des 2025",
      keterangan: "via Program Magang Kampus",
      deskripsiTugas: [
        "Melakukan riset dan analisis kata kunci (Keyword SEO) untuk meningkatkan jangkauan konten secara organik.",
        "Menerapkan strategi Keyword SEO organik secara konsisten di berbagai platform media sosial perusahaan.",
        "Memberikan pendampingan (mentoring) kepada tim dan mitra terkait optimalisasi penggunaan keyword organik.",
        "Membimbing tim dan mitra dalam pemanfaatan AI sebagai alat bantu produksi konten dan strategi Digital Marketing.",
      ],
    },
    // Tambah pengalaman lain:
    // {
    //   posisi: "Freelance Designer",
    //   perusahaan: "Self-Employed",
    //   periode: "2024 – Sekarang",
    //   keterangan: "",
    //   deskripsiTugas: ["..."],
    // },
  ],

  // ─── PROYEK ─────────────────────────────────────────────────────
  proyek: [
    {
      nomor: "01",
      judul: "Sistem Deteksi Obesitas : ObecityCheck",
      subjudul: "Aplikasi Web & Mobile Deteksi Dini Obesitas Berbasis Machine Learning",
      deskripsi:
        "Aplikasi web dan mobile untuk mendeteksi kategori berat badan berdasarkan BMI serta memberikan rekomendasi awal pola hidup sehat menggunakan Machine Learning.",
      teknologi: ["Laravel", "Flutter", "Python", "Flask", "Bootstrap", "MySQL", "Logistic Regression"],
      linkDemo: "#",
      linkRepo: "https://github.com/Ryanpratama01/K2_WebsiteObecity",
      gambarUrl: "assets/iamge1.png", // path gambar screenshot proyek
      statistik: {
        "Model ML": "Logistic Regression",
        "Platform": "Website & Mobile",
      },
    },
    {
      nomor: "02",
      judul: "Sistem Monitoring Lokasi Berbasis RFID",
      subjudul: "Website Monitoring Keberadaan Dosen, Staf, dan Teknisi Berbasis IoT",
      deskripsi: "Sistem berbasis Web dan IoT untuk mendeteksi serta memantau keberadaan dosen, staf, dan teknisi di area kampus secara real-time menggunakan RFID dan sensor ultrasonik. Dilengkapi dashboard monitoring dan pengelolaan data pengguna.",
      teknologi: ["Laravel", "PHP", "Supabase", "ESP32", "RFID RC522", "HC-SR04", "IoT"],
      linkDemo: "https://ta.myhost.id/E31231714/",
      linkRepo: "https://github.com/Rynn28/TA",
      gambarUrl: "assets/image2.png", // path gambar screenshot proyek
      statistik: {"Platform": "Website & IoT",
                  "Identifikasi": "RFID RC522",
                  "Database": "Supabase"
      },
    },

    // Tambah proyek lainnya sesuai kebutuhan...
  ],

  // ─── SERTIFIKASI & PELATIHAN ────────────────────────────────────
  sertifikasi: [
    {
      nama: "Junior Mobile Programmer",
      penerbit: "BNSP - LSP POLIJE",
      tahun: "2025",
      deskripsi: "Sertifikasi kompetensi nasional untuk perancangan, pengembangan, pengujian, dan debugging aplikasi mobile.",
    },
    // Tambah sertifikasi lainnya...
  ],

  // ─── KETERAMPILAN TEKNIS ────────────────────────────────────────
  keterampilan: {
    bahasa: ["Java", "C++", "JavaScript", "TypeScript", "Dart", "Python", "PHP", "SQL"],
    framework: ["Laravel", "Node.js", "Flutter", "Flask", "Express.js", "Arduino Framework"],
    tools: ["Git", "Figma", "VS Code", "Postman", "Docker", "Arduino IDE", "Fritzing"],
    database: ["MySQL", "PostgreSQL", "SQLite", "MongoDB"],
    lainnya: [
      "RESTful API",
      "Software Testing",
      "UI/UX Design",
      "Data Mining",
      "Agile/Scrum",
      "Keyword SEO Organic"
    ],
  },

  // ─── KONTAK & SOSIAL MEDIA ──────────────────────────────────────
  kontak: {
    email: "mohammadrian11@gmail.com",
    whatsapp: "+62 89601952516",
    github: "https://github.com/Rynn28",
    githubUsername: "Rynn28",
    linkedin: "https://www.linkedin.com/in/muhammad-ryan-a25556379/",
    instagram: "https://www.instagram.com/_ynryn_/",
    instagramHandle: "@_ynryn_",
    resumePdfUrl: "", // Taruh link PDF resume jika ada
  },
};
