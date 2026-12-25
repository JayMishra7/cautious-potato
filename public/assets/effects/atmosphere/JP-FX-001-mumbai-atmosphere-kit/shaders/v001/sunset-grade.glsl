// JP RIDER FX — golden-hour color grade (GLSL ES 1.00 fragment snippet)
uniform float uGoldenHour;
vec3 jpGoldenHour(vec3 color, vec2 screenUV) {
  float horizon = 1.0 - smoothstep(0.05, 0.95, screenUV.y);
  vec3 warmth = vec3(1.0,0.68,0.42);
  float amount = clamp(uGoldenHour * (0.12 + horizon*0.22),0.0,0.32);
  return mix(color, color * warmth, amount);
}
