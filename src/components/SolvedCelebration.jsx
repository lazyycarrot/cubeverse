import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';

export default function SolvedCelebration({ isSolved, moveCount, elapsedTime, frontImg, backImg }) {
  const [show, setShow] = useState(false);
  const prevSolvedRef = useRef(true);

  useEffect(() => {
    const wasSolved = prevSolvedRef.current;
    prevSolvedRef.current = isSolved;
    // Only fire when transitioning from unsolved → solved after at least 1 move
    if (isSolved && !wasSolved && moveCount > 0) {
      setShow(true);
      const t = setTimeout(() => setShow(false), 5000);
      return () => clearTimeout(t);
    }
  }, [isSolved, moveCount]);

  const hasImages = frontImg || backImg;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          style={{
            position: 'fixed', inset: 0,
            zIndex: 200,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'rgba(0,0,0,0.55)',
            backdropFilter: 'blur(6px)',
            padding: '24px',
          }}
          onClick={() => setShow(false)}
        >
          <motion.div
            initial={{ scale: 0.6, y: 40, opacity: 0 }}
            animate={{ scale: 1,   y: 0,  opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 360, damping: 26 }}
            onClick={e => e.stopPropagation()}
            style={{
              background: 'rgba(20,10,30,0.85)',
              border: '1px solid rgba(255,255,255,0.18)',
              borderRadius: '28px',
              padding: '32px 36px',
              maxWidth: 480,
              width: '100%',
              textAlign: 'center',
            }}
          >
            {/* Confetti emoji burst */}
            <motion.div
              animate={{ scale: [1, 1.3, 1], rotate: [0, 8, -8, 0] }}
              transition={{ repeat: Infinity, duration: 1.6 }}
              style={{ fontSize: 52, marginBottom: 8 }}
            >🎉</motion.div>

            <h2 style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: '2rem',
              fontWeight: 800,
              color: '#ffd166',
              marginBottom: 6,
              letterSpacing: '-1px',
            }}>Cube Solved!</h2>

            <p style={{
              fontFamily: 'DM Sans, sans-serif',
              color: 'rgba(255,255,255,0.6)',
              fontSize: 14,
              marginBottom: hasImages ? 24 : 8,
            }}>
              {moveCount} moves &nbsp;·&nbsp; {(+elapsedTime).toFixed(1)}s
            </p>

            {/* Reveal the photos if uploaded */}
            {hasImages && (
              <>
                <p style={{
                  fontFamily: 'Syne, sans-serif',
                  fontSize: '10px',
                  fontWeight: 700,
                  letterSpacing: '2.5px',
                  color: 'rgba(255,255,255,0.35)',
                  marginBottom: 12,
                }}>YOUR REVEALED PICTURES</p>

                <div style={{
                  display: 'flex',
                  gap: 14,
                  justifyContent: 'center',
                  marginBottom: 8,
                }}>
                  {[{ img: frontImg, label: 'Front' }, { img: backImg, label: 'Back' }].map(({ img, label }) =>
                    img ? (
                      <motion.div
                        key={label}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.25, type: 'spring', stiffness: 260, damping: 20 }}
                        style={{ flex: 1, maxWidth: 160 }}
                      >
                        <div style={{
                          fontSize: 11,
                          fontFamily: 'Syne, sans-serif',
                          fontWeight: 700,
                          letterSpacing: '1.5px',
                          color: 'rgba(255,255,255,0.45)',
                          marginBottom: 6,
                        }}>{label.toUpperCase()}</div>
                        <img
                          src={img.src}
                          alt={label}
                          style={{
                            width: '100%',
                            aspectRatio: '1',
                            objectFit: 'cover',
                            borderRadius: 14,
                            border: '2px solid rgba(255,255,255,0.2)',
                            boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
                          }}
                        />
                      </motion.div>
                    ) : null
                  )}
                </div>
              </>
            )}

            <motion.button
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.04 }}
              onClick={() => setShow(false)}
              className="btn-glass"
              style={{
                marginTop: 18,
                padding: '10px 32px',
                borderRadius: 50,
                fontSize: 13,
              }}
            >
              Continue →
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
