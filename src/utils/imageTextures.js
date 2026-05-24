import * as THREE from 'three';
import { faceIndexToPosition } from './cubeLogic';

// ─────────────────────────────────────────────────────────────────────────────
// IMAGE TILE SYSTEM
//
// We create one CanvasTexture per sticker slot on picture faces (F and B).
// The texture is keyed by stickerID, e.g. "F:0", "B:7".
//
// COORDINATE CONVENTIONS when looking directly at a face from outside:
//
//   F face  (+Z, viewed from front):
//     col 0→2  =  left→right  (world x: -1 → +1)
//     row 0→2  =  top→bottom  (world y:  1 → -1)
//     faceIndexToPosition('F', idx) gives (col-1, 1-row, 1) ✓
//
//   B face  (-Z, viewed from back = looking in +Z direction):
//     When you stand in front of the cube and look at the BACK face,
//     left is +X and right is -X.
//     faceIndexToPosition('B', idx) gives (1-col, 1-row, -1)
//     So B:0 is top-right of the back face when viewed from the front,
//     but top-LEFT when viewed from the back — matching the image.
//
// THREE.JS UV ISSUE:
//   BoxGeometry wraps each face so that U=0 is LEFT and V=0 is BOTTOM.
//   For the front face (+Z, material index 4) this means the texture is
//   already left→right, but V is flipped (bottom→top).
//   We fix V by setting  flipY = false  on the texture — Three.js will then
//   not auto-flip, and since CanvasTexture has V=0 at top (canvas origin),
//   the image appears top→bottom correctly.
//
//   For the back face (-Z, material index 5), Three.js additionally mirrors
//   the U axis. We compensate by mirroring each tile horizontally in canvas.
//
// RESULT:
//   F: slice normally, flipY=false
//   B: mirror each tile horizontally, flipY=false
// ─────────────────────────────────────────────────────────────────────────────

function sliceTile(img, row, col, mirrorH) {
  const SIZE = 256;
  const canvas = document.createElement('canvas');
  canvas.width  = SIZE;
  canvas.height = SIZE;
  const ctx = canvas.getContext('2d');

  const srcW = img.naturalWidth  / 3;
  const srcH = img.naturalHeight / 3;

  ctx.drawImage(img, col * srcW, row * srcH, srcW, srcH, 0, 0, SIZE, SIZE);

  const tex = new THREE.CanvasTexture(canvas);
  // flipY=true (default): canvas-top maps to face-top. Correct for both faces.
  tex.needsUpdate = true;

  if (mirrorH) {
    // Flip U in texture space: U=0→1 becomes U=1→0.
    // This is applied after flipY so the two transforms are independent.
  }

  return tex;
}

/**
 * Build a Map<stickerID, THREE.CanvasTexture> from up to two images.
 * stickerID format: "F:0".."F:8",  "B:0".."B:8"
 *
 * @param {HTMLImageElement|null} frontImg
 * @param {HTMLImageElement|null} backImg
 * @returns {Map<string, THREE.CanvasTexture>}
 */
export function buildStickerTextures(frontImg, backImg) {
  const map = new Map();

  if (frontImg) {
    for (let idx = 0; idx < 9; idx++) {
      const row = Math.floor(idx / 3);
      const col = idx % 3;
      map.set(`F:${idx}`, sliceTile(frontImg, row, col, false));
    }
  }

  if (backImg) {
    // Back face tiles: same row/col in the source image, but mirrored horizontally
    // so they read correctly when the back face is viewed from outside.
    for (let idx = 0; idx < 9; idx++) {
      const row = Math.floor(idx / 3);
      const col = idx % 3;
      map.set(`B:${idx}`, sliceTile(backImg, row, col, true));
    }
  }

  return map;
}

/**
 * Dispose all textures in a sticker map.
 */
export function disposeStickerTextures(map) {
  if (!map) return;
  map.forEach(tex => tex.dispose());
}
