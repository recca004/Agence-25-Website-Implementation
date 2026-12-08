import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface HeroSculptureCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

function createParticleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.35, 'rgba(130, 214, 255, 0.85)');
    grad.addColorStop(0.7, 'rgba(6, 147, 227, 0.25)');
    grad.addColorStop(1, 'rgba(6, 147, 227, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function HeroSculptureCanvas({
  scrollProgressRef,
  reducedMotion,
}: HeroSculptureCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || reducedMotion) return;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 7.6);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    // Lighting rig: cool hemisphere fill + warm key + signature blue rim
    const hemiLight = new THREE.HemisphereLight(0x8cd5ff, 0x050b17, 1.1);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e6, 2.2);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x0693e3, 3.0);
    rimLight.position.set(-5, -2, 3);
    scene.add(rimLight);

    // Composite 3–12 Part Procedural Sculpture Group
    const sculptureGroup = new THREE.Group();
    scene.add(sculptureGroup);

    // Part 1: Primary organic flowing glass ribbon (closed CatmullRomCurve3)
    const ribbonPoints: THREE.Vector3[] = [];
    const pointCount = 48;
    for (let i = 0; i < pointCount; i++) {
      const t = (i / pointCount) * Math.PI * 2;
      const x = Math.sin(t) * 1.65 + Math.sin(t * 2) * 0.45;
      const y = Math.cos(t) * 1.25 + Math.sin(t * 3) * 0.35;
      const z = Math.sin(t * 2) * 0.72 + Math.cos(t * 3) * 0.25;
      ribbonPoints.push(new THREE.Vector3(x, y, z));
    }
    const primaryCurve = new THREE.CatmullRomCurve3(ribbonPoints, true);
    const primaryGeo = new THREE.TubeGeometry(primaryCurve, 180, 0.34, 28, true);
    const primaryGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x0c7fd8,
      emissive: 0x032d5e,
      emissiveIntensity: 0.45,
      roughness: 0.08,
      metalness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      ior: 1.52,
      thickness: 1.6,
      attenuationColor: new THREE.Color(0x006daa),
      attenuationDistance: 2.2,
      transmission: isSoftwareGl ? 0 : 0.78,
      transparent: true,
      opacity: isSoftwareGl ? 0.72 : 0.94,
    });
    const primaryMesh = new THREE.Mesh(primaryGeo, primaryGlassMat);
    sculptureGroup.add(primaryMesh);

    // Part 2: Secondary luminous inner filament tube
    const innerPoints = ribbonPoints.map(
      (p, idx) =>
        new THREE.Vector3(
          p.x * 0.84 + Math.cos(idx * 0.35) * 0.12,
          p.y * 0.84 + Math.sin(idx * 0.35) * 0.12,
          p.z * 0.84,
        ),
    );
    const innerCurve = new THREE.CatmullRomCurve3(innerPoints, true);
    const innerGeo = new THREE.TubeGeometry(innerCurve, 150, 0.11, 16, true);
    const innerMat = new THREE.MeshPhysicalMaterial({
      color: 0x56c4ff,
      emissive: 0x0693e3,
      emissiveIntensity: 0.95,
      roughness: 0.35,
      metalness: 0.35,
      transparent: true,
      opacity: 0.78,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    sculptureGroup.add(innerMesh);

    // Part 3: Tilted outer orbital ring
    const orbitGeo = new THREE.TorusGeometry(2.55, 0.014, 12, 140);
    const orbitMat = new THREE.MeshStandardMaterial({
      color: 0x67cbff,
      emissive: 0x0693e3,
      emissiveIntensity: 0.85,
      roughness: 0.45,
      metalness: 0.6,
      transparent: true,
      opacity: 0.55,
    });
    const orbitRing = new THREE.Mesh(orbitGeo, orbitMat);
    orbitRing.rotation.set(Math.PI * 0.34, -Math.PI * 0.12, 0.25);
    sculptureGroup.add(orbitRing);

    // Part 4: Secondary fine counter-orbit ring
    const orbitRing2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.2, 0.008, 10, 120),
      orbitMat,
    );
    orbitRing2.rotation.set(-Math.PI * 0.28, Math.PI * 0.22, -0.4);
    sculptureGroup.add(orbitRing2);

    // Parts 5-7: Three luminous glass node accents along orbit
    const nodeGeo = new THREE.OctahedronGeometry(0.085, 2);
    const nodeMat = new THREE.MeshPhysicalMaterial({
      color: 0x9de0ff,
      emissive: 0x25a4f0,
      emissiveIntensity: 1.1,
      roughness: 0.12,
      metalness: 0.15,
    });
    const nodeOffsets = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3];
    const orbitNodes = nodeOffsets.map((angle) => {
      const m = new THREE.Mesh(nodeGeo, nodeMat);
      m.position.set(Math.cos(angle) * 2.55, Math.sin(angle) * 2.55, 0);
      orbitRing.add(m);
      return m;
    });

    // Part 8: Swirling luminous particles around sculpture
    const particleTexture = createParticleTexture();
    const particleCount = isSoftwareGl ? 240 : 620;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 1.45 + Math.random() * 2.3;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.85;
      pPositions[i * 3 + 2] = r * Math.cos(phi) * 0.65;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.085,
      map: particleTexture,
      color: 0x7bd4ff,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    sculptureGroup.add(particles);

    // Part 9: Lower horizon particle wave
    const waveCount = isSoftwareGl ? 120 : 280;
    const wavePos = new Float32Array(waveCount * 3);
    for (let i = 0; i < waveCount; i++) {
      const x = (Math.random() - 0.5) * 12;
      const z = (Math.random() - 0.5) * 3.5;
      const y = -2.45 + Math.sin(x * 0.7) * 0.28 + (Math.random() - 0.5) * 0.15;
      wavePos[i * 3] = x;
      wavePos[i * 3 + 1] = y;
      wavePos[i * 3 + 2] = z;
    }
    const waveGeo = new THREE.BufferGeometry();
    waveGeo.setAttribute('position', new THREE.BufferAttribute(wavePos, 3));
    const waveMat = new THREE.PointsMaterial({
      size: 0.075,
      map: particleTexture,
      color: 0x0693e3,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const wavePoints = new THREE.Points(waveGeo, waveMat);
    scene.add(wavePoints);

    // Pointer tracking
    let targetPtrX = 0;
    let targetPtrY = 0;
    let currentPtrX = 0;
    let currentPtrY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      targetPtrX = THREE.MathUtils.clamp(nx, -1, 1);
      targetPtrY = THREE.MathUtils.clamp(ny, -1, 1);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    // Visibility & offscreen pausing
    let isVisible = true;
    let isTabHidden = document.hidden;

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 },
    );
    observer.observe(container);

    const handleVisibility = () => {
      isTabHidden = document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibility);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }
    setWebglReady(true);

    // Animation loop with software-WebGL pacing
    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 8);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 8);
    }

    function tick() {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (isVisible && !isTabHidden) {
        const scrollP = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
        const pointerWeight = 1 - scrollP * 0.85;

        currentPtrX = THREE.MathUtils.damp(currentPtrX, targetPtrX * pointerWeight, 4.5, dt);
        currentPtrY = THREE.MathUtils.damp(currentPtrY, targetPtrY * pointerWeight, 4.5, dt);

        // Idle organic rotation + scroll-coordinated transition toward Work ribbon
        sculptureGroup.rotation.y = elapsed * 0.18 + currentPtrX * 0.28 + scrollP * 0.9;
        sculptureGroup.rotation.x = Math.sin(elapsed * 0.25) * 0.1 + currentPtrY * 0.18 - scrollP * 0.3;
        sculptureGroup.position.x = THREE.MathUtils.lerp(0.12, 1.35, scrollP);
        sculptureGroup.position.y = THREE.MathUtils.lerp(0.05, -0.85, scrollP);
        const s = THREE.MathUtils.lerp(1, 0.72, scrollP);
        sculptureGroup.scale.setScalar(s);

        orbitRing.rotation.z += dt * 0.12;
        orbitRing2.rotation.z -= dt * 0.09;
        particles.rotation.y = -elapsed * 0.06;

        // Soften opacity as sculpture recedes into Work background
        const fadeFactor = 1 - scrollP * 0.65;
        primaryGlassMat.opacity = (isSoftwareGl ? 0.72 : 0.94) * fadeFactor;
        innerMat.opacity = 0.78 * fadeFactor;
        orbitMat.opacity = 0.55 * fadeFactor;
        particleMat.opacity = 0.85 * fadeFactor;
        waveMat.opacity = 0.65 * (1 - scrollP * 0.45);

        renderer.render(scene, camera);
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

      primaryGeo.dispose();
      primaryGlassMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      orbitGeo.dispose();
      orbitRing2.geometry.dispose();
      orbitMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      orbitNodes.length = 0;
      particleGeo.dispose();
      particleMat.dispose();
      waveGeo.dispose();
      waveMat.dispose();
      particleTexture.dispose();
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion, scrollProgressRef]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Lightweight luminous poster fallback always present underneath / when reduced-motion */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          webglReady && !reducedMotion ? 'opacity-45' : 'opacity-95'
        }`}
        style={{
          background:
            'radial-gradient(circle at 52% 48%, rgba(6,147,227,0.30) 0%, rgba(0,109,170,0.12) 28%, rgba(5,11,23,0) 62%)',
        }}
      />
      {(!webglReady || reducedMotion) && (
        <svg
          viewBox="0 0 1200 800"
          fill="none"
          className="absolute inset-0 w-full h-full opacity-80"
        >
          <defs>
            <linearGradient id="hero-poster-ribbon" x1="25%" y1="20%" x2="75%" y2="80%">
              <stop offset="0%" stopColor="#56C4FF" stopOpacity="0.55" />
              <stop offset="50%" stopColor="#0693E3" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#006DAA" stopOpacity="0.12" />
            </linearGradient>
          </defs>
          <ellipse
            cx="620"
            cy="390"
            rx="260"
            ry="150"
            transform="rotate(-24 620 390)"
            stroke="rgba(103, 203, 255, 0.35)"
            strokeWidth="1.5"
          />
          <path
            d="M420,440 C430,270 590,220 670,320 C750,420 570,560 475,495 C385,435 545,250 715,280 C820,298 785,470 635,495"
            stroke="url(#hero-poster-ribbon)"
            strokeWidth="44"
            strokeLinecap="round"
          />
        </svg>
      )}
      <div ref={mountRef} className="w-full h-full" />
    </div>
  );
}
