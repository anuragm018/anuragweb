import React, { useRef, useState, useEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Sphere, Box, Cylinder, Points, PointMaterial, Plane } from '@react-three/drei';
import * as THREE from 'three';

// 1. Floating Code Stream Particles from Laptop Screen
function CodeParticles({ count = 400 }) {
  const pointsRef = useRef();

  const { positions, colors } = useMemo(() => {
    const coords = new Float32Array(count * 3);
    const colorArray = new Float32Array(count * 3);

    const colorCyan = new THREE.Color('#00f0ff');
    const colorPurple = new THREE.Color('#8b5cf6');

    for (let i = 0; i < count; i++) {
      // Stream upward from laptop screen position (x: -0.5 to 0.5, y: 0.2 to 2.5, z: -0.5 to 1.5)
      coords[i * 3] = (Math.random() - 0.5) * 3;
      coords[i * 3 + 1] = Math.random() * 3 + 0.2;
      coords[i * 3 + 2] = (Math.random() - 0.5) * 3;

      const c = Math.random() > 0.4 ? colorCyan : colorPurple;
      colorArray[i * 3] = c.r;
      colorArray[i * 3 + 1] = c.g;
      colorArray[i * 3 + 2] = c.b;
    }
    return { positions: coords, colors: colorArray };
  }, [count]);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.1;
      const positionsAttr = pointsRef.current.geometry.attributes.position;
      for (let i = 0; i < count; i++) {
        let y = positionsAttr.getY(i);
        y += delta * 0.6;
        if (y > 3.5) y = 0.2;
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
        size={0.035}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.8}
      />
    </Points>
  );
}

// 2. 3D Stylized Developer sitting in front of Laptop
function DeveloperAtDesk() {
  const groupRef = useRef();
  const screenRef = useRef();
  const handsRef = useRef();
  const headRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // Subtle head tilt / coding rhythm
    if (headRef.current) {
      headRef.current.rotation.x = Math.sin(time * 1.5) * 0.04;
      headRef.current.rotation.y = Math.cos(time * 1.2) * 0.05;
    }

    // Typing animation on hands
    if (handsRef.current) {
      handsRef.current.position.y = -0.18 + Math.sin(time * 8) * 0.015;
    }

    // Screen code glow pulse
    if (screenRef.current) {
      screenRef.current.material.emissiveIntensity = 0.8 + Math.sin(time * 4) * 0.2;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.6, 0]}>
      {/* --- DESK SURFACE --- */}
      <Box args={[4.2, 0.12, 2.2]} position={[0, -0.3, 0]}>
        <meshStandardMaterial color="#090d16" roughness={0.2} metalness={0.8} />
      </Box>

      {/* Desk LED Lightstrip Front Accent */}
      <Box args={[4.22, 0.02, 0.02]} position={[0, -0.36, 1.11]}>
        <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={1} />
      </Box>

      {/* --- LAPTOP --- */}
      <group position={[0, -0.2, 0.2]}>
        {/* Laptop Base (Keyboard Deck) */}
        <Box args={[1.4, 0.04, 0.95]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.2} />
        </Box>

        {/* Keyboard Trackpad */}
        <Box args={[0.4, 0.005, 0.25]} position={[0, 0.021, 0.25]}>
          <meshStandardMaterial color="#0f172a" />
        </Box>

        {/* RGB Keyboard Keys Bed */}
        <Box args={[1.2, 0.008, 0.45]} position={[0, 0.021, -0.1]}>
          <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={0.4} />
        </Box>

        {/* Laptop Screen Hinge & Shell */}
        <group position={[0, 0.02, -0.47]} rotation={[-0.25, 0, 0]}>
          {/* Outer Lid */}
          <Box args={[1.4, 0.9, 0.04]} position={[0, 0.45, 0]}>
            <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.2} />
          </Box>
          
          {/* Glowing Code Screen Display */}
          <Box ref={screenRef} args={[1.32, 0.82, 0.01]} position={[0, 0.45, 0.022]}>
            <meshStandardMaterial
              color="#030712"
              emissive="#00f0ff"
              emissiveIntensity={0.9}
              roughness={0.1}
            />
          </Box>

          {/* Code Lines Texture / Visual on Screen */}
          <group position={[0, 0.45, 0.03]}>
            {[-0.3, -0.18, -0.06, 0.06, 0.18, 0.3].map((y, i) => (
              <Box key={i} args={[0.8 + (i % 3) * 0.15, 0.03, 0.001]} position={[-0.1, y, 0]}>
                <meshBasicMaterial color={i % 2 === 0 ? '#00f0ff' : '#8b5cf6'} />
              </Box>
            ))}
          </group>
        </group>
      </group>

      {/* --- DEVELOPER FIGURE / AVATAR --- */}
      <group position={[0, 0.3, 1.2]}>
        {/* Head / Headset */}
        <group ref={headRef} position={[0, 0.65, 0]}>
          {/* Head Sphere */}
          <Sphere args={[0.3, 32, 32]}>
            <meshStandardMaterial color="#1e293b" roughness={0.3} metalness={0.7} />
          </Sphere>
          
          {/* Cyber Glasses / Visor */}
          <Box args={[0.42, 0.12, 0.18]} position={[0, 0.04, -0.18]}>
            <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={0.8} />
          </Box>

          {/* Headphone Band */}
          <TorusRing radius={0.32} tube={0.035} color="#8b5cf6" />
        </group>

        {/* Torso / Hoodie */}
        <Cylinder args={[0.42, 0.5, 0.7, 32]} position={[0, 0.1, 0]}>
          <meshStandardMaterial color="#0b1329" roughness={0.5} />
        </Cylinder>

        {/* Developer Arms & Hands Typing */}
        <group ref={handsRef} position={[0, -0.15, -0.4]}>
          {/* Left Arm */}
          <Cylinder args={[0.08, 0.07, 0.55, 16]} position={[-0.35, 0.1, 0.1]} rotation={[0.8, 0.3, -0.3]}>
            <meshStandardMaterial color="#0b1329" />
          </Cylinder>
          {/* Right Arm */}
          <Cylinder args={[0.08, 0.07, 0.55, 16]} position={[0.35, 0.1, 0.1]} rotation={[0.8, -0.3, 0.3]}>
            <meshStandardMaterial color="#0b1329" />
          </Cylinder>

          {/* Glowing Hands / Gloves */}
          <Sphere args={[0.09, 16, 16]} position={[-0.22, -0.08, -0.2]}>
            <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={0.5} />
          </Sphere>
          <Sphere args={[0.09, 16, 16]} position={[0.22, -0.08, -0.2]}>
            <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={0.5} />
          </Sphere>
        </group>
      </group>

      {/* --- FLOATING HOLOGRAPHIC CODE WINDOWS --- */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        {/* Left Code Screen */}
        <group position={[-1.8, 1.1, 0]} rotation={[0, 0.4, 0]}>
          <Box args={[1.1, 0.7, 0.02]}>
            <meshStandardMaterial color="#030712" transparent opacity={0.8} />
          </Box>
          <Box args={[1.12, 0.72, 0.01]} position={[0, 0, -0.01]}>
            <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={0.6} wireframe />
          </Box>
        </group>

        {/* Right Code Screen */}
        <group position={[1.8, 1.2, 0.2]} rotation={[0, -0.4, 0]}>
          <Box args={[1.1, 0.7, 0.02]}>
            <meshStandardMaterial color="#030712" transparent opacity={0.8} />
          </Box>
          <Box args={[1.12, 0.72, 0.01]} position={[0, 0, -0.01]}>
            <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={0.6} wireframe />
          </Box>
        </group>
      </Float>
    </group>
  );
}

// Headphone Band Helper Component
function TorusRing({ radius = 0.3, tube = 0.03, color = '#8b5cf6' }) {
  return (
    <mesh rotation={[0, 0, Math.PI / 2]}>
      <torusGeometry args={[radius, tube, 16, 32, Math.PI]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} />
    </mesh>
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
        camera={{ position: [0, 1.2, 5.2], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        className="w-full h-full"
      >
        <ambientLight intensity={0.7} />
        {/* Laptop Screen Spotlight */}
        <spotLight position={[0, 4, 2]} intensity={2.5} color="#00f0ff" angle={0.6} penumbra={0.8} />
        <pointLight position={[-3, 2, 2]} intensity={1.5} color="#8b5cf6" />
        <pointLight position={[3, -1, 1]} intensity={1} color="#3b82f6" />

        <CodeParticles count={500} />
        
        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.6}>
          <DeveloperAtDesk />
        </Float>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={true}
          autoRotateSpeed={0.6}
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
        <span className="text-xs font-mono text-cyan-400">Developer Workstation</span>
      </div>
    </div>
  );
}
