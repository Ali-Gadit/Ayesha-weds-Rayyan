"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

function createSoftPetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(255, 250, 240, 0.95)");
    grad.addColorStop(0.35, "rgba(214, 168, 102, 0.68)");
    grad.addColorStop(0.75, "rgba(225, 178, 162, 0.25)");
    grad.addColorStop(1, "rgba(225, 178, 162, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function createCurvedPetalGeometry(): THREE.PlaneGeometry {
  const geo = new THREE.PlaneGeometry(0.24, 0.34, 4, 4);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const taper = 1 - Math.pow(y / 0.17, 2) * 0.45;
    pos.setX(i, x * taper);
    pos.setZ(i, Math.sin((x / 0.12) * Math.PI * 0.5) * 0.04 + y * y * 0.6);
  }
  geo.computeVertexNormals();
  return geo;
}

interface ThreeBackdropProps {
  onReady?: () => void;
}

export default function ThreeBackdrop({ onReady }: ThreeBackdropProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      50,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 13.5;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Warm sunlit lighting for 3D rose petals
    const ambientLight = new THREE.AmbientLight(0xfff6e9, 1.9);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffe7c2, 2.2);
    keyLight.position.set(6, 9, 10);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf6cfc6, 1.5);
    rimLight.position.set(-7, -3, 6);
    scene.add(rimLight);

    // 1. Real Human Pakistani Groom & Bride Cutout (Rear View: Black Suit & Red Lehenga)
    // Aspect ratio of couple-cutout.png is 696 / 1040 (~0.669)
    const coupleHeight = window.innerWidth < 768 ? 6.4 : 8.2;
    const coupleWidth = coupleHeight * (696 / 1040);
    const coupleGeo = new THREE.PlaneGeometry(coupleWidth, coupleHeight);
    const coupleMat = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0.38,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const coupleMesh = new THREE.Mesh(coupleGeo, coupleMat);
    coupleMesh.position.set(0, -0.35, -2.2);

    let readyFired = false;
    const markReady = () => {
      if (readyFired) return;
      readyFired = true;
      // Pre-render one frame so shaders & textures are already uploaded to GPU before doors open
      renderer.render(scene, camera);
      onReadyRef.current?.();
    };

    const texLoader = new THREE.TextureLoader();
    const coupleTex = texLoader.load(
      "/images/couple-cutout.webp",
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.needsUpdate = true;
        coupleMat.map = tex;
        coupleMat.needsUpdate = true;
        scene.add(coupleMesh);
        markReady();
      },
      undefined,
      () => {
        markReady();
      }
    );

    // Subtle antique-gold halo ring gently framing behind the couple
    const haloGeo = new THREE.RingGeometry(2.6, 2.64, 96);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xc89d58,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    haloMesh.position.set(0, -0.2, -2.8);
    scene.add(haloMesh);

    // 2. Floating 3D Blush & Ivory Rose Petals
    const petalCount = window.innerWidth < 768 ? 24 : 46;
    const petalGeo = createCurvedPetalGeometry();
    const petalColors = [0xf5d6ce, 0xfbe9e2, 0xf2dfbf, 0xecc4ba];
    const petalMats = petalColors.map(
      (hex) =>
        new THREE.MeshStandardMaterial({
          color: hex,
          roughness: 0.65,
          metalness: 0.05,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.72,
        })
    );

    interface PetalData {
      mesh: THREE.Mesh;
      fallSpeed: number;
      swayAmp: number;
      swayFreq: number;
      phase: number;
      rotSpeedX: number;
      rotSpeedY: number;
      baseX: number;
    }

    const petals: PetalData[] = [];
    for (let i = 0; i < petalCount; i++) {
      const mat = petalMats[i % petalMats.length];
      const mesh = new THREE.Mesh(petalGeo, mat);
      const baseX = (Math.random() - 0.5) * 22;
      mesh.position.set(
        baseX,
        (Math.random() - 0.5) * 18,
        (Math.random() - 0.5) * 10 - 1
      );
      mesh.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );
      const scale = 0.65 + Math.random() * 0.75;
      mesh.scale.setScalar(scale);
      scene.add(mesh);

      petals.push({
        mesh,
        fallSpeed: 0.008 + Math.random() * 0.012,
        swayAmp: 0.6 + Math.random() * 1.1,
        swayFreq: 0.4 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
        rotSpeedX: (Math.random() - 0.5) * 0.02,
        rotSpeedY: (Math.random() - 0.5) * 0.025,
        baseX,
      });
    }

    // 3. Sunlit champagne bokeh motes
    const particleCount = window.innerWidth < 768 ? 100 : 180;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);
    const phases = new Float32Array(particleCount);

    const palette = [
      new THREE.Color("#C99D58"),
      new THREE.Color("#DFB87A"),
      new THREE.Color("#DC9F94"),
      new THREE.Color("#B48542"),
    ];

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;

      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;

      speeds[i] = 0.003 + Math.random() * 0.008;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const particleGeom = new THREE.BufferGeometry();
    particleGeom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeom.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const bokehTex = createSoftPetalTexture();
    const particleMat = new THREE.PointsMaterial({
      size: 0.36,
      map: bokehTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    const particles = new THREE.Points(particleGeom, particleMat);
    scene.add(particles);

    let pointerX = 0;
    let pointerY = 0;
    let scrollFactor = 0;

    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      scrollFactor = Math.min(window.scrollY / (window.innerHeight * 2), 1.5);
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      const scale = window.innerWidth < 768 ? 0.78 : 1;
      coupleMesh.scale.setScalar(scale);
      haloMesh.scale.setScalar(scale);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const startTime = performance.now();

    const animate = () => {
      const elapsed = (performance.now() - startTime) * 0.001;

      if (!prefersReducedMotion) {
        // Gentle 3D parallax & breathing float for the real Groom & Bride cutout
        coupleMesh.rotation.y =
          Math.sin(elapsed * 0.4) * 0.1 + pointerX * 0.14;
        coupleMesh.rotation.x = -pointerY * 0.05;
        coupleMesh.position.y =
          -0.35 + Math.sin(elapsed * 0.65) * 0.09 - scrollFactor * 2.0;

        const fadeMult = Math.max(0.14, 1 - scrollFactor * 0.75);
        coupleMat.opacity = 0.38 * fadeMult;

        haloMesh.rotation.z = elapsed * 0.05;
        haloMesh.position.y = -0.2 - scrollFactor * 2.0;
        haloMat.opacity = 0.22 * fadeMult;

        for (const p of petals) {
          p.mesh.position.y -= p.fallSpeed;
          p.mesh.position.x =
            p.baseX + Math.sin(elapsed * p.swayFreq + p.phase) * p.swayAmp;
          p.mesh.rotation.x += p.rotSpeedX;
          p.mesh.rotation.y += p.rotSpeedY;
          if (p.mesh.position.y < -10) {
            p.mesh.position.y = 10;
          }
        }

        const posAttr = particleGeom.getAttribute(
          "position"
        ) as THREE.BufferAttribute;
        for (let i = 0; i < particleCount; i++) {
          let y = posAttr.getY(i) + speeds[i];
          const x =
            posAttr.getX(i) + Math.sin(elapsed * 0.5 + phases[i]) * 0.0025;
          if (y > 10) y = -10;
          posAttr.setXY(i, x, y);
        }
        posAttr.needsUpdate = true;
      }

      camera.position.x += (pointerX * 0.45 - camera.position.x) * 0.04;
      camera.position.y += (-pointerY * 0.35 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      coupleGeo.dispose();
      coupleMat.dispose();
      coupleTex.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      petalGeo.dispose();
      petalMats.forEach((m) => m.dispose());
      particleGeom.dispose();
      particleMat.dispose();
      bokehTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
