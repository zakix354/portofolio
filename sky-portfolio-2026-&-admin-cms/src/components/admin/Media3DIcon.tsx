import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface Media3DIconProps {
  className?: string;
  size?: number;
  label?: string;
}

function CameraMediaMesh({ hovered }: { hovered: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const lensRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const tile1Ref = useRef<THREE.Mesh>(null);
  const tile2Ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // Smooth Y and X rotation lerp
    const targetRotY = hovered ? state.clock.getElapsedTime() * 2.0 : state.clock.getElapsedTime() * 0.7;
    const targetRotX = hovered ? Math.sin(state.clock.getElapsedTime() * 2.5) * 0.3 : 0.15;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.08);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.08);

    // Scale lerp on hover
    const targetScale = hovered ? 1.25 : 1.0;
    groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);

    // Lens zoom in/out on hover
    if (lensRef.current) {
      const targetZ = hovered ? 0.6 : 0.45;
      lensRef.current.position.z = THREE.MathUtils.lerp(lensRef.current.position.z, targetZ, 0.1);
    }

    // Outer Yellow Ring spinning
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * (hovered ? 3.5 : 1.2);
    }

    // Floating 3D Media Picture Frames
    const time = state.clock.getElapsedTime();
    if (tile1Ref.current && tile2Ref.current) {
      tile1Ref.current.position.x = -1.0 + Math.cos(time * 2) * (hovered ? 0.3 : 0.1);
      tile1Ref.current.position.y = 0.8 + Math.sin(time * 2) * (hovered ? 0.3 : 0.1);
      tile1Ref.current.rotation.z = Math.sin(time * 1.5) * 0.2;

      tile2Ref.current.position.x = 1.0 + Math.sin(time * 2) * (hovered ? 0.3 : 0.1);
      tile2Ref.current.position.y = -0.7 + Math.cos(time * 2) * (hovered ? 0.3 : 0.1);
      tile2Ref.current.rotation.z = -Math.cos(time * 1.5) * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Camera Body - Black Metallic Box */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.8, 1.2, 0.7]} />
        <meshStandardMaterial color="#09090b" roughness={0.1} metalness={0.9} />
      </mesh>

      {/* Camera Top Dial / Flash Unit */}
      <mesh position={[-0.5, 0.7, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.2, 16]} />
        <meshStandardMaterial color="#18181b" roughness={0.2} metalness={0.8} />
      </mesh>

      {/* Flash Gem - Yellow */}
      <mesh position={[0.5, 0.65, 0.2]}>
        <boxGeometry args={[0.3, 0.15, 0.1]} />
        <meshStandardMaterial
          color="#facc15"
          emissive="#fef08a"
          emissiveIntensity={hovered ? 3.0 : 1.5}
        />
      </mesh>

      {/* Main Outer Lens Barrel - Black Metal */}
      <mesh position={[0, 0, 0.4]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.55, 0.6, 0.3, 32]} />
        <meshStandardMaterial color="#18181b" roughness={0.2} metalness={0.9} />
      </mesh>

      {/* Lens Yellow Ring */}
      <mesh ref={ringRef} position={[0, 0, 0.56]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.5, 0.05, 16, 32]} />
        <meshStandardMaterial
          color="#facc15"
          emissive="#eab308"
          emissiveIntensity={hovered ? 2.5 : 1.2}
        />
      </mesh>

      {/* Inner Lens Glass - Glowing Yellow Glass */}
      <mesh ref={lensRef} position={[0, 0, 0.45]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.42, 0.42, 0.1, 32]} />
        <meshStandardMaterial
          color="#facc15"
          emissive="#eab308"
          emissiveIntensity={hovered ? 3.0 : 1.5}
          roughness={0.05}
        />
      </mesh>

      {/* Floating Media Card 1 (Yellow Border) */}
      <mesh ref={tile1Ref} position={[-1.0, 0.8, -0.2]}>
        <boxGeometry args={[0.7, 0.5, 0.05]} />
        <meshStandardMaterial color="#09090b" roughness={0.2} metalness={0.8} />
        <mesh position={[0, 0, 0.03]}>
          <boxGeometry args={[0.62, 0.42, 0.01]} />
          <meshStandardMaterial color="#facc15" emissive="#eab308" emissiveIntensity={hovered ? 2.0 : 0.8} />
        </mesh>
      </mesh>

      {/* Floating Media Card 2 */}
      <mesh ref={tile2Ref} position={[1.0, -0.7, 0.2]}>
        <boxGeometry args={[0.6, 0.6, 0.05]} />
        <meshStandardMaterial color="#18181b" roughness={0.2} metalness={0.8} />
        <mesh position={[0, 0, 0.03]}>
          <boxGeometry args={[0.52, 0.52, 0.01]} />
          <meshStandardMaterial color="#fde047" emissive="#facc15" emissiveIntensity={hovered ? 2.5 : 1.0} />
        </mesh>
      </mesh>
    </group>
  );
}

export const Media3DIcon: React.FC<Media3DIconProps> = ({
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
          camera={{ position: [0, 0, 4.2], fov: 45 }}
          gl={{ alpha: true, antialias: true }}
        >
          <ambientLight intensity={0.9} />
          <directionalLight position={[5, 10, 5]} intensity={1.8} color="#ffffff" />
          <pointLight position={[-5, -5, -5]} color="#facc15" intensity={2.5} />
          <CameraMediaMesh hovered={hovered} />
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
