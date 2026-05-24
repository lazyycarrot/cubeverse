import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <motion.footer style={{ textAlign: 'center', padding: '24px 20px', position: 'relative', zIndex: 10 }}>
      <p style={{ marginTop: '16px', fontFamily: 'Syne, sans-serif', fontSize: '13px', letterSpacing: '2px', color: 'rgba(255,255,255,0.75)' }}>
        I made a cube website, I mean cute website heh
      </p>
    </motion.footer>
  );
}
