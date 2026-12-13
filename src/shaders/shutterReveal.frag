precision highp float;

varying vec2 vUv;

uniform sampler2D uTextureA;
uniform sampler2D uTextureB;
uniform float uLoadedA;
uniform float uLoadedB;
uniform float uProgress;
uniform float uVelocity;
uniform vec2 uMouse;
uniform float uTime;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

vec4 sampleSoft(sampler2D tex, vec2 uv, float blurAmt) {
  vec4 result = texture2D(tex, uv);
  if (blurAmt >= 0.0005) {
    vec2 o = vec2(blurAmt);
    vec4 c = result * 0.4;
    c += texture2D(tex, uv + vec2(o.x, 0.0)) * 0.15;
    c += texture2D(tex, uv - vec2(o.x, 0.0)) * 0.15;
    c += texture2D(tex, uv + vec2(0.0, o.y)) * 0.15;
    c += texture2D(tex, uv - vec2(0.0, o.y)) * 0.15;
    result = c;
  }
  return result;
}

void main() {
  vec2 uv = vUv;
  float bell = sin(clamp(uProgress, 0.0, 1.0) * 3.14159);

  // Subtle optical glass shutter refraction along vertical architectural blinds
  float louver = sin(uv.x * 22.0 + uProgress * 4.2) * 0.008 * bell;
  float velShift = clamp(uVelocity * 0.0008, -0.015, 0.015);
  vec2 mouseOffset = (uv - uMouse) * 0.012 * bell;

  vec2 uvA = clamp(uv + vec2(louver + velShift, 0.0) + mouseOffset, 0.001, 0.999);
  vec2 uvB = clamp(uv - vec2(louver - velShift, 0.0) - mouseOffset, 0.001, 0.999);

  float blur = bell * 0.0065;

  vec3 colA = uLoadedA > 0.5
    ? sampleSoft(uTextureA, uvA, blur).rgb
    : vec3(0.92, 0.90, 0.86);

  vec3 colB = uLoadedB > 0.5
    ? sampleSoft(uTextureB, uvB, blur).rgb
    : vec3(0.92, 0.90, 0.86);

  // Architectural shutter sweep across horizontal axis with soft feather
  float sweep = smoothstep(
    uProgress - 0.22,
    uProgress + 0.22,
    uv.x * 0.65 + uv.y * 0.15 + 0.12
  );
  vec3 color = mix(colB, colA, sweep);

  // Fine archival film grain
  float grain = (hash21(uv * 540.0 + fract(uTime * 0.1)) - 0.5) * 0.022;
  color += grain;

  float loadedAny = max(uLoadedA, uLoadedB);
  gl_FragColor = vec4(color, loadedAny > 0.5 ? 1.0 : 0.0);
}
