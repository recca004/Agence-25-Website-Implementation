import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ThemeMode, useTheme } from '../context/ThemeContext';

interface HeroSculptureCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

interface SceneThemeHandles {
  hemiLight: THREE.HemisphereLight;
  rimLight: THREE.DirectionalLight;
  primaryGlassMat: THREE.MeshPhysicalMaterial;
  innerMat: THREE.MeshPhysicalMaterial;
  orbitMat: THREE.MeshStandardMaterial;
  nodeMat: THREE.MeshPhysicalMaterial;
  particleMat: THREE.PointsMaterial;
  waveMat: THREE.PointsMaterial;
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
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

function applySceneTheme(handles: SceneThemeHandles, theme: ThemeMode) {
  const isLight = theme === 'light';

  if (isLight) {
    handles.hemiLight.color.setHex(0xffffff);
    handles.hemiLight.groundColor.setHex(0xcbe6fa);
    handles.hemiLight.intensity = 1.35;

    handles.rimLight.color.setHex(0x006daa);
    handles.rimLight.intensity = 2.6;

    handles.primaryGlassMat.color.setHex(0x006daa);
    handles.primaryGlassMat.emissive.setHex(0x0693e3);
    handles.primaryGlassMat.emissiveIntensity = 0.25;
    handles.primaryGlassMat.attenuationColor.setHex(0x00588a);

    handles.innerMat.color.setHex(0x0693e3);
    handles.innerMat.emissive.setHex(0x006daa);
    handles.innerMat.emissiveIntensity = 0.45;

    handles.orbitMat.color.setHex(0x006daa);
    handles.orbitMat.emissive.setHex(0x0693e3);
    handles.orbitMat.emissiveIntensity = 0.35;

    handles.nodeMat.color.setHex(0x0693e3);
    handles.nodeMat.emissive.setHex(0x006daa);
    handles.nodeMat.emissiveIntensity = 0.7;

    handles.particleMat.color.setHex(0x006daa);
    handles.particleMat.blending = THREE.NormalBlending;
    handles.particleMat.needsUpdate = true;

    handles.waveMat.color.setHex(0x0693e3);
    handles.waveMat.blending = THREE.NormalBlending;
    handles.waveMat.needsUpdate = true;
  } else {
    handles.hemiLight.color.setHex(0x8cd5ff);
    handles.hemiLight.groundColor.setHex(0x050b17);
    handles.hemiLight.intensity = 1.15;

    handles.rimLight.color.setHex(0x0693e3);
    handles.rimLight.intensity = 3.1;

    handles.primaryGlassMat.color.setHex(0x0c7fd8);
    handles.primaryGlassMat.emissive.setHex(0x032d5e);
    handles.primaryGlassMat.emissiveIntensity = 0.45;
    handles.primaryGlassMat.attenuationColor.setHex(0x006daa);

    handles.innerMat.color.setHex(0x56c4ff);
    handles.innerMat.emissive.setHex(0x0693e3);
    handles.innerMat.emissiveIntensity = 0.95;

    handles.orbitMat.color.setHex(0x67cbff);
    handles.orbitMat.emissive.setHex(0x0693e3);
    handles.orbitMat.emissiveIntensity = 0.85;

    handles.nodeMat.color.setHex(0x9de0ff);
    handles.nodeMat.emissive.setHex(0x25a4f0);
    handles.nodeMat.emissiveIntensity = 1.1;

    handles.particleMat.color.setHex(0x7bd4ff);
    handles.particleMat.blending = THREE.AdditiveBlending;
    handles.particleMat.needsUpdate = true;

    handles.waveMat.color.setHex(0x0693e3);
    handles.waveMat.blending = THREE.AdditiveBlending;
    handles.waveMat.needsUpdate = true;
  }
}

export function HeroSculptureCanvas({
  scrollProgressRef,
  reducedMotion,
}: HeroSculptureCanvasProps) {
  const { theme } = useTheme();
  const mountRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef<ThemeMode>(theme);
  themeRef.current = theme;
  const handlesRef = useRef<SceneThemeHandles | null>(null);
  const [webglReady, setWebglReady] = useState(false);

  // Adapt existing Three.js lighting and materials cleanly without rebuilding renderer
  useEffect(() => {
    const handles = handlesRef.current;
    if (!handles) return;
    applySceneTheme(handles, theme);
  }, [theme]);

  useEffect(() => {
    const container = mountRef.current;
    // The reducedMotion prop corrects after mount for hydration determinism;
    // check the media query directly here so a WebGL canvas is never even
    // briefly created for visitors who requested reduced motion.
    if (!container || reducedMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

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

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 480;
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.05, 7.1);
    camera.updateMatrixWorld();

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    const hemiLight = new THREE.HemisphereLight(0x8cd5ff, 0x050b17, 1.15);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e6, 2.25);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x0693e3, 3.1);
    rimLight.position.set(-5, -2, 3);
    scene.add(rimLight);

    const sculptureGroup = new THREE.Group();
    scene.add(sculptureGroup);

    // Part 1: Primary organic flowing glass ribbon
    const ribbonPoints: THREE.Vector3[] = [];
    const pointCount = 48;
    for (let i = 0; i < pointCount; i++) {
      const t = (i / pointCount) * Math.PI * 2;
      const x = Math.sin(t) * 1.68 + Math.sin(t * 2) * 0.46;
      const y = Math.cos(t) * 1.28 + Math.sin(t * 3) * 0.34;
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
      opacity: isSoftwareGl ? 0.74 : 0.95,
    });
    const primaryMesh = new THREE.Mesh(primaryGeo, primaryGlassMat);
    sculptureGroup.add(primaryMesh);

    // Part 2: Secondary luminous inner filament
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
    const orbitGeo = new THREE.TorusGeometry(2.45, 0.014, 12, 140);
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

    // Part 4: Counter-orbit fine ring
    const orbitRing2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.12, 0.008, 10, 120),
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
      m.position.set(Math.cos(angle) * 2.45, Math.sin(angle) * 2.45, 0);
      orbitRing.add(m);
      return m;
    });

    // Measure the solid sculpture (not the ambient particle field) in sculpture-local space.
    // The fitted scale is calculated once from the complete idle/pointer/scroll rotation range,
    // then reused every frame so the artwork does not pump or resize while animating.
    const framingMeshes = [primaryMesh, innerMesh, orbitRing, orbitRing2, ...orbitNodes];
    sculptureGroup.updateMatrixWorld(true);
    const groupInverse = sculptureGroup.matrixWorld.clone().invert();
    const meshLocalMatrix = new THREE.Matrix4();
    const vertex = new THREE.Vector3();
    const sculptureVertices: number[] = [];
    framingMeshes.forEach((mesh) => {
      meshLocalMatrix.multiplyMatrices(groupInverse, mesh.matrixWorld);
      const positions = mesh.geometry.attributes.position;
      const step = positions.count > 3000 ? 2 : 1;
      for (let i = 0; i < positions.count; i += step) {
        vertex.fromBufferAttribute(positions, i).applyMatrix4(meshLocalMatrix);
        sculptureVertices.push(vertex.x, vertex.y, vertex.z);
      }
    });

    let rotationBoundsCache: { maxAbsY: number; radiusXUnit: number } | null = null;
    const rotationMatrix = new THREE.Matrix4();
    const rotationEuler = new THREE.Euler();
    const projectedVertex = new THREE.Vector3();
    const measureRotationBounds = () => {
      if (rotationBoundsCache) return rotationBoundsCache;

      let maxAbsY = 0;
      let radiusXUnit = 0;
      const rotationXSamples = [-0.56, -0.42, -0.28, -0.14, 0, 0.14, 0.28];
      for (let yIndex = 0; yIndex < 32; yIndex += 1) {
        const rotationY = (yIndex / 32) * Math.PI * 2;
        for (const rotationX of rotationXSamples) {
          rotationEuler.set(rotationX, rotationY, 0, 'XYZ');
          rotationMatrix.makeRotationFromEuler(rotationEuler);
          let minX = Infinity;
          let maxX = -Infinity;
          for (let i = 0; i < sculptureVertices.length; i += 3) {
            projectedVertex
              .set(sculptureVertices[i], sculptureVertices[i + 1], sculptureVertices[i + 2])
              .applyMatrix4(rotationMatrix)
              .project(camera);
            minX = Math.min(minX, projectedVertex.x);
            maxX = Math.max(maxX, projectedVertex.x);
            maxAbsY = Math.max(maxAbsY, Math.abs(projectedVertex.y));
          }
          radiusXUnit = Math.max(radiusXUnit, ((maxX - minX) / 2) * camera.aspect);
        }
      }

      rotationBoundsCache = { maxAbsY, radiusXUnit };
      return rotationBoundsCache;
    };

    const measureRenderedBounds = () => {
      sculptureGroup.updateMatrixWorld(true);
      camera.updateMatrixWorld();
      let minX = Infinity;
      let maxX = -Infinity;
      let minY = Infinity;
      let maxY = -Infinity;
      framingMeshes.forEach((mesh) => {
        const positions = mesh.geometry.attributes.position;
        const step = positions.count > 3000 ? 2 : 1;
        for (let i = 0; i < positions.count; i += step) {
          vertex.fromBufferAttribute(positions, i).applyMatrix4(mesh.matrixWorld).project(camera);
          minX = Math.min(minX, vertex.x);
          maxX = Math.max(maxX, vertex.x);
          minY = Math.min(minY, vertex.y);
          maxY = Math.max(maxY, vertex.y);
        }
      });
      const rect = container.getBoundingClientRect();
      return {
        ndc: { minX, maxX, minY, maxY },
        pixels: {
          left: ((minX + 1) / 2) * rect.width,
          right: ((maxX + 1) / 2) * rect.width,
          top: ((1 - maxY) / 2) * rect.height,
          bottom: ((1 - minY) / 2) * rect.height,
        },
        canvas: { width: rect.width, height: rect.height },
        rotation: { x: sculptureGroup.rotation.x, y: sculptureGroup.rotation.y },
        scale: sculptureGroup.scale.x,
        withinCanvas: minX >= -1 && maxX <= 1 && minY >= -1 && maxY <= 1,
      };
    };

    (window as unknown as Record<string, unknown>).__AGENCE25_HERO_SCULPTURE_PROBE__ = {
      measureRenderedBounds,
      measureRotationBounds,
      getFraming: () => ({
        framingScale,
        initialSceneX,
        rotationSceneX,
        aspect: camera.aspect,
        ...framingDiagnostics,
      }),
    };

    // Part 8: Luminous particles around sculpture
    const particleTexture = createParticleTexture();
    const particleCount = isSoftwareGl ? 240 : 600;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 1.4 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.85;
      pPositions[i * 3 + 2] = r * Math.cos(phi) * 0.65;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.082,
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
    const waveCount = isSoftwareGl ? 110 : 260;
    const wavePos = new Float32Array(waveCount * 3);
    for (let i = 0; i < waveCount; i++) {
      const x = (Math.random() - 0.5) * 11;
      const z = (Math.random() - 0.5) * 3.2;
      const y = -2.35 + Math.sin(x * 0.7) * 0.25 + (Math.random() - 0.5) * 0.14;
      wavePos[i * 3] = x;
      wavePos[i * 3 + 1] = y;
      wavePos[i * 3 + 2] = z;
    }
    const waveGeo = new THREE.BufferGeometry();
    waveGeo.setAttribute('position', new THREE.BufferAttribute(wavePos, 3));
    const waveMat = new THREE.PointsMaterial({
      size: 0.072,
      map: particleTexture,
      color: 0x0693e3,
      transparent: true,
      opacity: 0.6,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const wavePoints = new THREE.Points(waveGeo, waveMat);
    scene.add(wavePoints);

    const handles: SceneThemeHandles = {
      hemiLight,
      rimLight,
      primaryGlassMat,
      innerMat,
      orbitMat,
      nodeMat,
      particleMat,
      waveMat,
      renderer,
      scene,
      camera,
    };
    handlesRef.current = handles;
    applySceneTheme(handles, themeRef.current);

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

    let isVisible = true;
    let isTabHidden = document.hidden;

    let wakeAnimation: () => void = () => {};
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        wakeAnimation();
      },
      { threshold: 0.01 },
    );
    observer.observe(container);

    const handleVisibility = () => {
      isTabHidden = document.hidden;
      wakeAnimation();
    };
    document.addEventListener('visibilitychange', handleVisibility);

    let desktopScene = false;
    let initialSceneX = 0;
    let rotationSceneX = 0;
    let framingScale = 0.9;
    let framingDiagnostics = {
      centerNdcX: 0,
      radiusX: 0,
      verticalScale: 0,
      horizontalScale: 0,
    };
    const syncSize = () => {
      if (!container) return;
      const w = container.clientWidth || 720;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);

      desktopScene = window.matchMedia('(min-width: 1024px)').matches;
      if (desktopScene) {
        const canvasRect = container.getBoundingClientRect();
        const rightFrame = container.closest('#hero')?.querySelector('[data-hero-visual-stage]');
        const frameRect = rightFrame?.getBoundingClientRect();
        const targetPixel = frameRect
          ? frameRect.left + frameRect.width * 0.47 - canvasRect.left
          : w * 0.72;
        const frustumWidth =
          2 *
          camera.position.z *
          Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) *
          camera.aspect;
        const toWorldX = (px: number) => (px / w - 0.5) * frustumWidth;
        initialSceneX = toWorldX(targetPixel - Math.min(w * 0.07, 130));
        rotationSceneX = toWorldX(targetPixel);
        wavePoints.scale.x = Math.max(1, frustumWidth / 10);

        const bounds = measureRotationBounds();
        const radiusX = bounds.radiusXUnit / camera.aspect;
        const centerNdcX = initialSceneX / (frustumWidth / 2);
        const verticalScale = 0.9 / bounds.maxAbsY;
        const horizontalScale = (0.94 - Math.abs(centerNdcX)) / Math.max(radiusX, 0.001);
        framingScale = THREE.MathUtils.clamp(Math.min(verticalScale, horizontalScale), 0.72, 1.02);
        framingDiagnostics = { centerNdcX, radiusX, verticalScale, horizontalScale };
      } else {
        initialSceneX = 0;
        rotationSceneX = 0;
        framingScale = 0.92;
        framingDiagnostics = { centerNdcX: 0, radiusX: 0, verticalScale: 0, horizontalScale: 0 };
        wavePoints.scale.x = 1;
      }
    };
    syncSize();

    const resizeObserver = new ResizeObserver(syncSize);
    resizeObserver.observe(container);
    window.addEventListener('resize', syncSize);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }
    setWebglReady(true);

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

    function scheduleNextFrame() {
      if (disposed) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    function tick() {
      if (disposed) return;
      frameId = 0;
      const shouldAnimate = isVisible && !isTabHidden;
      if (!shouldAnimate) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      {
        const scrollP = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
        const pointerWeight = 1 - scrollP * 0.85;
        const isLight = themeRef.current === 'light';

        currentPtrX = THREE.MathUtils.damp(currentPtrX, targetPtrX * pointerWeight, 4.5, dt);
        currentPtrY = THREE.MathUtils.damp(currentPtrY, targetPtrY * pointerWeight, 4.5, dt);

        // The desktop canvas spans the viewport; the rotation target is measured
        // from the same right-side frame that holds the project anchors.
        const restX = desktopScene ? initialSceneX : 0;
        const restScale = desktopScene ? framingScale : 0.92;

        sculptureGroup.rotation.y = elapsed * 0.18 + currentPtrX * 0.28 + scrollP * 0.85;
        sculptureGroup.rotation.x = Math.sin(elapsed * 0.25) * 0.1 + currentPtrY * 0.18 - scrollP * 0.28;
        sculptureGroup.position.x = THREE.MathUtils.lerp(restX, desktopScene ? rotationSceneX : 0.35, scrollP);
        sculptureGroup.position.y = THREE.MathUtils.lerp(0.05, -0.55, scrollP);
        const s = THREE.MathUtils.lerp(restScale, restScale * 0.62, scrollP);
        sculptureGroup.scale.setScalar(s);

        orbitRing.rotation.z += dt * 0.12;
        orbitRing2.rotation.z -= dt * 0.09;
        particles.rotation.y = -elapsed * 0.06;

        const fadeFactor = 1 - scrollP * 0.55;
        primaryGlassMat.opacity = (isSoftwareGl ? 0.74 : 0.95) * fadeFactor;
        innerMat.opacity = (isLight ? 0.84 : 0.78) * fadeFactor;
        orbitMat.opacity = (isLight ? 0.45 : 0.55) * fadeFactor;
        particleMat.opacity = (isLight ? 0.58 : 0.85) * fadeFactor;
        waveMat.opacity = (isLight ? 0.45 : 0.6) * (1 - scrollP * 0.45);

        renderer.render(scene, camera);
      }

      scheduleNextFrame();
    }

    wakeAnimation = () => {
      if (!disposed && frameId === 0 && isVisible && !isTabHidden) {
        clock.getDelta();
        scheduleNextFrame();
      }
    };

    tick();

    return () => {
      disposed = true;
      handlesRef.current = null;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', syncSize);
      delete (window as unknown as Record<string, unknown>).__AGENCE25_HERO_SCULPTURE_PROBE__;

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

  // Theme-responsive through the shared token so prerendered markup matches both themes.
  const auraBackground = 'var(--theme-hero-aura)';

  return (
    <div
      className="hero-canvas-frame relative w-full aspect-[16/11] sm:aspect-[16/10] lg:aspect-[16/10] max-h-[640px] overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          webglReady && !reducedMotion ? 'opacity-45' : 'opacity-95'
        }`}
        style={{ background: auraBackground }}
      />
      {(!webglReady || reducedMotion) && (
        <svg
          viewBox="0 0 1000 660"
          fill="none"
          className="hero-poster absolute inset-0 w-full h-full opacity-85"
        >
          <defs>
            <linearGradient id="hero-poster-ribbon" x1="20%" y1="20%" x2="80%" y2="80%">
              <stop offset="0%" stopColor="var(--theme-accent-text)" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#0693E3" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#006DAA" stopOpacity="0.14" />
            </linearGradient>
          </defs>
          <ellipse
            cx="460"
            cy="330"
            rx="240"
            ry="135"
            transform="rotate(-22 460 330)"
            stroke="var(--theme-hero-poster-stroke)"
            strokeWidth="1.5"
          />
          <path
            d="M270,380 C285,210 440,165 515,265 C590,365 415,495 320,435 C235,375 390,195 555,225 C655,245 620,410 475,435"
            stroke="url(#hero-poster-ribbon)"
            strokeWidth="42"
            strokeLinecap="round"
          />
        </svg>
      )}
      <div ref={mountRef} className="hero-canvas-mount w-full h-full" />
    </div>
  );
}
