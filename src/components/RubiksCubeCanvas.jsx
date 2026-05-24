import { useRef, useState, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { FACE_COLOR_HEX } from '../utils/cubeLogic';

// ─────────────────────────────────────────────────────────────────────────────
// MATERIAL FACTORY
// ─────────────────────────────────────────────────────────────────────────────

function makeMaterial(stickerID, stickerTextures) {
  // stickerID is like "F:3", "B:7", "U:0" …
  const texture = stickerTextures?.get(stickerID) ?? null;

  if (texture) {
    return new THREE.MeshStandardMaterial({
      map: texture,
      roughness: 0.18,
      metalness: 0.04,
    });
  }

  // Solid colour fallback: derive face from stickerID prefix
  const face  = stickerID.split(':')[0];
  const color = FACE_COLOR_HEX[face] ?? '#111111';
  return new THREE.MeshStandardMaterial({ color, roughness: 0.25, metalness: 0.1 });
}

const BLACK_MAT = new THREE.MeshStandardMaterial({ color: '#111', roughness: 0.85, metalness: 0.15 });

// ─────────────────────────────────────────────────────────────────────────────
// CUBIE
// cx,cy,cz  — current 3D grid position (-1,0,1 each)
// cubeState — full cube state (each face is array of 9 stickerIDs)
// stickerTextures — Map<stickerID, CanvasTexture>
// ─────────────────────────────────────────────────────────────────────────────

function Cubie({ cx, cy, cz, cubeState, stickerTextures }) {
  const meshRef  = useRef();
  const [hovered, setHovered] = useState(false);

  // Build the 6 face materials.
  // BoxGeometry face order: +x(R), -x(L), +y(U), -y(D), +z(F), -z(B)
  const materials = useMemo(() => {
    // Which face of the *cube* does each box-side belong to?
    const boxFaceToFace = [
      cx ===  1 ? 'R' : null,  // +x
      cx === -1 ? 'L' : null,  // -x
      cy ===  1 ? 'U' : null,  // +y
      cy === -1 ? 'D' : null,  // -y
      cz ===  1 ? 'F' : null,  // +z
      cz === -1 ? 'B' : null,  // -z
    ];

    return boxFaceToFace.map(face => {
      if (!face) return BLACK_MAT;

      // The sticker currently sitting at this cubie's slot on `face`
      // We need to find which slot index this cubie occupies on the face.
      // Slot mapping by face:
      //   looking directly at face from outside, left→right=col, top→bottom=row
      //   F: col=cx+1, row=1-cy
      //   B: col=1-cx, row=1-cy
      //   U: col=cx+1, row=1-cz
      //   D: col=cx+1, row=cz+1
      //   L: col=cz+1, row=1-cy
      //   R: col=1-cz, row=1-cy
      let slotIdx;
      switch (face) {
        case 'F': slotIdx = (1 - cy) * 3 + (cx + 1); break;
        case 'B': slotIdx = (1 - cy) * 3 + (1 - cx); break;
        case 'U': slotIdx = (1 - cz) * 3 + (cx + 1); break;
        case 'D': slotIdx = (cz + 1) * 3 + (cx + 1); break;
        case 'L': slotIdx = (1 - cy) * 3 + (cz + 1); break;
        case 'R': slotIdx = (1 - cy) * 3 + (1 - cz); break;
        default:  slotIdx = 4;
      }

      // The stickerID stored at this slot in the current state
      const stickerID = cubeState[face][slotIdx];

      return makeMaterial(stickerID, stickerTextures);
    });
  }, [cubeState, stickerTextures, cx, cy, cz]);

  // Dispose previous materials when they change
  useEffect(() => {
    return () => {
      materials.forEach(m => { if (m !== BLACK_MAT) m.dispose(); });
    };
  }, [materials]);

  // Hover scale
  useFrame(() => {
    if (!meshRef.current) return;
    const t = hovered ? 1.07 : 1.0;
    meshRef.current.scale.lerp(new THREE.Vector3(t, t, t), 0.14);
  });

  return (
    <mesh
      ref={meshRef}
      position={[cx * 1.05, cy * 1.05, cz * 1.05]}
      material={materials}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[0.95, 0.95, 0.95]} />
    </mesh>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// FULL CUBE — 27 cubies
// ─────────────────────────────────────────────────────────────────────────────

const ALL_POSITIONS = [];
for (let x = -1; x <= 1; x++)
  for (let y = -1; y <= 1; y++)
    for (let z = -1; z <= 1; z++)
      ALL_POSITIONS.push([x, y, z]);

function RubiksCube({ cubeState, stickerTextures }) {
  return (
    <group>
      {ALL_POSITIONS.map(([x, y, z]) => (
        <Cubie
          key={`${x},${y},${z}`}
          cx={x} cy={y} cz={z}
          cubeState={cubeState}
          stickerTextures={stickerTextures}
        />
      ))}
    </group>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// DECORATIONS
// ─────────────────────────────────────────────────────────────────────────────

function FloatingRing({ radius, color, speed, tilt }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.z = clock.getElapsedTime() * speed;
    ref.current.rotation.x = tilt + Math.sin(clock.getElapsedTime() * 0.5) * 0.1;
  });
  return (
    <mesh ref={ref}>
      <torusGeometry args={[radius, 0.015, 16, 100]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} transparent opacity={0.32} />
    </mesh>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SCENE
// ─────────────────────────────────────────────────────────────────────────────

function Scene({ cubeState, stickerTextures }) {
  return (
    <>
      <ambientLight intensity={0.75} />
      <directionalLight position={[5, 8, 5]}   intensity={1.2} castShadow />
      <directionalLight position={[-5,-3,-5]}   intensity={0.4} color="#ffaacc" />
      <pointLight      position={[0, 5, 0]}     intensity={0.8} color="#fff5e0" />
      <pointLight      position={[4,-2, 4]}     intensity={0.6} color="#ff9a3c" />
      <pointLight      position={[-4, 2,-4]}    intensity={0.5} color="#ff6eb4" />

      <FloatingRing radius={3.5} color="#ff6eb4" speed={0.3}  tilt={0.8}  />
      <FloatingRing radius={4.2} color="#ffd166" speed={-0.2} tilt={-0.5} />
      <FloatingRing radius={2.8} color="#ff9a3c" speed={0.4}  tilt={1.2}  />

      <RubiksCube cubeState={cubeState} stickerTextures={stickerTextures} />

      <OrbitControls
        enableZoom enablePan={false}
        minDistance={4} maxDistance={12}
        rotateSpeed={0.8} dampingFactor={0.08} enableDamping
      />
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// EXPORT
// ─────────────────────────────────────────────────────────────────────────────

export default function RubiksCubeCanvas({ cubeState, stickerTextures }) {
  return (
    <div className="canvas-container" style={{ width: '100%', height: '100%' }}>
      <Canvas
        shadows
        camera={{ position: [4.5, 3.5, 4.5], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
      >
        <Scene cubeState={cubeState} stickerTextures={stickerTextures} />
      </Canvas>
    </div>
  );
}
