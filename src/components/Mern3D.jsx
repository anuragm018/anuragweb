import React, { useRef, useState, useEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Sphere, Octahedron, Box, Torus, Points, PointMaterial, Html } from '@react-three/drei';
import * as THREE from 'three';

const techData = {
  mongodb: {
    name: 'MongoDB',
    category: 'Database',
    description: 'Document-oriented NoSQL database',
    color: '#10b981',
    pos: [0, 1.85, 0],
    icon: '🍃'
  },
  express: {
    name: 'Express.js',
    category: 'Backend Framework',
    description: 'Lightweight Node.js framework for APIs',
    color: '#f8fafc',
    pos: [2.3, 0, 0],
    icon: '⚡'
  },
  react: {
    name: 'React',
    category: 'Frontend Library',
    description: 'Library for building interactive user interfaces',
    color: '#00f0ff',
    pos: [-2.3, 0, 0],
    icon: '⚛️'
  },
  node: {
    name: 'Node.js',
    category: 'Runtime',
    description: 'JavaScript runtime for server-side applications',
    color: '#22c55e',
    pos: [0, -1.85, 0],
    icon: '🟢'
  }
};

// Data particles traveling along connection lines
function ConnectionParticles({ expansionProgress }) {
  const pointsRef = useRef();
  const count = 60;

  const { positions } = useMemo(() => {
    const coords = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      coords[i * 3] = (Math.random() - 0.5) * 4;
      coords[i * 3 + 1] = (Math.random() - 0.5) * 4;
      coords[i * 3 + 2] = (Math.random() - 0.5) * 0.5;
    }
    return { positions: coords };
  }, []);

  useFrame((state, delta) => {
    if (pointsRef.current && expansionProgress > 0.1) {
      pointsRef.current.rotation.z += delta * 0.5;
    }
  });

  if (expansionProgress < 0.15) return null;

  return (
    <Points ref={pointsRef} positions={positions} stride={3}>
      <PointMaterial
        transparent
        color="#00f0ff"
        size={0.045}
        sizeAttenuation
        depthWrite={false}
        opacity={0.8 * expansionProgress}
      />
    </Points>
  );
}

// 3D Core & Node Visualization Mesh Scene
function Mern3DScene({ isHovered, activeTech, setActiveTech, expansionProgress, setExpansionProgress }) {
  const coreMeshRef = useRef();
  const outerRingRef = useRef();
  const groupRef = useRef();

  useFrame((state, delta) => {
    // Lerp expansion factor smooth interpolation (0 -> 1)
    const targetExpansion = isHovered ? 1 : 0;
    setExpansionProgress((prev) => THREE.MathUtils.lerp(prev, targetExpansion, delta * 5));

    const time = state.clock.getElapsedTime();

    if (coreMeshRef.current) {
      // Rotation speeds up smoothly when mouse is near
      const rotationSpeed = 0.4 + expansionProgress * 0.8;
      coreMeshRef.current.rotation.y += delta * rotationSpeed;
      coreMeshRef.current.rotation.x = Math.sin(time * 0.8) * 0.15;
      
      // Proximity scale reaction (1 -> 1.18)
      const scaleVal = 1 + expansionProgress * 0.18;
      coreMeshRef.current.scale.setScalar(scaleVal);
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z -= delta * 0.6;
      outerRingRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central 3D MERN Technology Core */}
      <Float speed={2} rotationIntensity={0.3} floatIntensity={0.8}>
        <group ref={coreMeshRef}>
          {/* Inner Glowing Core */}
          <Octahedron args={[0.9, 0]}>
            <meshStandardMaterial
              color="#00f0ff"
              emissive="#3b82f6"
              emissiveIntensity={0.6 + expansionProgress * 0.5}
              roughness={0.2}
              metalness={0.8}
              wireframe={false}
            />
          </Octahedron>

          {/* Outer Cyber Wireframe Ring */}
          <group ref={outerRingRef}>
            <Torus args={[1.25, 0.02, 16, 64]}>
              <meshBasicMaterial color="#8b5cf6" wireframe />
            </Torus>
          </group>
        </group>
      </Float>

      {/* Connection Data Particles */}
      <ConnectionParticles expansionProgress={expansionProgress} />

      {/* Expanded Technology 3D Nodes */}
      {Object.entries(techData).map(([key, item]) => {
        const isNodeHovered = activeTech?.name === item.name;
        // Interpolate position outward based on expansionProgress
        const currentPos = [
          item.pos[0] * expansionProgress,
          item.pos[1] * expansionProgress,
          item.pos[2] * expansionProgress
        ];

        return (
          <group key={key} position={currentPos}>
            {/* Connection Line to Core */}
            {expansionProgress > 0.1 && (
              <line>
                <bufferGeometry
                  attach="geometry"
                  onUpdate={(self) => {
                    const positions = new Float32Array([0, 0, 0, -currentPos[0], -currentPos[1], -currentPos[2]]);
                    self.setAttribute('position', new THREE.BufferAttribute(positions, 3));
                  }}
                />
                <lineBasicMaterial
                  attach="material"
                  color={isNodeHovered ? item.color : '#3b82f6'}
                  linewidth={2}
                  transparent
                  opacity={0.6 * expansionProgress}
                />
              </line>
            )}

            {/* Individual Node 3D Shape */}
            {expansionProgress > 0.05 && (
              <Float speed={3} rotationIntensity={0.5} floatIntensity={0.5}>
                <mesh
                  onPointerOver={(e) => {
                    e.stopPropagation();
                    setActiveTech(item);
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveTech(item);
                  }}
                  scale={isNodeHovered ? 1.25 : 1}
                >
                  <Sphere args={[0.35, 32, 32]}>
                    <meshStandardMaterial
                      color={item.color}
                      emissive={item.color}
                      emissiveIntensity={isNodeHovered ? 0.9 : 0.4}
                      roughness={0.2}
                      metalness={0.8}
                    />
                  </Sphere>
                </mesh>

                {/* Html Label & Info Panel Component on Node */}
                <Html
                  position={[0, 0.5, 0]}
                  center
                  distanceFactor={6}
                  style={{
                    transition: 'all 0.3s ease-out',
                    opacity: expansionProgress > 0.4 ? 1 : 0,
                    pointerEvents: expansionProgress > 0.4 ? 'auto' : 'none'
                  }}
                >
                  <div
                    onClick={() => setActiveTech(item)}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-mono font-bold whitespace-nowrap cursor-pointer transition-all duration-300 ${
                      isNodeHovered
                        ? 'bg-slate-900 border-cyan-400 text-cyan-300 shadow-[0_0_15px_#00f0ff] scale-110'
                        : 'bg-slate-950/90 border-white/10 text-slate-200 hover:border-cyan-400/50'
                    }`}
                  >
                    <span className="mr-1.5">{item.icon}</span>
                    {item.name}
                  </div>
                </Html>
              </Float>
            )}
          </group>
        );
      })}
    </group>
  );
}

export default function Mern3D() {
  const [isHovered, setIsHovered] = useState(false);
  const [activeTech, setActiveTech] = useState(null);
  const [expansionProgress, setExpansionProgress] = useState(0);
  const [webGLAvailable, setWebGLAvailable] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const hasWebGL = !!(
        window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
      );
      setWebGLAvailable(hasWebGL);
    } catch (e) {
      setWebGLAvailable(false);
    }
  }, []);

  // Handle tap outside on mobile to collapse
  const handleContainerClick = () => {
    if (!isHovered) {
      setIsHovered(true);
    }
  };

  return (
    <section
      aria-label="MERN Stack — interactive technology visualization"
      tabIndex={0}
      className="relative w-full py-6 my-4"
    >
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          setActiveTech(null);
        }}
        onClick={handleContainerClick}
        className={`relative w-full rounded-3xl border transition-all duration-500 overflow-hidden bg-slate-950/80 glass-panel ${
          isHovered
            ? 'border-cyan-400/60 shadow-[0_0_50px_rgba(0,240,255,0.2)]'
            : 'border-white/10 hover:border-cyan-500/30'
        }`}
      >
        {/* Title Bar & Status */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between z-20 relative">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 via-purple-600 to-emerald-500 p-[1px] shadow-[0_0_15px_rgba(0,240,255,0.3)]">
              <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center font-mono font-bold text-xs text-white">
                MERN
              </div>
            </div>
            <div>
              <h3 className="text-base font-bold font-display text-white tracking-wide">
                INTERACTIVE MERN STACK 3D CORE
              </h3>
              <p className="text-xs font-mono text-slate-400">
                {isHovered
                  ? '⚡ MERN Stack Expanded — Hover or tap nodes to inspect layers'
                  : 'Move cursor close or tap to expand MongoDB, Express, React & Node'}
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsHovered(!isHovered)}
            className="px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 text-xs font-mono text-cyan-400 hover:border-cyan-400 transition-colors"
          >
            {isHovered ? 'Collapse Stack' : 'Expand Stack'}
          </button>
        </div>

        {/* 3D Canvas / Fallback Area */}
        <div className="relative w-full h-[380px] sm:h-[440px] flex items-center justify-center">
          {/* Ambient Glows */}
          <div className="absolute w-64 h-64 rounded-full bg-cyan-500/15 blur-3xl pointer-events-none" />
          <div className="absolute w-64 h-64 rounded-full bg-purple-600/15 blur-3xl pointer-events-none delay-500" />

          {webGLAvailable ? (
            <Canvas
              camera={{ position: [0, 0, 5.8], fov: 48 }}
              gl={{ antialias: true, alpha: true }}
              className="w-full h-full"
            >
              <ambientLight intensity={0.7} />
              <directionalLight position={[10, 10, 5]} intensity={1.5} color="#00f0ff" />
              <pointLight position={[-10, -10, -5]} intensity={1} color="#8b5cf6" />

              <Mern3DScene
                isHovered={isHovered}
                activeTech={activeTech}
                setActiveTech={setActiveTech}
                expansionProgress={expansionProgress}
                setExpansionProgress={setExpansionProgress}
              />

              <OrbitControls
                enableZoom={false}
                enablePan={false}
                autoRotate={!isHovered}
                autoRotateSpeed={0.8}
                maxPolarAngle={Math.PI / 1.6}
                minPolarAngle={Math.PI / 2.5}
              />
            </Canvas>
          ) : (
            <FallbackMernCss isHovered={isHovered} activeTech={activeTech} setActiveTech={setActiveTech} />
          )}

          {/* Smooth Glass Information Panel on Node Hover */}
          {activeTech && (
            <div className="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-md p-4 rounded-2xl bg-slate-900/95 border border-cyan-400/50 shadow-[0_0_25px_rgba(0,240,255,0.3)] backdrop-blur-xl animate-in fade-in slide-in-from-bottom-2 z-30">
              <div className="flex items-center justify-between mb-1">
                <h4 className="text-sm font-bold font-display text-white flex items-center gap-2">
                  <span>{activeTech.icon}</span>
                  <span>{activeTech.name}</span>
                </h4>
                <span className="px-2 py-0.5 rounded-full bg-cyan-950 border border-cyan-500/30 text-[10px] font-mono text-cyan-300">
                  {activeTech.category}
                </span>
              </div>
              <p className="text-xs text-slate-300 font-light leading-relaxed">
                "{activeTech.description}"
              </p>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}

// Fallback CSS Component for non-WebGL devices
function FallbackMernCss({ isHovered, activeTech, setActiveTech }) {
  return (
    <div className="flex flex-col items-center justify-center gap-6 p-6">
      <div className="w-24 h-24 rounded-full bg-cyan-500/10 border-2 border-cyan-400 flex items-center justify-center text-cyan-300 font-bold font-mono text-xl shadow-[0_0_30px_#00f0ff] animate-pulse">
        MERN
      </div>
      <div className="grid grid-cols-2 gap-3 max-w-md w-full">
        {Object.entries(techData).map(([key, item]) => (
          <button
            key={key}
            onClick={() => setActiveTech(item)}
            className="p-3 rounded-xl bg-slate-900 border border-white/10 text-left text-xs font-mono hover:border-cyan-400 transition-colors"
          >
            <div className="font-bold text-white mb-1">{item.icon} {item.name}</div>
            <div className="text-[10px] text-slate-400">{item.category}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
