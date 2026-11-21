'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Play, Pause, RotateCcw, Eye, Sparkles, Camera, Layers } from 'lucide-react';

interface CinematicCoffee3DProps {
  sceneIndex: number; // 0 to 5
}

export default function CinematicCoffee3D({ sceneIndex }: CinematicCoffee3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState<number>(1);
  const [fps, setFps] = useState(60);

  // References to keep animation loop clean across re-renders
  const animFrameRef = useRef<number | null>(null);
  const isPlayingRef = useRef(isPlaying);
  const speedRef = useRef(speed);
  const sceneIndexRef = useRef(sceneIndex);

  isPlayingRef.current = isPlaying;
  speedRef.current = speed;
  sceneIndexRef.current = sceneIndex;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Viewport dimensions
    let width = container.clientWidth || 600;
    let height = container.clientHeight || 450;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x190b09); // Deep dark espresso
    scene.fog = new THREE.FogExp2(0x190b09, 0.05);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 1.5, 5.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;

    // Clear previous children
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    container.appendChild(renderer.domElement);

    // 2. Lighting Rig (Warm Chiaroscuro Studio Setup)
    const ambientLight = new THREE.AmbientLight(0x491c12, 1.8);
    scene.add(ambientLight);

    // Golden Key Spotlight
    const keySpot = new THREE.SpotLight(0xcc975e, 5.0, 20, Math.PI / 4, 0.4, 1.5);
    keySpot.position.set(4, 6, 5);
    keySpot.castShadow = true;
    keySpot.shadow.mapSize.width = 1024;
    keySpot.shadow.mapSize.height = 1024;
    scene.add(keySpot);

    // Warm Crema Rim Light
    const rimLight = new THREE.DirectionalLight(0xdfbb87, 3.2);
    rimLight.position.set(-4, 3, -3);
    scene.add(rimLight);

    // Deep Amber Under-Glow
    const underGlow = new THREE.PointLight(0xb16e3b, 2.5, 10);
    underGlow.position.set(0, -2, 2);
    scene.add(underGlow);

    // 3. Helper: Procedural 3D Coffee Bean Geometry
    const createCoffeeBeanGeometry = () => {
      const geo = new THREE.SphereGeometry(0.35, 32, 24);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        let x = pos.getX(i);
        let y = pos.getY(i);
        let z = pos.getZ(i);

        // Ellipsoidal deformation
        x *= 0.75;
        y *= 1.35;
        z *= 0.55;

        // Create the cleft / longitudinal furrow on the ventral side
        if (z > 0) {
          const distFromCenter = Math.abs(x);
          if (distFromCenter < 0.12) {
            z *= 0.25; // deep crease
          } else {
            // Rounded bean lobes
            z *= 1.05;
          }
        }
        pos.setXYZ(i, x, y, z);
      }
      geo.computeVertexNormals();
      return geo;
    };

    const beanGeometry = createCoffeeBeanGeometry();
    const beanMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x3a1710, // Dark roasted espresso
      roughness: 0.32, // Oily roasted sheen
      metalness: 0.12,
      clearcoat: 0.45, // Surface oil reflection
      clearcoatRoughness: 0.25,
      reflectivity: 0.6,
    });

    // 4. SCENE-SPECIFIC OBJECTS
    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    // --- STAGE 0: The Beans (Falling & Floating in 3D) ---
    const beansList: { mesh: THREE.Mesh; rotSpeed: THREE.Vector3; fallSpeed: number }[] = [];
    if (sceneIndexRef.current === 0) {
      camera.position.set(0, 0, 5.2);
      const beanCount = 38;
      for (let i = 0; i < beanCount; i++) {
        const mesh = new THREE.Mesh(beanGeometry, beanMaterial);
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        mesh.position.set(
          (Math.random() - 0.5) * 5.5,
          (Math.random() - 0.5) * 6,
          (Math.random() - 0.5) * 3
        );
        mesh.rotation.set(
          Math.random() * Math.PI * 2,
          Math.random() * Math.PI * 2,
          Math.random() * Math.PI * 2
        );
        const s = 0.8 + Math.random() * 0.6;
        mesh.scale.set(s, s, s);

        stageGroup.add(mesh);
        beansList.push({
          mesh,
          rotSpeed: new THREE.Vector3(
            (Math.random() - 0.5) * 0.04,
            (Math.random() - 0.5) * 0.04,
            (Math.random() - 0.5) * 0.04
          ),
          fallSpeed: 0.012 + Math.random() * 0.018,
        });
      }
    }

    // --- STAGE 1: The Grinding (3D Titanium Burrs & Shattering Grounds) ---
    let outerBurrMesh: THREE.Mesh | null = null;
    let innerBurrGroup: THREE.Group | null = null;
    let groundParticles: THREE.Points | null = null;
    let particlePositions: Float32Array;
    let particleVelocities: Float32Array;

    if (sceneIndexRef.current === 1) {
      camera.position.set(0, 1.2, 4.8);

      // Outer stationary metallic burr cylinder
      const outerBurrGeo = new THREE.CylinderGeometry(1.6, 1.4, 1.2, 32, 1, true);
      const burrMat = new THREE.MeshStandardMaterial({
        color: 0x662c18,
        metalness: 0.85,
        roughness: 0.28,
        wireframe: false,
      });
      outerBurrMesh = new THREE.Mesh(outerBurrGeo, burrMat);
      outerBurrMesh.position.y = 0.8;
      stageGroup.add(outerBurrMesh);

      // Inner Rotating Conical Burr with Titanium Teeth
      innerBurrGroup = new THREE.Group();
      innerBurrGroup.position.y = 0.7;

      const coneCoreGeo = new THREE.ConeGeometry(1.0, 1.4, 24);
      const coneMat = new THREE.MeshStandardMaterial({
        color: 0xcc975e, // Titanium nitride coating (golden)
        metalness: 0.9,
        roughness: 0.22,
      });
      const coneCore = new THREE.Mesh(coneCoreGeo, coneMat);
      coneCore.rotation.x = Math.PI; // Inverted cone
      innerBurrGroup.add(coneCore);

      // 16 Spiral Cutting Blades
      for (let b = 0; b < 16; b++) {
        const angle = (b / 16) * Math.PI * 2;
        const bladeGeo = new THREE.BoxGeometry(0.12, 1.3, 0.4);
        const bladeMesh = new THREE.Mesh(bladeGeo, coneMat);
        bladeMesh.position.set(Math.cos(angle) * 0.75, 0, Math.sin(angle) * 0.75);
        bladeMesh.rotation.y = angle + 0.35;
        bladeMesh.rotation.z = 0.2;
        innerBurrGroup.add(bladeMesh);
      }
      stageGroup.add(innerBurrGroup);

      // Falling Whole Beans into Grinder
      for (let i = 0; i < 10; i++) {
        const mesh = new THREE.Mesh(beanGeometry, beanMaterial);
        mesh.position.set((Math.random() - 0.5) * 1.0, 1.8 + i * 0.35, (Math.random() - 0.5) * 1.0);
        stageGroup.add(mesh);
        beansList.push({
          mesh,
          rotSpeed: new THREE.Vector3(0.02, 0.04, 0.01),
          fallSpeed: 0.015,
        });
      }

      // 3D Exploding Ground Coffee Particles (6,000 volumetric grains)
      const particleCount = 6000;
      const partGeo = new THREE.BufferGeometry();
      particlePositions = new Float32Array(particleCount * 3);
      particleVelocities = new Float32Array(particleCount * 3);

      for (let p = 0; p < particleCount; p++) {
        const pAngle = Math.random() * Math.PI * 2;
        const pRadius = 0.2 + Math.random() * 0.8;
        particlePositions[p * 3] = Math.cos(pAngle) * pRadius;
        particlePositions[p * 3 + 1] = 0.2 - Math.random() * 2.2;
        particlePositions[p * 3 + 2] = Math.sin(pAngle) * pRadius;

        particleVelocities[p * 3] = (Math.random() - 0.5) * 0.03;
        particleVelocities[p * 3 + 1] = -0.04 - Math.random() * 0.05;
        particleVelocities[p * 3 + 2] = (Math.random() - 0.5) * 0.03;
      }

      partGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
      const partMat = new THREE.PointsMaterial({
        color: 0x914b25,
        size: 0.035,
        transparent: true,
        opacity: 0.85,
      });
      groundParticles = new THREE.Points(partGeo, partMat);
      stageGroup.add(groundParticles);
    }

    // --- STAGE 2: The Extraction (Portafilter, Hydrostatic Stream & Crema Rising) ---
    let portafilterGroup: THREE.Group | null = null;
    let streamMesh: THREE.Mesh | null = null;
    let cremaSurfaceMesh: THREE.Mesh | null = null;

    if (sceneIndexRef.current === 2) {
      camera.position.set(0, 0.4, 4.4);

      portafilterGroup = new THREE.Group();
      portafilterGroup.position.set(0, 1.8, 0);

      // Portafilter Ring Body
      const bodyGeo = new THREE.CylinderGeometry(1.1, 1.05, 0.6, 32);
      const steelMat = new THREE.MeshStandardMaterial({
        color: 0x8c6d58,
        metalness: 0.92,
        roughness: 0.18,
      });
      const bodyMesh = new THREE.Mesh(bodyGeo, steelMat);
      portafilterGroup.add(bodyMesh);

      // Wooden Handle
      const handleGeo = new THREE.CylinderGeometry(0.18, 0.14, 2.0, 16);
      const woodMat = new THREE.MeshStandardMaterial({
        color: 0x250f0c,
        roughness: 0.6,
      });
      const handleMesh = new THREE.Mesh(handleGeo, woodMat);
      handleMesh.rotation.z = Math.PI / 2;
      handleMesh.position.set(1.9, 0, 0);
      portafilterGroup.add(handleMesh);

      // Bottomless Basket Screen (Golden mesh)
      const screenGeo = new THREE.CircleGeometry(0.9, 32);
      const screenMat = new THREE.MeshStandardMaterial({
        color: 0xdfbb87,
        metalness: 0.8,
        roughness: 0.3,
        side: THREE.DoubleSide,
      });
      const screenMesh = new THREE.Mesh(screenGeo, screenMat);
      screenMesh.rotation.x = Math.PI / 2;
      screenMesh.position.y = -0.3;
      portafilterGroup.add(screenMesh);
      stageGroup.add(portafilterGroup);

      // Viscous Flowing Stream of Espresso
      const streamGeo = new THREE.CylinderGeometry(0.04, 0.08, 2.2, 16);
      const streamMat = new THREE.MeshPhysicalMaterial({
        color: 0x491c12, // Deep mahogany
        roughness: 0.1,
        transmission: 0.25,
        clearcoat: 1.0,
        emissive: 0x250f0c,
        emissiveIntensity: 0.2,
      });
      streamMesh = new THREE.Mesh(streamGeo, streamMat);
      streamMesh.position.set(0, 0.4, 0);
      stageGroup.add(streamMesh);

      // Glass Cup Base below
      const cupGeo = new THREE.CylinderGeometry(0.95, 0.75, 1.4, 32, 1, true);
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        transmission: 0.9,
        opacity: 0.35,
        transparent: true,
        roughness: 0.05,
        ior: 1.5,
      });
      const cupMesh = new THREE.Mesh(cupGeo, glassMat);
      cupMesh.position.set(0, -1.2, 0);
      stageGroup.add(cupMesh);

      // Rising Crema Surface Disk
      const cremaGeo = new THREE.CylinderGeometry(0.85, 0.82, 0.35, 32);
      const cremaMat = new THREE.MeshStandardMaterial({
        color: 0xdfbb87, // Golden crema
        roughness: 0.45,
        metalness: 0.05,
      });
      cremaSurfaceMesh = new THREE.Mesh(cremaGeo, cremaMat);
      cremaSurfaceMesh.position.set(0, -1.1, 0);
      stageGroup.add(cremaSurfaceMesh);
    }

    // --- STAGE 3: The Milk (Steamed Milk Stream, Liquid Vortex & Crema Melding) ---
    let milkStreamMesh: THREE.Mesh | null = null;
    let liquidPoolMesh: THREE.Mesh | null = null;

    if (sceneIndexRef.current === 3) {
      camera.position.set(0, 1.4, 4.0);

      // Ceramic Cup
      const cupGeo = new THREE.CylinderGeometry(1.3, 0.9, 1.2, 32);
      const ceramicMat = new THREE.MeshStandardMaterial({
        color: 0x2e120d, // Dark ceramic
        roughness: 0.4,
        metalness: 0.1,
      });
      const cupMesh = new THREE.Mesh(cupGeo, ceramicMat);
      cupMesh.position.set(0, -0.6, 0);
      stageGroup.add(cupMesh);

      // Milk Pour Stream from elevation
      const streamGeo = new THREE.CylinderGeometry(0.045, 0.09, 2.0, 16);
      const milkMat = new THREE.MeshStandardMaterial({
        color: 0xeeddb7, // Milk foam
        roughness: 0.25,
      });
      milkStreamMesh = new THREE.Mesh(streamGeo, milkMat);
      milkStreamMesh.position.set(-0.2, 0.7, 0);
      milkStreamMesh.rotation.z = -0.15;
      stageGroup.add(milkStreamMesh);

      // Swirling Liquid Surface
      const poolGeo = new THREE.CircleGeometry(1.2, 32);
      const poolMat = new THREE.MeshStandardMaterial({
        color: 0xb16e3b, // Swirling espresso/crema
        roughness: 0.3,
      });
      liquidPoolMesh = new THREE.Mesh(poolGeo, poolMat);
      liquidPoolMesh.rotation.x = -Math.PI / 2;
      liquidPoolMesh.position.set(0, -0.01, 0);
      stageGroup.add(liquidPoolMesh);
    }

    // --- STAGE 4: Latte Art (3D Cup with Blooming Milk Patterns) ---
    let artGroup: THREE.Group | null = null;
    if (sceneIndexRef.current === 4) {
      camera.position.set(0, 2.4, 3.2);
      camera.lookAt(0, 0, 0);

      artGroup = new THREE.Group();

      // Broad-lipped wide ceramic cup
      const cupGeo = new THREE.CylinderGeometry(1.5, 0.8, 1.1, 40);
      const ceramicMat = new THREE.MeshStandardMaterial({
        color: 0x250f0c,
        roughness: 0.35,
      });
      const cup = new THREE.Mesh(cupGeo, ceramicMat);
      cup.position.y = -0.55;
      artGroup.add(cup);

      // Crema base surface
      const cremaDiskGeo = new THREE.CircleGeometry(1.42, 40);
      const cremaDiskMat = new THREE.MeshStandardMaterial({
        color: 0x662c18,
        roughness: 0.3,
      });
      const cremaDisk = new THREE.Mesh(cremaDiskGeo, cremaDiskMat);
      cremaDisk.rotation.x = -Math.PI / 2;
      artGroup.add(cremaDisk);

      // Stacked Alabaster Foam Petals (Tulip / Rosetta 3D relief)
      const foamMat = new THREE.MeshStandardMaterial({
        color: 0xeeddb7,
        roughness: 0.3,
      });

      for (let t = 0; t < 5; t++) {
        const tierGeo = new THREE.TorusGeometry(0.25 + t * 0.18, 0.04, 16, 32, Math.PI * 1.3);
        const tierMesh = new THREE.Mesh(tierGeo, foamMat);
        tierMesh.rotation.x = Math.PI / 2;
        tierMesh.rotation.z = Math.PI * 0.85;
        tierMesh.position.set(0, 0.02, -0.4 + t * 0.22);
        artGroup.add(tierMesh);
      }

      // Central stem stroke
      const stemGeo = new THREE.BoxGeometry(0.06, 0.02, 1.6);
      const stemMesh = new THREE.Mesh(stemGeo, foamMat);
      stemMesh.position.set(0, 0.02, 0);
      artGroup.add(stemMesh);

      stageGroup.add(artGroup);
    }

    // --- STAGE 5: The Perfect Cup (Finished Masterpiece with Atmospheric Volumetric Steam) ---
    let cupGroup: THREE.Group | null = null;
    let steamCloud: THREE.Points | null = null;
    let steamPositions: Float32Array;

    if (sceneIndexRef.current === 5) {
      camera.position.set(0, 1.2, 3.8);

      cupGroup = new THREE.Group();

      // Handcrafted porcelain cup & saucer
      const saucerGeo = new THREE.CylinderGeometry(1.8, 1.4, 0.15, 36);
      const saucerMat = new THREE.MeshStandardMaterial({
        color: 0x33150d,
        roughness: 0.35,
        metalness: 0.1,
      });
      const saucer = new THREE.Mesh(saucerGeo, saucerMat);
      saucer.position.y = -0.9;
      cupGroup.add(saucer);

      const cupGeo = new THREE.CylinderGeometry(1.2, 0.8, 1.2, 36);
      const cupMat = new THREE.MeshStandardMaterial({
        color: 0x250f0c,
        roughness: 0.3,
        metalness: 0.15,
      });
      const cup = new THREE.Mesh(cupGeo, cupMat);
      cup.position.y = -0.3;
      cupGroup.add(cup);

      // Velvety Tiger Crema top
      const cremaGeo = new THREE.CircleGeometry(1.15, 36);
      const cremaMat = new THREE.MeshStandardMaterial({
        color: 0xdfbb87,
        roughness: 0.4,
      });
      const crema = new THREE.Mesh(cremaGeo, cremaMat);
      crema.rotation.x = -Math.PI / 2;
      crema.position.y = 0.3;
      cupGroup.add(crema);

      // Gold rim line on cup
      const rimGeo = new THREE.TorusGeometry(1.2, 0.02, 16, 40);
      const rimMat = new THREE.MeshStandardMaterial({
        color: 0xcc975e,
        metalness: 0.9,
        roughness: 0.2,
      });
      const rim = new THREE.Mesh(rimGeo, rimMat);
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 0.3;
      cupGroup.add(rim);

      stageGroup.add(cupGroup);

      // Volumetric Rising Steam Particles
      const steamCount = 600;
      const steamGeo = new THREE.BufferGeometry();
      steamPositions = new Float32Array(steamCount * 3);

      for (let s = 0; s < steamCount; s++) {
        steamPositions[s * 3] = (Math.random() - 0.5) * 0.8;
        steamPositions[s * 3 + 1] = 0.4 + Math.random() * 2.2;
        steamPositions[s * 3 + 2] = (Math.random() - 0.5) * 0.8;
      }

      steamGeo.setAttribute('position', new THREE.BufferAttribute(steamPositions, 3));
      const steamMat = new THREE.PointsMaterial({
        color: 0xeeddb7,
        size: 0.08,
        transparent: true,
        opacity: 0.28,
        blending: THREE.AdditiveBlending,
      });
      steamCloud = new THREE.Points(steamGeo, steamMat);
      stageGroup.add(steamCloud);
    }

    // 5. Interactive Mouse Orbit Controls
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;
    let targetRotY = 0;
    let targetRotX = 0;

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - prevMouseX;
      const deltaY = e.clientY - prevMouseY;
      targetRotY += deltaX * 0.008;
      targetRotX += deltaY * 0.008;
      targetRotX = Math.max(-0.6, Math.min(0.6, targetRotX));
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    container.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    // Touch Support for mobile / tablets
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDragging = true;
        prevMouseX = e.touches[0].clientX;
        prevMouseY = e.touches[0].clientY;
      }
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!isDragging || e.touches.length !== 1) return;
      const deltaX = e.touches[0].clientX - prevMouseX;
      const deltaY = e.touches[0].clientY - prevMouseY;
      targetRotY += deltaX * 0.008;
      targetRotX += deltaY * 0.008;
      prevMouseX = e.touches[0].clientX;
      prevMouseY = e.touches[0].clientY;
    };
    container.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onMouseUp);

    // Resize handler
    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth;
      height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', handleResize);

    // 6. Realtime Animation Loop (60 FPS with Speed Control)
    let clock = new THREE.Clock();
    let frameCounter = 0;
    let lastFpsUpdate = performance.now();

    const animate = () => {
      animFrameRef.current = requestAnimationFrame(animate);

      // FPS Counter calculation
      frameCounter++;
      const now = performance.now();
      if (now - lastFpsUpdate > 600) {
        setFps(Math.round((frameCounter * 1000) / (now - lastFpsUpdate)));
        frameCounter = 0;
        lastFpsUpdate = now;
      }

      if (!isPlayingRef.current) {
        renderer.render(scene, camera);
        return;
      }

      const delta = clock.getDelta() * speedRef.current;
      const time = clock.getElapsedTime() * speedRef.current;

      // Smooth camera / stage damping
      stageGroup.rotation.y += (targetRotY - stageGroup.rotation.y) * 0.08;
      stageGroup.rotation.x += (targetRotX - stageGroup.rotation.x) * 0.08;

      // Gentle continuous cinematic drift
      if (!isDragging) {
        targetRotY += 0.003 * speedRef.current;
      }

      // --- Scene 0: Tumbling Beans Animation ---
      if (sceneIndexRef.current === 0) {
        for (let i = 0; i < beansList.length; i++) {
          const b = beansList[i];
          b.mesh.rotation.x += b.rotSpeed.x;
          b.mesh.rotation.y += b.rotSpeed.y;
          b.mesh.rotation.z += b.rotSpeed.z;
          b.mesh.position.y -= b.fallSpeed * speedRef.current * 1.5;

          if (b.mesh.position.y < -3.2) {
            b.mesh.position.y = 3.2;
            b.mesh.position.x = (Math.random() - 0.5) * 5.5;
          }
        }
      }

      // --- Scene 1: Grinder Titanium Burr Spin & Particle Burst ---
      if (sceneIndexRef.current === 1) {
        if (innerBurrGroup) {
          innerBurrGroup.rotation.y += 0.08 * speedRef.current;
        }

        // Falling beans into grinder
        for (let i = 0; i < beansList.length; i++) {
          const b = beansList[i];
          b.mesh.rotation.y += 0.05 * speedRef.current;
          b.mesh.position.y -= 0.015 * speedRef.current;
          if (b.mesh.position.y < 0.8) {
            b.mesh.position.y = 2.4;
            b.mesh.position.x = (Math.random() - 0.5) * 0.8;
            b.mesh.position.z = (Math.random() - 0.5) * 0.8;
          }
        }

        // Exploding Ground Particles
        if (groundParticles && particlePositions && particleVelocities) {
          const pos = groundParticles.geometry.attributes.position as THREE.BufferAttribute;
          for (let p = 0; p < particlePositions.length / 3; p++) {
            particlePositions[p * 3] += particleVelocities[p * 3] * speedRef.current;
            particlePositions[p * 3 + 1] += particleVelocities[p * 3 + 1] * speedRef.current;
            particlePositions[p * 3 + 2] += particleVelocities[p * 3 + 2] * speedRef.current;

            if (particlePositions[p * 3 + 1] < -2.2) {
              const pAngle = Math.random() * Math.PI * 2;
              const pRadius = 0.1 + Math.random() * 0.6;
              particlePositions[p * 3] = Math.cos(pAngle) * pRadius;
              particlePositions[p * 3 + 1] = 0.4;
              particlePositions[p * 3 + 2] = Math.sin(pAngle) * pRadius;
            }
          }
          pos.needsUpdate = true;
        }
      }

      // --- Scene 2: Extraction Flow & Crema Swelling ---
      if (sceneIndexRef.current === 2) {
        if (streamMesh) {
          // Dynamic liquid flow pulse
          streamMesh.scale.x = 1.0 + Math.sin(time * 12) * 0.15;
          streamMesh.scale.z = 1.0 + Math.cos(time * 10) * 0.15;
        }
        if (cremaSurfaceMesh) {
          // Crema rising and bubbling
          cremaSurfaceMesh.position.y = -1.1 + Math.min(0.6, (time * 0.05) % 0.6);
        }
      }

      // --- Scene 3: Milk Stream Vortex ---
      if (sceneIndexRef.current === 3) {
        if (milkStreamMesh) {
          milkStreamMesh.position.x = -0.2 + Math.sin(time * 3) * 0.1;
        }
        if (liquidPoolMesh) {
          liquidPoolMesh.rotation.z += 0.04 * speedRef.current;
        }
      }

      // --- Scene 4: Latte Art Blooming ---
      if (sceneIndexRef.current === 4 && artGroup) {
        artGroup.rotation.y = Math.sin(time * 0.8) * 0.15;
      }

      // --- Scene 5: Perfect Cup Steam Rising ---
      if (sceneIndexRef.current === 5 && steamCloud && steamPositions) {
        const pos = steamCloud.geometry.attributes.position as THREE.BufferAttribute;
        for (let s = 0; s < steamPositions.length / 3; s++) {
          steamPositions[s * 3 + 1] += 0.015 * speedRef.current;
          steamPositions[s * 3] += Math.sin(time * 2 + s) * 0.003;

          if (steamPositions[s * 3 + 1] > 2.8) {
            steamPositions[s * 3 + 1] = 0.4;
            steamPositions[s * 3] = (Math.random() - 0.5) * 0.7;
            steamPositions[s * 3 + 2] = (Math.random() - 0.5) * 0.7;
          }
        }
        pos.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      container.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      container.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onMouseUp);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      beanGeometry.dispose();
      beanMaterial.dispose();
    };
  }, [sceneIndex]);

  return (
    <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden border border-golden-caramel/40 bg-[#120705] shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
      {/* Three.js Canvas Container */}
      <div ref={mountRef} className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Cinematic HUD Overlays */}
      <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
        <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
        <span className="font-mono text-[10px] uppercase tracking-widest text-golden-caramel bg-espresso/80 border border-golden-caramel/30 px-2.5 py-1 rounded backdrop-blur-md">
          REALTIME 3D • {fps} FPS
        </span>
      </div>

      <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-warm-crema/70 bg-espresso/80 border border-roasted-coffee px-2.5 py-1 rounded backdrop-blur-md flex items-center gap-1.5">
          <Camera className="h-3 w-3 text-golden-caramel" />
          <span>Cinematic Orbit View</span>
        </span>
      </div>

      {/* Hint to Drag / Orbit */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-20 pointer-events-none opacity-60 hover:opacity-100 transition-opacity">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-warm-crema bg-espresso/80 border border-roasted-coffee/60 px-3 py-1 rounded-full backdrop-blur-sm">
          Drag to rotate 3D view
        </span>
      </div>

      {/* Playback Controls Footer Bar */}
      <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between rounded-xl border border-roasted-coffee/60 bg-espresso/85 px-4 py-2 backdrop-blur-md font-mono text-xs text-warm-crema">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            aria-label={isPlaying ? 'Pause 3D animation' : 'Play 3D animation'}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-golden-caramel text-espresso hover:bg-warm-crema transition-colors"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
          </button>

          <span className="text-[11px] text-golden-caramel font-semibold uppercase">
            {sceneIndex === 0 && '3D Bean Physics'}
            {sceneIndex === 1 && 'Conical Burr Crushing'}
            {sceneIndex === 2 && '9-Bar Viscous Extraction'}
            {sceneIndex === 3 && 'Fluid Milk Swirl'}
            {sceneIndex === 4 && 'Latte Art Blooming'}
            {sceneIndex === 5 && 'Volumetric Steam Cup'}
          </span>
        </div>

        {/* Speed Toggles */}
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-warm-crema/50 uppercase mr-1">Speed</span>
          {[0.5, 1, 1.5].map((s) => (
            <button
              key={s}
              onClick={() => setSpeed(s)}
              className={`px-2 py-0.5 rounded text-[10px] transition-colors ${
                speed === s
                  ? 'bg-golden-caramel text-espresso font-bold'
                  : 'bg-chocolate/60 text-warm-crema/70 hover:text-milk-foam'
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
