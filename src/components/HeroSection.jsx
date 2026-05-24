import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      style={{
        textAlign: 'center',
        paddingTop: '48px',
        paddingBottom: '8px',
        position: 'relative',
        zIndex: 10,
      }}
    >
      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.6, type: 'spring' }}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 18px',
          borderRadius: '100px',
          background: 'rgba(255,255,255,0.12)',
          border: '1px solid rgba(255,255,255,0.25)',
          backdropFilter: 'blur(10px)',
          marginBottom: '20px',
          fontSize: '11px',
          fontFamily: 'Syne, sans-serif',
          fontWeight: 700,
          letterSpacing: '2.5px',
          color: 'rgba(255,255,255,0.85)',
        }}
      >
        <span style={{ fontSize: '16px' }}>✦</span>
        LOOK WHAT I MADE RITIK HIHI
        <span style={{ fontSize: '16px' }}>✦</span>
      </motion.div>

      {/* Main title */}
      <motion.h1
        className="hero-title"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        style={{
          fontFamily: 'Syne, sans-serif',
          fontSize: 'clamp(3.5rem, 8vw, 7rem)',
          fontWeight: 800,
          lineHeight: 0.95,
          letterSpacing: '-2px',
          marginBottom: '16px',
        }}
      >
        <span className="text-shimmer">CubeVerse</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        style={{
          fontFamily: 'DM Sans, sans-serif',
          fontSize: 'clamp(0.9rem, 2vw, 1.1rem)',
          color: 'rgba(255,255,255,0.65)',
          fontWeight: 300,
          letterSpacing: '0.5px',
          maxWidth: '420px',
          margin: '0 auto',
        }}
      >
        Drag to rotate · Click controls to twist · Solve the cube
      </motion.p>
    </motion.div>
  );
}
