varying vec2 vUv;

uniform float uScrollOpen;
uniform vec2 uMouse;

void main() {
  vUv = uv;
  vec3 pos = position;

  // Gentle depth breathing as scroll opens the aperture frame
  float dist = distance(uv, uMouse);
  float cursorLift = smoothstep(0.55, 0.0, dist) * 0.04 * (1.0 - uScrollOpen);
  pos.z += cursorLift;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
