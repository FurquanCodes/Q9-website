/**
 * Centralized configuration for the 3D Flagship Android Holographic Phone Showcase.
 * Shares Q9's champagne-silver, 24k gold, and warm-orange studio palette with AppOrbit.
 */

export const HOLOGRAPHIC_PHONE_3D_CONFIG = {
  colors: {
    titaniumGold: "#DFB874",
    titaniumEdge: "#C99A49",
    bezelBlack: "#08080A",
    backGlass: "#1C1A18",
    backGlassEdge: "#302A24",
    cameraGoldRing: "#E3B35C",
    cameraBarrel: "#111013",
    orangePrimary: "#F77F00",
    orangeBright: "#FF9F1C",
    gold: "#D4A24C",
    champagneSilver: "#EAE3D9",
    contactShadow: "#5C3612",
  },

  camera: {
    fov: 35,
    mobileFov: 38,
    position: [0, 0.12, 6.25] as const,
    lookAt: [0, -0.06, 0] as const,
    near: 0.1,
    far: 40,
    dpr: [1, 1.25] as const,
  },

  /** Authentic flagship Android proportions (~9:19.5 tall, bold hero scale — NOT iPhone) */
  phone: {
    width: 1.78,
    height: 3.62,
    depth: 0.165,
    /** Sharper, sculpted flagship Android corner radius */
    cornerRadius: 0.16,
    bevelThickness: 0.024,
    bevelSize: 0.02,
    bevelSegments: 3,
    curveSegments: 16,
    /** Ultra-thin symmetrical Android OLED display bezels */
    bezelX: 0.068,
    bezelY: 0.08,
    screenCornerRadius: 0.115,
    /** Center elevation floating cleanly above the hologram projector podium */
    restY: 0.44,
    /** Subtle editorial 3/4 default stance */
    defaultRotY: -0.14,
    defaultRotX: 0.04,
    /** Tiny single centered circular punch-hole selfie camera */
    punchHole: {
      radius: 0.04,
      offsetFromTop: 0.175,
    },
    /** Flagship Android vertical floating triple-lens camera array (upper-left rear) */
    rearCameras: {
      columnX: 0.48,
      topY: 1.22,
      spacingY: 0.41,
      outerRadius: 0.162,
      lensRadius: 0.108,
      protrusion: 0.044,
    },
  },

  podium: {
    baseY: -2.06,
    tiers: [
      { radius: 1.58, height: 0.085, bevel: 0.022, color: "#EAE3D9", roughness: 0.19, metalness: 0.88 },
      { radius: 1.26, height: 0.185, bevel: 0.026, color: "#D4962A", roughness: 0.19, metalness: 0.94 },
      { radius: 0.96, height: 0.09, bevel: 0.02, color: "#E8C37A", roughness: 0.17, metalness: 0.92 },
    ] as const,
    emitterRing: {
      radius: 0.68,
      tubeRadius: 0.03,
      emissiveIntensity: 2.15,
    },
    hologramCone: {
      height: 1.52,
      bottomRadius: 0.62,
      topRadius: 1.18,
      opacity: 0.34,
    },
    ripples: {
      count: 3,
      cycleDurationSec: 3.2,
      innerRadius: 1.5,
      maxScale: 1.95,
      thickness: 0.022,
      baseOpacity: 0.34,
    },
  },

  orbit: {
    centerY: 0.28,
    tiltDeg: { x: 8, y: -10, z: 16 },
    rx: 1.76,
    ry: -0.36,
    rz: 1.08,
    tubeRadius: 0.017,
    /** 4 floating clickable app icon anchor slots hugging cleanly around the larger phone */
    iconSlots: [
      { position: [-1.48, 1.26, 0.34] as const, bobPhase: 0.0, bobAmp: 0.08 },
      { position: [1.5, 1.14, 0.3] as const, bobPhase: 1.5, bobAmp: 0.075 },
      { position: [-1.52, -0.78, 0.44] as const, bobPhase: 3.1, bobAmp: 0.07 },
      { position: [1.48, -0.84, 0.4] as const, bobPhase: 4.5, bobAmp: 0.08 },
    ],
    iconSize: 0.56,
    iconHoverScale: 1.18,
  },

  particles: {
    count: 32,
    liteCount: 14,
    size: 0.032,
    opacity: 0.52,
  },

  motion: {
    floatAmp: 0.065,
    floatSpeed: 1.18,
    dragSensitivityX: 0.0115,
    dragSensitivityY: 0.0075,
    maxPitchRad: 0.42,
    returnDelayMs: 2400,
    springDamping: 6.5,
    scanDurationSec: 0.66,
    entranceDurationSec: 1.35,
  },
} as const;
