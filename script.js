// script.js
const params = new URLSearchParams(window.location.search);
const guest = params.get("to");
const guestEl = document.getElementById("guestName");
if (guest && guestEl) {
  guestEl.textContent = guest.trim();
}

const audio = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

function openInvitation() {
  const cover = document.getElementById("cover");
  const content = document.getElementById("content");
  if (cover) {
    cover.classList.add("slide-up");
    setTimeout(() => {
      cover.style.display = "none";
    }, 800);
  }
  if (content) content.classList.remove("content-hidden");
  if (musicBtn) musicBtn.classList.remove("hidden");

  if (audio) {
    audio.play().then(() => {
      if (musicBtn) musicBtn.textContent = "🎵";
    }).catch(() => {
      if (musicBtn) musicBtn.textContent = "🔇";
    });
  }
}

function toggleMusic() {
  if (!audio || !musicBtn) return;
  if (audio.paused) {
    audio.play().then(() => {
      musicBtn.textContent = "🎵";
    }).catch(() => {});
  } else {
    audio.pause();
    musicBtn.textContent = "🔇";
  }
}

// Hitung mundur: Minggu, 27 Desember 2026 pukul 19.00 WITA (UTC+8)
const targetDate = new Date("2026-12-27T19:00:00+08:00").getTime();
const countdownEl = document.getElementById("countdown");

function updateCountdown() {
  if (!countdownEl) return;
  const diff = targetDate - Date.now();
  if (diff <= 0) {
    countdownEl.textContent = "Acara sedang berlangsung / telah selesai";
    return;
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);
  countdownEl.textContent = `${days} Hari ${hours} Jam ${mins} Menit ${secs} Detik`;
}

updateCountdown();
setInterval(updateCountdown, 1000);
