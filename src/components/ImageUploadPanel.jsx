import { useRef } from 'react';
import { motion } from 'framer-motion';

const DEFAULT_SRCS = {
  F: '/default-front.png',
  B: '/default-back.png',
};

function isDefault(img, face) {
  if (!img) return false;
  return img.src?.endsWith(DEFAULT_SRCS[face]);
}

function ImageSlot({ label, face, img, onLoad, onClear, onResetDefault }) {
  const inputRef = useRef();

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => onLoad(face, image);
    image.src = url;
    e.target.value = '';
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => onLoad(face, image);
    image.src = url;
  };

  const usingDefault = isDefault(img, face);

  return (
    <div style={{ flex: 1, minWidth: 0 }}>
      {/* Label row */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        gap: 6, marginBottom: 6,
      }}>
        <span style={{
          fontFamily: 'Syne, sans-serif', fontSize: '10px', fontWeight: 700,
          letterSpacing: '2px', color: 'rgba(255,255,255,0.5)',
        }}>{label}</span>
        {usingDefault && (
          <span style={{
            fontSize: '9px', fontFamily: 'Syne, sans-serif', fontWeight: 600,
            letterSpacing: '1px', color: 'rgba(255,215,0,0.65)',
            background: 'rgba(255,215,0,0.1)', border: '1px solid rgba(255,215,0,0.25)',
            borderRadius: 6, padding: '1px 5px',
          }}>DEFAULT</span>
        )}
      </div>

      {/* Preview box */}
      <motion.div
        whileHover={{ scale: img ? 1 : 1.02 }}
        onDrop={handleDrop}
        onDragOver={e => e.preventDefault()}
        onClick={() => !img && inputRef.current?.click()}
        style={{
          position: 'relative', borderRadius: 14,
          border: img
            ? (usingDefault ? '2px solid rgba(255,215,0,0.35)' : '2px solid rgba(255,255,255,0.3)')
            : '2px dashed rgba(255,255,255,0.25)',
          overflow: 'hidden',
          cursor: img ? 'default' : 'pointer',
          aspectRatio: '1',
          background: img ? 'black' : 'rgba(255,255,255,0.04)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
      >
        {img ? (
          <>
            <img
              src={img.src}
              alt={label}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            {/* 3×3 grid overlay */}
            <div style={{
              position: 'absolute', inset: 0,
              backgroundImage: `
                linear-gradient(rgba(0,0,0,0.4) 1px, transparent 1px),
                linear-gradient(90deg, rgba(0,0,0,0.4) 1px, transparent 1px)
              `,
              backgroundSize: '33.33% 33.33%',
              pointerEvents: 'none',
            }} />
            {/* Top-right action button */}
            {usingDefault ? (
              /* Default image: show swap button */
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={e => { e.stopPropagation(); inputRef.current?.click(); }}
                title="Upload your own image"
                style={{
                  position: 'absolute', top: 5, right: 5,
                  padding: '3px 8px', borderRadius: 8,
                  background: 'rgba(0,0,0,0.65)',
                  border: '1px solid rgba(255,255,255,0.25)',
                  color: 'white', fontSize: 10, cursor: 'pointer',
                  fontFamily: 'Syne, sans-serif', fontWeight: 700, letterSpacing: '0.5px',
                }}
              >📤 SWAP</motion.button>
            ) : (
              /* Custom image: show X + reset option */
              <>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={e => { e.stopPropagation(); onClear(face); }}
                  title="Remove image"
                  style={{
                    position: 'absolute', top: 5, right: 5,
                    width: 24, height: 24, borderRadius: '50%',
                    background: 'rgba(0,0,0,0.65)',
                    border: '1px solid rgba(255,255,255,0.3)',
                    color: 'white', fontSize: 13, cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    padding: 0,
                  }}
                >✕</motion.button>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={e => { e.stopPropagation(); onResetDefault(face); }}
                  title="Restore default image"
                  style={{
                    position: 'absolute', bottom: 5, right: 5,
                    padding: '3px 7px', borderRadius: 7,
                    background: 'rgba(0,0,0,0.65)',
                    border: '1px solid rgba(255,215,0,0.3)',
                    color: 'rgba(255,215,0,0.85)', fontSize: 9, cursor: 'pointer',
                    fontFamily: 'Syne, sans-serif', fontWeight: 700,
                  }}
                >↺ DEFAULT</motion.button>
              </>
            )}
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: 12, pointerEvents: 'none' }}>
            <div style={{ fontSize: 26, marginBottom: 5, opacity: 0.45 }}>🖼️</div>
            <div style={{
              fontFamily: 'DM Sans, sans-serif', fontSize: 10,
              color: 'rgba(255,255,255,0.4)', lineHeight: 1.5,
            }}>Tap or drop<br/>an image</div>
          </div>
        )}
        <input ref={inputRef} type="file" accept="image/*" onChange={handleFile} style={{ display: 'none' }} />
      </motion.div>

      {/* Upload button only shown when no image */}
      {!img && (
        <motion.button
          className="btn-glass" whileTap={{ scale: 0.95 }}
          onClick={() => inputRef.current?.click()}
          style={{ width: '100%', marginTop: 6, padding: '7px', borderRadius: 10, fontSize: 11 }}
        >Upload</motion.button>
      )}
    </div>
  );
}

export default function ImageUploadPanel({ frontImg, backImg, onLoadImage, onClearImage, onResetDefault }) {
  return (
    <div style={{
      padding: '14px 16px', borderRadius: 20,
      background: 'rgba(255,255,255,0.07)',
      border: '1px solid rgba(255,255,255,0.13)',
      backdropFilter: 'blur(16px)',
    }}>
      <div style={{
        fontFamily: 'Syne, sans-serif', fontSize: '10px', fontWeight: 700,
        letterSpacing: '2px', color: 'rgba(255,255,255,0.4)',
        marginBottom: 12, textAlign: 'center',
      }}>🖼️ &nbsp;PICTURE FACES &nbsp;·&nbsp; SOLVE TO REVEAL</div>

      <div style={{ display: 'flex', gap: 10 }}>
        <ImageSlot label="FRONT" face="F" img={frontImg}
          onLoad={onLoadImage} onClear={onClearImage} onResetDefault={onResetDefault} />
        <ImageSlot label="BACK"  face="B" img={backImg}
          onLoad={onLoadImage} onClear={onClearImage} onResetDefault={onResetDefault} />
      </div>

      <p style={{
        marginTop: 10, fontFamily: 'DM Sans, sans-serif', fontSize: 11,
        color: 'rgba(255,255,255,0.3)', textAlign: 'center', lineHeight: 1.5,
      }}>
        Scramble to mix tiles · Solve to reveal ✨
      </p>
    </div>
  );
}
