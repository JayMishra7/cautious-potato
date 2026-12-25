// JP RIDER FX — distance haze (GLSL ES 1.00 fragment snippet)
uniform float uHaze;
uniform vec3 uHazeColor;
vec3 jpCoastalHaze(vec3 color, float viewDistance) {
  float fog = 1.0 - exp(-max(uHaze,0.0) * viewDistance * 0.012);
  return mix(color, uHazeColor, clamp(fog,0.0,0.82));
}
