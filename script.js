const pages = [
  {
    photo: "images/foto1.jpg",
    text: `Aku tidak pernah menyangka,
dari sekadar saling kenal,
aku bisa menjadi sedekat ini dengan sayang.
Tanpa rencana dan tanpa disadari,
sayang pelan-pelan hadir
di hariku,
di pikiranku,
dan akhirnya di hatiku.`
  },
  {
    photo: "images/foto2.jpg",
    text: `Sekarang aku tahu,
rasa nyaman itu nyata.
Bersama sayang,
hal-hal sederhana terasa cukup,
dan hari-hari terasa lebih ringan.
Aku ingin berjalan
dan bertumbuh
bersama sayang.`
  }
];

let index = 0;

const photo = document.getElementById("photo");
const text = document.getElementById("text");
const panel = document.querySelector(".panel");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function startStory() {
  document.getElementById("intro").classList.add("hidden");
  document.getElementById("story").classList.remove("hidden");
  index = 0;
  update();
}

function update() {
  panel.style.opacity = 0;
  panel.style.transform = "translateX(-20px)";

  setTimeout(() => {
    photo.src = pages[index].photo;
    text.innerText = pages[index].text;

    // ATUR TOMBOL SESUAI HALAMAN
    if (index === 0) {
      prevBtn.style.display = "none"; // halaman 1: hanya next
    } else {
      prevBtn.style.display = "inline-block";
    }

    panel.style.opacity = 1;
    panel.style.transform = "translateX(0)";
  }, 300);
}

function next() {
  if (index < pages.length - 1) {
    index++;
    update();
  } else {
    // ke halaman ending
    document.getElementById("story").classList.add("hidden");
    document.getElementById("ending").classList.remove("hidden");
  }
}

function prev() {
  if (index > 0) {
    index--;
    update();
  }
}

function goToFavorite() {
  document.getElementById("ending").classList.add("hidden");
  document.getElementById("favorite").classList.remove("hidden");
}

function restart() {
  document.getElementById("favorite").classList.add("hidden");
  document.getElementById("intro").classList.remove("hidden");
}

/* LOVE PARTICLES */
const particles = document.querySelector(".particles");

for (let i = 0; i < 45; i++) {
  const love = document.createElement("span");
  love.style.left = Math.random() * 100 + "vw";
  love.style.animationDuration = 6 + Math.random() * 5 + "s";
  love.style.animationDelay = Math.random() * 4 + "s";

  const colors = ["#f7b2c4", "#ffd6e0", "#ffb6c1", "#f4a3b4"];
  love.style.background = colors[Math.floor(Math.random() * colors.length)];

  particles.appendChild(love);
}

/* SWIPE MOBILE */
let startX = 0;

document.addEventListener("touchstart", e => {
  startX = e.touches[0].clientX;
});

document.addEventListener("touchend", e => {
  const endX = e.changedTouches[0].clientX;
  if (startX - endX > 50) next();
  if (endX - startX > 50) prev();
});
