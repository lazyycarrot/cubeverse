import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.8 }}
      style={{
        textAlign: 'center',
        padding: '24px 20px',
        position: 'relative',
        zIndex: 10,
      }}
    >
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '20px',
        padding: '12px 28px',
        borderRadius: '100px',
        background: 'rgba(255,255,255,0.08)',
        border: '1px solid rgba(255,255,255,0.15)',
        backdropFilter: 'blur(10px)',
        flexWrap: 'wrap',
        justifyContent: 'center',
      }}>
        {['Drag to orbit', 'Scroll to zoom', 'Use controls below'].map((tip, i) => (
          <span key={i} style={{
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '12px',
            color: 'rgba(255,255,255,0.5)',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}>
            <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'rgba(255,255,255,0.3)', display: 'inline-block' }}/>
            {tip}
          </span>
        ))}
      </div>
      <p style={{
        marginTop: '16px',
        fontFamily: 'Syne, sans-serif',
        fontSize: '13px',
        letterSpacing: '2px',
        color: 'rgba(255,255,255,0.3)',
      }}>
        I made a cube website, I mean cute website heh 
      </p>
    </motion.footer>
  );
}
