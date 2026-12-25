// JP RIDER FX — subtle airborne dust speck helper (GLSL ES 1.00)
uniform float uDust;
uniform float uTime;
float jpDustSpeck(vec2 uv) {
  vec2 grid = uv * vec2(180.0,100.0);
  vec2 id = floor(grid);
  vec2 f = fract(grid)-0.5;
  float seed = fract(sin(dot(id,vec2(127.1,311.7)))*43758.5453);
  vec2 drift = vec2(sin(uTime*0.35+seed*6.28),cos(uTime*0.22+seed*5.1))*0.12;
  float dotShape = 1.0-smoothstep(0.025,0.06,length(f-drift));
  return dotShape * step(0.985,seed) * clamp(uDust,0.0,1.0);
}
