
// Foto mentor: isi "image" dengan path file, mis. "asset/mentor-rizky.webp".
// Jika kosong / file tidak ditemukan, otomatis tampil avatar inisial nama.
const mentorData = [

  // =================================
  // WEB DEVELOPMENT
  // =================================

  {
    name: "Rizky Pratama",
    role: "Senior Web Developer",
    company: "TechNova",
    category: "Web Development",
    specialty: "Fullstack Developer",
    experience: "5+ Tahun",
    summary: "Menguasai HTML, CSS, JavaScript, dan pengembangan website modern.",
    image: null
  },
  {
    name: "Jonathan Sterling",
    role: "Senior Software Engineer",
    company: "DigitalWorks",
    category: "Web Development",
    specialty: "Frontend Developer",
    experience: "15+ Tahun",
    summary: "Berpengalaman membangun website responsif dan antarmuka interaktif.",
    image: null
  },
  {
    name: "Nadia Wijaya",
    role: "Backend Developer",
    company: "CodeSphere",
    category: "Web Development",
    specialty: "Backend Developer",
    experience: "5+ Tahun",
    summary: "Berfokus pada database, API, dan pengembangan sistem backend.",
    image: null
  },

  // =================================
  // WEB APP DEVELOPMENT
  // =================================

  {
    name: "Dimas Arya",
    role: "Senior Web App Developer",
    company: "AppTech",
    category: "Web App Development",
    specialty: "React Developer",
    experience: "7+ Tahun",
    summary: "Membangun aplikasi web interaktif menggunakan teknologi frontend modern.",
    image: null
  },
  {
    name: "Kevin Aditya",
    role: "Fullstack Engineer",
    company: "CloudWorks",
    category: "Web App Development",
    specialty: "Node.js Developer",
    experience: "6+ Tahun",
    summary: "Berpengalaman mengembangkan aplikasi web dengan sistem backend terintegrasi.",
    image: null
  },
  {
    name: "Putri Maharani",
    role: "Web Application Engineer",
    company: "NextDigital",
    category: "Web App Development",
    specialty: "Database & API",
    experience: "5+ Tahun",
    summary: "Membimbing pengembangan aplikasi web, integrasi API, dan pengelolaan database.",
    image: null
  },

  // =================================
  // UI/UX DESIGN
  // =================================

  {
    name: "Annisa Berliana",
    role: "Lead UI/UX Designer",
    company: "Creative Studio",
    category: "UI/UX Design",
    specialty: "Interaction Design",
    experience: "4+ Tahun",
    summary: "Berfokus pada wireframe, prototyping, dan desain antarmuka pengguna.",
    image: null
  },
  {
    name: "Clara Anindya",
    role: "Product Designer",
    company: "DesignLab",
    category: "UI/UX Design",
    specialty: "Product Design",
    experience: "6+ Tahun",
    summary: "Membimbing proses product discovery, user journey, dan desain produk digital.",
    image: null
  },
  {
    name: "Rafi Mahendra",
    role: "UX Researcher",
    company: "Pixel Studio",
    category: "UI/UX Design",
    specialty: "UX Research",
    experience: "4+ Tahun",
    summary: "Menguasai riset pengguna, usability testing, dan evaluasi pengalaman pengguna.",
    image: null
  },

  // =================================
  // DATA ANALYTICS
  // =================================

  {
    name: "Alya Safitri",
    role: "Senior Data Analyst",
    company: "InsightWorks",
    category: "Data Analytics",
    specialty: "Data Visualization",
    experience: "5+ Tahun",
    summary: "Mengolah data menjadi dashboard dan insight untuk pengambilan keputusan.",
    image: null
  },
  {
    name: "Bima Prakoso",
    role: "Business Intelligence Analyst",
    company: "DataVision",
    category: "Data Analytics",
    specialty: "Power BI & SQL",
    experience: "8+ Tahun",
    summary: "Berpengalaman dalam SQL, spreadsheet, dan visualisasi data bisnis.",
    image: null
  },
  {
    name: "Dewi Anggraini",
    role: "Data Scientist",
    company: "Analytica",
    category: "Data Analytics",
    specialty: "Data Processing",
    experience: "6+ Tahun",
    summary: "Membimbing analisis data, pengolahan dataset, dan interpretasi hasil analisis.",
    image: null
  },

  // =================================
  // DIGITAL MARKETING
  // =================================

  {
    name: "Sophia Latujuba",
    role: "Senior Digital Marketing",
    company: "TechNova",
    category: "Digital Marketing",
    specialty: "Social Media Marketing",
    experience: "5+ Tahun",
    summary: "Membantu brand menyusun strategi konten dan kampanye digital.",
    image: null
  },
  {
    name: "Sarah Putri",
    role: "Performance Marketing Lead",
    company: "GrowthLab",
    category: "Digital Marketing",
    specialty: "Ads Strategy",
    experience: "6+ Tahun",
    summary: "Berfokus pada strategi iklan digital, analisis performa, dan optimasi konversi.",
    image: null
  },
  {
    name: "Andra Firmansyah",
    role: "SEO & Content Strategist",
    company: "DigitalGrowth",
    category: "Digital Marketing",
    specialty: "SEO Specialist",
    experience: "7+ Tahun",
    summary: "Mengembangkan strategi SEO, konten digital, dan pertumbuhan organik.",
    image: null
  },

  // =================================
  // GRAPHIC DESIGN
  // =================================

  {
    name: "Maya Kirana",
    role: "Visual Communication Designer",
    company: "StudioKreasi",
    category: "Graphic Design",
    specialty: "Brand Identity",
    experience: "5+ Tahun",
    summary: "Berfokus pada identitas visual, tipografi, dan sistem desain sebuah brand.",
    image: null
  },
  {
    name: "Dito Ramadhan",
    role: "Senior Graphic Designer",
    company: "CreativeWorks",
    category: "Graphic Design",
    specialty: "Digital Illustration",
    experience: "8+ Tahun",
    summary: "Mendampingi pembuatan ilustrasi, materi promosi, dan desain editorial.",
    image: null
  },
  {
    name: "Citra Permata",
    role: "Art Director",
    company: "Visual Studio",
    category: "Graphic Design",
    specialty: "Art Direction",
    experience: "9+ Tahun",
    summary: "Mengarahkan konsep visual dan kampanye kreatif dari ide hingga produksi.",
    image: null
  }

];

// =================================
// ELEMENT HTML
// =================================

const grid = document.getElementById("mentor-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const categoryTitle = document.getElementById("category-title");
const mentorCount = document.getElementById("mentor-count");

// =================================
// FUNGSI BANTU
// =================================

// Inisial nama, mis. "Rizky Pratama" -> "RP"
function initials(name) {
  return name
    .split(" ")
    .slice(0, 2)
    .map(part => part[0])
    .join("")
    .toUpperCase();
}

// Avatar inisial (dipakai jika foto kosong atau gagal dimuat)
function avatarHTML(name) {
  return `
    <div class="mentor-photo initials"
      role="img"
      aria-label="Avatar ${escapeHTML(name)}">
      ${escapeHTML(initials(name))}
    </div>
  `;
}

// =================================
// MEMBUAT KARTU MENTOR
// =================================

function createMentorCard(mentor) {

  const photo = mentor.image
    ? `
      <img
        class="mentor-photo"
        src="${escapeHTML(mentor.image)}"
        alt="Foto ${escapeHTML(mentor.name)}"
        data-name="${escapeHTML(mentor.name)}"
        loading="lazy"
      >
    `
    : avatarHTML(mentor.name);

  return `
    <article class="mentor-card">

      <div class="mentor-top">

        ${photo}

        <div class="mentor-info">
          <h3>${escapeHTML(mentor.name)}</h3>
          <p>
            ${escapeHTML(mentor.role)}<br>
            at ${escapeHTML(mentor.company)}
          </p>
        </div>

      </div>

      <div class="tags">
        <span class="tag">${escapeHTML(mentor.category)}</span>
        <span class="tag">${escapeHTML(mentor.specialty)}</span>
      </div>

      <div class="experience">
        <strong>${escapeHTML(mentor.experience)} Pengalaman</strong>
        ${escapeHTML(mentor.summary)}
      </div>

    </article>
  `;
}

// =================================
// FILTER DAN TAMPILKAN MENTOR
// =================================

function renderMentors(category = "Semua") {

  let visibleMentors;

  if (category === "Semua") {
    visibleMentors = mentorData;
    categoryTitle.textContent = "Semua Mentor";
  } else {
    visibleMentors = mentorData.filter(
      mentor => mentor.category === category
    );

    categoryTitle.textContent = "Mentor " + category;
  }

  grid.innerHTML = visibleMentors
    .map(mentor => createMentorCard(mentor))
    .join("");

  mentorCount.textContent =
    visibleMentors.length + " Mentor";

  // Jika foto gagal dimuat, ganti dengan avatar inisial
  grid.querySelectorAll("img.mentor-photo").forEach(img => {
    img.addEventListener("error", () => {
      img.outerHTML = avatarHTML(img.dataset.name);
    }, { once: true });
  });

}

// =================================
// EVENT FILTER KATEGORI
// =================================

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    filterButtons.forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    const selectedCategory = button.dataset.filter;

    renderMentors(selectedCategory);

  });

});
// =================================
// TAMPILKAN SEMUA MENTOR
// SAAT HALAMAN DIBUKA
// =================================

renderMentors("Semua");
