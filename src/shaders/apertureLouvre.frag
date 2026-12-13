precision highp float;

varying vec2 vUv;

uniform sampler2D uTexture;
uniform float uHasTexture;
uniform float uPlaneAspect;
uniform float uImageAspect;
uniform float uArcProgress;   // 0.0 (East horizon) .. 1.0 (West horizon)
uniform float uSunIntensity;  // 0.0 at night (no sun at night)
uniform float uMoonIntensity; // 0.0 during day (no moon during day)
uniform vec3 uSunColor;
uniform vec3 uMoonColor;
uniform vec2 uMouse;
uniform float uScrollOpen; // 0.0 .. 1.0 across first ~25% scroll
uniform float uTime;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

vec2 getCoverUv(vec2 uv, float planeAspect, float imageAspect) {
  vec2 scale = vec2(1.0);
  if (planeAspect > imageAspect) {
    scale.y = imageAspect / max(planeAspect, 0.001);
  } else {
    scale.x = planeAspect / max(imageAspect, 0.001);
  }
  return (uv - 0.5) * scale + 0.5;
}

void main() {
  vec2 uv = vUv;
  // Slight 1.04x inner UV zoom margin prevents edge clamping seams during refraction
  vec2 coverUv = (getCoverUv(uv, uPlaneAspect, uImageAspect) - 0.5) * 0.96 + 0.5;

  // Vertical architectural glass fluting + cursor refraction offset
  float flutePhase = uv.x * 48.0;
  float fluteRefract = sin(flutePhase) * 0.0042 * (1.0 - uScrollOpen * 0.8);

  vec2 toMouse = uv - uMouse;
  float mouseDist = length(toMouse);
  float mouseLens = smoothstep(0.45, 0.0, mouseDist) * (1.0 - uScrollOpen * 0.7);
  vec2 refractedUv = clamp(
    coverUv + vec2(fluteRefract, 0.0) - toMouse * mouseLens * 0.02,
    0.001,
    0.999
  );

  // Subtle chromatic dispersion across fluted ridges
  float disp = abs(cos(flutePhase)) * 0.0012 * (1.0 - uScrollOpen);
  vec3 photoCol = vec3(0.91, 0.89, 0.85);
  if (uHasTexture > 0.5) {
    float r = texture2D(uTexture, clamp(refractedUv + vec2(disp, 0.0), 0.001, 0.999)).r;
    float g = texture2D(uTexture, refractedUv).g;
    float b = texture2D(uTexture, clamp(refractedUv - vec2(disp, 0.0), 0.001, 0.999)).b;
    photoCol = vec3(r, g, b);
  }

  float arcSin = sin(clamp(uArcProgress, 0.0, 1.0) * 3.14159);
  float dayFactor = clamp(uSunIntensity / 1.15, 0.0, 1.0);
  float moonFactor = clamp(uMoonIntensity / 0.65, 0.0, 1.0);

  // Diagonal celestial beam sweeping across the room along East -> Overhead -> West arc
  float beamCenter = mix(0.16, 0.88, clamp(uArcProgress, 0.0, 1.0));
  float diagCoord = uv.x * 0.82 + (1.0 - uv.y) * (0.38 - arcSin * 0.16);
  float primaryBeam = exp(-pow((diagCoord - beamCenter) * 4.2, 2.0));
  float secondaryCaustic = exp(-pow((diagCoord - (beamCenter - 0.16)) * 8.0, 2.0)) * 0.42;
  float beamMask = primaryBeam + secondaryCaustic;

  // Daytime grade + sun shafts (strictly zero when uSunIntensity == 0)
  vec3 dayTint = mix(vec3(0.96), uSunColor, 0.22 + (1.0 - arcSin) * 0.14);
  vec3 dayColor = photoCol * dayTint + uSunColor * beamMask * (0.28 * dayFactor);

  // Nighttime moonlight grade + cool silver-blue beam + subtle warm interior alcove glow
  float interiorGlow = smoothstep(0.95, 0.15, distance(uv, vec2(0.45, 0.48))) * 0.22;
  vec3 nightCoolBase = photoCol * mix(vec3(0.38, 0.44, 0.56), uMoonColor * 0.62, 0.55);
  vec3 warmAlcoveTint = photoCol * vec3(0.56, 0.40, 0.28) * interiorGlow;
  vec3 moonBeam = uMoonColor * beamMask * (0.14 * moonFactor);
  vec3 nightColor = nightCoolBase + warmAlcoveTint + moonBeam;

  // Blend smoothly from night/moonlight to daytime/sunlight
  float sunPresence = smoothstep(0.02, 0.85, dayFactor);
  vec3 color = mix(nightColor, dayColor, sunPresence);

  // Subtle architectural filmic grain
  float grain = (hash21(uv * 520.0 + fract(uTime * 0.04)) - 0.5) * 0.014;
  color += grain;

  float alpha = uHasTexture > 0.5 ? 1.0 : 0.0;
  gl_FragColor = vec4(color, alpha);
}
