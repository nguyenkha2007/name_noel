const output = document.getElementById("output");
const starWrap = document.getElementById("starWrap");
const replayButton = document.getElementById("replay");
const progress = document.getElementById("progress");
const progressText = document.getElementById("progressText");
const signature = document.getElementById("signature");
const bokehLayer = document.getElementById("bokehLayer");

// Đặt tên file nhạc (ví dụ "christmas-song.mp3") vào cùng thư mục với index.html
const MUSIC_SRC = "music.mp3";
const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const musicIcon = document.getElementById("musicIcon");
const musicLabel = document.getElementById("musicLabel");

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeLabel = document.getElementById("themeLabel");

const name = "Nguyễn Thị Hà Giang";
let animationId = 0;
let isMusicPlaying = false;

if (bgMusic && MUSIC_SRC) {
  bgMusic.src = MUSIC_SRC;
  bgMusic.volume = 0.65;
}

function syncMusicUI() {
  musicToggle.setAttribute("aria-pressed", String(isMusicPlaying));
  musicToggle.classList.toggle("active", isMusicPlaying);
  musicIcon.textContent = isMusicPlaying ? "🎵" : "🔇";
  musicLabel.textContent = isMusicPlaying ? "Nhạc: Bật" : "Nhạc: Tắt";
}

async function toggleMusic() {
  if (!bgMusic) return;

  if (!isMusicPlaying) {
    try {
      await bgMusic.play();
      isMusicPlaying = true;
      syncMusicUI();
    } catch (err) {
      isMusicPlaying = false;
      syncMusicUI();
      musicLabel.textContent = "Chưa có file nhạc";
    }
  } else {
    bgMusic.pause();
    isMusicPlaying = false;
    syncMusicUI();
  }
}

musicToggle.addEventListener("click", toggleMusic);
bgMusic.addEventListener("ended", function () {
  if (!bgMusic.loop) {
    isMusicPlaying = false;
    syncMusicUI();
  }
});

// Bật/tắt chế độ Sáng / Tối
function applyTheme(theme) {
  const isLight = theme === "light";
  document.body.setAttribute("data-theme", isLight ? "light" : "dark");
  themeToggle.setAttribute("aria-pressed", String(isLight));
  themeToggle.classList.toggle("active", isLight);
  themeIcon.textContent = isLight ? "🌙" : "☀️";
  themeLabel.textContent = isLight ? "Tối" : "Sáng";
  try {
    localStorage.setItem("noel_theme", theme);
  } catch (_) {}
}

themeToggle.addEventListener("click", function () {
  const current = document.body.getAttribute("data-theme") || "dark";
  applyTheme(current === "dark" ? "light" : "dark");
});

try {
  const savedTheme = localStorage.getItem("noel_theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    applyTheme(savedTheme);
  }
} catch (_) {}

function sleep(ms) {
  return new Promise(function (resolve) {
    setTimeout(resolve, ms);
  });
}

function updateProgress(value, label) {
  progress.style.width = value + "%";
  progressText.textContent = label;
}

function createBokeh() {
  if (!bokehLayer) return;
  bokehLayer.innerHTML = "";

  const palette = [
    "rgba(255, 209, 102, 0.36)",
    "rgba(255, 117, 143, 0.32)",
    "rgba(168, 218, 220, 0.28)",
    "rgba(128, 237, 153, 0.24)",
  ];

  const dotCount = window.innerWidth < 600 ? 14 : 24;

  for (let i = 0; i < dotCount; i++) {
    const dot = document.createElement("span");
    dot.className = "bokeh-dot";
    const size = Math.random() * 42 + 14;
    dot.style.width = size + "px";
    dot.style.height = size + "px";
    dot.style.left = Math.random() * 100 + "%";
    dot.style.top = Math.random() * 100 + "%";
    dot.style.background =
      "radial-gradient(circle, " +
      palette[i % palette.length] +
      ", transparent 72%)";
    dot.style.setProperty("--dur", (Math.random() * 6 + 6).toFixed(1) + "s");
    dot.style.setProperty("--op-min", (Math.random() * 0.15 + 0.1).toFixed(2));
    dot.style.setProperty("--op-max", (Math.random() * 0.25 + 0.25).toFixed(2));
    dot.style.animationDelay = "-" + (Math.random() * 6).toFixed(1) + "s";
    bokehLayer.appendChild(dot);
  }
}

async function showEffect() {
  const currentAnimation = ++animationId;

  output.innerHTML = "";
  starWrap.classList.remove("show");
  signature.classList.remove("show");
  progress.style.width = "0%";
  progressText.textContent = "PREPARING";

  await sleep(80);
  if (currentAnimation !== animationId) return;

  starWrap.classList.add("show");
  updateProgress(8, "IGNITING");

  await sleep(850);
  if (currentAnimation !== animationId) return;

  for (let i = 1; i <= name.length; i++) {
    if (currentAnimation !== animationId) return;

    const line = document.createElement("div");
    line.className = "name-line";

    const left = document.createElement("span");
    left.className = "edge";
    left.textContent = "❄ ";

    const middle = document.createElement("span");
    middle.textContent = name.substring(0, i);

    const right = document.createElement("span");
    right.className = "edge";
    right.textContent = " ❄";

    line.appendChild(left);
    line.appendChild(middle);
    line.appendChild(right);

    if (i === name.length) {
      line.classList.add("final-line");
    }

    output.appendChild(line);
    updateProgress(10 + (i / name.length) * 68, "REVEALING");
    await sleep(140);
  }

  await sleep(380);
  if (currentAnimation !== animationId) return;

  const baseDecor = [
    { text: "✦ ─── ♥ ─── ✦", extraClass: "garland-line" },
    { text: "❄️ 🎄 ❄️", extraClass: "gifts-line" },
  ];

  for (let i = 0; i < baseDecor.length; i++) {
    if (currentAnimation !== animationId) return;

    const line = document.createElement("div");
    line.className = "bottom-line " + baseDecor[i].extraClass;
    line.textContent = baseDecor[i].text;
    output.appendChild(line);

    updateProgress(80 + ((i + 1) / baseDecor.length) * 16, "DECORATING");
    await sleep(300);
  }

  signature.classList.add("show");
  updateProgress(100, "MERRY XMAS");
}

replayButton.addEventListener("click", showEffect);

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let snowflakes = [];

function resizeCanvas() {
  canvas.width = window.innerWidth * window.devicePixelRatio;
  canvas.height = window.innerHeight * window.devicePixelRatio;
  ctx.setTransform(
    window.devicePixelRatio,
    0,
    0,
    window.devicePixelRatio,
    0,
    0,
  );
}

function createSnowflakes() {
  snowflakes = [];
  const count = Math.min(130, Math.floor(window.innerWidth / 9));

  for (let i = 0; i < count; i++) {
    snowflakes.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      radius: Math.random() * 2.9 + 0.9,
      speedY: Math.random() * 1.1 + 0.4,
      drift: Math.random() * Math.PI * 2,
      driftSpeed: Math.random() * 0.02 + 0.007,
      alpha: Math.random() * 0.65 + 0.25,
    });
  }
}

function animateSnow() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  const isLight = document.body.getAttribute("data-theme") === "light";

  snowflakes.forEach(function (flake) {
    flake.y += flake.speedY;
    flake.drift += flake.driftSpeed;
    flake.x += Math.sin(flake.drift) * 0.5;

    if (flake.y > window.innerHeight + 6) {
      flake.y = -6;
      flake.x = Math.random() * window.innerWidth;
    }

    if (flake.x > window.innerWidth + 6) {
      flake.x = -6;
    } else if (flake.x < -6) {
      flake.x = window.innerWidth + 6;
    }

    ctx.beginPath();
    ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
    ctx.fillStyle = isLight
      ? "rgba(255, 255, 255, " + Math.min(0.95, flake.alpha + 0.25) + ")"
      : "rgba(255, 253, 249, " + flake.alpha + ")";
    ctx.shadowBlur = isLight ? 4 : 6;
    ctx.shadowColor = isLight
      ? "rgba(148, 163, 184, 0.45)"
      : "rgba(255, 255, 255, 0.55)";
    ctx.fill();
  });

  requestAnimationFrame(animateSnow);
}

window.addEventListener("resize", function () {
  resizeCanvas();
  createSnowflakes();
  createBokeh();
});

resizeCanvas();
createSnowflakes();
createBokeh();
animateSnow();
showEffect();
