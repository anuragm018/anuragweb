import React, { useRef, useState, useEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Sphere, Octahedron, Torus, Points, PointMaterial, Html } from '@react-three/drei';
import * as THREE from 'three';

const techData = {
  mongodb: {
    name: 'MongoDB',
    category: 'Database',
    description: 'Document-oriented NoSQL database',
    color: '#10b981',
    posDesktop: [0, 1.85, 0],
    posMobile: [0, 1.5, 0],
    icon: '🍃'
  },
  express: {
    name: 'Express.js',
    category: 'Backend Framework',
    description: 'Lightweight Node.js framework for APIs',
    color: '#f8fafc',
    posDesktop: [2.3, 0, 0],
    posMobile: [1.65, 0, 0],
    icon: '⚡'
  },
  react: {
    name: 'React',
    category: 'Frontend Library',
    description: 'Library for building interactive user interfaces',
    color: '#00f0ff',
    posDesktop: [-2.3, 0, 0],
    posMobile: [-1.65, 0, 0],
    icon: '⚛️'
  },
  node: {
    name: 'Node.js',
    category: 'Runtime',
    description: 'JavaScript runtime for server-side applications',
    color: '#22c55e',
    posDesktop: [0, -1.85, 0],
    posMobile: [0, -1.5, 0],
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
function Mern3DScene({ isExpanded, activeTech, setActiveTech, expansionProgress, setExpansionProgress, isMobile }) {
  const coreMeshRef = useRef();
  const outerRingRef = useRef();
  const groupRef = useRef();

  useFrame((state, delta) => {
    // Lerp expansion factor smooth interpolation (0 -> 1)
    const targetExpansion = isExpanded ? 1 : 0;
    setExpansionProgress((prev) => THREE.MathUtils.lerp(prev, targetExpansion, delta * 6));

    const time = state.clock.getElapsedTime();

    if (coreMeshRef.current) {
      const rotationSpeed = 0.5 + expansionProgress * 0.8;
      coreMeshRef.current.rotation.y += delta * rotationSpeed;
      coreMeshRef.current.rotation.x = Math.sin(time * 1.2) * 0.18;
      
      const scaleVal = 1 + expansionProgress * 0.18 + Math.sin(time * 2) * 0.03;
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
      <Float speed={2.5} rotationIntensity={0.4} floatIntensity={1}>
        <group ref={coreMeshRef}>
          {/* Inner Glowing Core */}
          <Octahedron args={[0.9, 0]}>
            <meshStandardMaterial
              color="#00f0ff"
              emissive="#3b82f6"
              emissiveIntensity={0.7 + expansionProgress * 0.6}
              roughness={0.15}
              metalness={0.85}
              wireframe={false}
            />
          </Octahedron>

          {/* Outer Cyber Wireframe Ring */}
          <group ref={outerRingRef}>
            <Torus args={[1.28, 0.025, 16, 64]}>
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
        const targetPos = isMobile ? item.posMobile : item.posDesktop;
        
        const currentPos = [
          targetPos[0] * expansionProgress,
          targetPos[1] * expansionProgress,
          targetPos[2] * expansionProgress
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
                  opacity={0.7 * expansionProgress}
                />
              </line>
            )}

            {/* Individual Node 3D Shape */}
            {expansionProgress > 0.05 && (
              <Float speed={3} rotationIntensity={0.5} floatIntensity={0.6}>
                <mesh
                  onPointerOver={(e) => {
                    if (!isMobile) {
                      e.stopPropagation();
                      setActiveTech(item);
                    }
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveTech(item);
                  }}
                  scale={isNodeHovered ? 1.25 : 1}
                >
                  <Sphere args={[0.36, 32, 32]}>
                    <meshStandardMaterial
                      color={item.color}
                      emissive={item.color}
                      emissiveIntensity={isNodeHovered ? 1 : 0.5}
                      roughness={0.15}
                      metalness={0.85}
                    />
                  </Sphere>
                </mesh>

                {/* Html Label & Info Panel Component on Node */}
                <Html
                  position={[0, 0.5, 0]}
                  center
                  distanceFactor={isMobile ? 5.2 : 6}
                  style={{
                    transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    opacity: expansionProgress > 0.3 ? 1 : 0,
                    transform: `scale(${expansionProgress > 0.3 ? 1 : 0.8})`,
                    pointerEvents: expansionProgress > 0.3 ? 'auto' : 'none'
                  }}
                >
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveTech(item);
                    }}
                    className={`px-3.5 py-1.5 rounded-xl border text-xs font-mono font-bold whitespace-nowrap cursor-pointer transition-all duration-300 shadow-lg ${
                      isNodeHovered
                        ? 'bg-slate-900 border-cyan-400 text-cyan-300 shadow-[0_0_20px_#00f0ff] scale-110'
                        : 'bg-slate-950/95 border-white/15 text-slate-200 hover:border-cyan-400/60'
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
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeTech, setActiveTech] = useState(null);
  const [expansionProgress, setExpansionProgress] = useState(0);
  const [webGLAvailable, setWebGLAvailable] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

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

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <section
      aria-label="MERN Stack — interactive technology visualization"
      tabIndex={0}
      className="relative w-full py-6 my-4 touch-pan-y"
    >
      <div
        onMouseEnter={() => !isMobile && setIsExpanded(true)}
        onMouseLeave={() => {
          if (!isMobile) {
            setIsExpanded(false);
            setActiveTech(null);
          }
        }}
        className={`relative w-full rounded-3xl border transition-all duration-500 overflow-hidden bg-slate-950/85 glass-panel touch-pan-y ${
          isExpanded
            ? 'border-cyan-400/60 shadow-[0_0_50px_rgba(0,240,255,0.25)]'
            : 'border-white/10 hover:border-cyan-500/40'
        }`}
      >
        {/* Title Bar & Status */}
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between z-20 relative">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-purple-600 to-emerald-500 p-[1px] shadow-[0_0_15px_rgba(0,240,255,0.3)] animate-pulse">
              <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center font-mono font-bold text-xs text-white">
                MERN
              </div>
            </div>
            <div>
              <h3 className="text-base font-bold font-display text-white tracking-wide">
                INTERACTIVE MERN STACK 3D CORE
              </h3>
              <p className="text-xs font-mono text-cyan-400">
                {isExpanded
                  ? '⚡ Tap technology nodes to inspect details'
                  : 'Tap Expand button to view 3D MERN stack'}
              </p>
            </div>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(!isExpanded);
            }}
            className="px-3.5 py-1.5 rounded-xl bg-slate-900 border border-cyan-500/40 text-xs font-mono text-cyan-300 hover:bg-cyan-950 transition-colors shadow-sm cursor-pointer z-30"
          >
            {isExpanded ? 'Collapse' : 'Expand'}
          </button>
        </div>

        {/* 3D Canvas Area with Touch Scroll Pass-Through */}
        <div className="relative w-full h-[360px] sm:h-[450px] flex items-center justify-center touch-pan-y">
          {/* Ambient Glows */}
          <div className="absolute w-72 h-72 rounded-full bg-cyan-500/20 blur-3xl pointer-events-none animate-pulse-slow" />
          <div className="absolute w-72 h-72 rounded-full bg-purple-600/20 blur-3xl pointer-events-none delay-500" />

          {webGLAvailable ? (
            <Canvas
              camera={{ position: [0, 0, isMobile ? 5.2 : 5.8], fov: isMobile ? 52 : 48 }}
              gl={{ antialias: true, alpha: true }}
              className={`w-full h-full ${isMobile ? 'pointer-events-none' : ''}`}
              style={{ touchAction: 'pan-y' }}
            >
              <ambientLight intensity={0.8} />
              <directionalLight position={[10, 10, 5]} intensity={1.8} color="#00f0ff" />
              <pointLight position={[-10, -10, -5]} intensity={1.2} color="#8b5cf6" />

              <Mern3DScene
                isExpanded={isExpanded}
                activeTech={activeTech}
                setActiveTech={setActiveTech}
                expansionProgress={expansionProgress}
                setExpansionProgress={setExpansionProgress}
                isMobile={isMobile}
              />

              <OrbitControls
                enableZoom={false}
                enablePan={false}
                enableRotate={!isMobile} // Disable touch rotation hijacking on mobile so vertical swipe scrolls smoothly!
                autoRotate={true}
                autoRotateSpeed={isExpanded ? 0.3 : 1.2}
                maxPolarAngle={Math.PI / 1.5}
                minPolarAngle={Math.PI / 2.6}
              />
            </Canvas>
          ) : (
            <FallbackMernCss activeTech={activeTech} setActiveTech={setActiveTech} />
          )}

          {/* Mobile Tap Node Selection Pill Grid */}
          {isMobile && (
            <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-center gap-1.5 z-30 pointer-events-auto">
              {Object.entries(techData).map(([key, item]) => (
                <button
                  key={key}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!isExpanded) setIsExpanded(true);
                    setActiveTech(item);
                  }}
                  className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono transition-all ${
                    activeTech?.name === item.name
                      ? 'bg-cyan-950 border-cyan-400 text-cyan-300 font-bold'
                      : 'bg-slate-900/90 border-white/10 text-slate-300'
                  }`}
                >
                  {item.icon} {item.name}
                </button>
              ))}
            </div>
          )}

          {/* Smooth Glass Information Panel on Node Selection */}
          {activeTech && (
            <div className="absolute top-4 left-4 right-4 sm:top-auto sm:bottom-4 sm:left-6 sm:right-auto sm:max-w-md p-4 rounded-2xl bg-slate-900/95 border border-cyan-400/60 shadow-[0_0_30px_rgba(0,240,255,0.35)] backdrop-blur-2xl animate-in fade-in slide-in-from-bottom-2 z-40 pointer-events-auto">
              <div className="flex items-center justify-between mb-1.5">
                <h4 className="text-sm font-bold font-display text-white flex items-center gap-2">
                  <span>{activeTech.icon}</span>
                  <span>{activeTech.name}</span>
                </h4>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-cyan-950 border border-cyan-500/40 text-[10px] font-mono text-cyan-300">
                    {activeTech.category}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveTech(null);
                    }}
                    className="text-slate-400 hover:text-white text-xs font-bold px-1"
                  >
                    ✕
                  </button>
                </div>
              </div>
              <p className="text-xs text-slate-200 font-light leading-relaxed">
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
function FallbackMernCss({ activeTech, setActiveTech }) {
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
