/* ============================================================
   TAMAN BUNGA — JavaScript
   ============================================================ */

// ============================================================
// ⚙️  KONFIGURASI — Edit bagian ini untuk personalisasi!
// ============================================================
const CONFIG = {
  // Nama pacarmu (akan muncul di berbagai tempat)
  namaPacar: "Ela",

  // Tanggal mulai pacaran (format: YYYY-MM-DD)
  tanggalMulai: "2024-04-09",

  // Pesan di surat cinta (kamu bisa edit paragraf di index.html juga)
  // Tanda tangan surat
  namaPengirim: "Devin",

  // Kenangan / momen spesial
  memories: [
    {
      icon: "🌅",
      title: "Pertama Kali Bertemu",
      desc: "Solo, menjadi saksi atas pertemuan pertama kita. Lokananta menjadi tempat di mana setiap perjalanan baru dimulai. Senang rasanya!"
    },
    {
      icon: "🎂",
      title: "Ulang Tahun Pertama Adek Dengan Mas",
      desc: "Melihat senyummu di hari ulang tahunmu adalah hadiah paling indah untukku. Hadiah pertamaku ketika adek di Bali, disambut dengan sangat menyenangkan dari adek dengan penuh tangis haru dan senang. Terima kasih sudah diterima dengan sangat baik! <3"
    },
    {
      icon: "😿",
      title: "Perpisahan Awal",
      desc: "Setelah dari Solo, kembali berpisah untuk beberapa bulan lamanya."
    },
    {
      icon: "🍜",
      title: "Makan Bersama",
      desc: "Makanan apapun terasa lebih enak kalau dinikmati bareng adek. Keinget bawa makanan dari Jogja ke Magelang, adek seneng makan di kos hehe.."
    },
    {
      icon: "🌟",
      title: "Tertawa",
      desc: "Tawa kamu adalah suara terindah yang pernah aku dengar. Aku ingin terus tertawa bersama."
    },
    {
      icon: "🤝",
      title: "Selalu Bareng",
      desc: "Di saat senang maupun susah, kita selalu ada untuk satu sama lain. Bahkan ketika suasana sedang tidak saling baik, kita tetap memilih bersama.."
    }
  ]
};

// ============================================================
// 🌸  DATA BUNGA
// ============================================================
const FLOWERS = [
  {
    emoji: "🌸",
    name: "Sakura",
    tag: "Keindahan",
    color: "#f9a8d4",
    message: "Seperti bunga sakura yang hanya mekar sebentar tapi begitu indah, setiap momen bersamamu adalah keajaiban yang aku syukuri."
  },
  {
    emoji: "🌹",
    name: "Mawar Merah",
    tag: "Cinta",
    color: "#f43f6e",
    message: "Mawar merah untuk cinta yang mendalam. Kamu adalah orang yang paling aku cintai di dunia ini, dan itu tidak akan pernah berubah."
  },
  {
    emoji: "🌷",
    name: "Tulip",
    tag: "Kasih Sayang",
    color: "#fb7fa8",
    message: "Tulip melambangkan kasih sayang yang tulus. Kasih sayangku untukmu adalah tulus, tanpa syarat, dan selamanya."
  },
  {
    emoji: "🌼",
    name: "Daisy",
    tag: "Kegembiraan",
    color: "#fbbf24",
    message: "Daisy melambangkan kegembiraan dan keceriaan. Kamu selalu bisa membuat hariku menjadi lebih cerah hanya dengan senyumanmu."
  },
  {
    emoji: "🌺",
    name: "Hibiscus",
    tag: "Pesona",
    color: "#ef4444",
    message: "Seperti hibiscus yang memesona semua orang yang melihatnya, kamu selalu berhasil memikat hatiku setiap saat."
  },
  {
    emoji: "💐",
    name: "Buket Bunga",
    tag: "Spesial",
    color: "#a855f7",
    message: "Buket bunga spesial ini mewakili semua rasa yang tidak bisa aku ucapkan dengan kata-kata. Kamu segalanya bagiku."
  },
  {
    emoji: "🌻",
    name: "Bunga Matahari",
    tag: "Kebahagiaan",
    color: "#f59e0b",
    message: "Seperti bunga matahari yang selalu menghadap matahari, aku selalu menghadap ke kamu — sumber cahaya dan kebahagiaanku."
  },
  {
    emoji: "🪷",
    name: "Lotus",
    tag: "Keanggunan",
    color: "#ec4899",
    message: "Lotus tumbuh indah meski dari lumpur. Kamu mengajarkanku bahwa keindahan sejati tumbuh dari perjuangan. Kamu sangat kuat dan anggun."
  }
];

// ============================================================
// 🍂  PETAL RAIN
// ============================================================
function createPetals() {
  const container = document.getElementById('petals-container');
  const colors = ['#fce7f0', '#fb7fa8', '#f9a8d4', '#fda4af', '#fbcfe8', '#e9d5ff', '#ddd6fe'];
  const count = window.innerWidth < 600 ? 14 : 24;

  for (let i = 0; i < count; i++) {
    const petal = document.createElement('div');
    petal.classList.add('petal');

    const size = Math.random() * 14 + 8;
    const left = Math.random() * 100;
    const delay = Math.random() * 12;
    const duration = Math.random() * 8 + 10;
    const color = colors[Math.floor(Math.random() * colors.length)];

    Object.assign(petal.style, {
      left: `${left}%`,
      width: `${size}px`,
      height: `${size * 0.6}px`,
      background: color,
      animationDelay: `${delay}s`,
      animationDuration: `${duration}s`,
    });

    container.appendChild(petal);
  }
}

// ============================================================
// 🌸  HERO FLOWER (SVG generated)
// ============================================================
function drawHeroFlower(containerId) {
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 200 200");
  svg.style.cssText = "width:100%;height:100%";

  const petalsData = [
    { cx: 100, cy: 55, rx: 22, ry: 40, rotate: 0 },
    { cx: 100, cy: 55, rx: 22, ry: 40, rotate: 45 },
    { cx: 100, cy: 55, rx: 22, ry: 40, rotate: 90 },
    { cx: 100, cy: 55, rx: 22, ry: 40, rotate: 135 },
    { cx: 100, cy: 55, rx: 22, ry: 40, rotate: 180 },
    { cx: 100, cy: 55, rx: 22, ry: 40, rotate: 225 },
    { cx: 100, cy: 55, rx: 22, ry: 40, rotate: 270 },
    { cx: 100, cy: 55, rx: 22, ry: 40, rotate: 315 },
  ];

  petalsData.forEach((p, i) => {
    const g = document.createElementNS(svgNS, "g");
    g.setAttribute("transform", `rotate(${p.rotate}, 100, 100)`);
    const el = document.createElementNS(svgNS, "ellipse");
    el.setAttribute("cx", "100"); el.setAttribute("cy", "65");
    el.setAttribute("rx", "18"); el.setAttribute("ry", "36");
    el.setAttribute("fill", i % 2 === 0 ? "#f43f6e" : "#fb7fa8");
    el.setAttribute("opacity", "0.85");
    g.appendChild(el);
    svg.appendChild(g);
  });

  // Center circle
  const center = document.createElementNS(svgNS, "circle");
  center.setAttribute("cx", "100"); center.setAttribute("cy", "100");
  center.setAttribute("r", "18");
  center.setAttribute("fill", "#fbbf24");
  svg.appendChild(center);

  // Stamen dots
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * 2 * Math.PI;
    const dot = document.createElementNS(svgNS, "circle");
    dot.setAttribute("cx", 100 + 10 * Math.cos(angle));
    dot.setAttribute("cy", 100 + 10 * Math.sin(angle));
    dot.setAttribute("r", "3");
    dot.setAttribute("fill", "#f59e0b");
    svg.appendChild(dot);
  }

  document.getElementById(containerId).appendChild(svg);
}

// ============================================================
// 🌺  RENDER FLOWER GRID
// ============================================================
function renderFlowers() {
  const grid = document.getElementById('flowersGrid');
  FLOWERS.forEach((flower, index) => {
    const card = document.createElement('div');
    card.className = 'flower-card reveal';
    card.style.animationDelay = `${index * 0.08}s`;
    card.innerHTML = `
      <div class="flower-svg" style="font-size:90px;line-height:1;text-align:center;">${flower.emoji}</div>
      <div class="flower-name">${flower.name}</div>
      <div class="flower-tag">${flower.tag}</div>
    `;
    card.addEventListener('click', () => openModal(flower));
    grid.appendChild(card);
  });
}

// ============================================================
// 💌  LOVE LETTER
// ============================================================
function initLetter() {
  const envelope = document.getElementById('envelope');
  const letterContent = document.getElementById('letterContent');
  const dateEl = document.getElementById('letterDate');

  // Set date
  const options = { day: 'numeric', month: 'long', year: 'numeric' };
  dateEl.textContent = new Date().toLocaleDateString('id-ID', options);

  envelope.addEventListener('click', () => {
    envelope.style.display = 'none';
    letterContent.classList.add('open');
  });
}

// ============================================================
// ⏱️  COUNTDOWN
// ============================================================
function initCountdown() {
  const startDate = new Date(CONFIG.tanggalMulai);

  function updateClock() {
    const now = new Date();
    const diff = now - startDate;

    if (diff < 0) {
      document.getElementById('days').textContent = '???';
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const seconds = totalSeconds % 60;
    const totalMinutes = Math.floor(totalSeconds / 60);
    const minutes = totalMinutes % 60;
    const totalHours = Math.floor(totalMinutes / 60);
    const hours = totalHours % 24;
    const days = Math.floor(totalHours / 24);

    document.getElementById('days').textContent = String(days).padStart(3, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
  }

  updateClock();
  setInterval(updateClock, 1000);
}

// ============================================================
// 📸  RENDER MEMORIES
// ============================================================
function renderMemories() {
  const container = document.getElementById('memoryCards');
  CONFIG.memories.forEach((mem, i) => {
    const card = document.createElement('div');
    card.className = 'memory-card reveal';
    card.innerHTML = `
      <div class="memory-icon">${mem.icon}</div>
      <div class="memory-title">${mem.title}</div>
      <div class="memory-desc">${mem.desc}</div>
    `;
    container.appendChild(card);
  });
}

// ============================================================
// 🪟  MODAL
// ============================================================
function openModal(flower) {
  document.getElementById('modalFlower').textContent = flower.emoji;
  document.getElementById('modalTitle').textContent = flower.name;
  document.getElementById('modalMessage').textContent = flower.message;
  document.getElementById('modalOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

// ============================================================
// 💖  HEART CLICK EFFECT
// ============================================================
function initHeart() {
  const heart = document.getElementById('heartBeat');
  heart.addEventListener('click', () => {
    // Spawn mini hearts
    for (let i = 0; i < 8; i++) {
      spawnMiniHeart();
    }
    heart.style.transform = 'scale(1.4)';
    setTimeout(() => { heart.style.transform = ''; }, 300);
  });
}

function spawnMiniHeart() {
  const heart = document.createElement('div');
  heart.textContent = '❤️';
  const size = Math.random() * 20 + 16;
  const angle = Math.random() * 360;
  const distance = Math.random() * 80 + 40;
  const container = document.getElementById('heartContainer');

  Object.assign(heart.style, {
    position: 'absolute',
    fontSize: `${size}px`,
    top: '50%',
    left: '50%',
    transform: 'translate(-50%,-50%)',
    pointerEvents: 'none',
    zIndex: '10',
    animation: 'none',
    transition: 'all 0.8s ease',
    opacity: '1',
  });

  container.appendChild(heart);

  requestAnimationFrame(() => {
    const rad = (angle * Math.PI) / 180;
    Object.assign(heart.style, {
      transform: `translate(calc(-50% + ${Math.cos(rad) * distance}px), calc(-50% + ${Math.sin(rad) * distance}px)) scale(0.3)`,
      opacity: '0',
    });
  });

  setTimeout(() => heart.remove(), 800);
}

// ============================================================
// 👁️  INTERSECTION OBSERVER — Reveal on scroll
// ============================================================
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ============================================================
// 🔀  SCROLL TO GARDEN
// ============================================================
function scrollToGarden() {
  document.getElementById('garden').scrollIntoView({ behavior: 'smooth' });
}

// ============================================================
// 🚀  INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  createPetals();
  drawHeroFlower('heroFlower');
  renderFlowers();
  initLetter();
  initCountdown();
  renderMemories();
  initHeart();

  // Delay reveal observer until DOM is populated
  setTimeout(initReveal, 100);

  // Keyboard: close modal with Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
});
