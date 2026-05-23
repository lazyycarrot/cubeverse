import { useRef, useState, useMemo, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, MeshReflectorMaterial, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { COLORS } from '../utils/cubeLogic';

// Color map
const COLOR_HEX = {
  U: '#f8f8f8', // white
  D: '#ffd700', // yellow
  F: '#ee2200', // red
  B: '#ff7700', // orange
  L: '#00aa44', // green
  R: '#1144ff', // blue
  X: '#1a1a1a', // black (inner)
};

// Each cubie position and which stickers it has
function getCubieStickers(x, y, z) {
  const stickers = {};
  if (y === 1) stickers.U = { face: 'U', dir: [0, 1, 0] };
  if (y === -1) stickers.D = { face: 'D', dir: [0, -1, 0] };
  if (z === 1) stickers.F = { face: 'F', dir: [0, 0, 1] };
  if (z === -1) stickers.B = { face: 'B', dir: [0, 0, -1] };
  if (x === -1) stickers.L = { face: 'L', dir: [-1, 0, 0] };
  if (x === 1) stickers.R = { face: 'R', dir: [1, 0, 0] };
  return stickers;
}

// Map cubie position to face sticker index
function getStickerIndex(face, cx, cy, cz) {
  // Returns 0-8 index on the face array
  switch (face) {
    case 'U': {
      // top face: looking down, x goes right, z goes forward
      const col = cx + 1; // 0,1,2
      const row = 1 - cz; // 0,1,2 (z=1 -> row 2, z=-1 -> row 0)
      return row * 3 + col;
    }
    case 'D': {
      const col = cx + 1;
      const row = cz + 1;
      return row * 3 + col;
    }
    case 'F': {
      const col = cx + 1;
      const row = 1 - cy;
      return row * 3 + col;
    }
    case 'B': {
      const col = 1 - cx;
      const row = 1 - cy;
      return row * 3 + col;
    }
    case 'L': {
      const col = cz + 1;
      const row = 1 - cy;
      return row * 3 + col;
    }
    case 'R': {
      const col = 1 - cz;
      const row = 1 - cy;
      return row * 3 + col;
    }
    default: return 0;
  }
}

// Single cubie mesh
function Cubie({ position, stickers, cubeState }) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);
  const [cx, cy, cz] = position;

  const materials = useMemo(() => {
    // Six faces: +x, -x, +y, -y, +z, -z
    const faceMap = [
      cx === 1 ? 'R' : null,   // +x
      cx === -1 ? 'L' : null,  // -x
      cy === 1 ? 'U' : null,   // +y
      cy === -1 ? 'D' : null,  // -y
      cz === 1 ? 'F' : null,   // +z
      cz === -1 ? 'B' : null,  // -z
    ];

    return faceMap.map((face) => {
      if (!face) {
        return new THREE.MeshStandardMaterial({
          color: '#111',
          roughness: 0.8,
          metalness: 0.2,
        });
      }
      const idx = getStickerIndex(face, cx, cy, cz);
      const colorKey = cubeState[face][idx];
      const color = COLOR_HEX[colorKey] || '#111';
      return new THREE.MeshStandardMaterial({
        color,
        roughness: 0.25,
        metalness: 0.1,
        envMapIntensity: 0.8,
      });
    });
  }, [cubeState, cx, cy, cz]);

  useFrame(() => {
    if (meshRef.current) {
      const s = hovered ? 1.08 : 1.0;
      meshRef.current.scale.lerp(new THREE.Vector3(s, s, s), 0.15);
    }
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

// The full 3x3 cube group
function RubiksCube({ cubeState }) {
  const groupRef = useRef();
  const positions = useMemo(() => {
    const pos = [];
    for (let x = -1; x <= 1; x++)
      for (let y = -1; y <= 1; y++)
        for (let z = -1; z <= 1; z++)
          pos.push([x, y, z]);
    return pos;
  }, []);

  useFrame((_, delta) => {
    if (groupRef.current) {
      // Gentle idle rotation when not interacting
    }
  });

  return (
    <group ref={groupRef}>
      {positions.map(([x, y, z]) => (
        <Cubie
          key={`${x},${y},${z}`}
          position={[x, y, z]}
          stickers={getCubieStickers(x, y, z)}
          cubeState={cubeState}
        />
      ))}
    </group>
  );
}

// Floating ring decoration
function FloatingRing({ radius, color, speed, tilt }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.z = clock.getElapsedTime() * speed;
      ref.current.rotation.x = tilt + Math.sin(clock.getElapsedTime() * 0.5) * 0.1;
    }
  });
  return (
    <mesh ref={ref} rotation={[tilt, 0, 0]}>
      <torusGeometry args={[radius, 0.015, 16, 100]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} transparent opacity={0.35} />
    </mesh>
  );
}

// Scene content
function Scene({ cubeState }) {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} castShadow />
      <directionalLight position={[-5, -3, -5]} intensity={0.4} color="#ffaacc" />
      <pointLight position={[0, 5, 0]} intensity={0.8} color="#fff5e0" />
      <pointLight position={[4, -2, 4]} intensity={0.6} color="#ff9a3c" />
      <pointLight position={[-4, 2, -4]} intensity={0.5} color="#ff6eb4" />

      {/* Decorative rings */}
      <FloatingRing radius={3.5} color="#ff6eb4" speed={0.3} tilt={0.8} />
      <FloatingRing radius={4.2} color="#ffd166" speed={-0.2} tilt={-0.5} />
      <FloatingRing radius={2.8} color="#ff9a3c" speed={0.4} tilt={1.2} />

      {/* The cube */}
      <RubiksCube cubeState={cubeState} />

      {/* Reflective surface */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.2, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial
          color="#ff9a3c"
          transparent
          opacity={0.05}
          roughness={0.1}
          metalness={0.5}
        />
      </mesh>

      {/* Orbit controls */}
      <OrbitControls
        enableZoom={true}
        enablePan={false}
        minDistance={4}
        maxDistance={12}
        autoRotate={false}
        rotateSpeed={0.8}
        dampingFactor={0.08}
        enableDamping
      />
    </>
  );
}

export default function RubiksCubeCanvas({ cubeState }) {
  return (
    <div className="canvas-container" style={{ width: '100%', height: '100%' }}>
      <Canvas
        shadows
        camera={{ position: [4.5, 3.5, 4.5], fov: 45 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ background: 'transparent' }}
      >
        <Scene cubeState={cubeState} />
      </Canvas>
    </div>
  );
}
