window.CV_DATA = {
  /* HOME */
  profile: {
    brandName: "Personal Digital CV",
    fullName: "Tanaya Chandra Kumala",
    fieldOfInterest: "Telecommunications Engineering Student",
    shortDescription:
      "Mendalami sistem komunikasi nirkabel, infrastruktur jaringan, dan pengolahan sinyal untuk menghadirkan solusi konektivitas yang andal dan efisien.",
    avatarUrl: "assets/profil.jpeg",

    // Tombol CV (dibuka di tab baru, tanpa mengunduh)
    cvUrl: "assets/CV-Tanaya-Chandra-Kumala.pdf",

    /* // Lencana kecil di atas nama
    badge: "Semester 7 · S.Tr Teknik Telekomunikasi · Polines", */

    /* floatingChips: [
      { icon: "wifi", label: "Cisco CCNA Courses" },
      { icon: "signal", label: "MikroTik & Fiber Optic" },
      { icon: "award", label: "IPK 3.70 / 4.00" }
    ] */
  },

  /* ABOUT */
  about: {
    statement:
      "Saya percaya koneksi terbaik lahir dari sinyal yang kuat, baik antar perangkat maupun antar manusia.",
    paragraphs: [
      "Saya mahasiswa Teknik Telekomunikasi yang tertarik pada jaringan komputer dan komunikasi nirkabel. Saya senang mempelajari hal baru, terutama melalui pelatihan dan proyek yang berkaitan dengan bidang tersebut.",
      "Di luar perkuliahan, saya aktif di organisasi dan pernah menjadi pelatih PMR. Pengalaman ini mengajarkan saya untuk bekerja sama, memimpin, dan berkomunikasi dengan baik. Saya ingin terus mengembangkan kemampuan di bidang telekomunikasi dan menerapkannya dalam dunia kerja."
    ],

    // Kartu info kecil di bawah paragraf. Icon: lihat ICONS di script.js
    facts: [
      { icon: "signal", title: "Teknik Telekomunikasi", note: "Fokus studi" },
      { icon: "heart", title: "Pelatih PMR", note: "Berbagi ilmu pertolongan pertama" },
      { icon: "wifi", title: "Jaringan Komputer", note: "Pelatihan bersertifikat" }
    ],

    pillars: [
      {
        label: "Minat",
        icon: "heart",
        type: "tags",
        items: [
          "Jaringan Komputer",
          "Broadcasting",
          "Antena"
        ]
      },
      {
        label: "Karakter",
        icon: "sparkles",
        type: "tags",
        items: ["Teliti", "Adaptif", "Bertanggung Jawab", "Kolaboratif", "Disiplin"]
      },
      {
        label: "Bidang yang Ingin Dikembangkan",
        icon: "compass",
        type: "list",
        items: [
          "Konfigurasi & Keamanan Jaringan",
          "Pemrograman untuk Otomasi Jaringan"
        ]
      },
      {
        label: "Tujuan Karier",
        icon: "target",
        type: "roadmap",
        steps: [
          { term: "Jangka pendek", text: "Memperoleh pengalaman kerja melalui magang di bidang telekomunikasi" },
          { term: "Jangka menengah", text: "Mengembangkan kompetensi sebagai Network Engineer" },
          { term: "Jangka panjang", text: "Menjadi tenaga profesional di bidang telekomunikasi yang kompeten dalam pengelolaan dan pengembangan jaringan" }
        ]
      }
    ]
  },

  /* EDUCATION */
  education: [
    {
      institution: "Politeknik Negeri Semarang",
      program: "S.Tr Teknik Telekomunikasi · Jurusan Teknik Elektro",
      period: "September 2023 – Sekarang",
      description:
        "Menempuh pendidikan S.Tr Teknik Telekomunikasi (semester 7) dengan mempelajari jaringan komputer, komunikasi data, dan pemrograman sebagai bekal untuk berkarier di bidang telekomunikasi.",
      gpa: "3.70 / 4.00",
      courses: ["Jaringan Komputer", "Pemrograman Web & Database", "Data Science", "Internet of Things"]
    },
    {
      institution: "SMA Negeri 9 Semarang",
      program: "Matematika dan Ilmu Pengetahuan Alam",
      period: "Juli 2020 – Juli 2023",
      description:
        "Menyelesaikan pendidikan MIPA sebagai dasar untuk melanjutkan studi di bidang Teknik Telekomunikasi."
    }
  ],

  /* SKILLS */
  skills: {
    hardSkills: [
      {
        name: "Jaringan Komputer",
        note: "Subnetting, topologi LAN, routing & switching, dan troubleshooting",
        icon: "wifi"
      },
      {
        name: "MikroTik & Fiber Optic",
        note: "Konfigurasi VLAN via Winbox, monitoring jaringan, dan perbaikan kabel fiber optic saat magang",
        icon: "layers"
      },
      {
        name: "Sistem Komunikasi Nirkabel",
        note: "Konsep modulasi, propagasi sinyal, dan dasar jaringan seluler",
        icon: "signal"
      },
      {
        name: "Pengolahan Sinyal",
        note: "Analisis sinyal dasar menggunakan Octave",
        icon: "terminal"
      },
      {
        name: "Data Science",
        note: "Memahami dasar analisis dan visualisasi data",
        icon: "layout"
      },
      {
        name: "Pemrograman Web & IoT",
        note: "PHP, MySQL, XAMPP, HTML, CSS, JavaScript, dan ESP32-CAM",
        icon: "code"
      }
    ],
    softSkills: [
      {
        name: "Kepemimpinan",
        note: "Berpengalaman mengoordinasikan anggota dan mengelola kegiatan organisasi",
        icon: "flag"
      },
      {
        name: "Komunikasi & Public Speaking",
        note: "Percaya diri menyampaikan materi di depan banyak orang",
        icon: "mic"
      },
      {
        name: "Kerja Sama Tim",
        note: "Mampu bekerja sama dan menjalankan tanggung jawab dalam tim",
        icon: "users"
      },
      {
        name: "Manajemen Waktu",
        note: "Menyeimbangkan kuliah, organisasi, dan kegiatan lain",
        icon: "clock"
      },
      {
        name: "Problem Solving",
        note: "Mampu menganalisis masalah dan menentukan solusi yang tepat",
        icon: "compass"
      },
      {
        name: "Adaptasi & Belajar Mandiri",
        note: "Mudah menyesuaikan diri dan terbuka untuk mempelajari hal baru",
        icon: "sparkles"
      }
    ]
  },

  /* EXPERIENCE */
  experience: [
    {
      tabLabel: "Magang",
      type: "Pengalaman Magang",
      icon: "briefcase",
      organization: "Dinas Komunikasi dan Informatika Kota Salatiga",
      role: "Mahasiswa Internship",
      period: "Februari 2026 – Mei 2026",
      summary:
        "Terlibat dalam kegiatan pemeliharaan jaringan, mulai dari perbaikan kabel fiber optic yang putus, hingga monitoring jaringan dan konfigurasi VLAN pada perangkat MikroTik.",
      responsibilities: [
        "Perbaikan kabel fiber optic yang putus",
        "Konfigurasi VLAN menggunakan Winbox untuk mengatasi VLAN ganda pada MikroTik",
        "Monitoring kondisi jaringan dan konektivitas"
      ],
      images: [
        { src: "assets/magang-1.png", alt: "Kegiatan magang"},
        { src: "assets/magang-2.jpeg", alt: "Kegiatan magang 2"}
      ]
    },
    {
      tabLabel: "Project Kuliah",
      type: "Project Perkuliahan",
      icon: "layers",
      organization: "Politeknik Negeri Semarang",
      role: "Project Kuliah",
      period: "2023 – Sekarang",
      summary:
        "Tiga project perkuliahan yang menggabungkan pemrograman web, perancangan jaringan, dan Internet of Things.",
      projectsLink: { href: "#projects", label: "Lihat semua project" }
    },
    {
      tabLabel: "Organisasi",
      type: "Pengalaman Organisasi",
      icon: "users",
      organization: "KSR PMI Unit Politeknik Negeri Semarang",
      role: "Kepala Bidang Pendidikan dan Pelatihan",
      period: "Mei 2025 – Juni 2026",
      summary:
        "Bertanggung jawab dalam perencanaan dan pelaksanaan kegiatan pendidikan serta pelatihan anggota KSR, termasuk pengelolaan materi dan koordinasi fasilitator",
      responsibilities: [
        "Merencanakan dan mengoordinasikan program Diklatsar dan Diklap",
        "Memperbarui materi serta mengatur pendelegasian fasilitator",
        "Mengelola pelaksanaan kegiatan internal maupun eksternal"
      ],
      images: [
        { src: "assets/ksr-1.jpeg", alt: "Kegiatan organisasi" },
        { src: "assets/ksr-2.jpeg", alt: "Kegiatan organisasi 2" },
        { src: "assets/ksr-3.jpeg", alt: "Kegiatan organisasi 3" }
      ]
    },
    {
      tabLabel: "Pelatih PMR",
      type: "Pengalaman Pelatih PMR",
      icon: "heart",
      organization: "SMP Negeri 12 Semarang",
      role: "Pelatih PMR (Palang Merah Remaja)",
      period: "Juni 2024 – Agustus 2025",
      summary:
        "Melatih anggota PMR dalam materi kepalangmerahan, mulai dari dasar pertolongan pertama hingga kesiapsiagaan menghadapi keadaan darurat",
      responsibilities: [
        "Menyusun dan menyampaikan materi pertolongan pertama dan kepalangmerahan",
        "Membimbing anggota saat simulasi, latihan lapangan, dan persiapan lomba",
        "Menanamkan nilai kemanusiaan, disiplin, dan kerja sama tim"
      ],
      images: [
        { src: "assets/pmr-1.jpeg", alt: "Pelatihan PMR 1" },
        { src: "assets/pmr-2.jpeg", alt: "Pelatihan PMR 2" },
        { src: "assets/pmr-3.jpeg", alt: "Pelatihan PMR 3" }
      ]
    }
  ],

  /* CERTIFICATES */
  projects: [
    {
      kind: "Pemrograman Web & Database",
      icon: "code",
      title: "Website Manajemen Penggunaan Air Warga",
      description:
        "Website berbasis PHP dan MySQL yang dijalankan di XAMPP sebagai local server untuk mendukung pengujian dan pengelolaan data pengguna.",
      tags: ["PHP", "MySQL", "XAMPP"]
    },
    {
      kind: "Jaringan Komputer",
      icon: "wifi",
      title: "Topologi Jaringan Gedung Perpustakaan Provinsi Jawa Tengah",
      description:
        "Merancang topologi jaringan gedung mencakup analisis kebutuhan, desain LAN, dan perhitungan spesifikasi perangkat untuk rancangan implementasi.",
      tags: ["Analisis Kebutuhan", "Desain LAN", "Spesifikasi Perangkat"]
    },
    {
      kind: "Internet of Things",
      icon: "signal",
      title: "Monitoring Fermentasi Sourdough Berbasis IoT",
      description:
        "Mengembangkan sistem IoT dengan ESP32-CAM, sensor suhu, dan sensor jarak untuk memantau fermentasi sourdough dengan pengiriman data real-time ke platform web.",
      tags: ["ESP32-CAM", "Sensor Suhu", "Sensor Jarak", "Web Real-time"]
    }
  ],

  certificates: [
    {
      title: "CCNA: Introduction to Networks",
      issuer: "Cisco Networking Academy",
      date: "Januari 2025",
      image: "assets/jarkom-1.jpg"
    },
    {
      title: "CCNA: Switching, Routing, and Wireless Essentials",
      issuer: "Cisco Networking Academy",
      date: "Juni 2025",
      image: "assets/jarkom-2.jpg"
    },
    {
      title: "CCNA: Enterprise Networking, Security, and Automation",
      issuer: "Cisco Networking Academy",
      date: "Februari 2026",
      image: "assets/jarkom-lanjut-1.jpg"
    },
    {
      title: "Sertifikat Magang",
      issuer: "Dinas Komunikasi dan Informatika Kota Salatiga",
      date: "Juni 2026",
      image: "assets/sertifikat-magang.jpeg"
    }
  ],

  /* CONTACT */
  contact: {
    intro:
      "Punya peluang magang, proyek kolaborasi, atau sekadar ingin bertukar ide di bidang telekomunikasi? Jangan ragu menyapa, saya senang berdiskusi.",
    email: "tanayacandrakumala@gmail.com",
    location: "Kota Semarang, Jawa Tengah",
    instagram: {
      label: "Instagram",
      handle: "@tanaya.chdr",
      url: "https://instagram.com/tanaya.chdr"
    },
    github: {
      label: "GitHub",
      handle: "github.com/tanayachandra",
      url: "https://github.com/tanayachandra"
    }
  }
};
