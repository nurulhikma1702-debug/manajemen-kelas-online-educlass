// --- LOGIKA LOGIN ---

function login(event) {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const pass = document.getElementById("password").value;

  if (email === "admin@example.com" && pass === "12345") {
    localStorage.setItem("loggedIn", true);
    window.location.href = "index.html";
  } else {
    alert("Email atau password salah!");
  }
}

function checkLogin() {
  const loggedIn = localStorage.getItem("loggedIn");

  if (!loggedIn) {
    alert("Silakan login terlebih dahulu.");
    window.location.href = "login.html";
  }
}

function logout() {
  localStorage.removeItem("loggedIn");
  alert("Anda telah logout.");
  window.location.href = "login.html";
}

// --- KODE HANYA BERJALAN DI HALAMAN TERTENTU ---

// 1. Logic untuk halaman Login
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", login);
}

// 2. Logic untuk halaman Beranda (index.html)
const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");

if (navLinks.length > 0 && pages.length > 0) {
  
  // PERLINDUNGAN LOGIN (Halaman index.html)
  checkLogin();

  // UBAH TOMBOL LOGIN JADI LOGOUT
  const loginLogoutLink = document.getElementById("login-logout-link");
  if (loginLogoutLink) {
    loginLogoutLink.textContent = "Logout";
    loginLogoutLink.href = "#";
    loginLogoutLink.addEventListener("click", function (e) {
      e.preventDefault();
      logout();
    });
  }

  // ... (Kode JavaScript sebelumnya) ...

// LOGIKA KLIK KARDS BARU DITAMBAHKAN DI SINI
// ===============================================
const featureCards = document.querySelectorAll('.cards .card');

if (featureCards.length > 0) {
  featureCards.forEach(card => {
      
    // Ambil teks judul kartu dan ubah menjadi format URL
    const titleElement = card.querySelector('h3');
    let cardTitle = titleElement ? titleElement.textContent : "";
    
    // Fungsi untuk mengonversi judul menjadi nama file:
    // Contoh: "Materi Terstruktur" -> "materi-terstruktur.html"
    let targetFileName = cardTitle
                         .toLowerCase()
                         .replace(/\s/g, '-') // Ganti spasi dengan tanda hubung
                         .replace(/[^\w-]/g, '') // Hapus karakter non-alfanumerik
                         + '.html';
    
    // Tambahkan Event Listener
    card.addEventListener('click', () => {
      // Pindahkan pengguna ke halaman tujuan
      window.location.href = targetFileName;
    });
  });
}
// ===============================================

  // Navigation click system
  navLinks.forEach(link => {
    if (link.id === "login-logout-link") return; 

    link.addEventListener("click", e => {
      e.preventDefault();

      navLinks.forEach(l => l.classList.remove("active"));
      pages.forEach(p => p.classList.remove("active"));

      link.classList.add("active");

      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        target.classList.add("active");
        window.scrollTo(0, 0);
      }
    });
  });
}

// 3. Logic untuk Form Kontak
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("contact-name").value;
    const email = document.getElementById("contact-email").value;

    alert("Pesan telah dikirim!\nDari: " + name + " (" + email + ")");
    this.reset();
  });
}