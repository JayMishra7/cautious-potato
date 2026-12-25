// JP RIDER — Mumbai atmosphere presets v001
// Dependency-free preset data and lightweight CPU particle helpers.
// These exports are not wired into the game's WebGL renderer yet.
export const atmospherePresets = {
  clear: { haze: 0.08, dust: 0.04, rain: 0, puddle: 0.02, sunset: 0.18, ambient: [0.20,0.28,0.36] },
  coastalHaze: { haze: 0.42, dust: 0.06, rain: 0, puddle: 0.04, sunset: 0.22, ambient: [0.48,0.58,0.66] },
  monsoonLight: { haze: 0.16, dust: 0.01, rain: 0.48, puddle: 0.36, sunset: 0, ambient: [0.20,0.28,0.34] },
  monsoonHeavy: { haze: 0.24, dust: 0, rain: 0.88, puddle: 0.72, sunset: 0, ambient: [0.12,0.18,0.24] },
  goldenHour: { haze: 0.14, dust: 0.08, rain: 0, puddle: 0.02, sunset: 0.92, ambient: [0.72,0.42,0.24] }
};
export function makeParticle(seed, bounds) {
  const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  return { x: (rand()*2-1)*bounds.x, y: rand()*bounds.y, z: (rand()*2-1)*bounds.z, speed: 0.7+rand()*1.8, phase: rand()*Math.PI*2 };
}
export function updateRainParticle(p, dt, bounds, wind=0) {
  p.y -= p.speed * dt * 12; p.x += wind * dt;
  if (p.y < 0) { p.y = bounds.y; p.x = (Math.random()*2-1)*bounds.x; }
  return p;
}
