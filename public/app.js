const canvas = document.querySelector("#game");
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
const gl = canvas.getContext("webgl", {
  alpha: false,
  antialias: true,
  powerPreference: "high-performance"
});

const raceLength = 1200;
const lanePositions = [-2.55, 0, 2.55];
const keys = new Set();
const colors = new Map();
let width = 0;
let height = 0;
let state = "menu";
let lane = 1;
let laneVisual = 0;
let speed = 0;
let distance = 0;
let roadScroll = 0;
let boostTapUntil = 0;
let lastTime = 0;
let lastHudUpdate = 0;
let traffic = [];
let program;
let vertexBuffer;
let viewProjectionLocation;
let positionLocation;
let colorLocation;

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
      varying vec3 vColor;
      void main() {
        gl_Position = uViewProjection * vec4(aPosition, 1.0);
        vColor = aColor;
      }
    `
  );
  const fragmentShader = compileShader(
    gl.FRAGMENT_SHADER,
    `
      precision mediump float;
      varying vec3 vColor;
      void main() {
        gl_FragColor = vec4(vColor, 1.0);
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
  vertexBuffer = gl.createBuffer();
  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
  gl.disable(gl.CULL_FACE);
  gl.clearColor(0.44, 0.72, 0.9, 1);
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

  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  const drawingWidth = Math.floor(width * pixelRatio);
  const drawingHeight = Math.floor(height * pixelRatio);
  if (canvas.width !== drawingWidth || canvas.height !== drawingHeight) {
    canvas.width = drawingWidth;
    canvas.height = drawingHeight;
  }
  gl.viewport(0, 0, canvas.width, canvas.height);
}

window.addEventListener("resize", resize);
resize();

function mod(value, divisor) {
  return ((value % divisor) + divisor) % divisor;
}

function resetRace() {
  keys.clear();
  lane = 1;
  laneVisual = 0;
  speed = 0;
  distance = 0;
  roadScroll = 0;
  boostTapUntil = 0;
  lastHudUpdate = 0;
  traffic = [];

  const lanes = [0, 2, 1, 2, 0, 1, 0, 2, 1, 0, 2, 1];
  const types = ["auto", "truck", "barricade", "bike"];
  for (let index = 0; index < lanes.length; index += 1) {
    traffic.push({
      lane: lanes[index],
      z: -82 - index * 58,
      kind: types[index % types.length],
      colorIndex: index % 4
    });
  }
  speedLabel.textContent = "0";
  distanceLabel.textContent = `0 / ${raceLength} m`;
}

function startRace() {
  if (!rendererReady) {
    return;
  }

  resetRace();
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
  const timer = window.setInterval(() => {
    index += 1;
    if (index === sequence.length) {
      window.clearInterval(timer);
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

function finishRace(kind) {
  if (state !== "racing") {
    return;
  }

  state = kind;
  mobileControls.hidden = true;
  countdown.hidden = true;
  if (kind === "crashed") {
    const memes = [
      ["🤦", "KALESH HO GAYA!", "गलत वाहन से टक्कर! अगली बार ध्यान से भाई।"],
      ["🤪", "BEZZATI CONFIRMED!", "सड़क रेसिंग ट्रैक नहीं है, भाई!"],
      ["😭", "DELIVERY CANCEL!", "ऑटो वाले भैया से टकरा गए!"]
    ];
    const meme = memes[Math.floor(Math.random() * memes.length)];
    memeFace.textContent = meme[0];
    memeTitle.textContent = meme[1];
    memeText.textContent = meme[2];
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

startButton.addEventListener("click", startRace);
restartButton.addEventListener("click", startRace);

window.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  if (["arrowleft", "arrowright", "arrowup", "a", "d", "w"].includes(key)) {
    event.preventDefault();
  }
  if ((key === "arrowleft" || key === "a") && !event.repeat) {
    changeLane(-1);
  } else if ((key === "arrowright" || key === "d") && !event.repeat) {
    changeLane(1);
  } else if (key === "arrowup" || key === "w") {
    keys.add("boost");
  }
});

window.addEventListener("keyup", (event) => {
  if (event.key.toLowerCase() === "arrowup" || event.key.toLowerCase() === "w") {
    keys.delete("boost");
  }
});

document.querySelector("#leftControl").addEventListener("click", () => changeLane(-1));
document.querySelector("#rightControl").addEventListener("click", () => changeLane(1));

const boostControl = document.querySelector("#boostControl");
boostControl.addEventListener("pointerdown", (event) => {
  event.preventDefault();
  keys.add("boost");
});
for (const eventName of ["pointerup", "pointercancel", "pointerleave"]) {
  boostControl.addEventListener(eventName, () => keys.delete("boost"));
}
boostControl.addEventListener("click", () => {
  boostTapUntil = performance.now() + 700;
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
  addDisc(vertices, x, 0.38, z + 0.72, 0.37, "#171a20");
  addDisc(vertices, x, 0.38, z + 0.72, 0.15, "#68717a");
  addDisc(vertices, x, 0.38, z - 0.74, 0.34, "#171a20");
  addDisc(vertices, x, 0.38, z - 0.74, 0.13, "#68717a");
  addBox(vertices, x, 0.78, z + 0.05, 0.72, 0.48, 1.38, bodyColor);
  addBox(vertices, x, 0.52, z - 0.05, 0.94, 0.13, 1.3, "#252a31");
  addBox(vertices, x, 1.27, z - 0.06, 0.56, 0.72, 0.48, "#22374d");
  addBox(vertices, x, 1.72, z - 0.1, 0.76, 0.12, 0.48, "#191d24");
  addOctahedron(vertices, x, 1.9, z - 0.12, 0.34, player ? "#f5be89" : "#dba97b");
  addOctahedron(vertices, x, 2.2, z - 0.13, 0.38, player ? "#ffcf33" : "#ec494e");
  addBox(vertices, x - 0.43, 0.93, z + 0.02, 0.12, 0.12, 0.12, "#f8f0ce");
  addBox(vertices, x + 0.43, 0.93, z + 0.02, 0.12, 0.12, 0.12, "#f8f0ce");
}

function addTrafficVehicle(vertices, vehicle) {
  const x = lanePositions[vehicle.lane];
  const z = vehicle.z;

  if (vehicle.kind === "bike") {
    addScooter(vertices, x, z, false);
  } else if (vehicle.kind === "truck") {
    addBox(vertices, x, 1.1, z, 1.9, 1.9, 3.15, "#567d62");
    addBox(vertices, x, 2.15, z - 0.5, 1.72, 1.0, 1.25, "#8eb3ac");
    addBox(vertices, x, 1.55, z + 1.59, 1.55, 0.62, 0.08, "#60727a");
    addBox(vertices, x - 0.65, 0.4, z + 1.35, 0.38, 0.56, 0.2, "#1b2027");
    addBox(vertices, x + 0.65, 0.4, z + 1.35, 0.38, 0.56, 0.2, "#1b2027");
    addBox(vertices, x - 0.65, 0.94, z + 1.66, 0.2, 0.17, 0.08, "#ef5550");
    addBox(vertices, x + 0.65, 0.94, z + 1.66, 0.2, 0.17, 0.08, "#ef5550");
  } else if (vehicle.kind === "barricade") {
    addBox(vertices, x, 0.42, z, 1.95, 0.76, 0.5, "#f6bd35");
    for (let stripe = -1; stripe <= 1; stripe += 1) {
      addBox(vertices, x + stripe * 0.61, 0.43, z + 0.27, 0.21, 0.78, 0.08, "#252a31");
    }
    addBox(vertices, x - 0.68, 0.09, z, 0.18, 0.18, 0.76, "#252a31");
    addBox(vertices, x + 0.68, 0.09, z, 0.18, 0.18, 0.76, "#252a31");
  } else {
    addBox(vertices, x, 0.76, z, 1.52, 1.13, 2.12, "#e5a92e");
    addBox(vertices, x, 1.35, z - 0.16, 1.08, 0.62, 1.04, "#354c5b");
    addBox(vertices, x - 0.53, 0.36, z + 0.75, 0.32, 0.42, 0.2, "#1b2027");
    addBox(vertices, x + 0.53, 0.36, z + 0.75, 0.32, 0.42, 0.2, "#1b2027");
    addBox(vertices, x - 0.53, 0.72, z + 1.09, 0.16, 0.15, 0.08, "#ef5550");
    addBox(vertices, x + 0.53, 0.72, z + 1.09, 0.16, 0.15, 0.08, "#ef5550");
  }
}

function addStreet(vertices) {
  addBox(vertices, 0, -0.2, -55, 8.2, 0.4, 130, "#34383e");
  addBox(vertices, -9.4, -0.31, -55, 10.0, 0.18, 130, "#68754a");
  addBox(vertices, 9.4, -0.31, -55, 10.0, 0.18, 130, "#68754a");
  addBox(vertices, -4.08, 0.025, -55, 0.17, 0.05, 130, "#f6cf43");
  addBox(vertices, 4.08, 0.025, -55, 0.17, 0.05, 130, "#f6cf43");

  for (let dash = 0; dash < 10; dash += 1) {
    const z = -108 + mod(dash * 12 + roadScroll, 120);
    addBox(vertices, -1.36, 0.018, z, 0.08, 0.035, 5.2, "#e8e6d9");
    addBox(vertices, 1.36, 0.018, z, 0.08, 0.035, 5.2, "#e8e6d9");
  }

  for (let building = 0; building < 9; building += 1) {
    const z = -105 + mod(building * 18 + roadScroll * 0.46, 115);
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
    }
  }

  for (const vehicle of traffic) {
    addTrafficVehicle(vertices, vehicle);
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

function render() {
  if (!rendererReady || !gl) {
    return;
  }

  const vertices = [];
  addStreet(vertices);
  const playerX = laneVisual * 2.55;
  addScooter(vertices, playerX, 1.6, true);

  const projection = perspective(Math.PI / 3.1, width / height, 0.1, 180);
  const view = lookAt([0, 5.2, 10], [0, 0.8, -21], [0, 1, 0]);
  const viewProjection = multiplyMatrices(projection, view);

  gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.DYNAMIC_DRAW);
  gl.enableVertexAttribArray(positionLocation);
  gl.vertexAttribPointer(positionLocation, 3, gl.FLOAT, false, 24, 0);
  gl.enableVertexAttribArray(colorLocation);
  gl.vertexAttribPointer(colorLocation, 3, gl.FLOAT, false, 24, 12);
  gl.uniformMatrix4fv(viewProjectionLocation, false, viewProjection);
  gl.drawArrays(gl.TRIANGLES, 0, vertices.length / 6);
}

function update(delta, now) {
  if (state !== "racing") {
    return;
  }

  const boosting = keys.has("boost") || now < boostTapUntil;
  const targetSpeed = boosting ? 188 : 126;
  speed += (targetSpeed - speed) * Math.min(1, delta * 2.4);
  laneVisual += (lane - 1 - laneVisual) * Math.min(1, delta * 9);

  const meters = speed * delta / 3.6;
  distance += meters;
  roadScroll += meters;

  for (const vehicle of traffic) {
    vehicle.z += meters;
    if (vehicle.z > -5 && vehicle.z < 2.6 && vehicle.lane === lane) {
      finishRace("crashed");
      return;
    }
    if (vehicle.z > 7) {
      vehicle.z = -120 - Math.random() * 48;
      vehicle.lane = Math.floor(Math.random() * lanePositions.length);
      vehicle.kind = ["auto", "truck", "barricade", "bike"][Math.floor(Math.random() * 4)];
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
  const delta = Math.min((timestamp - lastTime) / 1000 || 0, 0.05);
  lastTime = timestamp;
  resize();
  update(delta, timestamp);
  render();
  requestAnimationFrame(frame);
}

resetRace();
if (rendererReady) {
  requestAnimationFrame(frame);
}
