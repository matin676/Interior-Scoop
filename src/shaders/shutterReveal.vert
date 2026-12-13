varying vec2 vUv;

uniform float uVelocity;
uniform float uProgress;

void main() {
  vUv = uv;
  vec3 pos = position;

  // Subtle architectural louver / shutter depth warp during crossfade or fast scroll
  float vel = clamp(uVelocity * 0.012, -0.25, 0.25);
  float shutterPhase = sin(uProgress * 3.14159);
  pos.z += sin(uv.x * 6.28318) * shutterPhase * 0.08;
  pos.z += (uv.y - 0.5) * vel * 0.14;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
