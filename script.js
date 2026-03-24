// script.js - Core functionality for Sistem Informasi Kota Madiun

// Sample berita data (localStorage backed)
let beritaData = [
  {
    id: 1,
    title: 'Peluncuran SPBE Kota Madiun 2025',
    excerpt: 'Pemerintah Kota Madiun meluncurkan Sistem Pemerintahan Berbasis Elektronik terbaru.',
    date: '2025-01-20',
    image: 'https://picsum.photos/600/400?1',
    fullContent: 'Detail lengkap peluncuran SPBE...'
  },
  {
    id: 2,
    title: 'Diklat Digitalisasi ASN Batch I',
    excerpt: 'Pendaftaran pelatihan literasi digital untuk ASN dibuka.',
    date: '2025-01-15',
    image: 'https://picsum.photos/600/400?2',
    fullContent: 'Agenda dan persyaratan diklat...'
  },
  {
    id: 3,
    title: 'Pengumuman PPDB Online 2025',
    excerpt: 'Pendaftaran Peserta Didik Baru dimulai 1 Februari 2025.',
    date: '2025-01-10',
    image: 'https://picsum.photos/600/400?3',
    fullContent: 'Informasi lengkap PPDB...'
  }
  // Add more
];

// Load berita from localStorage or default
function initData() {
  const saved = localStorage.getItem('beritaMadiun');
  if (saved) beritaData = JSON.parse(saved);
}

// Save to localStorage
function saveData() {
  localStorage.setItem('beritaMadiun', JSON.stringify(beritaData));
}

// Load berita to DOM
function loadBerita(limit = 6) {
  const container = document.getElementById('beritaList');
  if (!container) return;
  
  container.innerHTML = '';
  beritaData.slice(0, limit).forEach(item => {
    const col = document.createElement('div');
    col.className = 'col-lg-6 col-xl-4 mb-4';
    col.innerHTML = `
      <div class="card h-100 shadow hover-lift">
        <img src="${item.image}" class="card-img-top" alt="${item.title}" style="height: 200px; object-fit: cover;">
        <div class="card-body d-flex flex-column">
          <small class="text-muted">${new Date(item.date).toLocaleDateString('id-ID')}</small>
          <h5 class="card-title mt-2">${item.title}</h5>
          <p class="card-text flex-grow-1">${item.excerpt}</p>
          <a href="berita.html?id=${item.id}" class="btn btn-primary mt-auto rounded-pill">Baca Lengkap <i class="fas fa-arrow-right ms-2"></i></a>
        </div>
      </div>`;
    container.appendChild(col);
  });
}

// Load more berita
function loadMoreBerita() {
  loadBerita(beritaData.length);
  document.querySelector('button[onclick="loadMoreBerita()"]').textContent = 'Semua Berita Dimuat';
}

// Smooth scroll for navbar
document.addEventListener('DOMContentLoaded', () => {
  initData();
  loadBerita();
  
  // Smooth scroll
  document.querySelectorAll('a[href^=\"#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
      navbar.style.background = 'rgba(30,58,138,0.98)';
      navbar.style.backdropFilter = 'blur(20px)';
    } else {
      navbar.style.background = 'var(--primary-color)';
      navbar.style.backdropFilter = 'none';
    }
  });

  // Contact form
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Terima kasih! Pesan Anda telah dikirim ke sistem. Kami akan respon dalam 24 jam.');
      contactForm.reset();
    });
  }

  // Search functionality (if implemented)
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', filterBerita);
  }
});

// Admin functions
const ADMIN_PASS = 'madiun2025'; // Change in production

function toggleAdmin() {
  const pass = prompt('Password Admin:');
  if (pass === ADMIN_PASS) {
    window.open('admin.html', '_blank');
  } else {
    alert('❌ Password salah!');
  }
}

// Filter berita by search
function filterBerita(query) {
  const filtered = beritaData.filter(item => 
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.excerpt.toLowerCase().includes(query.toLowerCase())
  );
  // Update DOM with filtered
  loadBeritaCustom(filtered);
}

// Custom load (placeholder)
function loadBeritaCustom(data) {
  // Implement filter display
}

// Animate on scroll
function animateOnScroll() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  });
  
  document.querySelectorAll('.card, .service-icon').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
  });
}

window.addEventListener('load', animateOnScroll);
