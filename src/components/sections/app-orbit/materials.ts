import * as THREE from "three";

/**
 * Creates a rounded-rectangle THREE.Shape centered at (0, 0).
 */
export function createRoundedRectShape(
  width: number,
  height: number,
  radius: number
): THREE.Shape {
  const shape = new THREE.Shape();
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw, hh);

  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.absarc(hw - r, -hh + r, r, -Math.PI / 2, 0, false);
  shape.lineTo(hw, hh - r);
  shape.absarc(hw - r, hh - r, r, 0, Math.PI / 2, false);
  shape.lineTo(-hw + r, hh);
  shape.absarc(-hw + r, hh - r, r, Math.PI / 2, Math.PI, false);
  shape.lineTo(-hw, -hh + r);
  shape.absarc(-hw + r, -hh + r, r, Math.PI, Math.PI * 1.5, false);

  return shape;
}

/**
 * Builds a hollow rounded-rectangle frame THREE.Shape (outer minus inner)
 * for subtle metallic side bands or crisp glowing edge trims.
 */
export function createRoundedRectFrameShape(
  outerW: number,
  outerH: number,
  outerRadius: number,
  borderWidth: number
): THREE.Shape {
  const outer = createRoundedRectShape(outerW, outerH, outerRadius);
  const innerW = Math.max(0.05, outerW - borderWidth * 2);
  const innerH = Math.max(0.05, outerH - borderWidth * 2);
  const innerR = Math.max(0.01, outerRadius - borderWidth);

  const hole = new THREE.Path();
  const hw = innerW / 2;
  const hh = innerH / 2;
  const r = Math.min(innerR, hw, hh);

  // Clockwise inner cutout path
  hole.moveTo(-hw + r, -hh);
  hole.absarc(-hw + r, -hh + r, r, -Math.PI / 2, -Math.PI, true);
  hole.lineTo(-hw, hh - r);
  hole.absarc(-hw + r, hh - r, r, Math.PI, Math.PI / 2, true);
  hole.lineTo(hw - r, hh);
  hole.absarc(hw - r, hh - r, r, Math.PI / 2, 0, true);
  hole.lineTo(hw, -hh + r);
  hole.absarc(hw - r, -hh + r, r, 0, -Math.PI / 2, true);

  outer.holes.push(hole);
  return outer;
}

/**
 * Creates a closed 3D curve tracing a rounded rectangle at a fixed Z offset,
 * used to sweep thin glowing gold-orange edge tubes along the hero glass bevel.
 */
export function createRoundedRectCurve3D(
  width: number,
  height: number,
  radius: number,
  z = 0
): THREE.CatmullRomCurve3 {
  const shape = createRoundedRectShape(width, height, radius);
  const pts2d = shape.getSpacedPoints(120);
  // Drop duplicate closing point before creating a closed curve
  const pts3d = pts2d
    .slice(0, -1)
    .map((p) => new THREE.Vector3(p.x, p.y, z));
  return new THREE.CatmullRomCurve3(pts3d, true, "catmullrom", 0.05);
}

/**
 * Builds a bevelled cylindrical tier profile using THREE.LatheGeometry.
 */
export function createBevelledCylinderGeometry(
  radius: number,
  height: number,
  bevel: number,
  radialSegments = 72
): THREE.LatheGeometry {
  const b = Math.min(bevel, radius * 0.25, height * 0.35);
  const halfH = height / 2;

  const profile = [
    new THREE.Vector2(0, -halfH),
    new THREE.Vector2(Math.max(0.01, radius - b), -halfH),
    new THREE.Vector2(radius, -halfH + b),
    new THREE.Vector2(radius, halfH - b),
    new THREE.Vector2(Math.max(0.01, radius - b), halfH),
    new THREE.Vector2(0, halfH),
  ];

  const geom = new THREE.LatheGeometry(profile, radialSegments);
  geom.computeVertexNormals();
  return geom;
}

/**
 * Generates an in-memory brushed metal roughness map (no external network requests).
 */
export function createBrushedMetalRoughnessTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;

  const width = 256;
  const height = 64;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, width, height);

  // Deterministic pseudo-random streaks for realistic lathe-turned brushed metal
  let seed = 1337;
  const nextRand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let y = 0; y < height; y++) {
    const shade = Math.floor(110 + nextRand() * 48);
    ctx.fillStyle = `rgb(${shade}, ${shade}, ${shade})`;
    ctx.fillRect(0, y, width, 1);

    for (let s = 0; s < 5; s++) {
      const sx = nextRand() * width;
      const sw = 18 + nextRand() * 60;
      const delta = nextRand() > 0.5 ? 24 : -24;
      const v = Math.max(70, Math.min(200, shade + delta));
      ctx.fillStyle = `rgba(${v}, ${v}, ${v}, 0.45)`;
      ctx.fillRect(sx, y, sw, 1);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 1);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a subtle diagonal glossy reflection sheen texture for the hero glass slab face.
 */
export function createGlassSheenTexture(size = 256): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;

  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.clearRect(0, 0, size, size);

  // Soft warm-white diagonal glass reflection band across upper-left -> center
  const sheenGrad = ctx.createLinearGradient(0, 0, size, size);
  sheenGrad.addColorStop(0, "rgba(255, 253, 249, 0.44)");
  sheenGrad.addColorStop(0.26, "rgba(255, 250, 242, 0.16)");
  sheenGrad.addColorStop(0.52, "rgba(255, 245, 232, 0.03)");
  sheenGrad.addColorStop(0.8, "rgba(255, 230, 194, 0.12)");
  sheenGrad.addColorStop(1, "rgba(255, 214, 158, 0.30)");

  ctx.fillStyle = sheenGrad;
  ctx.fillRect(0, 0, size, size);

  // Subtle narrow diagonal specular streak
  const streakGrad = ctx.createLinearGradient(size * 0.12, 0, size * 0.62, size * 0.72);
  streakGrad.addColorStop(0, "rgba(255, 255, 255, 0)");
  streakGrad.addColorStop(0.45, "rgba(255, 255, 255, 0.22)");
  streakGrad.addColorStop(0.55, "rgba(255, 255, 255, 0.22)");
  streakGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = streakGrad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates an anti-aliased rounded-square alpha mask texture for app icon tiles.
 */
export function createRoundedSquareAlphaTexture(
  cornerRadiusRatio = 0.24,
  size = 256
): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;

  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  // Black = transparent, White = opaque in alphaMap
  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, size, size);

  const pad = 4;
  const box = size - pad * 2;
  const r = box * cornerRadiusRatio;

  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.moveTo(pad + r, pad);
  ctx.lineTo(pad + box - r, pad);
  ctx.quadraticCurveTo(pad + box, pad, pad + box, pad + r);
  ctx.lineTo(pad + box, pad + box - r);
  ctx.quadraticCurveTo(pad + box, pad + box, pad + box - r, pad + box);
  ctx.lineTo(pad + r, pad + box);
  ctx.quadraticCurveTo(pad, pad + box, pad, pad + box - r);
  ctx.lineTo(pad, pad + r);
  ctx.quadraticCurveTo(pad, pad, pad + r, pad);
  ctx.closePath();
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a rounded-square luminous warm-orange hover glow ring texture for app icons.
 */
export function createHoverGlowRingTexture(
  cornerRadiusRatio = 0.24,
  size = 256
): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;

  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.clearRect(0, 0, size, size);

  const drawRoundedRect = (pad: number) => {
    const box = size - pad * 2;
    const r = box * cornerRadiusRatio;
    ctx.beginPath();
    ctx.moveTo(pad + r, pad);
    ctx.lineTo(pad + box - r, pad);
    ctx.quadraticCurveTo(pad + box, pad, pad + box, pad + r);
    ctx.lineTo(pad + box, pad + box - r);
    ctx.quadraticCurveTo(pad + box, pad + box, pad + box - r, pad + box);
    ctx.lineTo(pad + r, pad + box);
    ctx.quadraticCurveTo(pad, pad + box, pad, pad + box - r);
    ctx.lineTo(pad, pad + r);
    ctx.quadraticCurveTo(pad, pad, pad + r, pad);
    ctx.closePath();
  };

  // Soft outer orange halo
  ctx.save();
  ctx.shadowColor = "rgba(247, 127, 0, 0.95)";
  ctx.shadowBlur = 24;
  ctx.strokeStyle = "rgba(255, 174, 52, 0.92)";
  ctx.lineWidth = 8;
  drawRoundedRect(32);
  ctx.stroke();
  ctx.restore();

  // Crisp bright inner champagne-gold rim
  ctx.strokeStyle = "rgba(255, 232, 184, 0.98)";
  ctx.lineWidth = 3.5;
  drawRoundedRect(32);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a soft feathered drop-shadow texture for floating billboard app icons.
 */
export function createIconShadowTexture(size = 256): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;

  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, size * 0.14, half, half, half);
  grad.addColorStop(0, "rgba(42, 24, 6, 0.78)");
  grad.addColorStop(0.45, "rgba(66, 38, 10, 0.36)");
  grad.addColorStop(0.75, "rgba(92, 54, 18, 0.1)");
  grad.addColorStop(1, "rgba(92, 54, 18, 0)");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a radial warm-gold glow texture for traveling sphere trails & dust particles.
 */
export function createSoftGlowSpriteTexture(size = 128): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;

  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, "rgba(255, 246, 220, 1)");
  grad.addColorStop(0.26, "rgba(255, 178, 58, 0.74)");
  grad.addColorStop(0.62, "rgba(247, 127, 0, 0.22)");
  grad.addColorStop(1, "rgba(247, 127, 0, 0)");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}
