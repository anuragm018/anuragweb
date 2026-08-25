import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Sphere, MeshWobbleMaterial, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Particle Cloud Component
function TechParticles({ count = 800 }) {
  const pointsRef = useRef();

  const positions = React.useMemo(() => {
    const coords = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      coords[i * 3] = (Math.random() - 0.5) * 12;
      coords[i * 3 + 1] = (Math.random() - 0.5) * 12;
      coords[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    return coords;
  }, [count]);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.05;
      pointsRef.current.rotation.x += delta * 0.02;
    }
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#00f0ff"
        size={0.035}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.65}
      />
    </Points>
  );
}

// 3D Animated Core Sphere
function AnimatedCore() {
  const meshRef = useRef();
  const outerWireframeRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.4;
      meshRef.current.rotation.z += delta * 0.2;
    }
    if (outerWireframeRef.current) {
      outerWireframeRef.current.rotation.y -= delta * 0.2;
      outerWireframeRef.current.rotation.x += delta * 0.15;
    }
  });

  return (
    <group>
      {/* Central Inner Glow Sphere */}
      <Sphere ref={meshRef} args={[1.2, 64, 64]}>
        <MeshWobbleMaterial
          color="#00f0ff"
          factor={0.4}
          speed={1.5}
          roughness={0.2}
          metalness={0.8}
          wireframe={false}
          emissive="#0055ff"
          emissiveIntensity={0.5}
        />
      </Sphere>

      {/* Outer Rotating Cyber Wireframe */}
      <Sphere ref={outerWireframeRef} args={[1.7, 24, 24]}>
        <meshStandardMaterial
          color="#8b5cf6"
          wireframe={true}
          transparent={true}
          opacity={0.35}
          emissive="#8b5cf6"
          emissiveIntensity={0.3}
        />
      </Sphere>
    </group>
  );
}

// Orbiting Tech Nodes
function OrbitingNodes() {
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.3;
    }
  });

  const nodes = [
    { pos: [2.5, 0.8, 0], color: '#61dafb', size: 0.25 }, // React
    { pos: [-2.4, -0.6, 0.5], color: '#68a063', size: 0.28 }, // Node
    { pos: [0, 2.3, -1], color: '#47a248', size: 0.22 }, // DB
    { pos: [1.2, -2.1, 1], color: '#8b5cf6', size: 0.24 }, // API
    { pos: [-1.8, 1.9, -0.5], color: '#2496ed', size: 0.26 }, // Docker
  ];

  return (
    <group ref={groupRef}>
      {nodes.map((node, i) => (
        <Float key={i} speed={2} rotationIntensity={1} floatIntensity={1.5}>
          <mesh position={node.pos}>
            <octahedronGeometry args={[node.size, 0]} />
            <meshStandardMaterial
              color={node.color}
              emissive={node.color}
              emissiveIntensity={0.6}
              roughness={0.3}
            />
          </mesh>
        </Float>
      ))}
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
    <div className="relative w-full h-[400px] sm:h-[500px] lg:h-[600px] flex items-center justify-center">
      {/* Background Soft Glow */}
      <div className="absolute w-72 h-72 rounded-full bg-cyan-500/20 blur-3xl animate-pulse-slow pointer-events-none" />
      <div className="absolute w-64 h-64 rounded-full bg-purple-600/20 blur-3xl animate-pulse-slow pointer-events-none delay-1000" />

      {/* R3F 3D Canvas */}
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        className="w-full h-full"
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} color="#00f0ff" />
        <pointLight position={[-10, -10, -5]} intensity={1} color="#8b5cf6" />
        
        <TechParticles count={700} />
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
          <AnimatedCore />
          <OrbitingNodes />
        </Float>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={true}
          autoRotateSpeed={0.8}
          maxPolarAngle={Math.PI / 1.6}
          minPolarAngle={Math.PI / 2.5}
        />
      </Canvas>
    </div>
  );
}

// Fallback Canvas if WebGL is unavailable or low-spec
function FallbackCanvas() {
  return (
    <div className="relative w-full h-[400px] sm:h-[500px] flex items-center justify-center">
      <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-cyan-500/30 bg-gradient-to-tr from-cyan-950/40 via-purple-950/30 to-slate-950 flex items-center justify-center p-8 shadow-[0_0_50px_rgba(0,240,255,0.2)] animate-float">
        <div className="w-full h-full rounded-full border border-purple-500/40 border-dashed animate-spin-slow flex items-center justify-center">
          <div className="w-3/4 h-3/4 rounded-full bg-cyan-500/10 backdrop-blur-md flex items-center justify-center border border-cyan-400/50 shadow-[0_0_30px_#00f0ff]">
            <span className="text-4xl">⚡</span>
          </div>
        </div>
      </div>
    </div>
  );
}
