import { motion } from 'framer-motion';

// Face definitions: human label, color, CW move, CCW move
const FACES = [
  { id: 'U', label: 'Top',    color: '#f0f0f0', bg: 'rgba(255,255,255,0.18)', cw: 'U',  ccw: "U'" },
  { id: 'D', label: 'Bottom', color: '#ffd700', bg: 'rgba(255,215,0,0.20)',   cw: 'D',  ccw: "D'" },
  { id: 'F', label: 'Front',  color: '#ee2200', bg: 'rgba(238,34,0,0.20)',    cw: 'F',  ccw: "F'" },
  { id: 'B', label: 'Back',   color: '#ff7700', bg: 'rgba(255,119,0,0.20)',   cw: 'B',  ccw: "B'" },
  { id: 'L', label: 'Left',   color: '#00cc55', bg: 'rgba(0,204,85,0.20)',    cw: 'L',  ccw: "L'" },
  { id: 'R', label: 'Right',  color: '#1144ff', bg: 'rgba(17,68,255,0.20)',   cw: 'R',  ccw: "R'" },
];

function FaceControl({ face, onMove, disabled }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '8px 12px',
      borderRadius: '14px',
      background: face.bg,
      border: `1px solid ${face.color}40`,
    }}>
      {/* Color dot + label */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '7px', flex: 1, minWidth: 0 }}>
        <div style={{
          width: 12, height: 12, borderRadius: 3,
          background: face.color,
          flexShrink: 0,
          boxShadow: `0 0 8px ${face.color}88`,
        }} />
        <span style={{
          fontFamily: 'Syne, sans-serif',
          fontSize: '12px',
          fontWeight: 700,
          color: 'rgba(255,255,255,0.9)',
          whiteSpace: 'nowrap',
        }}>{face.label}</span>
      </div>

      {/* CCW button */}
      <motion.button
        className="btn-glass"
        onClick={() => onMove(face.ccw)}
        disabled={disabled}
        whileTap={{ scale: 0.88 }}
        whileHover={{ scale: 1.1 }}
        title={`Rotate ${face.label} face counter-clockwise`}
        style={{
          width: 36, height: 36,
          borderRadius: '10px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '18px',
          padding: 0,
          borderColor: face.color + '50',
          flexShrink: 0,
        }}
      >
        ↺
      </motion.button>

      {/* CW button */}
      <motion.button
        className="btn-glass"
        onClick={() => onMove(face.cw)}
        disabled={disabled}
        whileTap={{ scale: 0.88 }}
        whileHover={{ scale: 1.1 }}
        title={`Rotate ${face.label} face clockwise`}
        style={{
          width: 36, height: 36,
          borderRadius: '10px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '18px',
          padding: 0,
          borderColor: face.color + '50',
          flexShrink: 0,
        }}
      >
        ↻
      </motion.button>
    </div>
  );
}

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
    show: { opacity: 1, transition: { staggerChildren: 0.05 } }
  };
  const item = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 22 } }
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}
    >
      {/* Stats bar */}
      <motion.div variants={item} className="glass" style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr 1fr',
        overflow: 'hidden', padding: 0,
      }}>
        {[
          { label: 'MOVES', value: moveCount },
          { label: 'TIME',  value: formatTime(elapsedTime) },
          { label: 'STATUS', value: isSolved ? '✓ SOLVED' : 'PLAYING' },
        ].map((s, i) => (
          <div key={i} style={{
            padding: '12px 10px', textAlign: 'center',
            background: i === 2 && isSolved ? 'rgba(0,200,100,0.15)' : 'transparent',
          }}>
            <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '9px', fontWeight: 700,
              letterSpacing: '2px', color: 'rgba(255,255,255,0.45)', marginBottom: '3px' }}>
              {s.label}
            </div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '16px', fontWeight: 800,
              color: i === 2 && isSolved ? '#4dff91' : 'white' }}>
              {s.value}
            </div>
          </div>
        ))}
      </motion.div>

      {/* Main action buttons */}
      <motion.div variants={item} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
        {[
          { label: '🎲 Scramble', action: onScramble, accent: '#ff6eb4', busy: true },
          { label: '✨ Auto-Solve', action: onSolve,   accent: '#ffd166', busy: true },
          { label: '↺ Reset',     action: onReset,    accent: '#ff9a3c', busy: false },
          { label: neonMode ? '☀ Normal' : '⚡ Neon', action: onToggleNeon, accent: '#a78bfa', busy: false },
        ].map((btn, i) => (
          <motion.button
            key={i}
            className="btn-glass"
            onClick={btn.action}
            disabled={isAnimating && btn.busy}
            whileTap={{ scale: 0.95 }}
            style={{
              padding: '11px 8px',
              borderRadius: '14px',
              fontSize: '13px',
              opacity: isAnimating && btn.busy ? 0.45 : 1,
              borderColor: btn.accent + '55',
              boxShadow: `0 0 18px ${btn.accent}18`,
            }}
          >{btn.label}</motion.button>
        ))}
      </motion.div>

      {/* Face rotation controls */}
      <motion.div variants={item}>
        <div style={{
          fontFamily: 'Syne, sans-serif', fontSize: '9px', fontWeight: 700,
          letterSpacing: '2px', color: 'rgba(255,255,255,0.38)',
          marginBottom: '8px', textAlign: 'center',
        }}>
          ROTATE A FACE &nbsp;·&nbsp; ↺ counter-clockwise &nbsp;·&nbsp; ↻ clockwise
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {FACES.map(face => (
            <FaceControl key={face.id} face={face} onMove={onMove} disabled={isAnimating} />
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
