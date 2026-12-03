const lv=['Beginner','Intermediate','Advanced'];
const data=[
 ['Graphic Design Fundamentals','Pelajari dasar desain grafis untuk membuat visual yang menarik dan komunikatif.'],
 ['Creative Design & Branding','Tingkatkan kemampuan branding, komunikasi visual, dan pembuatan konten digital yang kreatif.'],
 ['Professional Graphic Design','Kembangkan kemampuan desain profesional melalui proyek branding dan campaign terintegrasi.'],
 ['Digital Marketing Fundamentals','Pelajari dasar pemasaran digital dan cara membangun kehadiran sebuah brand di platform online.'],
 ['Digital Marketing Strategy','Kembangkan kemampuan strategi pemasaran digital, perencanaan campaign, dan analisis performa.'],
 ['Digital Marketing','Pelajari strategi digital marketing tingkat lanjut untuk merancang campaign berbasis data.'],
 ['UI/UX Design Fundamentals','Pelajari dasar UI dan UX untuk menciptakan tampilan aplikasi yang menarik.'],
 ['UI/UX Design & Prototyping','Kembangkan kemampuan membuat wireframe, prototype interaktif, dan desain untuk user.'],
 ['Professional UI/UX Design','Rancang pengalaman digital profesional melalui riset pengguna, design system, dan usability testing.'],
 ['Web Development Fundamentals','Pelajari dasar HTML, CSS, dan JavaScript untuk membangun website sederhana dari nol.'],
 ['Front-End Web Development','Membuat website interaktif dan responsif menggunakan teknologi front-end modern.'],
 ['Full-Stack Web Development','Kuasai pengembangan aplikasi web secara menyeluruh mulai dari front-end hingga back-end.'],
 ['Mobile App Development','Pelajari dasar pembuatan aplikasi mobile dan pahami proses pengembangan aplikasi dari awal.'],
 ['Mobile App Development','Kembangkan aplikasi mobile interaktif dengan integrasi antarmuka dan pengelolaan data.'],
 ['Mobile App Development','Bangun aplikasi mobile kompleks dengan fitur modern dan arsitektur aplikasi yang terstruktur.'],
 ['Data Analytics Fundamentals','Pelajari dasar pengolahan dan analisis data untuk informasi dan menemukan insight sederhana.'],
 ['Data Analytics & Visualization','Kembangkan kemampuan mengolah, menganalisis, dan memvisualisasikan data.'],
 ['Advanced Data Analytics','Kuasai analisis data lanjutan untuk menghasilkan insight strategis.']
];
const FD=[
 {tools:'Illustrator · Photoshop · Canva',m:['Prinsip desain & tata letak','Warna & tipografi','Ilustrasi vektor','Editing foto','Branding & logo','Portofolio campaign']},
 {tools:'Canva · Google Analytics · Meta Ads',m:['Dasar pemasaran digital','Konten media sosial','SEO & riset kata kunci','Iklan berbayar','Analisis performa','Strategi campaign']},
 {tools:'Figma · FigJam',m:['Dasar UI & UX','Riset pengguna','Wireframe','Prototype interaktif','Design system','Usability testing']},
 {tools:'HTML · CSS · JavaScript',m:['HTML dasar','CSS & layout responsif','JavaScript dasar','DOM & interaksi','Framework & API','Deploy aplikasi']},
 {tools:'Flutter · Dart · Firebase',m:['Dasar pemrograman mobile','Widget & layout','State & navigasi','Penyimpanan data','Integrasi API','Rilis aplikasi']},
 {tools:'Excel · Python · Power BI',m:['Dasar data & spreadsheet','Membersihkan data','Statistik dasar','Visualisasi data','Python untuk analisis','Dashboard & insight']}
];

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const F=[['Graphic Design','🎨'],['Digital Marketing','📣'],['UI/UX Design','🧩'],['Web Development','🌐'],['Mobile App Development','📱'],['Data Analytics','📊']];
/* Harga, durasi, dan jumlah modul di bawah ini CONTOH — sesuaikan dengan data asli */
const HARGA=[650000,850000,1100000],DUR=['6 Minggu','10 Minggu','14 Minggu'],MOD=[7,16,20];
const C=data.map((d,i)=>({i,n:d[0].trim(),t:d[1],l:lv[i%3],f:Math.floor(i/3),p:HARGA[i%3]}));
const rp=n=>'Rp '+n.toLocaleString('id-ID');
const PJ=[['Graphic Design','Bloom Brand Identity','Identitas visual brand berupa logo, palet warna, dan media promosi.','Illustrator · Photoshop'],['Digital Marketing','Brand Growth Campaign','Kampanye digital untuk meningkatkan jangkauan dan interaksi brand.','Canva · Google Trends'],['Data Analytics','Sales Insight Dashboard','Dashboard untuk menganalisis performa dan tren penjualan.','Python · Excel · Power BI'],['UI/UX Design','EduLearn App Design','Desain aplikasi e-learning dengan pengalaman pengguna yang nyaman.','Figma · FigJam'],['Web Development','Nexora Blog Website','Website blog teknologi dengan fitur manajemen artikel dan tampilan responsif.','HTML · CSS · Bootstrap'],['Mobile App Development','FitTrack Mobile App','Aplikasi untuk memantau aktivitas olahraga dan kebugaran pengguna.','Flutter · Dart · Firebase']];
const STEPS=[['Memilih Kursus','Menentukan bidang yang diminati'],['Belajar Materi','Akses materi secara online, lengkap, terstruktur, dan bisa konsultasi dengan mentor'],['Praktik','Mengerjakan latihan dan projek'],['Membuat Project','Membangun portofolio'],['Mendapatkan Sertifikat','Mendapatkan bukti bahwa sudah menyelesaikan kursus']];

/* ===== GAMBAR: taruh file di folder gambar/ dengan nama seperti di BACA-SAYA.txt (jpg/png/webp). Tidak ada file = tampil ikon bawaan ===== */
const IMG=n=>`<img src="gambar/${n}.jpg" data-n="${n}" alt="" loading="lazy" onerror="imgErr(this)">`;
function imgErr(i){const e=['png','webp','jpeg'],k=+(i.dataset.k||0);if(k<e.length){i.dataset.k=k+1;i.src='gambar/'+i.dataset.n+'.'+e[k]}else i.remove()}
const ph=(n,h,em)=>`<div class="ph" style="height:${h}px"><span>${em||''}</span>${IMG(n)}</div>`;
const courseCard=c=>`<article class="card">${ph('kursus-'+(c.i+1),160,F[c.f][1])}<div class="body"><span class="tag">${c.l}</span><h3>${c.n}</h3><p>${c.t}</p><a class="btn out" href="detail-kursus.html?id=${c.i}">Lihat Kursus</a></div></article>`;
const cta=(t,p,b2)=>`<section><div class="wrap cta"><h2>${t}</h2><p>${p}</p><div class="row"><a class="btn" href="pendaftaran.html">Daftar Sekarang</a><a class="btn out" href="kontak.html">${b2||'Hubungi Kami'}</a></div></div></section>`;
const CTA1=cta('Siap Memulai Perjalanan Digitalmu?','Tingkatkan kemampuanmu dan mulai perjalanan menuju dunia digital.<br>Pilih bidang yang ingin kamu pelajari dan mulai membangun portofolio profesional.');

/* ===== TEMA (gelap bawaan sesuai desain, terang opsional) ===== */
function applyTheme(t){document.documentElement.dataset.theme=t;const b=$('#theme');if(b){b.textContent=t==='dark'?'☀️':'🌙';b.setAttribute('aria-pressed',t==='dark')}}
function themeInit(){let t;try{t=localStorage.getItem('nx-theme')}catch(e){}t=t||'dark';applyTheme(t);const b=$('#theme');if(b)b.onclick=()=>{t=t==='dark'?'light':'dark';applyTheme(t);try{localStorage.setItem('nx-theme',t)}catch(e){}}}

/* ===== HEADER & FOOTER ===== */
const NAV=[['Home','index.html'],['Kursus','kursus.html'],['Alur Belajar','alur-belajar.html'],['Mentor','mentor.html'],['Projek','projek.html'],['Tentang Kami','tentang-kami.html'],['Kontak','kontak.html']];
function chrome(active){
  $('#hdr').innerHTML=`<div class="wrap nav"><a href="index.html" class="logo">Nexora<span>Academy</span></a><nav class="links" id="links" aria-label="Navigasi utama">${NAV.map(n=>`<a href="${n[1]}"${n[0]===active?' class="on" aria-current="page"':''}>${n[0]}</a>`).join('')}</nav><div class="row" style="flex-wrap:nowrap;align-items:center"><button class="icon" id="theme" aria-label="Ganti tema terang atau gelap">☀️</button><a href="pendaftaran.html" class="btn dft">Daftar Sekarang</a><button class="icon burger" id="burger" aria-label="Buka menu" aria-expanded="false">☰</button></div></div>`;
  const li=a=>a.map(x=>`<li><a href="${x[1]}">${x[0]}</a></li>`).join('');
  $('#ftr').innerHTML=`<div class="wrap"><div class="fgrid"><div><h4>Nexora Academy</h4><p style="max-width:172px">Bangun keterampilan digital dan wujudkan potensimu bersama Nexora Academy.</p></div><div><h4>Navigasi</h4><ul>${li(NAV.slice(0,6).map(n=>n[0]==='Projek'?['Project',n[1]]:n))}</ul></div><div><h4>Program Kursus</h4><ul>${li(F.map((f,i)=>[f[0]==='Mobile App Development'?f[0]:f[0],'kursus.html?bidang='+i]).sort((a,b)=>['Web Development','Mobile App Development','UI/UX Design','Data Analytics','Digital Marketing','Graphic Design'].indexOf(a[0])-['Web Development','Mobile App Development','UI/UX Design','Data Analytics','Digital Marketing','Graphic Design'].indexOf(b[0])))}</ul></div><div><h4>Contact</h4><ul><li>✉️ hello@nexoraacademy.id</li><li>💬 +62 812 3456 7890</li><li>🌐 nexora.academy</li></ul></div></div><div class="fbot"><span>© 2026 Nexora Academy. All rights reserved.</span><div><span>Terms of Service</span><span>Privacy Policy</span></div></div></div>`;
  themeInit();
  $('#burger').onclick=e=>{const o=$('#links').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o)};
}

/* ===== PENYIMPANAN PENDAFTARAN =====
   Selalu disimpan di browser ini (lihat admin.html). Isi SHEET_URL (lihat apps-script.gs) agar juga masuk ke Google Sheet. */
const SHEET_URL='';
const KEY_DAFTAR='nx-pendaftar';
function getPendaftar(){try{return JSON.parse(localStorage.getItem(KEY_DAFTAR))||[]}catch(e){return[]}}
function setPendaftar(l){try{localStorage.setItem(KEY_DAFTAR,JSON.stringify(l));return true}catch(e){return false}}
async function simpanPendaftar(row){
  const l=getPendaftar();l.push(row);setPendaftar(l);
  if(!SHEET_URL)return 'lokal';
  try{await fetch(SHEET_URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},body:JSON.stringify(row)});return 'sheet'}catch(e){return 'lokal'}
}
