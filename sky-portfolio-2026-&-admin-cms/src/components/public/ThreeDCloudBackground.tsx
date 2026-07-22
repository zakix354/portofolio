import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const ThreeDCloudBackground: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || 700;

    // 1. Scene setup
    const scene = new THREE.Scene();

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.set(0, 0, 18);

    // 3. Renderer setup
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    // 4. Lights
    const ambientLight = new THREE.AmbientLight(0xdbeafe, 1.2); // Soft light blue ambient
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0x38bdf8, 2.5); // Sky blue sun
    sunLight.position.set(10, 15, 10);
    scene.add(sunLight);

    const cyanLight = new THREE.PointLight(0x06b6d4, 3, 30);
    cyanLight.position.set(-10, -5, 5);
    scene.add(cyanLight);

    // 5. Build Cloud Puff Geometries
    const createCloudMesh = () => {
      const group = new THREE.Group();
      
      // Each cloud is made of 6-10 overlapping soft spheres
      const sphereGeo = new THREE.DodecahedronGeometry(1, 2);
      const cloudMat = new THREE.MeshPhongMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 0.15,
        flatShading: true,
        transparent: true,
        opacity: 0.35,
        shininess: 20,
      });

      const puffCount = 8 + Math.floor(Math.random() * 5);
      for (let i = 0; i < puffCount; i++) {
        const mesh = new THREE.Mesh(sphereGeo, cloudMat);
        const scale = 1.2 + Math.random() * 1.8;
        mesh.scale.set(scale, scale * (0.6 + Math.random() * 0.4), scale);
        
        mesh.position.set(
          (Math.random() - 0.5) * 3.5,
          (Math.random() - 0.5) * 1.5,
          (Math.random() - 0.5) * 2
        );
        mesh.rotation.set(
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI
        );
        group.add(mesh);
      }
      return group;
    };

    // Create a cluster of 7 3D clouds placed across background sky space
    const cloudClusters: {
      group: THREE.Group;
      baseX: number;
      baseY: number;
      baseZ: number;
      speedX: number;
      rotSpeed: number;
    }[] = [];

    const cloudPositions = [
      { x: -14, y: 6, z: -2, speed: 0.008 },
      { x: 12, y: 8, z: -4, speed: 0.006 },
      { x: -6, y: -4, z: 2, speed: 0.012 },
      { x: 14, y: -6, z: -1, speed: 0.009 },
      { x: 0, y: 10, z: -6, speed: 0.005 },
      { x: -18, y: -2, z: -5, speed: 0.007 },
      { x: 8, y: 2, z: 1, speed: 0.01 },
    ];

    cloudPositions.forEach((pos) => {
      const cloudGroup = createCloudMesh();
      cloudGroup.position.set(pos.x, pos.y, pos.z);
      scene.add(cloudGroup);

      cloudClusters.push({
        group: cloudGroup,
        baseX: pos.x,
        baseY: pos.y,
        baseZ: pos.z,
        speedX: pos.speed,
        rotSpeed: (Math.random() - 0.5) * 0.003,
      });
    });

    // Floating particles (sky sparkles/cloud dust)
    const particleCount = 200;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 40;
      particlePositions[i + 1] = (Math.random() - 0.5) * 25;
      particlePositions[i + 2] = (Math.random() - 0.5) * 20;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x7dd3fc,
      size: 0.12,
      transparent: true,
      opacity: 0.5,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Cursor Movement Tracking for Parallax
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;
      mouseX = (e.clientX / windowWidth) * 2 - 1;
      mouseY = -(e.clientY / windowHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animation Loop
    let reqId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      reqId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth camera parallax based on cursor movement
      targetX += (mouseX * 2.5 - targetX) * 0.04;
      targetY += (mouseY * 1.5 - targetY) * 0.04;

      camera.position.x = targetX;
      camera.position.y = targetY;
      camera.lookAt(0, 0, 0);

      // Animate 3D Clouds drifting across sky
      cloudClusters.forEach((item) => {
        item.group.position.x += item.speedX;
        item.group.rotation.y += item.rotSpeed;
        item.group.position.y = item.baseY + Math.sin(elapsedTime * 0.8 + item.baseX) * 0.4;

        // Wrap around screen bounds
        if (item.group.position.x > 24) {
          item.group.position.x = -24;
        }
      });

      // Gently rotate particle field
      particles.rotation.y = elapsedTime * 0.02;

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || 700;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(reqId);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 pointer-events-none overflow-hidden z-0 opacity-70 dark:opacity-50 transition-opacity duration-700"
    />
  );
};
