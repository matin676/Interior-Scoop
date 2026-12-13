import * as THREE from 'three';

export function resolvePublicAsset(
  assetPath: string,
  cacheBust: string = typeof __APP_BUILD_ID__ !== 'undefined' ? __APP_BUILD_ID__ : ''
): string {
  const rawBase = import.meta.env.BASE_URL ?? '/';
  const normalizedBase = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
  const clean = assetPath.replace(/^\/+/, '');
  const url = `${normalizedBase}${clean}`.replace(/([^:]\/)\/+/g, '$1');
  if (!cacheBust) return url;
  const sep = url.includes('?') ? '&' : '?';
  return `${url}${sep}v=${encodeURIComponent(cacheBust)}`;
}

/**
 * Primary HDR environment map located in `/public`.
 * Loaded non-blockingly after first paint inside the Hero WebGL canvas.
 */
export const HDR_ENV_PATH = resolvePublicAsset('relax_inn_seaview_suite_2k.hdr');

export interface LocalTimeSnapshot {
  timeZone: string;
  decimalHour: number; // 0..24 fractional local hour
  formatted12h: string; // e.g. "10:34:17 am"
}

export function resolveLocalTimeZone(): string {
  try {
    const resolved = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (resolved) {
      new Intl.DateTimeFormat(undefined, { timeZone: resolved });
      return resolved;
    }
  } catch {
    // Fallback below
  }
  return 'UTC';
}

export function getLocalTimeSnapshot(
  timeZone: string = resolveLocalTimeZone(),
  date: Date = new Date()
): LocalTimeSnapshot {
  let validZone = timeZone || 'UTC';
  try {
    new Intl.DateTimeFormat(undefined, { timeZone: validZone });
  } catch {
    validZone = 'UTC';
  }

  const displayFormatter = new Intl.DateTimeFormat(undefined, {
    timeZone: validZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  const partsFormatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: validZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const parts = partsFormatter.formatToParts(date);
  let hh = 0;
  let mm = 0;
  let ss = 0;
  for (const part of parts) {
    if (part.type === 'hour') hh = Number(part.value) % 24;
    else if (part.type === 'minute') mm = Number(part.value);
    else if (part.type === 'second') ss = Number(part.value);
  }

  return {
    timeZone: validZone,
    decimalHour: hh + mm / 60 + ss / 3600,
    formatted12h: displayFormatter.format(date),
  };
}

export function formatHourTo12h(hour: number): string {
  const wrapped = ((hour % 24) + 24) % 24;
  const totalMinutes = Math.round(wrapped * 60) % (24 * 60);
  const hh24 = Math.floor(totalMinutes / 60);
  const mm = totalMinutes % 60;
  const suffix = hh24 >= 12 ? 'pm' : 'am';
  const hh12 = hh24 % 12 === 0 ? 12 : hh24 % 12;
  return `${String(hh12).padStart(2, '0')}:${String(mm).padStart(2, '0')} ${suffix}`;
}

/**
 * Shared mutable telemetry read directly inside R3F `useFrame` with zero re-renders.
 */
export const heroScrollState = {
  openProgress: 0,
  sunHour: typeof window !== 'undefined' ? getLocalTimeSnapshot().decimalHour : 10.5,
};

export type CelestialPhase = 'day' | 'twilight' | 'night';

export interface SolarHdrFrame {
  phase: CelestialPhase;
  arcProgress: number; // 0..1 across active celestial arc (East -> West)
  sunIntensity: number; // 0 at night (strictly zero sun at night)
  moonIntensity: number; // 0 during day (strictly zero moon during day)
  coveIntensity: number; // warm interior alcove fill at twilight/night
  sunPosition: [number, number, number];
  moonPosition: [number, number, number];
  envRotationY: number;
  envRotationX: number;
  envIntensity: number;
  exposure: number;
  tintColor: THREE.Color; // sun key tint
  moonColor: THREE.Color; // silver-blue moon tint
  louvreAngle: number;
  elevationDeg: number;
  kelvin: number;
  isMoonActive: boolean;
}

const DAWN_GOLD = new THREE.Color('#FFD8A8');
const MIDDAY_SUN = new THREE.Color('#FFF7EB');
const DUSK_AMBER = new THREE.Color('#F2AC72');
const MOON_HORIZON = new THREE.Color('#9DB4D8');
const MOON_ZENITH = new THREE.Color('#B8C9E8');

/**
 * Computes a continuous 24-hour celestial light state for `00:00`–`24:00` IST:
 * - Day (`~06:00`–`18:30`): Sun rises East -> Overhead -> sets West (`moonIntensity = 0`)
 * - Night (`~18:30`–`06:00`): Sun shuts off completely (`sunIntensity = 0`), cool
 *   silver-blue moonlight arcs East -> Overhead -> West paired with warm interior fill.
 */
export function computeSolarHdrFrame(
  hour: number,
  out?: SolarHdrFrame
): SolarHdrFrame {
  const h = ((hour % 24) + 24) % 24;

  // Smooth dawn (05:45..06:30) and dusk (18:00..18:45) sun presence
  const dawnIn = THREE.MathUtils.smoothstep(h, 5.75, 6.5);
  const duskOut = 1.0 - THREE.MathUtils.smoothstep(h, 18.0, 18.75);
  const sunFactor = h >= 5.75 && h <= 18.75 ? dawnIn * duskOut : 0.0;

  // Sun arc: 06:00 (0.0) -> 12:15 (0.5) -> 18:30 (1.0)
  const sunArcT = THREE.MathUtils.clamp((h - 6.0) / 12.5, 0, 1);
  const sunSin = Math.sin(sunArcT * Math.PI);
  const sunAzimuth = (0.5 - sunArcT) * Math.PI * 0.88; // +East to -West
  const sunPosition: [number, number, number] = [
    Math.sin(sunAzimuth) * 6.5,
    0.45 + sunSin * 6.2,
    2.4 + (1.0 - sunSin) * 1.4,
  ];

  // Smooth moon presence during night (18:15..06:15)
  const moonIn = THREE.MathUtils.smoothstep(h, 18.0, 19.0);
  const moonOut = 1.0 - THREE.MathUtils.smoothstep(h, 5.5, 6.4);
  const moonFactor =
    h >= 18.0 ? moonIn : h <= 6.4 ? moonOut : 0.0;

  // Moon arc: 18:30 (0.0) -> 00:15 (0.5) -> 06:00 (1.0)
  const nightElapsed =
    h >= 18.5 ? h - 18.5 : h <= 6.5 ? h + 5.5 : 0.0;
  const moonArcT = THREE.MathUtils.clamp(nightElapsed / 11.5, 0, 1);
  const moonSin = Math.sin(moonArcT * Math.PI);
  const moonAzimuth = (0.5 - moonArcT) * Math.PI * 0.86;
  const moonPosition: [number, number, number] = [
    Math.sin(moonAzimuth) * 6.2,
    0.55 + moonSin * 5.6,
    2.5 + (1.0 - moonSin) * 1.2,
  ];

  const isMoonActive = moonFactor > sunFactor;
  const phase: CelestialPhase =
    sunFactor > 0.72 ? 'day' : moonFactor > 0.72 && sunFactor < 0.05 ? 'night' : 'twilight';

  const arcProgress = isMoonActive ? moonArcT : sunArcT;
  const sunIntensity = sunFactor * (0.95 + sunSin * 1.35);
  const moonIntensity = moonFactor * (0.45 + moonSin * 0.42);
  const coveIntensity = (1.0 - sunFactor) * 0.85;

  // HDR rotation & exposure blend cleanly between sunlit arc and moonlit night
  const dayEnvRotY = -1.25 + sunArcT * 2.6;
  const nightEnvRotY = -1.1 + moonArcT * 2.2;
  const envRotationY = isMoonActive ? nightEnvRotY : dayEnvRotY;
  const activeSin = isMoonActive ? moonSin : sunSin;
  const envRotationX = 0.22 - activeSin * 0.25;

  const dayEnvIntensity = 0.82 + sunSin * 0.46;
  const nightEnvIntensity = 0.24 + moonSin * 0.14;
  const envIntensity = THREE.MathUtils.lerp(
    nightEnvIntensity,
    dayEnvIntensity,
    sunFactor
  );

  const dayExposure = 0.94 + sunSin * 0.14;
  const nightExposure = 0.74 + moonSin * 0.08;
  const exposure = THREE.MathUtils.lerp(nightExposure, dayExposure, sunFactor);

  // Louvres follow the active overhead sun or moon arc
  const louvreAngle = isMoonActive
    ? -0.52 + moonArcT * 1.04
    : -0.68 + sunArcT * 1.36;

  // Sun color temperature: dawn #FFD8A8 -> midday #FFF7EB -> sunset #F2AC72
  const tintColor = out ? out.tintColor : new THREE.Color();
  if (sunArcT < 0.48) {
    tintColor.lerpColors(DAWN_GOLD, MIDDAY_SUN, sunArcT / 0.48);
  } else {
    const duskT = (sunArcT - 0.48) / 0.52;
    tintColor.lerpColors(MIDDAY_SUN, DAWN_GOLD, Math.min(duskT * 1.25, 1));
    tintColor.lerp(DUSK_AMBER, Math.max(0, (duskT - 0.35) / 0.65) * 0.65);
  }

  // Moon color: silver-blue #9DB4D8 -> #B8C9E8
  const moonColor = out ? out.moonColor : new THREE.Color();
  moonColor.lerpColors(MOON_HORIZON, MOON_ZENITH, moonSin);

  const elevationDeg = isMoonActive
    ? Math.round(moonSin * 56)
    : Math.round(sunSin * 64);

  // Spec readout Kelvin (warm dusk/dawn ~3000K, bright noon ~5600K, moonlight ~4100K/2700K cove)
  const dayKelvin = Math.round(3100 + sunSin * 2500);
  const kelvin = isMoonActive ? 4100 : dayKelvin;

  if (out) {
    out.phase = phase;
    out.arcProgress = arcProgress;
    out.sunIntensity = sunIntensity;
    out.moonIntensity = moonIntensity;
    out.coveIntensity = coveIntensity;
    out.sunPosition[0] = sunPosition[0];
    out.sunPosition[1] = sunPosition[1];
    out.sunPosition[2] = sunPosition[2];
    out.moonPosition[0] = moonPosition[0];
    out.moonPosition[1] = moonPosition[1];
    out.moonPosition[2] = moonPosition[2];
    out.envRotationY = envRotationY;
    out.envRotationX = envRotationX;
    out.envIntensity = envIntensity;
    out.exposure = exposure;
    out.louvreAngle = louvreAngle;
    out.elevationDeg = elevationDeg;
    out.kelvin = kelvin;
    out.isMoonActive = isMoonActive;
    return out;
  }

  return {
    phase,
    arcProgress,
    sunIntensity,
    moonIntensity,
    coveIntensity,
    sunPosition,
    moonPosition,
    envRotationY,
    envRotationX,
    envIntensity,
    exposure,
    tintColor,
    moonColor,
    louvreAngle,
    elevationDeg,
    kelvin,
    isMoonActive,
  };
}
