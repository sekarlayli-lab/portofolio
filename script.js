/* ===== DATA ===== */
const skills = [
  ['HTML & CSS', 95], ['JavaScript', 75], ['Bootstrap', 75], ['php', 70],
  ['Python', 65], ['SQL & MySQL', 80], ['flutter',70]
];
const projects = [
  { t: 'Liprary Digital', c: 'web', d: 'Situs Library Digital kecil untuk memudahkan orang mencari buku dengan keterangannya.', tech: 'HTML · JS · CSS', g: ['#6B3E26', '#C98B4B'] },
  { t: 'Pemesanan Hotel', c: 'mobile', d: 'Aplikasi pemesanan Hotel, tugas mata kuliah Pemrograman Mobile.', tech: 'Flutter · SQLite', g: ['#0F4C5C', '#5FA8A0'] },
  { t: 'Landing Page Sekolah', c: 'web', d: 'landing page sekolah, peta lokasi, dan blog sekolah.', tech: 'HTML · CSS · bootsrap', g: ['#7A2E4D', '#E8A5B8'] },
  { t: 'Catatan Keuangan', c: 'mobile', d: 'Pencatat pemasukan dan pengeluaran harian dengan ringkasan bulanan dan kategori.', tech: 'html · SQLite · php · CSS', g: ['#2D5A27', '#A7C957'] },
   { t: 'Kasir Ramen', c: 'mobile', d: 'Memasukan pemesanan, menghitung total pesanan dan total harga.', tech: 'html · SQLite · JS · CSS', g: ['#bd2a01', '#ff5709'] },
    { t: 'portfolio', c: 'web', d: 'berisikan bioodata diri ynag memiliki keahlian dan keterangan dalam suatu hal.', tech: 'html · JS · CSS · Bootsrap', g: ['#7abcf3', '#4a9cf3'] },
];
const labels = { web: 'Web', mobile: 'Mobile' };

/* ===== RENDER SKILLS ===== */
const skillList = document.getElementById('skillList');
skillList.innerHTML = skills.map(([n, v]) => `
  <div class="col-md-6">
    <div class="d-flex justify-content-between small fw-semibold mb-2"><span>${n}</span><span>${v}%</span></div>
    <div class="progress" role="progressbar" aria-label="${n}" aria-valuenow="${v}" aria-valuemin="0" aria-valuemax="100">
      <div class="progress-bar" data-w="${v}"></div>
    </div>
  </div>`).join('');
new IntersectionObserver((entries, obs) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.querySelectorAll('.progress-bar').forEach(b => b.style.width = b.dataset.w + '%');
    obs.unobserve(e.target);
  });
}, { threshold: 0.25 }).observe(skillList);

/* ===== RENDER & FILTER PROYEK ===== */
const grid = document.getElementById('projectGrid');
function renderProjects(f = 'all') {
  grid.innerHTML = projects.filter(p => f === 'all' || p.c === f).map(p => `
    <div class="col-sm-6 col-lg-4">
      <article class="card project-card">
        <div class="project-thumb" style="background:linear-gradient(135deg,${p.g[0]},${p.g[1]})">
          <span class="badge rounded-pill text-bg-light">${labels[p.c]}</span>
        </div>
        <div class="card-body">
          <h3 class="card-title h5 heading fw-bold">${p.t}</h3>
          <p class="card-text small text-body-secondary">${p.d}</p>
          <p class="small fw-semibold text-body-secondary mb-3">${p.tech}</p>
          <a href="#contact" class="small fw-semibold">Tanya soal proyek ini</a>
        </div>
      </article>
    </div>`).join('');
  document.querySelectorAll('.filter').forEach(b => {
    const on = b.dataset.f === f;
    b.classList.toggle('active-filter', on);
    b.setAttribute('aria-pressed', on);
  });
}
document.getElementById('filters').addEventListener('click', e => {
  const b = e.target.closest('.filter');
  if (b) renderProjects(b.dataset.f);
});
renderProjects();

/* ===== TUTUP MENU MOBILE SETELAH KLIK ===== */
const navMenu = document.getElementById('navMenu');
navMenu.addEventListener('click', e => {
  if (e.target.classList.contains('nav-link') && navMenu.classList.contains('show')) {
    bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
  }
});

/* ===== TEMA GELAP / TERANG ===== */
const root = document.documentElement;
let saved = null;
try { saved = localStorage.getItem('theme'); } catch (e) {}
root.dataset.bsTheme = saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
document.getElementById('themeBtn').addEventListener('click', () => {
  const next = root.dataset.bsTheme === 'dark' ? 'light' : 'dark';
  root.dataset.bsTheme = next;
  try { localStorage.setItem('theme', next); } catch (e) {}
});

/* ===== EFEK MENGETIK ===== */
const words = ['situs web yang rapi.', 'aplikasi yang berguna.', 'dashboard data.'];
const typed = document.getElementById('typed');
if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  typed.textContent = words[0];
} else {
  let w = 0, i = 0, deleting = false;
  (function tick() {
    const word = words[w];
    typed.textContent = word.slice(0, i);
    if (!deleting && i === word.length) { deleting = true; return setTimeout(tick, 1600); }
    if (deleting && i === 0) { deleting = false; w = (w + 1) % words.length; }
    i += deleting ? -1 : 1;
    setTimeout(tick, deleting ? 35 : 75);
  })();
}

/* ===== VALIDASI FORM KONTAK (Bootstrap) ===== */
const form = document.getElementById('contactForm');
const ok = document.getElementById('formOk');
form.addEventListener('submit', e => {
  e.preventDefault();
  const valid = form.checkValidity();
  form.classList.add('was-validated');
  ok.classList.toggle('d-none', !valid);
  if (valid) {
    ok.textContent = 'Pesan terkirim. Terima kasih, saya akan segera membalas.';
    form.reset();
    form.classList.remove('was-validated');
  }
});

document.getElementById('year').textContent = new Date().getFullYear();
