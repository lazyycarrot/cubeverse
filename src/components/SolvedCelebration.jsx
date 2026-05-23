import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function SolvedCelebration({ isSolved, moveCount, elapsedTime }) {
  const [show, setShow] = useState(false);
  const [prevSolved, setPrevSolved] = useState(true);

  useEffect(() => {
    if (isSolved && !prevSolved && moveCount > 0) {
      setShow(true);
      const t = setTimeout(() => setShow(false), 3500);
      return () => clearTimeout(t);
    }
    setPrevSolved(isSolved);
  }, [isSolved, prevSolved, moveCount]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: -20 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          style={{
            position: 'fixed',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 100,
            textAlign: 'center',
            pointerEvents: 'none',
          }}
        >
          <div className="glass" style={{
            padding: '32px 48px',
            background: 'rgba(0,0,0,0.3)',
            backdropFilter: 'blur(30px)',
          }}>
            <div style={{ fontSize: '56px', marginBottom: '8px' }}>🎉</div>
            <div style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: '28px',
              fontWeight: 800,
              color: '#ffd166',
              marginBottom: '8px',
            }}>SOLVED!</div>
            <div style={{
              fontFamily: 'DM Sans, sans-serif',
              color: 'rgba(255,255,255,0.7)',
              fontSize: '14px',
            }}>
              {moveCount} moves · {(+elapsedTime).toFixed(1)}s
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
