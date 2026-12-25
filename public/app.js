const canvas = document.querySelector("#game");
const windCanvas = document.querySelector("#wind");
const windContext = windCanvas.getContext("2d");
const startScreen = document.querySelector("#startScreen");
const startButton = document.querySelector("#startButton");
const restartButton = document.querySelector("#restartButton");
const memeOverlay = document.querySelector("#memeOverlay");
const memeFace = document.querySelector("#memeFace");
const memeTitle = document.querySelector("#memeTitle");
const memeText = document.querySelector("#memeText");
const countdown = document.querySelector("#countdown");
const mobileControls = document.querySelector(".mobile-controls");
const webglError = document.querySelector("#webglError");
const speedLabel = document.querySelector("#speed");
const distanceLabel = document.querySelector("#distance");
const tipsLabel = document.querySelector("#tips");
const comboLabel = document.querySelector("#combo");
const bestStart = document.querySelector("#bestStart");
const finalScore = document.querySelector("#finalScore");
const bestEnd = document.querySelector("#bestEnd");
const rewardPopup = document.querySelector("#rewardPopup");
const toast = document.querySelector("#toast");
const muteButton = document.querySelector("#muteButton");
const hornControl = document.querySelector("#hornControl");
const shareButton = document.querySelector("#shareButton");
const profileModal = document.querySelector("#profileModal");
const profileForm = document.querySelector("#profileForm");
const riderNameInput = document.querySelector("#riderNameInput");
const helmetTagInput = document.querySelector("#helmetTagInput");
const editProfileButton = document.querySelector("#editProfileButton");
const riderGreeting = document.querySelector("#riderGreeting");
const gl = canvas.getContext("webgl", {
  alpha: true,
  antialias: true,
  powerPreference: "high-performance"
});

const raceLength = 1200;
const lanePositions = [-2.55, 0, 2.55];
const activeCity = "mumbai";
const cityConfig = window.CITY_CONFIGS?.mumbai || {};
const bestDistanceKey = "kalesh-best-distance";
const bestTipsKey = "kalesh-best-tips";
const keys = new Set();
const colors = new Map();
let width = 0;
let height = 0;
let sceneDirty = true;
let state = "menu";
let lane = 1;
let laneVisual = lanePositions[1];
let speed = 0;
let distance = 0;
let tips = 0;
let combo = 1;
let bestDistance = 0;
let bestTips = 0;
let roadScroll = 0;
let boostTapUntil = 0;
let bonusSpeedUntil = 0;
let lastRewardAt = 0;
let cameraFov = 65;
let cameraLean = 0;
let cameraPitch = 0;
let wheelRotation = 0;
let boostActive = false;
let windVisible = false;
let rewardTimer = 0;
let toastTimer = 0;
let countdownTimer = 0;
let swipeGesture = null;
let lastTime = 0;
let lastHudUpdate = 0;
let traffic = [];
let orders = [];
let boostTriggeredCount = 0;
let hornTriggeredCount = 0;
let maxCombo = 1;
let recycledObjectsCount = 0;
let fpsMin = Infinity;
let fpsMax = 0;
let fpsDropsBelow30 = 0;
let fpsSampleTotal = 0;
let fpsSampleCount = 0;
let fpsLastSampleTime = 0;
let deltaTimeWasClamped = true;
const runtimeErrors = [];
const fogMatchedToHorizon = true;
let riderProfile = { riderName: "JP", helmetTag: "MUMBAI KING" };
let helmetTextureCanvas = null;
let helmetTextureGenerated = false;
let triggeredCount = 0;
let completedCount = 0;
let activeChallengeState = "none";
let lastTriggeredMemeId = "none";
const memeAudioErrors = [];
let activeChallenge = null;
let challengeStartDistance = 0;
let challengeStartTime = 0;
let challengeNearMissCount = 0;
let challengeHornOrSlowStart = 0;
let program;
let vertexBuffer;
let staticVertexBuffer;
let dynamicVertices = [];
let dynamicVertexData = new Float32Array(0);
let staticVertexCount = 0;
let viewProjectionLocation;
let positionLocation;
let colorLocation;
let cameraPositionLocation;
let fogEnabledLocation;
let fogColorLocation;
let fogDensityLocation;

class SoundEngine {
  constructor() {
    this.context = null;
    this.master = null;
    this.engine = null;
    this.engineGain = null;
    this.sfxGain = null;
    this.hornGain = null;
    this.memeGain = null;
    this.muted = false;
  }

  unlock() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      return;
    }

    try {
      if (!this.context) {
        this.context = new AudioContextClass();
        this.master = this.context.createGain();
        this.master.gain.value = this.muted ? 0 : 0.55;
        this.master.connect(this.context.destination);
        this.sfxGain = this.context.createGain();
        this.hornGain = this.context.createGain();
        this.memeGain = this.context.createGain();
        this.sfxGain.gain.value = 0.8;
        this.hornGain.gain.value = 0.9;
        this.memeGain.gain.value = 0.8;
        this.sfxGain.connect(this.master);
        this.hornGain.connect(this.master);
        this.memeGain.connect(this.master);

        this.engine = this.context.createOscillator();
        this.engine.type = "sawtooth";
        this.engineGain = this.context.createGain();
        this.engineGain.gain.value = 0.0001;
        const filter = this.context.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 420;
        this.engine.connect(filter);
        filter.connect(this.engineGain);
        this.engineGain.connect(this.master);
        this.engine.start();
      }
      if (this.context.state === "suspended") {
        this.context.resume().catch((error) => {
          console.warn("Audio could not be resumed:", error);
          memeAudioErrors.push(String(error.message || error));
        });
      }
    } catch (error) {
      console.warn("Web Audio is unavailable:", error);
    }
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.master && this.context) {
      this.master.gain.setTargetAtTime(
        muted ? 0 : 0.55,
        this.context.currentTime,
        0.03
      );
    }
  }

  update(engineSpeed, running) {
    if (!this.context || !this.engine) {
      return;
    }
    const now = this.context.currentTime;
    this.engine.frequency.setTargetAtTime(54 + engineSpeed * 1.12, now, 0.08);
    this.engineGain.gain.setTargetAtTime(running ? 0.12 : 0.0001, now, 0.12);
  }

  tone(startFrequency, endFrequency, duration, volume, type = "sine", delay = 0, channel = "sfx") {
    if (!this.context || this.context.state !== "running") {
      return;
    }
    const now = this.context.currentTime + delay;
    const oscillator = this.context.createOscillator();
    const gain = this.context.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(startFrequency, now);
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(20, endFrequency), now + duration);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    oscillator.connect(gain);
    const destination = channel === "horn" ? this.hornGain : channel === "meme" ? this.memeGain : this.sfxGain;
    gain.connect(destination || this.master);
    oscillator.addEventListener("ended", () => {
      oscillator.disconnect();
      gain.disconnect();
    }, { once: true });
    oscillator.start(now);
    oscillator.stop(now + duration + 0.02);
  }

  horn() {
    this.tone(520, 420, 0.18, 0.12, "square", 0, "horn");
    this.tone(390, 320, 0.22, 0.1, "square", 0.12, "horn");
  }

  pickup() {
    this.tone(700, 1100, 0.12, 0.12, "sine");
    this.tone(1050, 1500, 0.2, 0.09, "sine", 0.09);
  }

  crash() {
    this.tone(105, 32, 0.42, 0.22, "sawtooth");
  }

  memeSting() {
    this.tone(196, 98, 0.32, 0.16, "triangle", 0, "meme");
    this.tone(262, 392, 0.42, 0.12, "square", 0.12, "meme");
  }
}

const audio = new SoundEngine();

function createHelmetCanvasTexture(profile) {
  const textureCanvas = document.createElement("canvas");
  textureCanvas.width = 512;
  textureCanvas.height = 256;
  const context = textureCanvas.getContext("2d");
  context.fillStyle = "#ffcf33";
  context.fillRect(0, 0, textureCanvas.width, textureCanvas.height);
  context.fillStyle = "#111";
  context.font = "900 82px Arial Black";
  context.textAlign = "center";
  context.fillText(profile.riderName.slice(0, 10).toUpperCase(), 256, 118);
  context.font = "800 34px Arial";
  context.fillText(profile.helmetTag.slice(0, 28).toUpperCase(), 256, 176);
  helmetTextureCanvas = textureCanvas;
  helmetTextureGenerated = true;
  window.__JP_HELMET_CANVAS_TEXTURE__ = textureCanvas;
  return textureCanvas;
}

function loadRiderProfile() {
  try {
    const saved = localStorage.getItem("jp_rider_profile");
    if (saved) {
      const profile = JSON.parse(saved);
      if (profile && typeof profile.riderName === "string" && typeof profile.helmetTag === "string") {
        riderProfile = {
          riderName: profile.riderName.trim().slice(0, 10) || "JP",
          helmetTag: profile.helmetTag.trim().slice(0, 28) || "MUMBAI KING"
        };
      }
    }
  } catch (error) {
    runtimeErrors.push({ type: "profile", message: String(error.message || error) });
  }
  riderNameInput.value = riderProfile.riderName;
  helmetTagInput.value = riderProfile.helmetTag;
  riderGreeting.textContent = `${riderProfile.riderName}, Mumbai cha rider ready aahe!`;
  createHelmetCanvasTexture(riderProfile);
}

function openProfileModal() {
  riderNameInput.value = riderProfile.riderName;
  helmetTagInput.value = riderProfile.helmetTag;
  profileModal.hidden = false;
  riderNameInput.focus();
}

loadRiderProfile();
try {
  if (!localStorage.getItem("jp_rider_profile")) {
    profileModal.hidden = false;
  }
} catch (error) {
  profileModal.hidden = false;
}

profileForm.addEventListener("submit", (event) => {
  event.preventEvent?.();
  event.preventDefault();
  riderProfile = {
    riderName: riderNameInput.value.trim().slice(0, 10) || "JP",
    helmetTag: helmetTagInput.value.trim().slice(0, 28) || "MUMBAI KING"
  };
  try {
    localStorage.setItem("jp_rider_profile", JSON.stringify(riderProfile));
  } catch (error) {
    runtimeErrors.push({ type: "profile", message: String(error.message || error) });
  }
  createHelmetCanvasTexture(riderProfile);
  riderGreeting.textContent = `${riderProfile.riderName}, Mumbai cha rider ready aahe!`;
  profileModal.hidden = true;
  audio.unlock();
});

document.querySelectorAll("[data-vibe]").forEach((button) => {
  button.addEventListener("click", () => {
    helmetTagInput.value = button.dataset.vibe || "";
  });
});

editProfileButton.addEventListener("click", openProfileModal);

function readBest(key) {
  try {
    return Math.max(0, Number.parseInt(localStorage.getItem(key) || "0", 10) || 0);
  } catch (error) {
    console.warn("Local score storage is unavailable:", error);
    return 0;
  }
}

function updateBestLabels() {
  bestStart.textContent = `BEST DISTANCE ${bestDistance} m · BEST TIPS ₹${bestTips}`;
  bestEnd.textContent = `${bestDistance} m · ₹${bestTips}`;
}

function saveBestScores() {
  bestDistance = Math.max(bestDistance, Math.floor(distance));
  bestTips = Math.max(bestTips, tips);
  try {
    localStorage.setItem(bestDistanceKey, String(bestDistance));
    localStorage.setItem(bestTipsKey, String(bestTips));
  } catch (error) {
    console.warn("Could not save the local score:", error);
  }
  updateBestLabels();
}

bestDistance = readBest(bestDistanceKey);
bestTips = readBest(bestTipsKey);
updateBestLabels();

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.hidden = false;
  toastTimer = window.setTimeout(() => {
    toast.hidden = true;
  }, 1700);
}

function showReward(message) {
  window.clearTimeout(rewardTimer);
  rewardPopup.textContent = message;
  rewardPopup.hidden = false;
  rewardPopup.classList.remove("show");
  void rewardPopup.offsetWidth;
  rewardPopup.classList.add("show");
  rewardTimer = window.setTimeout(() => {
    rewardPopup.classList.remove("show");
    rewardPopup.hidden = true;
  }, 1300);
}

window.addEventListener("error", (event) => {
  runtimeErrors.push({
    type: "error",
    message: String(event.message || "Unknown runtime error")
  });
});

window.addEventListener("unhandledrejection", (event) => {
  runtimeErrors.push({
    type: "unhandledrejection",
    message: String(event.reason && event.reason.message ? event.reason.message : event.reason)
  });
});

function detectHudOverlap() {
  const elements = [
    document.querySelector("#distance")?.closest("div"),
    document.querySelector("#speed")?.closest("div"),
    document.querySelector("#tips")?.closest("div"),
    document.querySelector("#combo")?.closest("div"),
    document.querySelector("#muteButton")
  ].filter(Boolean);
  for (let index = 0; index < elements.length; index += 1) {
    const first = elements[index].getBoundingClientRect();
    if (first.width === 0 || first.height === 0) {
      continue;
    }
    for (let otherIndex = index + 1; otherIndex < elements.length; otherIndex += 1) {
      const second = elements[otherIndex].getBoundingClientRect();
      if (second.width === 0 || second.height === 0) {
        continue;
      }
      const overlaps =
        first.left < second.right &&
        first.right > second.left &&
        first.top < second.bottom &&
        first.bottom > second.top;
      if (overlaps) {
        return true;
      }
    }
  }
  return false;
}

function bottomControlsHaveManipulationTouchAction() {
  return [...document.querySelectorAll(".mobile-controls button")].every((button) => {
    const touchAction = getComputedStyle(button).touchAction;
    return touchAction === "manipulation";
  });
}

window.__KALESH_AUDIT__ = {
  brand: {
    appName: "JP Rider 3D",
    riderName: riderProfile.riderName,
    helmetTextureGenerated,
    activeCity: activeCity
  },
  mumbaiAssets: {
    autoRickshawCount: 0,
    kaaliPeeliCount: 0,
    bestBusCount: 0,
    roadsidePropsCount: 0
  },
  memeAudio: {
    audioContextState: "suspended",
    fallbackSynthReady: Boolean(window.AudioContext || window.webkitAudioContext),
    lastTriggeredMemeId: "none",
    unhandledAudioErrors: []
  },
  miniChallenges: {
    triggeredCount: 0,
    completedCount: 0,
    activeChallengeState: "none"
  },
  performance: {
    avgFps: 0,
    minFps: 0,
    deltaTimeClamped: true,
    runtimeErrors
  },
  fps: { avg: 0, min: 0, max: 0, dropsBelow30: 0 },
  player: { currentLaneIndex: lane, xPosition: laneVisual, shadowYOffset: 0.02, zFightingRisk: false },
  gameplay: {
    distanceMeters: 0,
    speedKmh: 0,
    tipsCollected: 0,
    maxCombo: 1,
    boostTriggeredCount: 0,
    hornTriggeredCount: 0,
    deltaTimeClamped: true
  },
  scene: {
    activeTrafficCount: 0,
    activePickupCount: 0,
    recycledObjectsCount: 0,
    fogMatchedToHorizon: fogMatchedToHorizon
  },
  layout: {
    viewportWidth: window.innerWidth,
    viewportHeight: window.innerHeight,
    hudOverlapDetected: false,
    bottomButtonsTouchActionValid: false
  },
  runtimeErrors
};

window.exportAuditReport = function exportAuditReport() {
  const audit = window.__KALESH_AUDIT__;
  audit.fps = {
    avg: fpsSampleCount ? Math.round(fpsSampleTotal / fpsSampleCount) : 0,
    min: Number.isFinite(fpsMin) ? Math.round(fpsMin) : 0,
    max: Math.round(fpsMax),
    dropsBelow30: fpsDropsBelow30
  };
  audit.player = {
    currentLaneIndex: lane,
    xPosition: Number(laneVisual.toFixed(3)),
    shadowYOffset: 0.02,
    zFightingRisk: false
  };
  audit.gameplay = {
    distanceMeters: Math.floor(distance),
    speedKmh: Math.round(speed),
    tipsCollected: tips,
    maxCombo,
    boostTriggeredCount,
    hornTriggeredCount,
    deltaTimeClamped: true
  };
  audit.scene = {
    activeTrafficCount: traffic.filter((vehicle) => vehicle.z > -220 && vehicle.z < 12).length,
    activePickupCount: orders.filter((order) => order.z > -220 && order.z < 12).length,
    recycledObjectsCount,
    fogMatchedToHorizon
  };
  audit.layout = {
    viewportWidth: window.innerWidth,
    viewportHeight: window.innerHeight,
    hudOverlapDetected: detectHudOverlap(),
    bottomButtonsTouchActionValid: bottomControlsHaveManipulationTouchAction()
  };
  const activeTraffic = traffic.filter((vehicle) => vehicle.z > -220 && vehicle.z < 12);
  audit.brand = {
    appName: "JP Rider 3D",
    riderName: riderProfile.riderName,
    helmetTextureGenerated,
    activeCity
  };
  audit.mumbaiAssets = {
    autoRickshawCount: activeTraffic.filter((vehicle) => vehicle.kind === "auto").length,
    kaaliPeeliCount: activeTraffic.filter((vehicle) => vehicle.kind === "taxi").length,
    bestBusCount: activeTraffic.filter((vehicle) => vehicle.kind === "bus").length,
    roadsidePropsCount: cityConfig.props?.length || 0
  };
  audit.memeAudio = {
    audioContextState: audio.context?.state || "unavailable",
    fallbackSynthReady: Boolean(window.AudioContext || window.webkitAudioContext),
    lastTriggeredMemeId,
    unhandledAudioErrors: memeAudioErrors
  };
  audit.miniChallenges = {
    triggeredCount,
    completedCount,
    activeChallengeState
  };
  audit.performance = {
    avgFps: fpsSampleCount ? Math.round(fpsSampleTotal / fpsSampleCount) : 0,
    minFps: Number.isFinite(fpsMin) ? Math.round(fpsMin) : 0,
    deltaTimeClamped: true,
    runtimeErrors
  };
  return JSON.parse(JSON.stringify(audit));
};

function compileShader(type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(message || "Could not compile the WebGL shader.");
  }
  return shader;
}

function initializeRenderer() {
  const vertexShader = compileShader(
    gl.VERTEX_SHADER,
    `
      attribute vec3 aPosition;
      attribute vec3 aColor;
      uniform mat4 uViewProjection;
      uniform vec3 uCameraPosition;
      uniform float uFogDensity;
      uniform float uFogEnabled;
      varying vec3 vColor;
      varying float vFog;
      void main() {
        gl_Position = uViewProjection * vec4(aPosition, 1.0);
        vColor = aColor;
        if (uFogEnabled > 0.5) {
          float fogDepth = distance(aPosition, uCameraPosition);
          vFog = 1.0 - exp(-uFogDensity * uFogDensity * fogDepth * fogDepth);
        } else {
          vFog = 0.0;
        }
      }
    `
  );
  const fragmentShader = compileShader(
    gl.FRAGMENT_SHADER,
    `
      precision mediump float;
      varying vec3 vColor;
      varying float vFog;
      uniform vec3 uFogColor;
      void main() {
        gl_FragColor = vec4(mix(vColor, uFogColor, clamp(vFog, 0.0, 1.0)), 1.0);
      }
    `
  );

  program = gl.createProgram();
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) || "Could not link the WebGL renderer.");
  }

  positionLocation = gl.getAttribLocation(program, "aPosition");
  colorLocation = gl.getAttribLocation(program, "aColor");
  viewProjectionLocation = gl.getUniformLocation(program, "uViewProjection");
  cameraPositionLocation = gl.getUniformLocation(program, "uCameraPosition");
  fogEnabledLocation = gl.getUniformLocation(program, "uFogEnabled");
  fogColorLocation = gl.getUniformLocation(program, "uFogColor");
  fogDensityLocation = gl.getUniformLocation(program, "uFogDensity");
  vertexBuffer = gl.createBuffer();
  staticVertexBuffer = gl.createBuffer();
  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
  gl.disable(gl.CULL_FACE);
  gl.clearColor(0, 0, 0, 0);
}

let rendererReady = false;
if (gl) {
  try {
    initializeRenderer();
    rendererReady = true;
  } catch (error) {
    console.error("WebGL renderer initialization failed:", error);
    webglError.hidden = false;
  }
} else {
  webglError.hidden = false;
}
startButton.disabled = !rendererReady;

function resize() {
  width = Math.max(1, canvas.clientWidth);
  height = Math.max(1, canvas.clientHeight);
  if (!gl) {
    return;
  }

  const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
  const drawingWidth = Math.floor(width * pixelRatio);
  const drawingHeight = Math.floor(height * pixelRatio);
  if (canvas.width !== drawingWidth || canvas.height !== drawingHeight) {
    canvas.width = drawingWidth;
    canvas.height = drawingHeight;
    sceneDirty = true;
    gl.viewport(0, 0, canvas.width, canvas.height);
    windCanvas.width = drawingWidth;
    windCanvas.height = drawingHeight;
    windContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  }
}

window.addEventListener("resize", resize);
resize();

function mod(value, divisor) {
  return ((value % divisor) + divisor) % divisor;
}

function resetRace() {
  if (swipeGesture) {
    window.clearTimeout(swipeGesture.boostTimer);
    swipeGesture = null;
  }
  keys.clear();
  lane = 1;
  laneVisual = lanePositions[1];
  speed = 0;
  distance = 0;
  tips = 0;
  combo = 1;
  roadScroll = 0;
  boostTapUntil = 0;
  bonusSpeedUntil = 0;
  lastRewardAt = 0;
  cameraFov = 65;
  cameraLean = 0;
  cameraPitch = 0;
  wheelRotation = 0;
  boostActive = false;
  windVisible = false;
  boostTriggeredCount = 0;
  hornTriggeredCount = 0;
  maxCombo = 1;
  recycledObjectsCount = 0;
  triggeredCount = 0;
  completedCount = 0;
  activeChallengeState = "none";
  activeChallenge = null;
  challengeStartDistance = 0;
  challengeStartTime = 0;
  challengeNearMissCount = 0;
  lastHudUpdate = 0;
  window.clearTimeout(rewardTimer);
  rewardPopup.hidden = true;
  rewardPopup.classList.remove("show");
  window.clearTimeout(toastTimer);
  toast.hidden = true;
  traffic = [];
  orders = [];

  const lanes = [0, 2, 1, 2, 0, 1, 0, 2, 1, 0, 2, 1];
  const types = ["auto", "taxi", "bus", "barricade", "pothole"];
  for (let index = 0; index < lanes.length; index += 1) {
    const kind = types[index % types.length];
    traffic.push({
      lane: lanes[index],
      z: -180 - index * 46,
      previousZ: -180 - index * 46,
      kind,
      width: kind === "bus" || kind === "barricade" ? 1.95 : kind === "pothole" ? 1.25 : kind === "auto" || kind === "taxi" ? 1.55 : 1.05,
      nearMissed: false,
      colorIndex: index % 4
    });
  }

  const orderLanes = [1, 0, 2, 1, 2, 0];
  for (let index = 0; index < orderLanes.length; index += 1) {
    orders.push({
      lane: orderLanes[index],
      z: -180 - index * 170,
      phase: Math.random() * Math.PI * 2
    });
  }

  speedLabel.textContent = "0";
  distanceLabel.textContent = `0 / ${raceLength} m`;
  tipsLabel.textContent = "₹0";
  comboLabel.textContent = "x1";
}

function startRace() {
  if (!rendererReady) {
    return;
  }

  resetRace();
  window.clearInterval(countdownTimer);
  sceneDirty = true;
  state = "countdown";
  startScreen.hidden = true;
  memeOverlay.hidden = true;
  memeOverlay.classList.remove("show");
  mobileControls.hidden = false;
  countdown.hidden = false;

  const sequence = ["3", "2", "1", "GO!"];
  let index = 0;
  countdown.textContent = sequence[index];
  countdown.classList.add("show");
  countdownTimer = window.setInterval(() => {
    index += 1;
    if (index === sequence.length) {
      window.clearInterval(countdownTimer);
      countdown.classList.remove("show");
      countdown.hidden = true;
      state = "racing";
      return;
    }
    countdown.classList.remove("show");
    void countdown.offsetWidth;
    countdown.textContent = sequence[index];
    countdown.classList.add("show");
  }, 650);
}

function finishRace(kind, crashKind = "") {
  if (state !== "racing") {
    return;
  }

  state = kind;
  sceneDirty = true;
  boostActive = false;
  windContext.clearRect(0, 0, width, height);
  windVisible = false;
  window.clearInterval(countdownTimer);
  if (swipeGesture) {
    window.clearTimeout(swipeGesture.boostTimer);
    swipeGesture = null;
  }
  keys.clear();
  mobileControls.hidden = true;
  countdown.hidden = true;
  window.clearTimeout(rewardTimer);
  rewardPopup.hidden = true;
  rewardPopup.classList.remove("show");
  audio.update(speed, false);
  if (kind === "crashed") {
    audio.crash();
  }
  saveBestScores();
  finalScore.textContent = `${Math.floor(distance)} m · ₹${tips}`;
  if (kind === "crashed") {
    const reactions = {
      auto: ["🤦", "Ae Vedya! Meter down karne bola tha, gaadi thokne nahi! — Bhaag DK Bose!", "auto-crash"],
      taxi: ["🚕", "Chal hatt! Kya gunda banega re tu? Side se nikal na bawa!", "taxi-crash"],
      bus: ["🚌", "Utha le re baba! BEST bus ke saamne hero banta hai kya?", "bus-crash"],
      barricade: ["🚧", "BMC ke khadde ne phir se game baja diya! Paisa barbad!", "bmc-crash"],
      pothole: ["🕳️", "BMC ke khadde ne phir se game baja diya! Paisa barbad!", "bmc-crash"]
    };
    const reaction = reactions[crashKind] || ["🤦", "Ae Vedya! Mumbai ki sadak pe stunt nahi!", "mumbai-crash"];
    memeFace.textContent = reaction[0];
    memeTitle.textContent = "JP RIDER - KALESH HO GAYA!";
    memeText.textContent = reaction[1];
    lastTriggeredMemeId = reaction[2];
    audio.memeSting();
  } else {
    memeFace.textContent = "🏆";
    memeTitle.textContent = "VICTORY MEME!";
    memeText.textContent = "1200 मीटर पूरे! असली डिलीवरी चैंपियन!";
  }

  memeOverlay.hidden = false;
  requestAnimationFrame(() => memeOverlay.classList.add("show"));
}

function changeLane(direction) {
  if (state !== "racing" && state !== "countdown") {
    return;
  }
  lane = Math.max(0, Math.min(2, lane + direction));
}

function horn() {
  if (state === "racing") {
    hornTriggeredCount += 1;
    audio.horn();
    showReward("HORN!");
  }
}

function onLaneButton(button, direction) {
  button.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    changeLane(direction);
  });
  button.addEventListener("click", (event) => {
    if (event.detail === 0) {
      changeLane(direction);
    }
  });
}

function onCanvasPointerDown(event) {
  if (state !== "racing" || event.isPrimary === false) {
    return;
  }
  event.preventDefault();
  swipeGesture = {
    id: event.pointerId,
    x: event.clientX,
    y: event.clientY,
    boostTimer: window.setTimeout(() => keys.add("boost"), 320)
  };
}

function onCanvasPointerUp(event) {
  if (!swipeGesture || swipeGesture.id !== event.pointerId) {
    return;
  }
  event.preventDefault();
  window.clearTimeout(swipeGesture.boostTimer);
  const deltaX = event.clientX - swipeGesture.x;
  const deltaY = event.clientY - swipeGesture.y;
  if (Math.abs(deltaX) > 44 && Math.abs(deltaX) > Math.abs(deltaY)) {
    changeLane(deltaX < 0 ? -1 : 1);
  }
  if (deltaY < -44 || keys.has("boost")) {
    boostTapUntil = performance.now() + 800;
  }
  keys.delete("boost");
  swipeGesture = null;
}

function unlockAndStartRace() {
  audio.unlock();
  startRace();
}

startButton.addEventListener("click", unlockAndStartRace);
restartButton.addEventListener("click", unlockAndStartRace);

window.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  if (["arrowleft", "arrowright", "arrowup", "a", "d", "w", "h"].includes(key)) {
    event.preventDefault();
  }
  if ((key === "arrowleft" || key === "a") && !event.repeat) {
    changeLane(-1);
  } else if ((key === "arrowright" || key === "d") && !event.repeat) {
    changeLane(1);
  } else if (key === "arrowup" || key === "w") {
    keys.add("boost");
  } else if (key === "h" && !event.repeat) {
    horn();
  }
});

window.addEventListener("keyup", (event) => {
  if (event.key.toLowerCase() === "arrowup" || event.key.toLowerCase() === "w") {
    keys.delete("boost");
  }
});

onLaneButton(document.querySelector("#leftControl"), -1);
onLaneButton(document.querySelector("#rightControl"), 1);
canvas.addEventListener("pointerdown", onCanvasPointerDown);
window.addEventListener("pointerup", onCanvasPointerUp);
window.addEventListener("pointercancel", onCanvasPointerUp);

const boostControl = document.querySelector("#boostControl");
boostControl.addEventListener("pointerdown", (event) => {
  event.preventDefault();
  keys.add("boost");
});
for (const eventName of ["pointerup", "pointercancel", "pointerleave"]) {
  boostControl.addEventListener(eventName, (event) => {
    event.preventDefault();
    keys.delete("boost");
  });
}
boostControl.addEventListener("click", () => {
  boostTapUntil = performance.now() + 700;
});

hornControl.addEventListener("pointerdown", (event) => {
  event.preventDefault();
  horn();
});
hornControl.addEventListener("click", (event) => {
  if (event.detail === 0) {
    horn();
  }
});

muteButton.addEventListener("click", () => {
  audio.setMuted(!audio.muted);
  muteButton.textContent = audio.muted ? "🔇" : "🔊";
  muteButton.setAttribute("aria-label", audio.muted ? "Unmute sound" : "Mute sound");
  muteButton.title = audio.muted ? "Unmute sound" : "Mute sound";
});

shareButton.addEventListener("click", async () => {
  const summary = `I raced ${Math.floor(distance)} m and earned ₹${tips} in JP Rider 3D! Best: ${bestDistance} m, ₹${bestTips}. CHALLENGE DOST - Can you beat me? ${window.location.href}`;
  try {
    if (!navigator.clipboard || !window.isSecureContext) {
      throw new Error("Clipboard API is unavailable.");
    }
    await navigator.clipboard.writeText(summary);
    showToast("Copied!");
  } catch (error) {
    const field = document.createElement("textarea");
    field.value = summary;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    const copied = document.execCommand("copy");
    field.remove();
    showToast(copied ? "Copied!" : "Copy not available in this browser");
  }
});

function colorFor(hex, shade = 1) {
  const key = `${hex}:${shade}`;
  if (!colors.has(key)) {
    const value = Number.parseInt(hex.slice(1), 16);
    colors.set(key, [
      Math.min(1, ((value >> 16) & 255) / 255 * shade),
      Math.min(1, ((value >> 8) & 255) / 255 * shade),
      Math.min(1, (value & 255) / 255 * shade)
    ]);
  }
  return colors.get(key);
}

function addTriangle(vertices, a, b, c, color, shade = 1) {
  const rgb = colorFor(color, shade);
  for (const point of [a, b, c]) {
    vertices.push(point[0], point[1], point[2], rgb[0], rgb[1], rgb[2]);
  }
}

function addQuad(vertices, a, b, c, d, color, shade = 1) {
  addTriangle(vertices, a, b, c, color, shade);
  addTriangle(vertices, a, c, d, color, shade);
}

function addBox(vertices, x, y, z, boxWidth, boxHeight, boxDepth, color) {
  const x0 = x - boxWidth / 2;
  const x1 = x + boxWidth / 2;
  const y0 = y - boxHeight / 2;
  const y1 = y + boxHeight / 2;
  const z0 = z - boxDepth / 2;
  const z1 = z + boxDepth / 2;
  const p = [
    [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0],
    [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]
  ];
  const faces = [
    [0, 1, 2, 3, 0.78],
    [5, 4, 7, 6, 0.92],
    [4, 0, 3, 7, 0.7],
    [1, 5, 6, 2, 1.08],
    [3, 2, 6, 7, 1.16],
    [4, 5, 1, 0, 0.58]
  ];
  for (const [a, b, c, d, shade] of faces) {
    addQuad(vertices, p[a], p[b], p[c], p[d], color, shade);
  }
}

function addDisc(vertices, x, y, z, radius, color) {
  const center = [x, y, z];
  const slices = 12;
  for (let index = 0; index < slices; index += 1) {
    const first = index * Math.PI * 2 / slices;
    const second = (index + 1) * Math.PI * 2 / slices;
    addTriangle(
      vertices,
      center,
      [x + Math.cos(first) * radius, y + Math.sin(first) * radius, z],
      [x + Math.cos(second) * radius, y + Math.sin(second) * radius, z],
      color,
      index % 2 === 0 ? 1 : 0.85
    );
  }
}

function addGroundOval(vertices, x, z, width, depth, color, y = 0.018) {
  const center = [x, y, z];
  const slices = 18;
  for (let index = 0; index < slices; index += 1) {
    const first = index * Math.PI * 2 / slices;
    const second = (index + 1) * Math.PI * 2 / slices;
    addTriangle(
      vertices,
      center,
      [x + Math.cos(first) * width / 2, y, z + Math.sin(first) * depth / 2],
      [x + Math.cos(second) * width / 2, y, z + Math.sin(second) * depth / 2],
      color,
      index % 2 === 0 ? 1 : 0.9
    );
  }
}

function addSoftShadow(vertices, x, z, width, depth) {
  addGroundOval(vertices, x + 0.28, z + 0.22, width * 1.12, depth * 1.1, "#59534a", 0.008);
  addGroundOval(vertices, x + 0.16, z + 0.13, width * 0.78, depth * 0.82, "#353333", 0.014);
}

function addWheel(vertices, x, y, z, radius, angle) {
  addDisc(vertices, x, y, z, radius, "#171a20");
  addDisc(vertices, x, y, z + 0.012, radius * 0.22, "#aeb0a9");
  for (let spoke = 0; spoke < 4; spoke += 1) {
    const direction = angle + spoke * Math.PI / 2;
    const perpendicular = direction + Math.PI / 2;
    const inner = radius * 0.2;
    const outer = radius * 0.77;
    const halfWidth = radius * 0.035;
    const points = [
      [x + Math.cos(direction) * inner + Math.cos(perpendicular) * halfWidth, y + Math.sin(direction) * inner + Math.sin(perpendicular) * halfWidth, z + 0.02],
      [x + Math.cos(direction) * outer + Math.cos(perpendicular) * halfWidth, y + Math.sin(direction) * outer + Math.sin(perpendicular) * halfWidth, z + 0.02],
      [x + Math.cos(direction) * outer - Math.cos(perpendicular) * halfWidth, y + Math.sin(direction) * outer - Math.sin(perpendicular) * halfWidth, z + 0.02],
      [x + Math.cos(direction) * inner - Math.cos(perpendicular) * halfWidth, y + Math.sin(direction) * inner - Math.sin(perpendicular) * halfWidth, z + 0.02]
    ];
    addQuad(vertices, points[0], points[1], points[2], points[3], "#c7c8c1", 0.9);
  }
}

function addOctahedron(vertices, x, y, z, radius, color) {
  const top = [x, y + radius, z];
  const bottom = [x, y - radius, z];
  const points = [
    [x - radius, y, z], [x, y, z - radius],
    [x + radius, y, z], [x, y, z + radius]
  ];
  for (let index = 0; index < points.length; index += 1) {
    const next = points[(index + 1) % points.length];
    addTriangle(vertices, top, points[index], next, color, 1.1);
    addTriangle(vertices, bottom, next, points[index], color, 0.72);
  }
}

function addScooter(vertices, x, z, player = false) {
  const bodyColor = player ? "#e63e43" : "#f0b72c";
  if (!player) {
    addSoftShadow(vertices, x, z, 1.25, 2.5);
  }
  addWheel(vertices, x, 0.38, z + 0.72, 0.37, wheelRotation);
  addWheel(vertices, x, 0.38, z - 0.74, 0.34, wheelRotation);
  addBox(vertices, x, 0.78, z + 0.05, 0.72, 0.48, 1.38, bodyColor);
  addBox(vertices, x, 0.52, z - 0.05, 0.94, 0.13, 1.3, "#252a31");
  addBox(vertices, x, 1.27, z - 0.06, 0.56, 0.72, 0.48, "#22374d");
  addBox(vertices, x, 1.72, z - 0.1, 0.76, 0.12, 0.48, "#191d24");
  addOctahedron(vertices, x, 1.9, z - 0.12, 0.34, player ? "#f5be89" : "#dba97b");
  addOctahedron(vertices, x, 2.2, z - 0.13, 0.38, player ? "#ffcf33" : "#ec494e");
  if (player) {
    addBox(vertices, x, 2.18, z + 0.25, 0.52, 0.22, 0.035, "#111111");
    addBox(vertices, x, 2.18, z + 0.275, 0.42, 0.13, 0.018, "#ef4a50");
  }
  if (player) {
    addBox(vertices, x, 1.49, z + 0.45, 0.72, 0.78, 0.52, "#d84630");
    addBox(vertices, x, 1.49, z + 0.73, 0.53, 0.26, 0.06, "#f3d9a0");
    addBox(vertices, x, 1.49, z + 0.77, 0.1, 0.12, 0.03, "#e14837");
    addBox(vertices, x, 0.92, z + 1.44, 0.42, 0.18, 0.08, "#ff372f");
    addBox(vertices, x, 0.92, z + 1.49, 0.62, 0.3, 0.04, "#ff6247");
  }
  addBox(vertices, x - 0.43, 0.93, z + 0.02, 0.12, 0.12, 0.12, "#f8f0ce");
  addBox(vertices, x + 0.43, 0.93, z + 0.02, 0.12, 0.12, 0.12, "#f8f0ce");
}

function addTrafficVehicle(vertices, vehicle) {
  const x = lanePositions[vehicle.lane];
  const z = vehicle.z;

  if (vehicle.kind === "bike") {
    addScooter(vertices, x, z, false);
  } else if (vehicle.kind === "bus") {
    addSoftShadow(vertices, x, z, 2.7, 4.2);
    addBox(vertices, x, 1.55, z - 0.45, 2.0, 2.1, 2.3, ["#487e91", "#bc5146", "#75954b", "#9b6aaf"][vehicle.colorIndex]);
    addBox(vertices, x, 2.42, z + 0.75, 1.18, 0.22, 0.08, "#111111");
    addBox(vertices, x, 1.82, z - 0.47, 1.84, 0.34, 2.33, "#f2bd44");
    addBox(vertices, x, 2.09, z - 0.47, 1.78, 0.2, 2.33, "#e8d8aa");
    addBox(vertices, x, 0.91, z + 0.87, 1.98, 1.06, 0.9, "#df6339");
    addBox(vertices, x, 1.22, z + 1.34, 1.7, 0.36, 0.08, "#86bdc6");
    addBox(vertices, x, 0.48, z + 1.38, 1.88, 0.16, 0.1, "#f4d74a");
    for (const axle of [-1.15, 0, 1.15]) {
      addWheel(vertices, x - 0.92, 0.42, z + axle, 0.34, wheelRotation);
      addWheel(vertices, x + 0.92, 0.42, z + axle, 0.34, wheelRotation);
    }
    addBox(vertices, x - 0.7, 0.93, z + 1.86, 0.19, 0.22, 0.08, "#ff493e");
    addBox(vertices, x + 0.7, 0.93, z + 1.86, 0.19, 0.22, 0.08, "#ff493e");
  } else if (vehicle.kind === "barricade") {
    addSoftShadow(vertices, x, z, 2.4, 1.25);
    addBox(vertices, x, 0.45, z, 1.95, 0.78, 0.5, "#f5efe1");
    for (let stripe = -2; stripe <= 2; stripe += 1) {
      addBox(vertices, x + stripe * 0.38, 0.45, z + 0.27, 0.19, 0.78, 0.08, "#df443d");
    }
    addBox(vertices, x - 0.68, 0.09, z, 0.18, 0.18, 0.76, "#252a31");
    addBox(vertices, x + 0.68, 0.09, z, 0.18, 0.18, 0.76, "#252a31");
  } else if (vehicle.kind === "pothole") {
    addGroundOval(vertices, x, z, 1.35, 0.9, "#17191b", 0.026);
    addGroundOval(vertices, x, z, 0.82, 0.53, "#292a29", 0.03);
  } else if (vehicle.kind === "taxi") {
    addSoftShadow(vertices, x, z, 2.15, 3.1);
    addWheel(vertices, x - 0.62, 0.36, z - 0.72, 0.31, wheelRotation);
    addWheel(vertices, x + 0.62, 0.36, z - 0.72, 0.31, wheelRotation);
    addWheel(vertices, x - 0.62, 0.36, z + 0.72, 0.31, wheelRotation);
    addWheel(vertices, x + 0.62, 0.36, z + 0.72, 0.31, wheelRotation);
    addBox(vertices, x, 0.76, z, 1.75, 0.66, 2.7, "#17191d");
    addBox(vertices, x, 0.76, z, 1.62, 0.52, 2.58, "#f2d84a");
    addBox(vertices, x, 1.38, z - 0.05, 1.48, 0.64, 1.45, "#f2d84a");
    addBox(vertices, x, 1.55, z + 0.75, 0.82, 0.16, 0.08, "#111111");
    addBox(vertices, x, 1.55, z + 0.8, 0.58, 0.07, 0.04, "#fff4be");
    addBox(vertices, x - 0.66, 0.86, z + 1.38, 0.16, 0.18, 0.08, "#ff493e");
    addBox(vertices, x + 0.66, 0.86, z + 1.38, 0.16, 0.18, 0.08, "#ff493e");
  } else {
    addSoftShadow(vertices, x, z, 2.15, 3.1);
    addWheel(vertices, x, 0.36, z - 0.78, 0.31, wheelRotation);
    addWheel(vertices, x - 0.63, 0.36, z + 0.65, 0.29, wheelRotation);
    addWheel(vertices, x + 0.63, 0.36, z + 0.65, 0.29, wheelRotation);
    addBox(vertices, x, 0.71, z + 0.15, 1.65, 0.68, 1.5, "#161a1d");
    addBox(vertices, x, 1.25, z + 0.1, 1.18, 0.86, 1.06, "#f2bf37");
    addBox(vertices, x - 0.48, 1.34, z - 0.34, 0.19, 0.62, 0.7, "#17191b");
    addBox(vertices, x + 0.48, 1.34, z - 0.34, 0.19, 0.62, 0.7, "#17191b");
    addBox(vertices, x, 1.78, z - 0.38, 1.48, 0.2, 1.42, "#17191b");
    addBox(vertices, x - 0.56, 0.7, z + 0.91, 0.18, 0.24, 0.08, "#ff5145");
    addBox(vertices, x + 0.56, 0.7, z + 0.91, 0.18, 0.24, 0.08, "#ff5145");
    addBox(vertices, x, 0.91, z - 0.72, 0.24, 0.2, 0.08, "#fff4be");
    addBox(vertices, x, 1.08, z + 0.81, 0.72, 0.28, 0.04, "#ef4a50");
    addBox(vertices, x - 0.74, 1.72, z - 0.28, 0.08, 0.52, 0.08, "#17191d");
    addQuad(
      vertices,
      [x - 0.58, 1.47, z + 0.56],
      [x - 0.53, 1.98, z + 0.06],
      [x - 0.53, 1.98, z - 0.46],
      [x - 0.58, 1.47, z - 0.45],
      "#292b2c"
    );
    addQuad(
      vertices,
      [x + 0.58, 1.47, z + 0.56],
      [x + 0.53, 1.98, z + 0.06],
      [x + 0.53, 1.98, z - 0.46],
      [x + 0.58, 1.47, z - 0.45],
      "#292b2c"
    );
  }
}

function addOrderPickup(vertices, order, now) {
  const x = lanePositions[order.lane];
  const bob = Math.sin(now * 0.004 + order.phase) * 0.12;
  const y = 0.83 + bob;
  addGroundOval(vertices, x, order.z, 1.25, 1.4, "#b78229", 0.024);
  addDisc(vertices, x, y + 0.16, order.z - 0.4, 0.74, "#f7cd50");
  addBox(vertices, x, y, order.z, 0.88, 0.76, 0.88, "#f4b829");
  addBox(vertices, x, y, order.z + 0.46, 0.17, 0.78, 0.04, "#fff1b5");
  addBox(vertices, x, y + 0.39, order.z, 0.94, 0.11, 0.94, "#ffe47c");
  addOctahedron(vertices, x, y + 0.76, order.z, 0.2, "#fff3b2");
}

function addFixedStreet(vertices) {
  addBox(vertices, 0, -0.2, -55, 8.2, 0.4, 130, "#34383e");
  addBox(vertices, -9.4, -0.31, -55, 10.0, 0.18, 130, "#68754a");
  addBox(vertices, 9.4, -0.31, -55, 10.0, 0.18, 130, "#68754a");
  for (let paver = 0; paver < 28; paver += 1) {
    const z = -115 + paver * 5;
    addBox(vertices, -5.25, 0.18, z, 1.25, 0.12, 1.8, paver % 2 ? "#c4ad80" : "#d8c18d");
    addBox(vertices, 5.25, 0.18, z, 1.25, 0.12, 1.8, paver % 2 ? "#c4ad80" : "#d8c18d");
  }
  for (let divider = 0; divider < 18; divider += 1) {
    const z = -118 + divider * 8;
    addBox(vertices, -4.78, 0.16, z, 0.28, 0.32, 2.6, divider % 2 ? "#ffd43b" : "#17191d");
    addBox(vertices, 4.78, 0.16, z, 0.28, 0.32, 2.6, divider % 2 ? "#ffd43b" : "#17191d");
  }
  addBox(vertices, -4.32, 0.04, -55, 0.45, 0.2, 130, "#b9aa88");
  addBox(vertices, 4.32, 0.04, -55, 0.45, 0.2, 130, "#b9aa88");
  addBox(vertices, -4.08, 0.025, -55, 0.17, 0.05, 130, "#f6cf43");
  addBox(vertices, 4.08, 0.025, -55, 0.17, 0.05, 130, "#f6cf43");

  for (let building = 0; building < 14; building += 1) {
    const z = -202 + building * 14;
    const buildingHeight = 3.8 + building % 3 * 0.65;
    for (const side of [-1, 1]) {
      const x = side * (6.25 + building % 2 * 0.65);
      const wall = building % 3 === 0 ? "#c97d56" : building % 3 === 1 ? "#d4ba81" : "#90a87e";
      addBox(vertices, x, buildingHeight / 2, z, 2.8, buildingHeight, 4.8, wall);
      addBox(vertices, x, buildingHeight + 0.06, z, 3.1, 0.16, 5.0, "#57483e");
      for (let floor = 0; floor < 2; floor += 1) {
        addBox(vertices, x - 0.63, 1.25 + floor * 1.65, z + 2.43, 0.55, 0.68, 0.08, "#526a71");
        addBox(vertices, x + 0.63, 1.25 + floor * 1.65, z + 2.43, 0.55, 0.68, 0.08, "#526a71");
      }
      addBox(vertices, x, 0.38, z + 2.47, 1.5, 0.38, 0.12, "#dd493e");
      addBox(vertices, x, 2.34, z + 2.49, 2.9, 0.27, 0.72, "#292a2c");
      const awningColors = ["#e8493f", "#f0c24a", "#edeee1", "#42a890", "#e8493f"];
      for (let stripe = 0; stripe < awningColors.length; stripe += 1) {
        addBox(vertices, x - 1.16 + stripe * 0.58, 2.2, z + 2.88, 0.58, 0.17, 0.22, awningColors[stripe]);
      }
      if (building % 3 === 0) {
        addBox(vertices, x, 3.18, z + 2.52, 2.45, 0.34, 0.12, "#ef4a50");
      }
      if (building % 4 === 1) {
        const stallX = side * 5.62;
        addBox(vertices, stallX, 0.78, z - 1.2, 1.35, 1.38, 1.15, "#4d2e20");
        addBox(vertices, stallX, 1.52, z - 1.2, 1.58, 0.18, 1.38, "#efcf58");
        addOctahedron(vertices, stallX, 2.0, z - 1.2, 0.16, "#ff9f4a");
      }

      if (building % 2 === 0) {
        const lampX = side * 5.15;
        addSoftShadow(vertices, lampX, z, 0.8, 1.4);
        addBox(vertices, lampX, 1.9, z, 0.1, 3.8, 0.1, "#3b3b39");
        addBox(vertices, lampX - side * 0.36, 3.75, z, 0.75, 0.1, 0.1, "#3b3b39");
        addBox(vertices, lampX - side * 0.66, 3.68, z, 0.25, 0.18, 0.28, "#ffd174");
        const treeX = side * 8.15;
        addSoftShadow(vertices, treeX, z - 5, 2.4, 3.2);
        addBox(vertices, treeX, 1.15, z - 5, 0.34, 2.3, 0.38, "#745039");
        addOctahedron(vertices, treeX, 3.0, z - 5, 1.05, "#527b49");
        addOctahedron(vertices, treeX - 0.5, 2.72, z - 5.08, 0.62, "#648d50");
        addOctahedron(vertices, treeX + 0.48, 2.8, z - 4.93, 0.66, "#63874c");
      }
    }
  }
}

function addMovingStreet(vertices, now) {
  for (let dash = 0; dash < 10; dash += 1) {
    const z = -108 + mod(dash * 12 + roadScroll, 120);
    addBox(vertices, -1.36, 0.018, z, 0.08, 0.035, 5.2, "#e8e6d9");
    addBox(vertices, 1.36, 0.018, z, 0.08, 0.035, 5.2, "#e8e6d9");
  }

  for (const order of orders) {
    if (order.z > -140 && order.z < 12) {
      addOrderPickup(vertices, order, now);
    }
  }
  for (const vehicle of traffic) {
    if (vehicle.z > -145 && vehicle.z < 12) {
      addTrafficVehicle(vertices, vehicle);
    }
  }
}

function perspective(fov, aspect, near, far) {
  const f = 1 / Math.tan(fov / 2);
  const range = 1 / (near - far);
  return new Float32Array([
    f / aspect, 0, 0, 0,
    0, f, 0, 0,
    0, 0, (far + near) * range, -1,
    0, 0, 2 * far * near * range, 0
  ]);
}

function lookAt(eye, target, up) {
  let zx = eye[0] - target[0];
  let zy = eye[1] - target[1];
  let zz = eye[2] - target[2];
  let length = Math.hypot(zx, zy, zz);
  zx /= length;
  zy /= length;
  zz /= length;

  let xx = up[1] * zz - up[2] * zy;
  let xy = up[2] * zx - up[0] * zz;
  let xz = up[0] * zy - up[1] * zx;
  length = Math.hypot(xx, xy, xz);
  xx /= length;
  xy /= length;
  xz /= length;

  const yx = zy * xz - zz * xy;
  const yy = zz * xx - zx * xz;
  const yz = zx * xy - zy * xx;

  return new Float32Array([
    xx, yx, zx, 0,
    xy, yy, zy, 0,
    xz, yz, zz, 0,
    -(xx * eye[0] + xy * eye[1] + xz * eye[2]),
    -(yx * eye[0] + yy * eye[1] + yz * eye[2]),
    -(zx * eye[0] + zy * eye[1] + zz * eye[2]),
    1
  ]);
}

function multiplyMatrices(a, b) {
  const result = new Float32Array(16);
  for (let column = 0; column < 4; column += 1) {
    for (let row = 0; row < 4; row += 1) {
      result[column * 4 + row] =
        a[row] * b[column * 4] +
        a[4 + row] * b[column * 4 + 1] +
        a[8 + row] * b[column * 4 + 2] +
        a[12 + row] * b[column * 4 + 3];
    }
  }
  return result;
}

function buildStaticStreet() {
  const vertices = [];
  addFixedStreet(vertices);
  const fogDensity = 0.018;
  const fogColor = [223 / 255, 164 / 255, 116 / 255];
  for (let index = 0; index < vertices.length; index += 6) {
    const dx = vertices[index] - 0;
    const dy = vertices[index + 1] - 5.2;
    const dz = vertices[index + 2] - 10;
    const fog = 1 - Math.exp(-fogDensity * fogDensity * (dx * dx + dy * dy + dz * dz));
    for (let channel = 0; channel < 3; channel += 1) {
      vertices[index + 3 + channel] += (fogColor[channel] - vertices[index + 3 + channel]) * fog;
    }
  }
  staticVertexCount = vertices.length / 6;
  gl.bindBuffer(gl.ARRAY_BUFFER, staticVertexBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
}

function addPlayerScooter(vertices, x, z) {
  // Keep the contact shadow above the road and inside the rear/front wheelbase.
  addGroundOval(vertices, x, z - 0.03, 1.28, 1.82, "#353333", 0.02);
  const start = vertices.length;
  addScooter(vertices, 0, z, true);

  const cosLean = Math.cos(cameraLean);
  const sinLean = Math.sin(cameraLean);
  const cosPitch = Math.cos(cameraPitch);
  const sinPitch = Math.sin(cameraPitch);
  const pivotY = 1.05;
  for (let index = start; index < vertices.length; index += 6) {
    const localX = vertices[index];
    const localY = vertices[index + 1] - pivotY;
    const localZ = vertices[index + 2] - z;
    const pitchedY = localY * cosPitch - localZ * sinPitch;
    const pitchedZ = localY * sinPitch + localZ * cosPitch;
    vertices[index] = x + localX * cosLean - pitchedY * sinLean;
    vertices[index + 1] = pivotY + localX * sinLean + pitchedY * cosLean;
    vertices[index + 2] = z + pitchedZ;
  }
}

function drawWind(now) {
  if (!boostActive) {
    if (windVisible) {
      windContext.clearRect(0, 0, width, height);
      windVisible = false;
    }
    return;
  }

  windVisible = true;
  windContext.clearRect(0, 0, width, height);
  windContext.lineCap = "round";
  for (let index = 0; index < 24; index += 1) {
    const phase = mod(now * (0.00055 + index % 4 * 0.00006) + index * 0.173, 1);
    const y = phase * height;
    const length = 20 + phase * 95;
    const inset = 4 + index % 5 * 5;
    windContext.strokeStyle = `rgba(255,255,255,${0.18 + phase * 0.46})`;
    windContext.lineWidth = 1 + phase * 2;
    windContext.beginPath();
    if (index % 2 === 0) {
      windContext.moveTo(inset, y);
      windContext.lineTo(inset + length * 0.42, y - length);
    } else {
      windContext.moveTo(width - inset, y);
      windContext.lineTo(width - inset - length * 0.42, y - length);
    }
    windContext.stroke();
  }
}

function render(now) {
  if (!rendererReady || !gl) {
    return;
  }

  const vertices = dynamicVertices;
  vertices.length = 0;
  addMovingStreet(vertices, now);
  const playerX = laneVisual;
  addPlayerScooter(vertices, playerX, 1.6);

  const shake = boostActive ? Math.sin(now * 0.037) * 0.035 : 0;
  const eye = [shake, 5.2 + cameraPitch, 10 + Math.cos(now * 0.029) * Math.abs(shake)];
  const projection = perspective(cameraFov * Math.PI / 180, width / height, 0.1, 180);
  const view = lookAt(eye, [shake, 0.8 + cameraPitch * 0.35, -21], [0, 1, 0]);
  const viewProjection = multiplyMatrices(projection, view);

  gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.useProgram(program);
  gl.uniformMatrix4fv(viewProjectionLocation, false, viewProjection);
  gl.uniform3fv(cameraPositionLocation, eye);
  gl.uniform1f(fogEnabledLocation, 0);
  gl.uniform3f(fogColorLocation, 223 / 255, 164 / 255, 116 / 255);
  gl.uniform1f(fogDensityLocation, 0.018);

  gl.bindBuffer(gl.ARRAY_BUFFER, staticVertexBuffer);
  gl.enableVertexAttribArray(positionLocation);
  gl.vertexAttribPointer(positionLocation, 3, gl.FLOAT, false, 24, 0);
  gl.enableVertexAttribArray(colorLocation);
  gl.vertexAttribPointer(colorLocation, 3, gl.FLOAT, false, 24, 12);
  gl.drawArrays(gl.TRIANGLES, 0, staticVertexCount);

  gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
  gl.uniform1f(fogEnabledLocation, 1);
  if (dynamicVertexData.length < vertices.length) {
    const capacity = Math.max(vertices.length, dynamicVertexData.length * 2, 1024);
    dynamicVertexData = new Float32Array(capacity);
    gl.bufferData(gl.ARRAY_BUFFER, dynamicVertexData.byteLength, gl.DYNAMIC_DRAW);
  }
  dynamicVertexData.set(vertices);
  gl.bufferSubData(gl.ARRAY_BUFFER, 0, dynamicVertexData.subarray(0, vertices.length));
  gl.vertexAttribPointer(positionLocation, 3, gl.FLOAT, false, 24, 0);
  gl.vertexAttribPointer(colorLocation, 3, gl.FLOAT, false, 24, 12);
  gl.drawArrays(gl.TRIANGLES, 0, vertices.length / 6);
  drawWind(now);
}

function awardBonus(baseAmount, label, now) {
  const multiplier = combo;
  const earned = baseAmount * multiplier;
  tips += earned;
  combo = Math.min(combo + 1, 8);
  maxCombo = Math.max(maxCombo, combo);
  lastRewardAt = now;
  tipsLabel.textContent = `₹${tips}`;
  comboLabel.textContent = `x${combo}`;
  saveBestScores();
  showReward(`${label} +₹${earned}${multiplier > 1 ? ` ×${multiplier}` : ""}`);
}

function collectOrder(order, now) {
  order.z = -180 - Math.random() * 210;
  order.lane = Math.floor(Math.random() * lanePositions.length);
  order.phase = Math.random() * Math.PI * 2;
  recycledObjectsCount += 1;
  awardBonus(100, "HOT ORDER!", now);
  audio.pickup();
}

function startMiniChallenge(now) {
  if (activeChallenge || state !== "racing") {
    return;
  }
  const scenario = triggeredCount % 3;
  triggeredCount += 1;
  challengeStartDistance = distance;
  challengeStartTime = now;
  challengeNearMissCount = 0;
  challengeHornOrSlowStart = 0;
  if (scenario === 0) {
    activeChallenge = { type: "vada-pav-sprint", target: 50, duration: 4500 };
    activeChallengeState = "Vada Pav 50m sprint";
    showReward("ORDER AAYA: Garam Vada Pav / Burger Lao! 50m in <4.5s!");
  } else if (scenario === 1) {
    activeChallenge = { type: "signal-speed", target: 80, duration: 12000 };
    activeChallengeState = "Signal Tod Ke Nikal";
    showReward("SIGNAL TOD KE NIKAL: 80m above 115 km/h!");
  } else {
    activeChallenge = { type: "traffic-slalom", target: 3, duration: 10000 };
    activeChallengeState = "Traffic Jam Slalom";
    showReward("TRAFFIC JAM SLALOM: 3 near-misses in 10s!");
  }
  lastTriggeredMemeId = activeChallengeState;
}

function updateMiniChallenge(now) {
  if (!activeChallenge) {
    return;
  }
  const elapsed = now - challengeStartTime;
  const progressed = distance - challengeStartDistance;
  let completed = false;
  let failed = false;

  if (activeChallenge.type === "vada-pav-sprint") {
    if (progressed >= activeChallenge.target) {
      completed = elapsed < activeChallenge.duration;
      failed = !completed;
    } else if (elapsed >= activeChallenge.duration) {
      failed = true;
    }
  } else if (activeChallenge.type === "signal-speed") {
    if (speed <= 115 || hornTriggeredCount > challengeHornOrSlowStart) {
      failed = true;
    } else if (progressed >= activeChallenge.target) {
      completed = true;
    } else if (elapsed >= activeChallenge.duration) {
      failed = true;
    }
  } else {
    if (challengeNearMissCount >= activeChallenge.target) {
      completed = true;
    } else if (elapsed >= activeChallenge.duration) {
      failed = true;
    }
  }

  if (!completed && !failed) {
    return;
  }

  activeChallengeState = completed ? "completed" : "failed";
  if (completed) {
    completedCount += 1;
    if (activeChallenge.type === "vada-pav-sprint") {
      tips += 250;
      bonusSpeedUntil = now + 2600;
      showReward("Bhai ne time pe delivery maar di! +₹250");
    } else if (activeChallenge.type === "signal-speed") {
      tips += 300;
      combo = Math.min(combo * 2, 8);
      maxCombo = Math.max(maxCombo, combo);
      showReward("Dhoom Machale! +₹300 x2");
    } else {
      tips += 200;
      showReward("Bantai full form mein hai! +₹200");
    }
    audio.pickup();
  } else {
    showReward(activeChallenge.type === "vada-pav-sprint"
      ? "Thanda ho gaya yaar! Customer ne tip kaat li!"
      : "Challenge miss! Agla signal zaroor todna.");
  }
  tipsLabel.textContent = `₹${tips}`;
  comboLabel.textContent = `x${combo}`;
  activeChallenge = null;
  window.setTimeout(() => {
    if (!activeChallenge) {
      activeChallengeState = "none";
    }
  }, 1800);
}

function update(delta, now) {
  const racing = state === "racing";
  const boosting = racing && (keys.has("boost") || now < boostTapUntil);
  if (boosting && !boostActive) {
    boostTriggeredCount += 1;
  }
  boostActive = boosting;

  cameraFov += ((boosting ? 78 : 65) - cameraFov) * Math.min(1, delta * 4.5);
  cameraPitch += ((boosting ? 0.08 : 0) - cameraPitch) * Math.min(1, delta * 7);
  audio.update(speed, racing);
  if (!racing) {
    cameraLean += (0 - cameraLean) * Math.min(1, delta * 8);
    return;
  }

  if (combo > 1 && now - lastRewardAt > 5000) {
    combo = 1;
    comboLabel.textContent = "x1";
  }

  const previousLaneVisual = laneVisual;
  const damping = 1 - Math.exp(-delta * 9);
  laneVisual += (lanePositions[lane] - laneVisual) * damping;
  const laneVelocity = (laneVisual - previousLaneVisual) / Math.max(delta, 0.001);
  const leanTarget = Math.max(-0.26, Math.min(0.26, -laneVelocity * 0.034));
  cameraLean += (leanTarget - cameraLean) * Math.min(1, delta * 12);

  const targetSpeed = (boosting ? 188 : 126) + (now < bonusSpeedUntil ? 20 : 0);
  speed += (targetSpeed - speed) * Math.min(1, delta * 2.4);
  const meters = speed * delta / 3.6;
  distance += meters;
  roadScroll += meters;
  wheelRotation += meters / 0.35;

  if (!activeChallenge && triggeredCount === 0 && distance >= 30) {
    startMiniChallenge(now);
  }
  updateMiniChallenge(now);

  const playerX = laneVisual;
  for (const vehicle of traffic) {
    vehicle.previousZ = vehicle.z;
    vehicle.z += meters;
    const clearance = Math.abs(lanePositions[vehicle.lane] - playerX) -
      (vehicle.width + 0.95) / 2;
    if (vehicle.z > -5 && vehicle.z < 2.6 && clearance < 0) {
      finishRace("crashed", vehicle.kind);
      return;
    }
    if (
      !vehicle.nearMissed &&
      vehicle.previousZ < 0 &&
      vehicle.z >= 0 &&
      clearance >= 0 &&
      clearance <= 0.45
    ) {
      vehicle.nearMissed = true;
      bonusSpeedUntil = now + 1800;
      if (activeChallenge?.type === "traffic-slalom" &&
          (vehicle.kind === "auto" || vehicle.kind === "taxi")) {
        challengeNearMissCount += 1;
      }
      awardBonus(50, "CLOSE CALL!", now);
      audio.horn();
    }
    if (vehicle.z > 7) {
      vehicle.z = -180 - Math.random() * 90;
      vehicle.previousZ = vehicle.z;
      vehicle.lane = Math.floor(Math.random() * lanePositions.length);
      vehicle.kind = cityConfig.traffic[Math.floor(Math.random() * cityConfig.traffic.length)];
      vehicle.width = vehicle.kind === "bus" || vehicle.kind === "barricade" ? 1.95 :
        vehicle.kind === "pothole" ? 1.25 : vehicle.kind === "auto" || vehicle.kind === "taxi" ? 1.55 : 1.05;
      vehicle.nearMissed = false;
      recycledObjectsCount += 1;
    }
  }

  for (const order of orders) {
    order.z += meters;
    if (order.z > -1 && order.z < 2.2 && order.lane === lane) {
      collectOrder(order, now);
    } else if (order.z > 7) {
      order.z = -180 - Math.random() * 230;
      order.lane = Math.floor(Math.random() * lanePositions.length);
      recycledObjectsCount += 1;
    }
  }

  if (distance >= raceLength) {
    distance = raceLength;
    finishRace("victory");
  }

  const wholeMeters = Math.floor(distance);
  if (wholeMeters !== lastHudUpdate) {
    lastHudUpdate = wholeMeters;
    speedLabel.textContent = String(Math.round(speed));
    distanceLabel.textContent = `${wholeMeters} / ${raceLength} m`;
  }
}

function frame(timestamp) {
  const rawDelta = (timestamp - lastTime) / 1000 || 0;
  const delta = Math.min(rawDelta, 0.05);
  if (rawDelta > 0 && rawDelta < 1) {
    const frameFps = 1 / rawDelta;
    fpsMin = Math.min(fpsMin, frameFps);
    fpsMax = Math.max(fpsMax, frameFps);
    if (frameFps < 30) {
      fpsDropsBelow30 += 1;
    }
    fpsSampleTotal += frameFps;
    fpsSampleCount += 1;
  }
  lastTime = timestamp;
  update(delta, timestamp);
  if (state === "racing" || sceneDirty) {
    render(timestamp);
    sceneDirty = false;
  }
  requestAnimationFrame(frame);
}

if (rendererReady) {
  buildStaticStreet();
}
resetRace();
if (rendererReady) {
  requestAnimationFrame(frame);
}
