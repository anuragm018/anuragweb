import React, { useRef, useState, useEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Sphere, Torus, TorusKnot, MeshDistortMaterial, MeshWobbleMaterial, Points, PointMaterial, Ring } from '@react-three/drei';
import * as THREE from 'three';

// 1. High-Tech Cyber Particle Field
function ParticleMatrix({ count = 1200 }) {
  const pointsRef = useRef();

  const { positions, colors } = useMemo(() => {
    const coords = new Float32Array(count * 3);
    const colorArray = new Float32Array(count * 3);

    const color1 = new THREE.Color('#00f0ff');
    const color2 = new THREE.Color('#8b5cf6');
    const color3 = new THREE.Color('#3b82f6');

    for (let i = 0; i < count; i++) {
      coords[i * 3] = (Math.random() - 0.5) * 14;
      coords[i * 3 + 1] = (Math.random() - 0.5) * 14;
      coords[i * 3 + 2] = (Math.random() - 0.5) * 14;

      const mixedColor = Math.random() > 0.6 ? color1 : Math.random() > 0.3 ? color2 : color3;
      colorArray[i * 3] = mixedColor.r;
      colorArray[i * 3 + 1] = mixedColor.g;
      colorArray[i * 3 + 2] = mixedColor.b;
    }
    return { positions: coords, colors: colorArray };
  }, [count]);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.04;
      pointsRef.current.rotation.x += delta * 0.015;
    }
  });

  return (
    <Points ref={pointsRef} positions={positions} colors={colors} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        vertexColors
        size={0.04}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.75}
      />
    </Points>
  );
}

// 2. Futuristic Cyber Reactor Core (Torus Knot + Energy Orb)
function CyberReactorCore() {
  const knotRef = useRef();
  const innerOrbRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    if (knotRef.current) {
      knotRef.current.rotation.x = Math.sin(time * 0.5) * 0.3;
      knotRef.current.rotation.y += delta * 0.6;
    }
    if (innerOrbRef.current) {
      innerOrbRef.current.scale.setScalar(1 + Math.sin(time * 3) * 0.08);
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.5;
      ring1Ref.current.rotation.x += delta * 0.2;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.7;
      ring2Ref.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <group>
      {/* Central Pulsating Energy Orb */}
      <Sphere ref={innerOrbRef} args={[0.75, 64, 64]}>
        <MeshWobbleMaterial
          color="#00f0ff"
          factor={0.6}
          speed={2}
          roughness={0.1}
          metalness={0.9}
          emissive="#0072ff"
          emissiveIntensity={0.8}
        />
      </Sphere>

      {/* Holographic Torus Knot Cyber Structure */}
      <TorusKnot ref={knotRef} args={[1.25, 0.22, 128, 32]}>
        <MeshDistortMaterial
          color="#8b5cf6"
          emissive="#3b82f6"
          emissiveIntensity={0.6}
          distort={0.25}
          speed={3}
          roughness={0.2}
          wireframe={false}
        />
      </TorusKnot>

      {/* Concentric Rotating Gyro Rings */}
      <group ref={ring1Ref}>
        <Torus args={[1.85, 0.02, 16, 100]}>
          <meshStandardMaterial
            color="#00f0ff"
            emissive="#00f0ff"
            emissiveIntensity={0.9}
            wireframe={true}
          />
        </Torus>
      </group>

      <group ref={ring2Ref}>
        <Torus args={[2.2, 0.015, 16, 100]}>
          <meshStandardMaterial
            color="#a855f7"
            emissive="#a855f7"
            emissiveIntensity={0.7}
            wireframe={true}
          />
        </Torus>
      </group>
    </group>
  );
}

// 3. Orbiting Holographic Tech Data Nodes
function OrbitingTechNodes() {
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.25;
      groupRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.4) * 0.15;
    }
  });

  const nodes = [
    { pos: [2.6, 0.9, 0], color: '#61dafb', type: 'icosahedron', label: 'REACT' },
    { pos: [-2.5, -0.8, 0.8], color: '#68a063', type: 'octahedron', label: 'NODE' },
    { pos: [0.5, 2.4, -1.2], color: '#47a248', type: 'dodecahedron', label: 'DATABASE' },
    { pos: [1.4, -2.2, 1.1], color: '#8b5cf6', type: 'tetrahedron', label: 'REST API' },
    { pos: [-1.9, 2.0, -0.6], color: '#2496ed', type: 'box', label: 'DOCKER' },
  ];

  return (
    <group ref={groupRef}>
      {nodes.map((node, i) => (
        <Float key={i} speed={2.5} rotationIntensity={1.5} floatIntensity={2}>
          <mesh position={node.pos}>
            {node.type === 'icosahedron' && <icosahedronGeometry args={[0.26, 0]} />}
            {node.type === 'octahedron' && <octahedronGeometry args={[0.28, 0]} />}
            {node.type === 'dodecahedron' && <dodecahedronGeometry args={[0.25, 0]} />}
            {node.type === 'tetrahedron' && <tetrahedronGeometry args={[0.28, 0]} />}
            {node.type === 'box' && <boxGeometry args={[0.32, 0.32, 0.32]} />}
            
            <meshStandardMaterial
              color={node.color}
              emissive={node.color}
              emissiveIntensity={0.8}
              roughness={0.1}
              metalness={0.9}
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
    <div className="relative w-full h-[450px] sm:h-[550px] lg:h-[650px] flex items-center justify-center">
      {/* Background Soft Dual Glow Orbs */}
      <div className="absolute w-80 h-80 rounded-full bg-cyan-500/25 blur-3xl animate-pulse-slow pointer-events-none" />
      <div className="absolute w-72 h-72 rounded-full bg-purple-600/25 blur-3xl animate-pulse-slow pointer-events-none delay-1000" />
      <div className="absolute w-64 h-64 rounded-full bg-blue-600/20 blur-3xl pointer-events-none" />

      {/* R3F 3D Canvas */}
      <Canvas
        camera={{ position: [0, 0, 6.2], fov: 48 }}
        gl={{ antialias: true, alpha: true }}
        className="w-full h-full"
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[10, 10, 8]} intensity={2} color="#00f0ff" />
        <pointLight position={[-10, -10, -5]} intensity={1.5} color="#8b5cf6" />
        <spotLight position={[0, 15, 0]} intensity={1} color="#3b82f6" angle={0.6} penumbra={1} />
        
        <ParticleMatrix count={1000} />
        
        <Float speed={1.8} rotationIntensity={0.4} floatIntensity={1.2}>
          <CyberReactorCore />
          <OrbitingTechNodes />
        </Float>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={true}
          autoRotateSpeed={0.9}
          maxPolarAngle={Math.PI / 1.5}
          minPolarAngle={Math.PI / 2.6}
        />
      </Canvas>
    </div>
  );
}

// Fallback Canvas if WebGL is unavailable or low-spec
function FallbackCanvas() {
  return (
    <div className="relative w-full h-[400px] sm:h-[500px] flex items-center justify-center">
      <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-cyan-500/40 bg-gradient-to-tr from-cyan-950/60 via-purple-950/40 to-slate-950 flex items-center justify-center p-8 shadow-[0_0_60px_rgba(0,240,255,0.3)] animate-float">
        <div className="w-full h-full rounded-full border-2 border-cyan-400/60 border-dashed animate-spin-slow flex items-center justify-center">
          <div className="w-3/4 h-3/4 rounded-full bg-cyan-500/20 backdrop-blur-md flex items-center justify-center border border-cyan-300 shadow-[0_0_35px_#00f0ff]">
            <span className="text-5xl font-mono text-cyan-300">⚛</span>
          </div>
        </div>
      </div>
    </div>
  );
}
