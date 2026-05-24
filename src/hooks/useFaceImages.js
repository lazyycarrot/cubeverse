import { useState, useCallback, useEffect, useRef } from 'react';
import { buildStickerTextures, disposeStickerTextures } from '../utils/imageTextures';

function loadImg(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload  = () => resolve(img);
    img.onerror = reject;
    img.src = url;
  });
}

export function useFaceImages() {
  const [frontImg, setFrontImg] = useState(null);
  const [backImg,  setBackImg]  = useState(null);
  // stickerTextures: Map<"F:0"|"B:3"|..., THREE.CanvasTexture>  |  null
  const [stickerTextures, setStickerTextures] = useState(null);
  const prevRef = useRef(null);

  // ── Load defaults on mount ──────────────────────────────────────────────────
  useEffect(() => {
    let live = true;
    Promise.all([loadImg('/default-front.png'), loadImg('/default-back.png')])
      .then(([f, b]) => {
        if (!live) return;
        setFrontImg(f);
        setBackImg(b);
      })
      .catch(err => console.warn('Default images failed to load:', err));
    return () => { live = false; };
  }, []);

  // ── Rebuild texture map whenever images change ──────────────────────────────
  useEffect(() => {
    disposeStickerTextures(prevRef.current);
    if (!frontImg && !backImg) {
      setStickerTextures(null);
      prevRef.current = null;
      return;
    }
    const map = buildStickerTextures(frontImg, backImg);
    setStickerTextures(map);
    prevRef.current = map;
  }, [frontImg, backImg]);

  const loadImage = useCallback((face, img) => {
    if (face === 'F') setFrontImg(img);
    if (face === 'B') setBackImg(img);
  }, []);

  const clearImage = useCallback((face) => {
    if (face === 'F') setFrontImg(null);
    if (face === 'B') setBackImg(null);
  }, []);

  const resetToDefault = useCallback((face) => {
    const url = face === 'F' ? '/default-front.png' : '/default-back.png';
    loadImg(url)
      .then(img => { if (face === 'F') setFrontImg(img); else setBackImg(img); })
      .catch(err => console.warn('Reset default failed:', err));
  }, []);

  return { frontImg, backImg, stickerTextures, loadImage, clearImage, resetToDefault };
}
