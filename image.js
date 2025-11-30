const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const images = document.querySelectorAll(".gallery img");
const closeBtn = document.getElementById("closeBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

let currentIndex = 0;

images.forEach((img, index) => {
  img.addEventListener("click", () => {
    currentIndex = index;
    openLightbox(img.src);
  });
});

function openLightbox(src) {
  lightbox.style.display = "flex";
  lightboxImg.src = src;
}

function closeLightbox() {
  lightbox.style.display = "none";
}

function showImage(index) {
  currentIndex = (index + images.length) % images.length;
  lightboxImg.src = images[currentIndex].src;
}

closeBtn.addEventListener("click", closeLightbox);

nextBtn.addEventListener("click", () => {
  showImage(currentIndex + 1);
});

prevBtn.addEventListener("click", () => {
  showImage(currentIndex - 1);
});

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    closeLightbox();
  }
});


