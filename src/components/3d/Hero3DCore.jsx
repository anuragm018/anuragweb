import React, { useRef, useState, useEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Box, Cylinder, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

// 1. Floating Code Stream Particles from Laptop Screen
function CodeParticles({ count = 500 }) {
  const pointsRef = useRef();

  const { positions, colors } = useMemo(() => {
    const coords = new Float32Array(count * 3);
    const colorArray = new Float32Array(count * 3);

    const colorCyan = new THREE.Color('#00f0ff');
    const colorPurple = new THREE.Color('#8b5cf6');

    for (let i = 0; i < count; i++) {
      coords[i * 3] = (Math.random() - 0.5) * 3.5;
      coords[i * 3 + 1] = Math.random() * 3.2 + 0.1;
      coords[i * 3 + 2] = (Math.random() - 0.5) * 3.5;

      const c = Math.random() > 0.4 ? colorCyan : colorPurple;
      colorArray[i * 3] = c.r;
      colorArray[i * 3 + 1] = c.g;
      colorArray[i * 3 + 2] = c.b;
    }
    return { positions: coords, colors: colorArray };
  }, [count]);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.08;
      const positionsAttr = pointsRef.current.geometry.attributes.position;
      for (let i = 0; i < count; i++) {
        let y = positionsAttr.getY(i);
        y += delta * 0.7;
        if (y > 3.8) y = 0.1;
        positionsAttr.setY(i, y);
      }
      positionsAttr.needsUpdate = true;
    }
  });

  return (
    <Points ref={pointsRef} positions={positions} colors={colors} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        vertexColors
        size={0.038}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.85}
      />
    </Points>
  );
}

// 2. Sleek Cyber Laptop Workstation Desk (No human figure)
function LaptopWorkstation() {
  const groupRef = useRef();
  const screenRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    // Screen code glow pulse effect
    if (screenRef.current) {
      screenRef.current.material.emissiveIntensity = 0.85 + Math.sin(time * 3.5) * 0.2;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.4, 0]}>
      {/* --- DESK SURFACE --- */}
      <Box args={[4.4, 0.12, 2.4]} position={[0, -0.3, 0]}>
        <meshStandardMaterial color="#070c18" roughness={0.15} metalness={0.85} />
      </Box>

      {/* Desk LED Lightstrip Front Accent */}
      <Box args={[4.42, 0.02, 0.02]} position={[0, -0.36, 1.21]}>
        <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={1} />
      </Box>

      {/* --- SLEEK CYBER LAPTOP --- */}
      <group position={[0, -0.2, 0.1]}>
        {/* Laptop Base (Keyboard Deck) */}
        <Box args={[1.6, 0.04, 1.05]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.2} />
        </Box>

        {/* Keyboard Trackpad */}
        <Box args={[0.45, 0.005, 0.28]} position={[0, 0.021, 0.28]}>
          <meshStandardMaterial color="#0f172a" />
        </Box>

        {/* Illuminated RGB Keyboard Bed */}
        <Box args={[1.4, 0.008, 0.5]} position={[0, 0.021, -0.1]}>
          <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={0.5} />
        </Box>

        {/* Laptop Screen & Bezel */}
        <group position={[0, 0.02, -0.52]} rotation={[-0.22, 0, 0]}>
          {/* Lid Shell */}
          <Box args={[1.6, 1.05, 0.04]} position={[0, 0.52, 0]}>
            <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.2} />
          </Box>
          
          {/* Glowing Code Display Screen */}
          <Box ref={screenRef} args={[1.5, 0.96, 0.01]} position={[0, 0.52, 0.022]}>
            <meshStandardMaterial
              color="#030712"
              emissive="#00f0ff"
              emissiveIntensity={0.9}
              roughness={0.1}
            />
          </Box>

          {/* Animated Code Lines on Screen */}
          <group position={[0, 0.52, 0.03]}>
            {[-0.35, -0.22, -0.09, 0.04, 0.17, 0.3, 0.42].map((y, i) => (
              <Box key={i} args={[0.9 + (i % 3) * 0.18, 0.035, 0.001]} position={[-0.15 + (i % 2) * 0.1, y, 0]}>
                <meshBasicMaterial color={i % 2 === 0 ? '#00f0ff' : '#8b5cf6'} />
              </Box>
            ))}
          </group>
        </group>
      </group>

      {/* --- FLOATING HOLOGRAPHIC CODE WINDOWS & TECH BADGES --- */}
      <Float speed={2.2} rotationIntensity={0.4} floatIntensity={1.2}>
        {/* Left Holographic Code Panel */}
        <group position={[-1.9, 1.1, 0.2]} rotation={[0, 0.35, 0]}>
          <Box args={[1.2, 0.75, 0.02]}>
            <meshStandardMaterial color="#030712" transparent opacity={0.85} />
          </Box>
          <Box args={[1.22, 0.77, 0.01]} position={[0, 0, -0.01]}>
            <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={0.7} wireframe />
          </Box>
        </group>

        {/* Right Holographic Code Panel */}
        <group position={[1.9, 1.2, 0.1]} rotation={[0, -0.35, 0]}>
          <Box args={[1.2, 0.75, 0.02]}>
            <meshStandardMaterial color="#030712" transparent opacity={0.85} />
          </Box>
          <Box args={[1.22, 0.77, 0.01]} position={[0, 0, -0.01]}>
            <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={0.7} wireframe />
          </Box>
        </group>
      </Float>
    </group>
  );
}

export default function Hero3DCore() {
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

  if (!webGLAvailable) {
    return <FallbackCanvas />;
  }

  return (
    <div className="relative w-full h-[450px] sm:h-[550px] lg:h-[650px] flex items-center justify-center">
      {/* Background Cyber Ambient Lights */}
      <div className="absolute w-80 h-80 rounded-full bg-cyan-500/25 blur-3xl animate-pulse-slow pointer-events-none" />
      <div className="absolute w-72 h-72 rounded-full bg-purple-600/25 blur-3xl animate-pulse-slow pointer-events-none delay-1000" />
      
      {/* R3F 3D Canvas */}
      <Canvas
        camera={{ position: [0, 1.1, 4.8], fov: 46 }}
        gl={{ antialias: true, alpha: true }}
        className="w-full h-full"
      >
        <ambientLight intensity={0.7} />
        {/* Laptop Screen Spotlight */}
        <spotLight position={[0, 4, 2]} intensity={2.8} color="#00f0ff" angle={0.6} penumbra={0.8} />
        <pointLight position={[-3, 2, 2]} intensity={1.5} color="#8b5cf6" />
        <pointLight position={[3, -1, 1]} intensity={1} color="#3b82f6" />

        <CodeParticles count={550} />
        
        <Float speed={1.6} rotationIntensity={0.2} floatIntensity={0.8}>
          <LaptopWorkstation />
        </Float>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={true}
          autoRotateSpeed={0.7}
          maxPolarAngle={Math.PI / 1.7}
          minPolarAngle={Math.PI / 2.8}
        />
      </Canvas>
    </div>
  );
}

// Fallback Canvas if WebGL is unavailable
function FallbackCanvas() {
  return (
    <div className="relative w-full h-[400px] sm:h-[500px] flex items-center justify-center">
      <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-cyan-500/40 bg-gradient-to-tr from-cyan-950/60 via-purple-950/40 to-slate-950 flex flex-col items-center justify-center p-8 shadow-[0_0_60px_rgba(0,240,255,0.3)] animate-float">
        <div className="w-20 h-14 rounded-lg border-2 border-cyan-400 bg-slate-900 flex items-center justify-center shadow-[0_0_20px_#00f0ff] mb-2">
          <span className="text-cyan-300 font-mono text-xs">&gt;_ CODE</span>
        </div>
        <span className="text-xs font-mono text-cyan-400">Cyber Laptop Workstation</span>
      </div>
    </div>
  );
}
