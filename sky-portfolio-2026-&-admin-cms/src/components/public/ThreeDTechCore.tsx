import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Sparkles, RotateCw, Layers, Eye } from 'lucide-react';
import { playUiSound } from '../../utils/audio.js';

type ModelShape = 'icosahedron' | 'torusKnot' | 'cubeCluster' | 'cyberSphere';

export const ThreeDTechCore: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeShape, setActiveShape] = useState<ModelShape>('icosahedron');
  const [isRotating, setIsRotating] = useState(true);
  const [wireframeMode, setWireframeMode] = useState(true);
  const sceneRef = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    mesh: THREE.Mesh | THREE.Group;
    particles: THREE.Points;
    animationId: number;
  } | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 380;

    // 1. Scene setup
    const scene = new THREE.Scene();

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 6.5;

    // 3. Renderer setup
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 4. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x38bdf8, 3, 50); // Sky Blue
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x06b6d4, 3, 50); // Cyan
    pointLight2.position.set(-5, -5, -2);
    scene.add(pointLight2);

    const pointLight3 = new THREE.PointLight(0x3b82f6, 2, 50); // Azure
    pointLight3.position.set(0, 5, -5);
    scene.add(pointLight3);

    // 5. Create Shape Geometry
    const buildGeometry = (shape: ModelShape): THREE.BufferGeometry => {
      switch (shape) {
        case 'torusKnot':
          return new THREE.TorusKnotGeometry(1.2, 0.35, 120, 16);
        case 'cubeCluster':
          return new THREE.BoxGeometry(1.8, 1.8, 1.8);
        case 'cyberSphere':
          return new THREE.SphereGeometry(1.6, 24, 24);
        case 'icosahedron':
        default:
          return new THREE.IcosahedronGeometry(1.7, 1);
      }
    };

    const geometry = buildGeometry(activeShape);
    const material = new THREE.MeshPhongMaterial({
      color: 0x06b6d4,
      emissive: 0x0284c7,
      emissiveIntensity: 0.3,
      wireframe: wireframeMode,
      transparent: true,
      opacity: 0.85,
      shininess: 90,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Inner Glowing Core
    const innerGeo = new THREE.OctahedronGeometry(0.8, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: false,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    mesh.add(innerMesh);

    // 6. Floating Star/Data Particles Field
    const particlesCount = 350;
    const positions = new Float32Array(particlesCount * 3);
    const colors = new Float32Array(particlesCount * 3);

    const colorSky = new THREE.Color(0x38bdf8);
    const colorCyan = new THREE.Color(0x06b6d4);

    for (let i = 0; i < particlesCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12;

      const mixedColor = colorSky.clone().lerp(colorCyan, Math.random());
      colors[i * 3] = mixedColor.r;
      colors[i * 3 + 1] = mixedColor.g;
      colors[i * 3 + 2] = mixedColor.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
    });

    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    // Mouse tilt interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      mouseX = (x / rect.width) * 2;
      mouseY = -(y / rect.height) * 2;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // 7. Animation Loop
    let reqId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      reqId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      if (isRotating) {
        mesh.rotation.y = elapsedTime * 0.35;
        mesh.rotation.x = elapsedTime * 0.2;
      }

      mesh.rotation.x += targetY * 0.02;
      mesh.rotation.y += targetX * 0.02;

      innerMesh.rotation.y = -elapsedTime * 0.8;
      particles.rotation.y = elapsedTime * 0.08;

      renderer.render(scene, camera);
    };

    animate();

    sceneRef.current = {
      scene,
      camera,
      renderer,
      mesh,
      particles,
      animationId: reqId,
    };

    // Resize Handler
    const handleResize = () => {
      if (!container || !sceneRef.current) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      sceneRef.current.camera.aspect = w / h;
      sceneRef.current.camera.updateProjectionMatrix();
      sceneRef.current.renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (sceneRef.current) {
        cancelAnimationFrame(sceneRef.current.animationId);
        sceneRef.current.renderer.dispose();
        if (container.contains(sceneRef.current.renderer.domElement)) {
          container.removeChild(sceneRef.current.renderer.domElement);
        }
      }
    };
  }, [activeShape, wireframeMode, isRotating]);

  const shapes: { id: ModelShape; label: string }[] = [
    { id: 'icosahedron', label: 'Icosahedron' },
    { id: 'torusKnot', label: 'Torus Knot' },
    { id: 'cyberSphere', label: 'Cyber Sphere' },
    { id: 'cubeCluster', label: 'Quantum Cube' },
  ];

  return (
    <div className="relative w-full max-w-md mx-auto aspect-square rounded-3xl bg-[#030712]/90 border border-cyan-500/30 p-4 shadow-[0_0_50px_rgba(14,165,233,0.15)] flex flex-col justify-between overflow-hidden group">
      {/* Top Header Badge */}
      <div className="flex items-center justify-between z-10 font-mono text-xs">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-400 font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Interactive 3D WebGL Canvas</span>
        </div>

        <button
          type="button"
          onClick={() => {
            playUiSound('click');
            setWireframeMode(!wireframeMode);
          }}
          className="p-1.5 rounded-xl bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 hover:text-white transition-colors cursor-pointer"
          title="Toggle Wireframe / Solid"
        >
          <Layers className="w-4 h-4" />
        </button>
      </div>

      {/* 3D Canvas Mount */}
      <div ref={mountRef} className="w-full h-full min-h-[260px] cursor-grab active:cursor-grabbing my-auto" />

      {/* Bottom Controls Bar */}
      <div className="z-10 pt-2 border-t border-cyan-500/20 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono">
        <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none">
          {shapes.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                playUiSound('click');
                setActiveShape(s.id);
              }}
              className={`px-2 py-1 rounded-lg border transition-all cursor-pointer whitespace-nowrap ${
                activeShape === s.id
                  ? 'bg-cyan-500 text-black font-extrabold border-cyan-400 shadow-md shadow-cyan-500/30'
                  : 'bg-black/60 text-slate-400 border-cyan-500/20 hover:text-cyan-300'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            playUiSound('click');
            setIsRotating(!isRotating);
          }}
          className="px-2 py-1 rounded-lg bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/20 flex items-center gap-1 font-bold cursor-pointer"
        >
          <RotateCw className={`w-3 h-3 ${isRotating ? 'animate-spin' : ''}`} />
          <span>{isRotating ? 'Auto Rotate' : 'Paused'}</span>
        </button>
      </div>
    </div>
  );
};
