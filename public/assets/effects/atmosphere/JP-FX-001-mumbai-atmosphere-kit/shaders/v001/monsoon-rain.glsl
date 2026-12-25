// JP RIDER FX — screen-space rain streak overlay (GLSL ES 1.00 fragment snippet)
uniform float uRainIntensity;
uniform float uTime;
float jpRainStreaks(vec2 uv) {
  vec2 p = vec2(uv.x*150.0 + floor(uv.y*90.0)*0.37, uv.y*90.0-uTime*3.2);
  vec2 cell = fract(p)-0.5;
  float streak = (1.0-smoothstep(0.0,0.035,abs(cell.x))) * (1.0-smoothstep(0.05,0.42,abs(cell.y)));
  return streak * clamp(uRainIntensity,0.0,1.0);
}
