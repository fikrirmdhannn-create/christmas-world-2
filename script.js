
// =========================================
// CHRISTMAS WORLD | ZEXS
// JAVASCRIPT
// =========================================


// ELEMENT UTAMA

const welcome = document.getElementById("welcome");
const mainSite = document.getElementById("mainSite");
const enterBtn = document.getElementById("enterBtn");

const mainVideo = document.getElementById("mainBackgroundVideo");
const mainSoundToggle = document.getElementById("mainSoundToggle");


// =========================================
// MASUK KE WEBSITE
// =========================================

enterBtn.addEventListener("click", () => {

  welcome.classList.add("hide");

  setTimeout(() => {
    welcome.style.display = "none";
    mainSite.classList.remove("hidden");

    // Periksa ulang animasi setelah website ditampilkan
    revealElements.forEach(element => {
      observer.observe(element);
    });

  }, 800);

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});


// =========================================
// SUARA VIDEO BACKGROUND
// =========================================

if (mainSoundToggle && mainVideo) {

  mainSoundToggle.addEventListener("click", async () => {

    try {

      if (mainVideo.paused) {
        await mainVideo.play();
      }

      mainVideo.muted = !mainVideo.muted;

      mainSoundToggle.textContent = mainVideo.muted
        ? "🔇 Aktifkan Suara"
        : "🔊 Matikan Suara";

    } catch (error) {

      console.log("Video tidak dapat diputar:", error);

    }

  });

}


// =========================================
// EFEK SALJU
// =========================================

const snowContainer = document.getElementById("snow-container");

const snowSymbols = ["❄", "❅", "❆"];

for (let i = 0; i < 35; i++) {

  const snow = document.createElement("span");

  snow.className = "snowflake";

  snow.textContent =
    snowSymbols[Math.floor(Math.random() * snowSymbols.length)];

  snow.style.left = Math.random() * 100 + "%";

  snow.style.fontSize =
    (Math.random() * 10 + 8) + "px";

  snow.style.animationDuration =
    (Math.random() * 10 + 8) + "s";

  snow.style.animationDelay =
    (Math.random() * 8) + "s";

  snowContainer.appendChild(snow);

}


// =========================================
// EFEK KILAUAN
// =========================================

const sparkleContainer =
  document.getElementById("sparkle-container");

for (let i = 0; i < 25; i++) {

  const sparkle = document.createElement("span");

  sparkle.className = "sparkle";

  sparkle.style.left = Math.random() * 100 + "%";
  sparkle.style.top = Math.random() * 100 + "%";

  sparkle.style.animationDelay =
    Math.random() * 4 + "s";

  sparkleContainer.appendChild(sparkle);

}


// =========================================
// ANIMASI SAAT SCROLL
// =========================================

const revealElements =
  document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add("show");

      observer.unobserve(entry.target);

    }

  });

}, {
  threshold: 0.12
});

revealElements.forEach(element => {
  observer.observe(element);
});


// =========================================
// MATERI ALAM SEMESTA
// BUKA DAN TUTUP KARTU
// =========================================

const universeCards =
  document.querySelectorAll(".universe-card");

universeCards.forEach(card => {

  const button = card.querySelector(".theory-button");

  if (!button) return;

  button.addEventListener("click", () => {

    const isAlreadyOpen = card.classList.contains("open");

    // Tutup semua materi lainnya
    universeCards.forEach(otherCard => {

      otherCard.classList.remove("open");

      const otherButton =
        otherCard.querySelector(".theory-button");

      if (otherButton) {

        otherButton.setAttribute("aria-expanded", "false");

        otherButton.querySelector("span:first-child")
          .textContent = "Buka Materi";

      }

    });

    // Buka materi yang dipilih jika sebelumnya tertutup
    if (!isAlreadyOpen) {

      card.classList.add("open");

      button.setAttribute("aria-expanded", "true");

      button.querySelector("span:first-child")
        .textContent = "Tutup Materi";

    }

  });

});


// =========================================
// GALERI MIO
// =========================================

const galleryImages =
  Array.from(document.querySelectorAll(".gallery-item img"));

const lightbox =
  document.getElementById("lightbox");

const lightboxImg =
  document.getElementById("lightboxImg");

const closeLightbox =
  document.getElementById("closeLightbox");

const prevImage =
  document.getElementById("prevImage");

const nextImage =
  document.getElementById("nextImage");

const lightboxCounter =
  document.getElementById("lightboxCounter");

let currentImageIndex = 0;


// MENAMPILKAN GAMBAR

function showImage(index) {

  if (galleryImages.length === 0) return;

  if (index < 0) {
    index = galleryImages.length - 1;
  }

  if (index >= galleryImages.length) {
    index = 0;
  }

  currentImageIndex = index;

  lightboxImg.src = galleryImages[index].src;
  lightboxImg.alt = galleryImages[index].alt;

  lightboxCounter.textContent =
    `${index + 1} / ${galleryImages.length}`;

}


// MEMBUKA LIGHTBOX

galleryImages.forEach((image, index) => {

  image.addEventListener("click", () => {

    showImage(index);

    lightbox.classList.add("active");

    document.body.style.overflow = "hidden";

  });

});


// MENUTUP LIGHTBOX

function hideLightbox() {

  lightbox.classList.remove("active");

  document.body.style.overflow = "";

}

closeLightbox.addEventListener("click", hideLightbox);


// KLIK AREA GELAP UNTUK MENUTUP

lightbox.addEventListener("click", (event) => {

  if (event.target === lightbox) {
    hideLightbox();
  }

});


// GAMBAR SEBELUMNYA

prevImage.addEventListener("click", (event) => {

  event.stopPropagation();

  showImage(currentImageIndex - 1);

});


// GAMBAR SELANJUTNYA

nextImage.addEventListener("click", (event) => {

  event.stopPropagation();

  showImage(currentImageIndex + 1);

});


// =========================================
// KONTROL KEYBOARD
// =========================================

document.addEventListener("keydown", (event) => {

  if (!lightbox.classList.contains("active")) {
    return;
  }

  if (event.key === "Escape") {
    hideLightbox();
  }

  if (event.key === "ArrowRight") {
    showImage(currentImageIndex + 1);
  }

  if (event.key === "ArrowLeft") {
    showImage(currentImageIndex - 1);
  }

});


// =========================================
// NAVIGASI SMOOTH SCROLL
// =========================================

document.querySelectorAll(
  '.nav-links a, .back-top, .hero-content a'
).forEach(link => {

  link.addEventListener("click", (event) => {

    const targetId = link.getAttribute("href");

    const target = document.querySelector(targetId);

    if (target) {

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth"
      });

    }

  });

});


// =========================================
// TAHUN OTOMATIS
// =========================================

document.getElementById("year").textContent =
  new Date().getFullYear();


// =========================================
// SELESAI
// =========================================

console.log("Christmas World berhasil dimuat!");
