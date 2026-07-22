import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface Analytics3DIconProps {
  className?: string;
  size?: number;
  label?: string;
}

function AnalyticsBars({ hovered }: { hovered: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const bar1Ref = useRef<THREE.Mesh>(null);
  const bar2Ref = useRef<THREE.Mesh>(null);
  const bar3Ref = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const orbRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // Smooth Y and X rotation lerp
    const targetRotY = hovered ? state.clock.getElapsedTime() * 1.8 : state.clock.getElapsedTime() * 0.6;
    const targetRotX = hovered ? Math.sin(state.clock.getElapsedTime() * 2) * 0.25 : 0.1;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.08);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.08);

    // Scale lerp on hover
    const targetScale = hovered ? 1.22 : 1.0;
    groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);

    // Dynamic bar height animation
    const time = state.clock.getElapsedTime();
    if (bar1Ref.current && bar2Ref.current && bar3Ref.current) {
      const h1 = 0.8 + Math.sin(time * 2.2) * (hovered ? 0.35 : 0.12);
      const h2 = 1.3 + Math.sin(time * 2.8 + 1) * (hovered ? 0.45 : 0.18);
      const h3 = 1.9 + Math.sin(time * 3.4 + 2) * (hovered ? 0.55 : 0.22);

      bar1Ref.current.scale.y = THREE.MathUtils.lerp(bar1Ref.current.scale.y, h1, 0.1);
      bar2Ref.current.scale.y = THREE.MathUtils.lerp(bar2Ref.current.scale.y, h2, 0.1);
      bar3Ref.current.scale.y = THREE.MathUtils.lerp(bar3Ref.current.scale.y, h3, 0.1);
    }

    // Outer Yellow Ring spinning
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * (hovered ? 2.5 : 0.8);
    }

    // Orb floating on top
    if (orbRef.current) {
      orbRef.current.position.y = 1.2 + Math.sin(time * 3) * (hovered ? 0.25 : 0.1);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Base Platform - Black & Dark Gold Metal */}
      <mesh position={[0, -1.1, 0]}>
        <cylinderGeometry args={[1.5, 1.7, 0.2, 32]} />
        <meshStandardMaterial color="#09090b" roughness={0.15} metalness={0.9} />
      </mesh>

      {/* Black & Yellow Ring Accent */}
      <mesh ref={ringRef} position={[0, -1.0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.45, 0.06, 16, 32]} />
        <meshStandardMaterial
          color="#facc15"
          emissive="#eab308"
          emissiveIntensity={hovered ? 1.8 : 0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Bar 1 (Black Shaft + Yellow Top) */}
      <mesh ref={bar1Ref} position={[-0.8, -0.9, 0]}>
        <boxGeometry args={[0.42, 1, 0.42]} />
        <meshStandardMaterial color="#18181b" roughness={0.2} metalness={0.8} />
        <mesh position={[0, 0.51, 0]}>
          <boxGeometry args={[0.43, 0.06, 0.43]} />
          <meshStandardMaterial color="#facc15" emissive="#eab308" emissiveIntensity={hovered ? 2.2 : 1.2} />
        </mesh>
      </mesh>

      {/* Bar 2 */}
      <mesh ref={bar2Ref} position={[0, -0.9, 0]}>
        <boxGeometry args={[0.42, 1, 0.42]} />
        <meshStandardMaterial color="#27272a" roughness={0.2} metalness={0.8} />
        <mesh position={[0, 0.51, 0]}>
          <boxGeometry args={[0.43, 0.06, 0.43]} />
          <meshStandardMaterial color="#fde047" emissive="#facc15" emissiveIntensity={hovered ? 2.6 : 1.4} />
        </mesh>
      </mesh>

      {/* Bar 3 */}
      <mesh ref={bar3Ref} position={[0.8, -0.9, 0]}>
        <boxGeometry args={[0.42, 1, 0.42]} />
        <meshStandardMaterial color="#09090b" roughness={0.1} metalness={0.95} />
        <mesh position={[0, 0.51, 0]}>
          <boxGeometry args={[0.43, 0.06, 0.43]} />
          <meshStandardMaterial color="#facc15" emissive="#eab308" emissiveIntensity={hovered ? 3.0 : 1.8} />
        </mesh>
      </mesh>

      {/* Floating Yellow Growth Gem / Trend Sphere */}
      <mesh ref={orbRef} position={[0.8, 1.2, 0]}>
        <icosahedronGeometry args={[0.22, 1]} />
        <meshStandardMaterial color="#facc15" emissive="#fef08a" emissiveIntensity={hovered ? 3.0 : 1.5} />
      </mesh>
    </group>
  );
}

export const Analytics3DIcon: React.FC<Analytics3DIconProps> = ({
  className = '',
  size = 110,
  label,
}) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`relative inline-flex flex-col items-center justify-center cursor-pointer group select-none ${className}`}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <div
        className="relative rounded-2xl bg-[#09090b] border border-amber-500/30 p-1 shadow-[0_0_25px_rgba(250,204,21,0.15)] group-hover:border-yellow-400 group-hover:shadow-[0_0_35px_rgba(250,204,21,0.35)] transition-all duration-300"
        style={{ width: size, height: size }}
      >
        <Canvas
          camera={{ position: [0, 0.8, 4.2], fov: 45 }}
          gl={{ alpha: true, antialias: true }}
        >
          <ambientLight intensity={0.9} />
          <directionalLight position={[5, 10, 5]} intensity={1.8} color="#ffffff" />
          <pointLight position={[-5, -5, -5]} color="#facc15" intensity={2.5} />
          <AnalyticsBars hovered={hovered} />
        </Canvas>
      </div>
      {label && (
        <span className="mt-1.5 text-[11px] font-mono font-bold text-yellow-400 group-hover:text-yellow-300 transition-colors">
          {label}
        </span>
      )}
    </div>
  );
};
