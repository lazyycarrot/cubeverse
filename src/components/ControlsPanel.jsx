import { motion } from 'framer-motion';

const MOVES = ['U', "U'", 'F', "F'", 'R', "R'", 'L', "L'", 'D', "D'", 'B', "B'"];

const MOVE_COLORS = {
  'U': '#f8f8f8', "U'": '#f8f8f8',
  'F': '#ee2200', "F'": '#ee2200',
  'R': '#1144ff', "R'": '#1144ff',
  'L': '#00aa44', "L'": '#00aa44',
  'D': '#ffd700', "D'": '#ffd700',
  'B': '#ff7700', "B'": '#ff7700',
};

export default function ControlsPanel({
  onScramble, onSolve, onReset, onMove,
  moveCount, elapsedTime, isSolved, isAnimating,
  neonMode, onToggleNeon,
}) {
  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = (s % 60).toFixed(1);
    return m > 0 ? `${m}:${sec.padStart(4, '0')}` : sec + 's';
  };

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.06 } }
  };
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 20 } }
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        width: '100%',
        maxWidth: '480px',
        margin: '0 auto',
      }}
    >
      {/* Stats */}
      <motion.div variants={item} className="glass" style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: '1px',
        overflow: 'hidden',
        padding: '0',
      }}>
        {[
          { label: 'MOVES', value: moveCount },
          { label: 'TIME', value: formatTime(elapsedTime) },
          { label: 'STATUS', value: isSolved ? '✓ SOLVED' : 'SCRAMBLED' },
        ].map((s, i) => (
          <div key={i} style={{
            padding: '14px 16px',
            textAlign: 'center',
            background: i === 2 && isSolved ? 'rgba(0,200,100,0.15)' : 'transparent',
          }}>
            <div style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: '10px',
              fontWeight: 700,
              letterSpacing: '2px',
              color: 'rgba(255,255,255,0.5)',
              marginBottom: '4px',
            }}>{s.label}</div>
            <div style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: '18px',
              fontWeight: 800,
              color: i === 2 && isSolved ? '#4dff91' : 'white',
            }}>{s.value}</div>
          </div>
        ))}
      </motion.div>

      {/* Main action buttons */}
      <motion.div variants={item} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        {[
          { label: '🎲 Scramble', action: onScramble, accent: '#ff6eb4' },
          { label: '✨ Solve', action: onSolve, accent: '#ffd166' },
          { label: '↺ Reset', action: onReset, accent: '#ff9a3c' },
          { label: neonMode ? '☀ Normal' : '⚡ Neon', action: onToggleNeon, accent: '#a78bfa' },
        ].map((btn, i) => (
          <motion.button
            key={i}
            className="btn-glass"
            onClick={btn.action}
            disabled={isAnimating && (btn.label.includes('Solve') || btn.label.includes('Scramble'))}
            whileTap={{ scale: 0.95 }}
            style={{
              padding: '12px 8px',
              borderRadius: '14px',
              fontSize: '13px',
              opacity: isAnimating && (btn.label.includes('Solve') || btn.label.includes('Scramble')) ? 0.5 : 1,
              borderColor: btn.accent + '60',
              boxShadow: `0 0 20px ${btn.accent}20`,
            }}
          >
            {btn.label}
          </motion.button>
        ))}
      </motion.div>

      {/* Manual move buttons */}
      <motion.div variants={item}>
        <div style={{
          fontFamily: 'Syne, sans-serif',
          fontSize: '10px',
          fontWeight: 700,
          letterSpacing: '2px',
          color: 'rgba(255,255,255,0.4)',
          marginBottom: '10px',
          textAlign: 'center',
        }}>MANUAL MOVES</div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(6, 1fr)',
          gap: '6px',
        }}>
          {MOVES.map((move) => (
            <motion.button
              key={move}
              className="btn-glass"
              onClick={() => onMove(move)}
              disabled={isAnimating}
              whileTap={{ scale: 0.88 }}
              whileHover={{ scale: 1.08 }}
              style={{
                padding: '8px 4px',
                borderRadius: '10px',
                fontSize: '12px',
                fontWeight: 700,
                borderColor: MOVE_COLORS[move] + '50',
                color: MOVE_COLORS[move],
                textShadow: `0 0 10px ${MOVE_COLORS[move]}80`,
              }}
            >
              {move}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
