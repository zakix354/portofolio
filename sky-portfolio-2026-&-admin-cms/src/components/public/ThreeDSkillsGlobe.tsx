import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Cpu, RotateCcw, Globe2 } from 'lucide-react';
import { playUiSound } from '../../utils/audio.js';

interface SkillTag {
  name: string;
  category: string;
}

const TECH_NODES: SkillTag[] = [
  { name: 'React 19', category: 'Frontend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'TypeScript', category: 'Frontend' },
  { name: 'Go / Golang', category: 'Backend' },
  { name: 'Gemini 2.5', category: 'AI' },
  { name: 'Docker', category: 'DevOps' },
  { name: 'Kubernetes', category: 'DevOps' },
  { name: 'PostgreSQL', category: 'Database' },
  { name: 'GraphQL', category: 'Backend' },
  { name: 'Tailwind v4', category: 'Frontend' },
  { name: 'GCP Cloud', category: 'DevOps' },
  { name: 'Redis', category: 'Database' },
];

export const ThreeDSkillsGlobe: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [selectedNode, setSelectedNode] = useState<SkillTag>(TECH_NODES[0]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.z = 5.5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Group for nodes and wireframe sphere
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // Wireframe Sphere Mesh
    const sphereGeo = new THREE.SphereGeometry(2.0, 18, 18);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      wireframe: true,
      transparent: true,
      opacity: 0.15,
    });
    const sphereMesh = new THREE.Mesh(sphereGeo, sphereMat);
    globeGroup.add(sphereMesh);

    // Create 3D Nodes on Fibonacci Sphere
    const nodeGeo = new THREE.SphereGeometry(0.08, 12, 12);
    const nodeMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });

    const phi = Math.PI * (3 - Math.sqrt(5)); // Golden ratio angle

    TECH_NODES.forEach((tech, i) => {
      const y = 1 - (i / (TECH_NODES.length - 1)) * 2; // y goes from 1 to -1
      const radiusAtY = Math.sqrt(1 - y * y); // radius at y
      const theta = phi * i;

      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;

      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
      nodeMesh.position.set(x * 2.0, y * 2.0, z * 2.0);
      globeGroup.add(nodeMesh);
    });

    let reqId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      reqId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      globeGroup.rotation.y = elapsed * 0.25;
      globeGroup.rotation.x = Math.sin(elapsed * 0.2) * 0.2;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(reqId);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="p-5 rounded-3xl bg-[#030712] border border-cyan-500/30 shadow-2xl relative overflow-hidden font-mono text-xs">
      <div className="flex items-center justify-between border-b border-cyan-500/20 pb-3 mb-2">
        <div className="flex items-center gap-2 text-cyan-400 font-bold">
          <Globe2 className="w-4 h-4 text-cyan-400" />
          <span>3D Skills Orbit Network</span>
        </div>
        <span className="text-[10px] text-emerald-400 font-bold px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/30">
          ● Live 3D Matrix
        </span>
      </div>

      <div className="relative aspect-square max-w-[280px] mx-auto">
        <div ref={mountRef} className="w-full h-full" />
      </div>

      <div className="p-3 rounded-2xl bg-cyan-950/40 border border-cyan-500/30 space-y-1">
        <span className="text-[10px] text-cyan-400 uppercase font-bold block">
          Orbital Tech Nodes
        </span>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {TECH_NODES.map((node) => (
            <button
              key={node.name}
              type="button"
              onClick={() => {
                playUiSound('click');
                setSelectedNode(node);
              }}
              className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition-all cursor-pointer ${
                selectedNode.name === node.name
                  ? 'bg-cyan-400 text-black font-extrabold'
                  : 'bg-black/60 text-sky-200 border border-cyan-500/20 hover:text-cyan-300'
              }`}
            >
              {node.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
