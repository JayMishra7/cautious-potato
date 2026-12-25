// JP RIDER FX — wet road response (GLSL ES 1.00 fragment snippet)
// Integrate into the road material fragment shader. Inputs are uniforms.
uniform float uWetness;
uniform float uTime;
vec3 jpWetRoad(vec3 baseColor, vec3 normal, vec3 viewDir, vec2 uv) {
  float puddleMask = smoothstep(0.48, 0.82, sin(uv.x*37.0 + sin(uv.y*19.0)*2.0) * 0.5 + 0.5);
  float wet = clamp(uWetness * (0.55 + puddleMask*0.45), 0.0, 1.0);
  float fresnel = pow(1.0 - max(dot(normalize(normal), normalize(viewDir)), 0.0), 3.0);
  vec3 wetTint = baseColor * 0.62 + vec3(0.08,0.12,0.15);
  vec3 reflectionHint = vec3(0.22,0.30,0.34) * (0.12 + fresnel*0.38);
  return mix(baseColor, wetTint + reflectionHint, wet);
}
