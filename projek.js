
// DATA DUMMY: 3 projek untuk masing-masing dari 6 kategori kursus.
// Ganti nama, deskripsi, tools, level, peserta, dan gambar sesuai data projek asli.
// "image": isi path gambar (mis. "asset/project-bloom-brand-identity.webp");
// jika null, kartu menampilkan label "art" sebagai gantinya.

const projectData = [
  // WEB DEVELOPMENT
  {
    name: "KidzToon Landing Page",
    category: "Web Development",
    level: "Beginner",
    description: "Landing page website hiburan anak dengan tampilan ceria, navigasi sederhana, dan layout responsif.",
    tools: ["HTML", "CSS", "JavaScript"],
    student: "Nadia Putri",
    art: "KidzToon",
    image: null
  },
  {
    name: "Traveloka Mini Website",
    category: "Web Development",
    level: "Intermediate",
    description: "Website pemesanan perjalanan dengan halaman destinasi, daftar paket, dan komponen pencarian interaktif.",
    tools: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    student: "Raka Pratama",
    art: "TRAVEL SITE",
    image: null
  },
  {
    name: "Personal Portfolio Website",
    category: "Web Development",
    level: "Advanced",
    description: "Website portofolio profesional dengan beberapa halaman, animasi antarmuka, dan formulir kontak.",
    tools: ["React", "Tailwind CSS", "Vite"],
    student: "Dewi Anggraini",
    art: "PORTFOLIO",
    image: null
  },

  // WEB APP DEVELOPMENT
  {
    name: "SkillSpace Learning App",
    category: "Web App Development",
    level: "Beginner",
    description: "Aplikasi web katalog kursus yang menampilkan daftar kelas, detail materi, dan profil peserta.",
    tools: ["HTML", "CSS", "JavaScript"],
    student: "Han Sooyoung",
    art: "SKILLSPACE",
    image: null
  },
  {
    name: "TaskFlow Management",
    category: "Web App Development",
    level: "Intermediate",
    description: "Aplikasi manajemen tugas untuk membuat pekerjaan, mengatur status, dan memantau progres tim.",
    tools: ["React", "Node.js", "Express"],
    student: "Fajar Ramadhan",
    art: "TASKFLOW",
    image: null
  },
  {
    name: "ClinicCare Dashboard",
    category: "Web App Development",
    level: "Advanced",
    description: "Dashboard administrasi klinik untuk mengelola data pasien, jadwal konsultasi, dan ringkasan layanan.",
    tools: ["Next.js", "Node.js", "PostgreSQL"],
    student: "Alya Safitri",
    art: "CLINICCARE",
    image: null
  },

  // UI/UX DESIGN
  {
    name: "EventHub Mobile Experience",
    category: "UI/UX Design",
    level: "Beginner",
    description: "Desain aplikasi event dengan alur melihat acara, memilih tiket, dan melakukan registrasi.",
    tools: ["Figma", "User Flow", "Wireframe"],
    student: "Annisa Berliana",
    art: "EVENTHUB",
    image: null
  },
  {
    name: "EduConnect Learning Platform",
    category: "UI/UX Design",
    level: "Intermediate",
    description: "Rancangan platform belajar online dengan dashboard siswa, pencarian kelas, dan halaman materi.",
    tools: ["Figma", "Auto Layout", "Prototype"],
    student: "Clara Anindya",
    art: "EDUCONNECT",
    image: null
  },
  {
    name: "Finova Banking App",
    category: "UI/UX Design",
    level: "Advanced",
    description: "Desain aplikasi finansial dengan fokus pada kemudahan transaksi, keamanan, dan visualisasi pengeluaran.",
    tools: ["Figma", "FigJam", "Usability Testing"],
    student: "Rafi Mahendra",
    art: "FINOVA APP",
    image: null
  },

  // DATA ANALYSIS
  {
    name: "Retail Sales Report",
    category: "Data Analytics",
    level: "Beginner",
    description: "Analisis data penjualan sederhana untuk melihat produk terlaris, total pendapatan, dan tren bulanan.",
    tools: ["Microsoft Excel", "Pivot Table", "Charts"],
    student: "Bima Prakoso",
    art: "SALES REPORT",
    image: null
  },
  {
    name: "Customer Insight Dashboard",
    category: "Data Analytics",
    level: "Intermediate",
    description: "Dashboard segmentasi pelanggan untuk memahami perilaku pembelian dan membandingkan performa kategori.",
    tools: ["SQL", "Power BI", "Excel"],
    student: "Alya Safitri",
    art: "CUSTOMER DATA",
    image: null
  },
  {
    name: "E-Commerce Performance Analysis",
    category: "Data Analytics",
    level: "Advanced",
    description: "Analisis performa e-commerce dari data transaksi, retensi pelanggan, dan indikator pertumbuhan bisnis.",
    tools: ["Python", "Pandas", "Power BI"],
    student: "Kevin Aditya",
    art: "DATA INSIGHT",
    image: null
  },

  // DIGITAL MARKETING
  {
    name: "Bloom Social Media Plan",
    category: "Digital Marketing",
    level: "Beginner",
    description: "Perencanaan konten media sosial untuk memperkenalkan produk, membangun awareness, dan menjaga konsistensi brand.",
    tools: ["Canva", "Instagram", "Content Calendar"],
    student: "Sophia Latujuba",
    art: "BLOOM SOCIAL",
    image: null
  },
  {
    name: "Brand Growth Campaign",
    category: "Digital Marketing",
    level: "Intermediate",
    description: "Kampanye digital untuk meningkatkan jangkauan dan interaksi audiens melalui konten serta iklan berbayar.",
    tools: ["Meta Ads", "Google Analytics", "Canva"],
    student: "Sarah Putri",
    art: "BRAND GROWTH",
    image: "asset/project-brand-growth-campaign.webp"
  },
  {
    name: "SEO Website Optimization",
    category: "Digital Marketing",
    level: "Advanced",
    description: "Strategi optimasi website melalui riset kata kunci, audit SEO, dan evaluasi performa pencarian organik.",
    tools: ["Google Search Console", "Google Analytics", "Ahrefs"],
    student: "Andra Firmansyah",
    art: "SEO STRATEGY",
    image: null
  },

  // GRAPHIC DESIGN
  {
    name: "Bloom Brand Identity",
    category: "Graphic Design",
    level: "Beginner",
    description: "Identitas visual brand yang mencakup logo, palet warna, tipografi, dan contoh penerapan pada media promosi.",
    tools: ["Adobe Illustrator", "Canva"],
    student: "Maya Kirana",
    art: "BLOOM BRAND",
    image: "asset/project-bloom-brand-identity.webp"
  },
  {
    name: "Genet Product Campaign",
    category: "Graphic Design",
    level: "Intermediate",
    description: "Seri desain promosi produk digital dengan konsistensi visual untuk kebutuhan media sosial dan materi pemasaran.",
    tools: ["Adobe Photoshop", "Adobe Illustrator"],
    student: "Dito Ramadhan",
    art: "GENET CAMPAIGN",
    image: null
  },
  {
    name: "Editorial Illustration Series",
    category: "Graphic Design",
    level: "Advanced",
    description: "Seri ilustrasi editorial dengan eksplorasi komposisi, warna, dan gaya visual untuk kebutuhan publikasi.",
    tools: ["Adobe Illustrator", "Adobe Photoshop", "Procreate"],
    student: "Citra Permata",
    art: "ILLUSTRATION",
    image: null
  }
];

// MENGAMBIL ELEMEN HTML
const projectGrid = document.getElementById("project-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCount = document.getElementById("project-count");

// MEMBUAT CARD PROJEK
function projectCard(project) {

  const tools = project.tools.map(tool =>
    `<span class="tool-chip">${escapeHTML(tool)}</span>`
  ).join("");

  // Gambar bersifat opsional: tanpa gambar, hanya label "art" yang tampil
  const image = project.image
    ? `<img
          src="${escapeHTML(project.image)}"
          alt=""
          loading="lazy"
          onerror="this.style.display='none'"
        >`
    : "";

  return `
    <article class="project-card">

      <div class="project-art">
        ${image}
        <span class="art-label">
          ${escapeHTML(project.art)}
        </span>
      </div>

      <div class="project-content">

        <div class="project-meta">
          <span class="project-category">
            ${escapeHTML(project.category)}
          </span>

          <span class="project-level">
            ${escapeHTML(project.level)}
          </span>
        </div>

        <h3>${escapeHTML(project.name)}</h3>

        <p class="project-description">
          ${escapeHTML(project.description)}
        </p>

        <p class="tools-label">
          Tools yang digunakan
        </p>

        <div class="project-tools">
          ${tools}
        </div>

        <div class="project-student">
          Dibuat oleh
          <strong>${escapeHTML(project.student)}</strong>
        </div>

      </div>
    </article>
  `;
}

// FUNGSI FILTER DAN MENAMPILKAN PROJEK
function showProjects(category = "Semua") {

  const filtered = category === "Semua"
    ? projectData
    : projectData.filter(project =>
        project.category === category
      );

  projectGrid.innerHTML = filtered
    .map(projectCard)
    .join("");

  if (projectCount) {
    projectCount.textContent = `${filtered.length} projek`;
  }
}

// EVENT KLIK FILTER KATEGORI
filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    filterButtons.forEach(item => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });

    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

    showProjects(button.dataset.filter);

  });

});

// TAMPILKAN SELURUH PROJEK SAAT HALAMAN DIBUKA
showProjects();
