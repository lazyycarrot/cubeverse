import { useState, Suspense } from 'react';
import { motion } from 'framer-motion';
import { useCube } from './hooks/useCube';
import { useFaceImages } from './hooks/useFaceImages';
import HeroSection from './components/HeroSection';
import RubiksCubeCanvas from './components/RubiksCubeCanvas';
import ControlsPanel from './components/ControlsPanel';
import ImageUploadPanel from './components/ImageUploadPanel';
import ParticlesBackground from './components/ParticlesBackground';
import SolvedCelebration from './components/SolvedCelebration';
import Footer from './components/Footer';

function LoadingSpinner() {
  return (
    <div style={{ width:'100%', height:'100%', display:'flex', alignItems:'center', justifyContent:'center' }}>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
        style={{ width:48, height:48, border:'3px solid rgba(255,255,255,0.15)', borderTopColor:'#fff', borderRadius:'50%' }}
      />
    </div>
  );
}

export default function App() {
  const cube   = useCube();
  const images = useFaceImages();
  const [neonMode, setNeonMode] = useState(false);

  return (
    <div
      className={neonMode ? 'neon-mode' : ''}
      style={{
        minHeight: '100vh',
        background: neonMode
          ? 'linear-gradient(135deg,#0a0020 0%,#200030 50%,#001020 100%)'
          : 'linear-gradient(135deg,#ff6eb4 0%,#ff9a3c 55%,#ffd166 100%)',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        transition: 'background 0.8s ease',
      }}
    >
      <ParticlesBackground />

      <SolvedCelebration
        isSolved={cube.isSolved}
        moveCount={cube.moveCount}
        elapsedTime={cube.elapsedTime}
        frontImg={images.frontImg}
        backImg={images.backImg}
      />

      <div style={{ position:'relative', zIndex:10, display:'flex', flexDirection:'column', flex:1 }}>
        <HeroSection />

        <div
          className="main-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0,1fr) minmax(0,360px)',
            gap: '20px',
            padding: '12px 24px',
            flex: 1,
            alignItems: 'start',
            maxWidth: '1100px',
            margin: '0 auto',
            width: '100%',
          }}
        >
          {/* 3-D canvas */}
          <motion.div
            initial={{ opacity:0, scale:0.9 }}
            animate={{ opacity:1, scale:1 }}
            transition={{ delay:0.4, duration:0.9, type:'spring', stiffness:100 }}
            className="glass"
            style={{
              height: 'clamp(340px,48vw,560px)',
              overflow: 'hidden',
              background: neonMode ? 'rgba(0,0,0,0.4)' : 'rgba(255,255,255,0.07)',
              position: 'relative',
            }}
          >
            <div style={{ position:'absolute', inset:0,
              background:'radial-gradient(ellipse at center,rgba(255,154,60,0.08) 0%,transparent 70%)',
              pointerEvents:'none', zIndex:1 }} />
            <div className="animate-pulse-glow" style={{ position:'absolute', inset:0,
              background:'radial-gradient(ellipse at 30% 30%,rgba(255,110,180,0.06) 0%,transparent 60%)',
              pointerEvents:'none', zIndex:1 }} />

            <Suspense fallback={<LoadingSpinner />}>
              <RubiksCubeCanvas
                cubeState={cube.cubeState}
                stickerTextures={images.stickerTextures}
              />
            </Suspense>

            <div style={{ position:'absolute', top:14, left:16, zIndex:20,
              fontFamily:'Syne,sans-serif', fontSize:'10px', fontWeight:700,
              letterSpacing:'2px', color:'rgba(255,255,255,0.3)' }}>
              DRAG TO ROTATE
            </div>
          </motion.div>

          {/* Controls column */}
          <motion.div
            initial={{ opacity:0, x:30 }}
            animate={{ opacity:1, x:0 }}
            transition={{ delay:0.6, duration:0.8, type:'spring' }}
            style={{ display:'flex', flexDirection:'column', gap:'14px' }}
          >
            <ControlsPanel
              onScramble={cube.scramble}
              onSolve={cube.solve}
              onReset={cube.reset}
              onMove={cube.makeMove}
              moveCount={cube.moveCount}
              elapsedTime={cube.elapsedTime}
              isSolved={cube.isSolved}
              isAnimating={cube.isAnimating}
              neonMode={neonMode}
              onToggleNeon={() => setNeonMode(n => !n)}
            />

            <ImageUploadPanel
              frontImg={images.frontImg}
              backImg={images.backImg}
              onLoadImage={images.loadImage}
              onClearImage={images.clearImage}
              onResetDefault={images.resetToDefault}
            />
          </motion.div>
        </div>

        <Footer />
      </div>

      <style>{`
        @media (max-width: 768px) {
          .main-grid { grid-template-columns:1fr !important; padding:12px 16px !important; }
        }
      `}</style>
    </div>
  );
}
