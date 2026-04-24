const pages = ["home", "about", "skills", "projects", "certifications", "experience", "contact"];
let currentPage = "home";
let avOn = false;
let audioOn = false;
let raf = null;
let stars = [];
let lightningTimer = null;

const avAudio = document.getElementById("avAudio");
const avCanvas = document.getElementById("av-canvas");
const avCtx = avCanvas.getContext("2d");
const navLinks = document.getElementById("navLinks");
const menuButton = document.getElementById("menuButton");
const waveform = document.getElementById("waveform");
const avToggle = document.getElementById("avToggle");
const volSlider = document.getElementById("volSlider");

avAudio.volume = 0.65;

function goTo(id) {
  if (!pages.includes(id)) {
    return;
  }

  navLinks.classList.remove("show");
  menuButton.setAttribute("aria-expanded", "false");

  if (id === currentPage) {
    window.scrollTo(0, 0);
    return;
  }

  document.getElementById(`page-${currentPage}`).classList.remove("active");
  document.getElementById(`nl-${currentPage}`).classList.remove("active");

  currentPage = id;
  document.getElementById(`page-${id}`).classList.add("active");
  document.getElementById(`nl-${id}`).classList.add("active");
  window.scrollTo(0, 0);
  setTimeout(initFadeIns, 50);
}

function setPowerText() {
  document.getElementById("avLabel").textContent = avOn ? "ASSEMBLE MODE" : "POWER MODE";
  document.getElementById("hTag").textContent = avOn ? "ASSEMBLE MODE" : "FULL STACK & AI DEVELOPER";
  document.getElementById("hRole").textContent = avOn ? "A calmer cinematic battlefield look." : "Building Tomorrow's Systems Today";
  document.getElementById("hBio").textContent = avOn
    ? "A darker action-scene inspired mode with ember glow, steel-blue energy, and a cleaner heroic atmosphere built around the same portfolio content."
    : "Computer Science undergraduate passionate about building scalable, real-world applications using full-stack technologies and AI, crafting production-ready systems with cloud deployment and automation.";
  document.getElementById("hBtn1").textContent = "VIEW PROJECTS";
  document.getElementById("hBtn2").textContent = avOn ? "OPEN CONTACT" : "GET IN TOUCH";
  document.getElementById("aTitle").textContent = "WHO I AM";
  document.getElementById("pTitle").textContent = "WHAT I'VE BUILT";
  document.getElementById("cIntro").textContent = avOn
    ? "Open to collaborations, internships, and interesting problems to solve. Reach out and let's build something strong."
    : "Open to collaborations, internships, and interesting problems to solve. Feel free to reach out!";
}

function playPowerAudio() {
  avAudio.currentTime = 0;
  avAudio.play().then(() => {
    audioOn = true;
    waveform.classList.remove("paused");
  }).catch(() => {
    audioOn = false;
  });
}

function toggleAV() {
  avOn = !avOn;
  document.body.classList.toggle("av", avOn);
  avToggle.setAttribute("aria-pressed", String(avOn));
  setPowerText();

  if (avOn) {
    buildPowers();
    flashEffect();
    startCanvas();
    playPowerAudio();
    return;
  }

  stopLightningScene();
  stopCanvas();
  if (audioOn) {
    avAudio.pause();
    avAudio.currentTime = 0;
    audioOn = false;
  }
  waveform.classList.remove("paused");
}

function setVolume(value) {
  avAudio.volume = Number.parseFloat(value);
}

function flashEffect() {
  const flash = document.createElement("div");
  flash.className = "mode-flash";
  flash.style.cssText = "position:fixed;inset:0;z-index:9999;pointer-events:none;background:radial-gradient(circle at 50% 24%, rgba(142,175,255,.24), rgba(10,14,22,0) 42%), linear-gradient(180deg, rgba(255,176,102,.12), rgba(10,14,22,0));animation:flashOut 720ms forwards;";
  document.body.appendChild(flash);

  if (!document.getElementById("flashStyle")) {
    const style = document.createElement("style");
    style.id = "flashStyle";
    style.textContent = "@keyframes flashOut{from{opacity:1}to{opacity:0}}";
    document.head.appendChild(style);
  }

  setTimeout(() => flash.remove(), 900);
}

function makeWebSVG(size) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("width", size);
  svg.setAttribute("height", size);
  svg.setAttribute("viewBox", `0 0 ${size} ${size}`);

  const lines = 9;
  const rings = 7;

  for (let i = 0; i < lines; i += 1) {
    const angle = (Math.PI / 2) * (i / lines);
    const line = document.createElementNS(ns, "line");
    line.setAttribute("x1", "0");
    line.setAttribute("y1", "0");
    line.setAttribute("x2", String(size * Math.cos(angle)));
    line.setAttribute("y2", String(size * Math.sin(angle)));
    line.setAttribute("stroke", "rgba(180,190,255,0.55)");
    line.setAttribute("stroke-width", "1");
    svg.appendChild(line);
  }

  for (let r = 1; r <= rings; r += 1) {
    const radius = (size / rings) * r;
    let pathData = "";

    for (let i = 0; i <= lines; i += 1) {
      const angle = (Math.PI / 2) * (i / lines);
      const x = radius * Math.cos(angle);
      const y = radius * Math.sin(angle);
      pathData += `${i === 0 ? "M" : "L"}${x} ${y}`;
    }

    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", pathData);
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "rgba(150,160,255,0.35)");
    path.setAttribute("stroke-width", "0.8");
    svg.appendChild(path);
  }

  return svg;
}

function buildPowers() {
  ["web-tl", "web-tr", "cap-shield", "crosshair", "hulk-crack"].forEach((id) => {
    document.getElementById(id).replaceChildren();
  });
}

function startLightningScene() {
  document.getElementById("lightning-c").replaceChildren();
}

function stopLightningScene() {
  if (lightningTimer) {
    clearTimeout(lightningTimer);
    lightningTimer = null;
  }

  document.body.classList.remove("thunder-flash");
  document.getElementById("lightning-c").replaceChildren();
}

function queueLightning() {
  lightningTimer = setTimeout(() => {
    lightningTimer = null;

    if (!avOn) {
      return;
    }

    spawnLightning();
    queueLightning();
  }, 3600 + Math.random() * 2600);
}

function drawEnergyArc(ctx, startX, startY, endX, endY, spread) {
  const points = [];
  const segments = 7;
  const dx = endX - startX;
  const dy = endY - startY;
  const length = Math.hypot(dx, dy) || 1;
  const normalX = -dy / length;
  const normalY = dx / length;

  for (let i = 0; i <= segments; i += 1) {
    const t = i / segments;
    const curve = Math.sin(t * Math.PI) * spread;
    const drift = (Math.random() - 0.5) * 10;

    points.push({
      x: startX + dx * t + normalX * curve + drift,
      y: startY + dy * t + normalY * curve + (Math.random() - 0.5) * 8
    });
  }

  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  points.slice(1).forEach((point) => ctx.lineTo(point.x, point.y));
  ctx.strokeStyle = "rgba(110, 185, 255, 0.26)";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.shadowColor = "rgba(110, 185, 255, 0.45)";
  ctx.shadowBlur = 24;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  points.slice(1).forEach((point) => ctx.lineTo(point.x, point.y));
  ctx.strokeStyle = "rgba(232, 244, 255, 0.78)";
  ctx.lineWidth = 1.8;
  ctx.shadowBlur = 14;
  ctx.stroke();
}

function spawnLightning() {
  if (!avOn) {
    return;
  }

  const container = document.getElementById("lightning-c");
  const canvas = document.createElement("canvas");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas.style.cssText = "position:absolute;top:0;left:0;";
  container.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const focusX = window.innerWidth * (0.34 + Math.random() * 0.32);
  const focusY = window.innerHeight * (0.1 + Math.random() * 0.07);

  document.body.style.setProperty("--storm-focus-x", `${focusX}px`);
  document.body.style.setProperty("--storm-focus-y", `${focusY}px`);
  document.body.classList.add("thunder-flash");
  setTimeout(() => document.body.classList.remove("thunder-flash"), 900);

  const skyGlow = ctx.createRadialGradient(
    focusX,
    focusY,
    12,
    focusX,
    focusY,
    window.innerWidth * 0.24
  );
  skyGlow.addColorStop(0, "rgba(220, 240, 255, 0.24)");
  skyGlow.addColorStop(0.34, "rgba(90, 155, 255, 0.14)");
  skyGlow.addColorStop(1, "rgba(12, 20, 40, 0)");
  ctx.fillStyle = skyGlow;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const arcCount = 3 + Math.floor(Math.random() * 2);
  for (let i = 0; i < arcCount; i += 1) {
    const direction = Math.random() > 0.5 ? 1 : -1;
    const endX = focusX + direction * window.innerWidth * (0.08 + Math.random() * 0.18);
    const endY = focusY + window.innerHeight * (0.05 + Math.random() * 0.12);
    const startX = focusX + (Math.random() - 0.5) * 40;
    const startY = focusY + (Math.random() - 0.5) * 24;
    drawEnergyArc(ctx, startX, startY, endX, endY, direction * (20 + Math.random() * 26));
  }

  const floorGlow = ctx.createLinearGradient(0, focusY, 0, window.innerHeight * 0.5);
  floorGlow.addColorStop(0, "rgba(88, 150, 255, 0.1)");
  floorGlow.addColorStop(1, "rgba(88, 150, 255, 0)");
  ctx.fillStyle = floorGlow;
  ctx.fillRect(0, focusY, canvas.width, window.innerHeight * 0.4);

  setTimeout(() => canvas.remove(), 820);
}

function initCanvas() {
  avCanvas.width = window.innerWidth;
  avCanvas.height = window.innerHeight;
  stars = Array.from({ length: 120 }, () => ({
    x: Math.random() * avCanvas.width,
    y: Math.random() * avCanvas.height,
    r: Math.random() * 2.1 + 0.4,
    spd: Math.random() * 0.28 + 0.05,
    drift: (Math.random() - 0.5) * 0.16,
    c: Math.random() > 0.55 ? `rgba(255,182,104,${Math.random() * 0.35 + 0.12})` : `rgba(142,175,255,${Math.random() * 0.3 + 0.1})`
  }));
}

function hexPath(ctx, x, y, r) {
  ctx.beginPath();
  for (let i = 0; i < 6; i += 1) {
    const angle = Math.PI / 3 * i - Math.PI / 6;
    const px = x + r * Math.cos(angle);
    const py = y + r * Math.sin(angle);
    if (i === 0) {
      ctx.moveTo(px, py);
    } else {
      ctx.lineTo(px, py);
    }
  }
  ctx.closePath();
}

function drawCanvas() {
  avCtx.clearRect(0, 0, avCanvas.width, avCanvas.height);
  const pulse = performance.now() * 0.0012;

  const skyGlow = avCtx.createRadialGradient(
    avCanvas.width * 0.5,
    avCanvas.height * 0.16,
    0,
    avCanvas.width * 0.5,
    avCanvas.height * 0.16,
    avCanvas.height * 0.8
  );
  skyGlow.addColorStop(0, "rgba(140, 176, 255, 0.14)");
  skyGlow.addColorStop(0.45, "rgba(29, 46, 80, 0.12)");
  skyGlow.addColorStop(1, "rgba(7, 9, 14, 0)");
  avCtx.fillStyle = skyGlow;
  avCtx.fillRect(0, 0, avCanvas.width, avCanvas.height);

  const horizonGlow = avCtx.createLinearGradient(0, avCanvas.height * 0.56, 0, avCanvas.height);
  horizonGlow.addColorStop(0, "rgba(255, 177, 98, 0)");
  horizonGlow.addColorStop(0.52, "rgba(255, 177, 98, 0.08)");
  horizonGlow.addColorStop(1, "rgba(10, 10, 16, 0.28)");
  avCtx.fillStyle = horizonGlow;
  avCtx.fillRect(0, avCanvas.height * 0.56, avCanvas.width, avCanvas.height * 0.44);

  stars.forEach((star) => {
    avCtx.beginPath();
    avCtx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    avCtx.fillStyle = star.c;
    avCtx.fill();
    star.x += star.drift;
    star.y -= star.spd;

    if (star.y < -10 || star.x < -10 || star.x > avCanvas.width + 10) {
      star.y = avCanvas.height + Math.random() * 40;
      star.x = Math.random() * avCanvas.width;
    }
  });

  for (let i = 0; i < 2; i += 1) {
    const baseY = avCanvas.height * (0.74 + i * 0.05);
    avCtx.beginPath();
    avCtx.moveTo(0, baseY);

    for (let x = 0; x <= avCanvas.width; x += avCanvas.width / 7) {
      avCtx.lineTo(x, baseY + Math.sin(pulse + x * 0.008 + i) * 8);
    }

    avCtx.strokeStyle = i === 0 ? "rgba(255, 177, 98, 0.08)" : "rgba(132, 170, 255, 0.06)";
    avCtx.lineWidth = i === 0 ? 1.4 : 1;
    avCtx.stroke();
  }

  raf = requestAnimationFrame(drawCanvas);
}

function startCanvas() {
  initCanvas();
  if (!raf) {
    drawCanvas();
  }
}

function stopCanvas() {
  if (raf) {
    cancelAnimationFrame(raf);
    raf = null;
  }
  avCtx.clearRect(0, 0, avCanvas.width, avCanvas.height);
}

function makeParticle() {
  const particle = document.createElement("div");
  const size = Math.random() * 4 + 1;
  particle.className = "particle";
  const avColors = ["rgba(255,188,112,.62)", "rgba(146,181,255,.52)", "rgba(240,244,255,.3)"];
  const color = avOn ? avColors[Math.floor(Math.random() * avColors.length)] : "rgba(124,111,255,.55)";
  particle.style.cssText = `width:${size}px;height:${size}px;left:${Math.random() * 100}%;background:${color};animation-duration:${Math.random() * 8 + 6}s;animation-delay:${Math.random() * 3}s;`;
  document.getElementById("particles").appendChild(particle);
  setTimeout(() => particle.remove(), 10000);
}

function spawnWebShot() {
  if (!avOn) {
    return;
  }

  const shot = document.createElement("div");
  const fromLeft = Math.random() > 0.5;
  shot.className = `web-shot ${fromLeft ? "from-left" : "from-right"}`;
  shot.style.top = `${90 + Math.random() * (window.innerHeight - 220)}px`;
  shot.style.transform = `rotate(${fromLeft ? -8 : 8}deg)`;
  shot.innerHTML = "<span></span>";
  document.body.appendChild(shot);
  setTimeout(() => shot.remove(), 2300);
}

function spawnSnapDust() {
  if (!avOn) {
    return;
  }

  const colors = ["#a855f7", "#facc15", "#ef4444", "#22c55e", "#3b82f6", "#f97316"];
  for (let i = 0; i < 20; i += 1) {
    const dust = document.createElement("span");
    dust.className = "snap-dust";
    dust.style.left = `${window.innerWidth * (0.68 + Math.random() * 0.24)}px`;
    dust.style.top = `${window.innerHeight * (0.42 + Math.random() * 0.28)}px`;
    dust.style.color = colors[Math.floor(Math.random() * colors.length)];
    dust.style.setProperty("--dx", `${(Math.random() - 0.5) * 320}px`);
    dust.style.setProperty("--dy", `${(Math.random() - 0.5) * 260}px`);
    document.body.appendChild(dust);
    setTimeout(() => dust.remove(), 1900);
  }
}

function initFadeIns() {
  const items = document.querySelectorAll(".fi:not(.vis)");

  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("vis"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add("vis"), index * 70);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  items.forEach((item) => observer.observe(item));
}

document.querySelectorAll("[data-page]").forEach((button) => {
  button.addEventListener("click", () => goTo(button.dataset.page));
});

menuButton.addEventListener("click", () => {
  navLinks.classList.toggle("show");
  menuButton.setAttribute("aria-expanded", String(navLinks.classList.contains("show")));
});

avToggle.addEventListener("click", toggleAV);
volSlider.addEventListener("input", (event) => setVolume(event.target.value));

window.addEventListener("resize", () => {
  if (avOn) {
    initCanvas();
  }
});

setInterval(makeParticle, 420);
initFadeIns();
