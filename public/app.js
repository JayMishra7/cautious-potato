const canvas = document.querySelector("#game");
const context = canvas.getContext("2d");
const startScreen = document.querySelector("#startScreen");
const startButton = document.querySelector("#startButton");
const restartButton = document.querySelector("#restartButton");
const memeOverlay = document.querySelector("#memeOverlay");
const memeFace = document.querySelector("#memeFace");
const memeTitle = document.querySelector("#memeTitle");
const memeText = document.querySelector("#memeText");
const countdown = document.querySelector("#countdown");
const speedLabel = document.querySelector("#speed");
const distanceLabel = document.querySelector("#distance");

const raceLength = 1200;
const keys = new Set();
let width = 0;
let height = 0;
let state = "menu";
let playerLane = 0;
let playerOffset = 0;
let speed = 0;
let distance = 0;
let roadOffset = 0;
let lastTime = 0;
let traffic = [];
let particles = [];

function resize() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.floor(width * ratio);
  canvas.height = Math.floor(height * ratio);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
}

window.addEventListener("resize", resize);
resize();

function randomLane() {
  return [-1, 0, 1][Math.floor(Math.random() * 3)];
}

function resetRace() {
  playerLane = 0;
  playerOffset = 0;
  speed = 0;
  distance = 0;
  roadOffset = 0;
  particles = [];
  traffic = [];

  for (let index = 0; index < 11; index += 1) {
    traffic.push({
      lane: randomLane(),
      z: 0.18 + index * 0.082,
      kind: index % 4 === 0 ? "truck" : index % 3 === 0 ? "auto" : "bike",
      wobble: Math.random() * Math.PI * 2
    });
  }
}

function startCountdown() {
  resetRace();
  startScreen.style.opacity = "0";
  startScreen.style.pointerEvents = "none";
  memeOverlay.classList.remove("show");
  state = "countdown";

  const sequence = ["3", "2", "1", "GO!"];
  let index = 0;
  countdown.textContent = sequence[index];
  countdown.classList.add("show");

  const timer = window.setInterval(() => {
    index += 1;
    if (index >= sequence.length) {
      window.clearInterval(timer);
      countdown.classList.remove("show");
      state = "racing";
      return;
    }
    countdown.classList.remove("show");
    void countdown.offsetWidth;
    countdown.textContent = sequence[index];
    countdown.classList.add("show");
  }, 650);
}

startButton.addEventListener("click", startCountdown);
restartButton.addEventListener("click", startCountdown);

window.addEventListener("keydown", (event) => {
  if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "a", "d", "w", "s"].includes(event.key)) {
    event.preventDefault();
  }
  keys.add(event.key.toLowerCase());
});

window.addEventListener("keyup", (event) => {
  keys.delete(event.key.toLowerCase());
});

function bindHold(buttonId, key) {
  const button = document.querySelector(buttonId);
  const press = (event) => {
    event.preventDefault();
    keys.add(key);
  };
  const release = (event) => {
    event.preventDefault();
    keys.delete(key);
  };
  button.addEventListener("pointerdown", press);
  button.addEventListener("pointerup", release);
  button.addEventListener("pointercancel", release);
  button.addEventListener("pointerleave", release);
}

bindHold("#leftControl", "arrowleft");
bindHold("#rightControl", "arrowright");
bindHold("#boostControl", "arrowup");

function horizonY() {
  return height * 0.38;
}

function roadPoint(lane, z) {
  const horizon = horizonY();
  const bottom = height * 1.08;
  const perspective = z * z;
  const y = horizon + (bottom - horizon) * perspective;
  const roadHalfWidth = width * (0.08 + 0.58 * perspective);
  const center = width * 0.5;
  return {
    x: center + lane * roadHalfWidth * 0.34,
    y,
    scale: 0.16 + 1.15 * perspective
  };
}

function drawSky() {
  const horizon = horizonY();
  const gradient = context.createLinearGradient(0, 0, 0, horizon);
  gradient.addColorStop(0, "#70b7e6");
  gradient.addColorStop(1, "#c5dfe8");
  context.fillStyle = gradient;
  context.fillRect(0, 0, width, horizon);

  context.fillStyle = "#f0e7b5";
  context.beginPath();
  context.arc(width * 0.78, height * 0.13, Math.min(width, height) * 0.045, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = "#9d7654";
  context.fillRect(0, horizon - 22, width, 24);
  context.fillStyle = "#6e503a";
  for (let index = 0; index < 12; index += 1) {
    const x = index * width * 0.09 - roadOffset * 0.02;
    context.fillRect(x % width, horizon - 38 - (index % 3) * 12, 32, 38);
  }
}

function drawRoad() {
  const horizon = horizonY();
  const bottom = height * 1.1;
  const center = width * 0.5;

  context.fillStyle = "#67714a";
  context.fillRect(0, horizon, width, height - horizon);

  context.beginPath();
  context.moveTo(center - width * 0.08, horizon);
  context.lineTo(center + width * 0.08, horizon);
  context.lineTo(center + width * 0.62, bottom);
  context.lineTo(center - width * 0.62, bottom);
  context.closePath();
  context.fillStyle = "#30343a";
  context.fill();

  for (let lane = -2; lane <= 2; lane += 1) {
    const top = roadPoint(lane * 0.5, 0);
    const bottomPoint = roadPoint(lane * 0.5, 1);
    context.beginPath();
    context.moveTo(top.x, top.y);
    context.lineTo(bottomPoint.x, bottomPoint.y);
    context.strokeStyle = lane === -2 || lane === 2 ? "#ffcf33" : "#e8ece7";
    context.lineWidth = lane === -2 || lane === 2 ? 7 : 3;
    context.stroke();
  }

  for (let z = 0.05; z < 1; z += 0.105) {
    const shifted = (z + roadOffset * 0.0009) % 0.105;
    const segmentZ = shifted < 0 ? shifted + 0.105 : shifted;
    const left = roadPoint(-1.5, segmentZ);
    const right = roadPoint(1.5, segmentZ);
    context.beginPath();
    context.moveTo(left.x, left.y);
    context.lineTo(right.x, right.y);
    context.strokeStyle = segmentZ * segmentZ > 0.12 ? "#ef4a50" : "#f3d9a0";
    context.lineWidth = 4 + segmentZ * 8;
    context.stroke();
  }
}

function drawBike(point, player = false) {
  const scale = point.scale * (player ? 1.42 : 1);
  context.save();
  context.translate(point.x, point.y);
  context.scale(scale, scale);

  context.fillStyle = "rgba(0, 0, 0, 0.25)";
  context.beginPath();
  context.ellipse(0, 18, 24, 7, 0, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = "#171a20";
  context.beginPath();
  context.ellipse(-17, 18, 10, 17, 0, 0, Math.PI * 2);
  context.ellipse(17, 18, 10, 17, 0, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = player ? "#ef4a50" : "#f0b32d";
  context.beginPath();
  context.moveTo(-20, 7);
  context.quadraticCurveTo(-16, -18, 0, -28);
  context.quadraticCurveTo(16, -18, 20, 7);
  context.lineTo(14, 18);
  context.lineTo(-14, 18);
  context.closePath();
  context.fill();

  context.fillStyle = "#202b3a";
  context.beginPath();
  context.ellipse(0, -23, 11, 16, 0, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = "#f2c18d";
  context.beginPath();
  context.arc(0, -39, 9, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = player ? "#ffcf33" : "#fff";
  context.fillRect(-23, 1, 46, 5);
  context.restore();
}

function drawVehicle(vehicle) {
  const point = roadPoint(vehicle.lane, vehicle.z);
  const scale = point.scale;
  context.save();
  context.translate(point.x, point.y);
  context.scale(scale, scale);

  if (vehicle.kind === "bike") {
    context.restore();
    drawBike(point);
    return;
  }

  context.fillStyle = "rgba(0, 0, 0, 0.28)";
  context.beginPath();
  context.ellipse(0, 20, 28, 8, 0, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = vehicle.kind === "truck" ? "#7d9a76" : "#e6b842";
  context.fillRect(vehicle.kind === "truck" ? -31 : -24, -34, vehicle.kind === "truck" ? 62 : 48, 54);
  context.fillStyle = "#313a46";
  context.fillRect(vehicle.kind === "truck" ? -22 : -17, -28, vehicle.kind === "truck" ? 44 : 34, 15);
  context.fillStyle = "#ef4a50";
  context.fillRect(-20, 12, 10, 7);
  context.fillRect(10, 12, 10, 7);
  context.restore();
}

function drawPlayer() {
  const point = roadPoint(playerLane + playerOffset, 0.72);
  drawBike(point, true);
}

function drawParticles() {
  particles.forEach((particle) => {
    context.globalAlpha = particle.life;
    context.fillStyle = particle.color;
    context.beginPath();
    context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    context.fill();
  });
  context.globalAlpha = 1;
}

function createCrashParticles() {
  const point = roadPoint(playerLane + playerOffset, 0.72);
  particles = [];
  for (let index = 0; index < 28; index += 1) {
    particles.push({
      x: point.x + (Math.random() - 0.5) * 60,
      y: point.y - 20 + (Math.random() - 0.5) * 30,
      size: 3 + Math.random() * 9,
      color: index % 2 ? "#ffcf33" : "#ef4a50",
      life: 0.7 + Math.random() * 0.3
    });
  }
}

function showCrash() {
  state = "crashed";
  createCrashParticles();
  const crashes = [
    ["🤦", "KALESH HO GAYA!", "गलत वाहन से टक्कर! आइना देखो भाई।"],
    ["🤪", "BEZZATI CONFIRMED!", "सड़क को अपनी माँ मत समझो!"],
    ["😭", "BHAGWAN KA BACHHA!", "सरकारी डिलीवरी ही चाहिए थी क्या?"]
  ];
  const result = crashes[Math.floor(Math.random() * crashes.length)];
  memeFace.textContent = result[0];
  memeTitle.textContent = result[1];
  memeText.textContent = result[2];
  window.setTimeout(() => memeOverlay.classList.add("show"), 520);
}

function showVictory() {
  state = "victory";
  memeFace.textContent = "🏆";
  memeTitle.textContent = "VICTORY MEME!";
  memeText.textContent = "शराफत से जीते भाई... लोगों को सलाम!";
  memeOverlay.classList.add("show");
}

function update(delta) {
  if (state !== "racing") {
    return;
  }

  const boosting = keys.has("arrowup") || keys.has("w");
  const targetSpeed = boosting ? 188 : 132;
  speed += (targetSpeed - speed) * Math.min(1, delta * 2.4);

  const steering =
    (keys.has("arrowleft") || keys.has("a") ? -1 : 0) +
    (keys.has("arrowright") || keys.has("d") ? 1 : 0);
  playerOffset += steering * delta * 1.8;
  playerOffset = Math.max(-0.78, Math.min(0.78, playerOffset));

  distance += speed * delta / 3.6;
  roadOffset += speed * delta;

  traffic.forEach((vehicle) => {
    vehicle.z -= speed * delta * 0.00028;
    if (vehicle.z < 0.08) {
      vehicle.z = 1.02 + Math.random() * 0.12;
      let lane = randomLane();
      if (lane === playerLane + Math.sign(playerOffset)) {
        lane = lane === 1 ? -1 : lane + 1;
      }
      vehicle.lane = lane;
      vehicle.kind = ["bike", "bike", "auto", "truck"][Math.floor(Math.random() * 4)];
    }

    const playerWorldX = playerLane + playerOffset;
    if (vehicle.z > 0.64 && vehicle.z < 0.77) {
      if (Math.abs(vehicle.lane - playerWorldX) < 0.48) {
        showCrash();
      }
    }
  });

  if (distance >= raceLength) {
    distance = raceLength;
    showVictory();
  }

  speedLabel.textContent = Math.round(speed);
  distanceLabel.textContent = `${Math.round(distance)} / ${raceLength} m`;
}

function draw() {
  drawSky();
  drawRoad();

  const sortedTraffic = [...traffic].sort((a, b) => b.z - a.z);
  sortedTraffic.forEach(drawVehicle);
  drawPlayer();
  drawParticles();
}

function loop(timestamp) {
  const delta = Math.min((timestamp - lastTime) / 1000 || 0, 0.05);
  lastTime = timestamp;
  update(delta);
  draw();
  window.requestAnimationFrame(loop);
}

resetRace();
window.requestAnimationFrame(loop);
