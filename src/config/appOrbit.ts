/**
 * Centralized configuration for the AppOrbit 3D Published App Ecosystem scene.
 * All visual tokens, dimensions, tilts, material parameters, lighting,
 * postprocessing, orbit geometry, and motion timings live here for easy tuning.
 */

export const APP_ORBIT_CONFIG = {
  colors: {
    background: "#FBFAF8",
    backgroundDark: "#0B0907",
    ink: "#14110D",
    mutedInk: "#5C5147",
    orangePrimary: "#F77F00",
    orangeBright: "#FF9F1C",
    orangeSoft: "#FFD59E",
    gold: "#D4A24C",
    champagneLight: "#F2E9DC",
    champagneMid: "#D8A54C",
    champagneDark: "#8B5E1E",
    glassTint: "#FFF8EF",
    glassEdgeGold: "#FFB347",
    coolFill: "#EAF2FF",
    warmKey: "#FFF7EC",
    contactShadow: "#5C3612",
  },

  typography: {
    eyebrow: "Published App Ecosystem",
    heading: "Our Published App Ecosystem",
    subtitle:
      "Native mobile apps crafted across photography, productivity, and everyday utilities.",
  },

  camera: {
    fov: 36,
    mobileFov: 40,
    position: [0, 0.24, 8.15] as const,
    lookAt: [0, -0.14, 0] as const,
    near: 0.1,
    far: 45,
    dpr: [1, 2] as const,
    /** Minimum horizontal half-span (world units) guaranteed to fit inside narrow viewports */
    minFitHalfWidth: 4.35,
    minFitHalfWidthMobile: 3.85,
    hoverNudgeFactor: 0.14,
    scrollDollyMax: 0.42,
    scrollYawMax: 0.08,
  },

  stage: {
    desktopHeightPx: 560,
    tabletHeightPx: 500,
    mobileHeightPx: 410,
    glowPlaneZ: -4.2,
    glowPlaneSize: [18, 12] as const,
  },

  glassPanel: {
    position: [0, 0.44, 0] as const,
    rotationDeg: {
      x: 4,
      y: -14,
      z: 1.5,
    },
    width: 2.68,
    height: 2.68,
    cornerRadius: 0.34,
    thickness: 0.13,
    bevelThickness: 0.032,
    bevelSize: 0.032,
    bevelSegments: 6,
    curveSegments: 32,
    material: {
      transmission: 0.92,
      thickness: 0.24,
      roughness: 0.06,
      ior: 1.46,
      clearcoat: 1,
      clearcoatRoughness: 0.03,
      reflectivity: 0.96,
      envMapIntensity: 1.45,
      attenuationColor: "#FFF5E8",
      attenuationDistance: 4.8,
      /** Linear HDR warm-ivory so ACES Filmic maps the glass face to crisp luminous white, not grey */
      transmissionBgRgb: [1.38, 1.35, 1.3] as const,
      specularIntensity: 1,
      specularColor: "#FFFFFF",
    },
    edgeRim: {
      tubeRadius: 0.015,
      emissiveIntensity: 1.85,
      metallicBandOpacity: 0.84,
    },
    backdropSlabs: [
      {
        id: "slab-center-tall",
        position: [-1.46, 0.44, -1.32] as const,
        rotationDeg: [3, -12, 0] as const,
        size: [1.34, 4.05, 0.07] as const,
        radius: 0.22,
        opacity: 0.44,
      },
      {
        id: "slab-left-wing",
        position: [-2.84, 0.08, -2.12] as const,
        rotationDeg: [2, -8, 0] as const,
        size: [1.58, 3.15, 0.06] as const,
        radius: 0.22,
        opacity: 0.34,
      },
      {
        id: "slab-right-fin",
        position: [2.18, -0.78, -0.92] as const,
        rotationDeg: [4, -18, 0] as const,
        size: [1.02, 2.15, 0.06] as const,
        radius: 0.18,
        opacity: 0.38,
      },
    ],
  },

  logo: {
    /** World-space width inside the hero glass panel */
    targetWidth: 1.62,
    /** Mounted cleanly proud of the front glass face */
    zOffset: 0.114,
    extrudeDepth: 0.078,
    bevelThickness: 0.006,
    bevelSize: 0.0035,
    bevelSegments: 4,
    blackMaterial: {
      color: "#0A0908",
      metalness: 0.12,
      roughness: 0.07,
      clearcoat: 1,
      clearcoatRoughness: 0.03,
      envMapIntensity: 0.55,
    },
    swooshMaterial: {
      color: "#F77F00",
      emissive: "#FF8C14",
      emissiveIntensity: 1.22,
      metalness: 0.58,
      roughness: 0.14,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
    },
  },

  podium: {
    baseY: -1.86,
    tiers: [
      // Bottom brushed champagne-silver platter (high contrast against gold drum)
      { radius: 1.72, height: 0.09, bevel: 0.022, color: "#EAE3D9", roughness: 0.19, metalness: 0.88 },
      // Middle deep brushed 24k gold drum
      { radius: 1.36, height: 0.21, bevel: 0.028, color: "#D4962A", roughness: 0.19, metalness: 0.94 },
      // Top warm champagne-gold collar
      { radius: 1.04, height: 0.105, bevel: 0.022, color: "#E8C37A", roughness: 0.17, metalness: 0.92 },
    ] as const,
    emitterRing: {
      radius: 0.72,
      tubeRadius: 0.032,
      emissiveIntensity: 2.45,
      pulseSpeed: 1.55,
      pulseAmplitude: 0.38,
    },
    lightBeam: {
      height: 1.24,
      bottomRadius: 0.56,
      topRadius: 0.86,
      opacity: 0.34,
    },
    ripples: {
      count: 3,
      cycleDurationSec: 3.0,
      innerRadius: 1.62,
      maxScale: 2.35,
      thickness: 0.024,
      baseOpacity: 0.38,
    },
  },

  lighting: {
    ambientIntensity: 0.48,
    hemisphere: {
      skyColor: "#FFFDF9",
      groundColor: "#F2D5AE",
      intensity: 0.62,
    },
    keyDirectional: {
      position: [4.8, 6.4, 5.6] as const,
      color: "#FFF6E8",
      intensity: 2.15,
    },
    coolFill: {
      position: [-5.6, 2.6, 4.2] as const,
      color: "#E8F1FF",
      intensity: 0.88,
    },
    orangeRim: {
      position: [3.2, 1.6, -3.8] as const,
      color: "#FF8B1F",
      intensity: 3.6,
    },
    podiumGlowPoint: {
      position: [0, -1.2, 0.22] as const,
      color: "#FF9F1C",
      intensity: 2.6,
      distance: 4.8,
      decay: 2,
    },
    contactShadow: {
      positionY: -1.87,
      opacity: 0.3,
      scale: 9.2,
      blur: 2.4,
      far: 3.4,
    },
  },

  postprocessing: {
    bloom: {
      intensity: 0.36,
      /** Sits cleanly above HDR transmission background (1.38) so only emissive gold edges & rings bloom */
      luminanceThreshold: 1.52,
      luminanceSmoothing: 0.24,
      radius: 0.52,
    },
    vignette: {
      offset: 0.42,
      darkness: 0.08,
    },
  },

  orbits: {
    /** Positive Z tilt raises the right arc and dips the left arc like the reference */
    tiltDeg: { x: 2, y: -5, z: 14 },
    centerY: 0.44,
    inner: {
      rx: 2.66,
      /** Negative ry dips the front arc cleanly below the Q9 monogram so Q9 stays 100% readable */
      ry: -0.66,
      rz: 1.56,
      speed: 0.22,
      phaseOffset: 0.48,
      tubeRadius: 0.022,
      emissiveIntensity: 0.42,
      highlightEmissiveIntensity: 1.15,
    },
    outer: {
      rx: 3.48,
      ry: -0.84,
      rz: 2.02,
      speed: -0.14,
      phaseOffset: 1.05,
      tubeRadius: 0.011,
      dashCount: 40,
      dashFillRatio: 0.58,
      emissiveIntensity: 0.46,
    },
    spheres: [
      { id: "orb-inner-1", orbit: "inner" as const, phase: 2.75, radius: 0.145 },
      { id: "orb-inner-2", orbit: "inner" as const, phase: 5.88, radius: 0.132 },
      { id: "orb-outer-1", orbit: "outer" as const, phase: 0.38, radius: 0.12 },
    ],
    sphereMaterial: {
      color: "#F4B441",
      metalness: 1,
      roughness: 0.08,
      envMapIntensity: 2.35,
      trailLengthRad: 0.32,
      trailSteps: 9,
    },
  },

  icons: {
    baseSize: 0.56,
    mobileSizeMultiplier: 1.15,
    hoverScale: 1.25,
    proximityScaleBoost: 0.18,
    farOpacityMin: 0.74,
    farVeilMaxOpacity: 0.16,
    cornerRadiusRatio: 0.24,
    whiteBorderScale: 1.09,
    glowRingScale: 1.38,
    shadowScale: 1.5,
    shadowOpacity: 0.28,
  },

  particles: {
    count: 52,
    liteCount: 18,
    size: 0.036,
    opacity: 0.56,
    spreadX: 5.2,
    spreadY: 2.9,
    spreadZ: 3.4,
  },

  motion: {
    idleBobAmplitude: 0.075,
    idleBobSpeed: 1.12,
    idleTiltAmplitude: 0.024,
    parallaxMaxOffset: 0.28,
    parallaxDamping: 5.5,
    hoverSpeedLerpDamping: 5.2,
    hoverScaleDamping: 9.5,
    entranceDurationSec: 1.65,
  },
} as const;

export type AppOrbitConfig = typeof APP_ORBIT_CONFIG;
