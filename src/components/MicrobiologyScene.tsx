import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const _targetMouse = new THREE.Vector2(0, 0);
const _curMouse = new THREE.Vector2(0, 0);
const _dummy = new THREE.Object3D();

function detectSoftwareGl(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createHaloSpriteTexture(): THREE.CanvasTexture {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0.0, 'rgba(210, 248, 255, 1.0)');
    g.addColorStop(0.18, 'rgba(110, 224, 255, 0.72)');
    g.addColorStop(0.45, 'rgba(32, 168, 218, 0.22)');
    g.addColorStop(1.0, 'rgba(8, 72, 108, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createCalibratedRingTexture(): THREE.CanvasTexture {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    ctx.translate(size / 2, size / 2);
    // Soft outer halo ring
    ctx.strokeStyle = 'rgba(120, 224, 255, 0.26)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 232, 0, Math.PI * 2);
    ctx.stroke();

    // Precision radial calibration ticks
    for (let i = 0; i < 96; i++) {
      const a = (i / 96) * Math.PI * 2;
      const major = i % 8 === 0;
      const r1 = major ? 204 : 216;
      const r2 = 228;
      ctx.strokeStyle = major ? 'rgba(165, 238, 255, 0.65)' : 'rgba(104, 206, 242, 0.34)';
      ctx.lineWidth = major ? 2.4 : 1.2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
      ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
      ctx.stroke();
    }

    // Arc segments evoking optical objective dial
    ctx.strokeStyle = 'rgba(86, 206, 244, 0.35)';
    ctx.lineWidth = 10;
    for (let i = 0; i < 4; i++) {
      const start = i * (Math.PI / 2) + 0.14;
      ctx.beginPath();
      ctx.arc(0, 0, 184, start, start + 0.92);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createFresnelHaloMaterial(
  colorHex: number,
  intensity = 1.1,
  power = 2.6,
  opacity = 0.72
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uIntensity: { value: intensity },
      uPower: { value: power },
      uOpacity: { value: opacity },
      uTime: { value: 0 },
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vViewPos;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uIntensity;
      uniform float uPower;
      uniform float uOpacity;
      uniform float uTime;
      varying vec3 vNormal;
      varying vec3 vViewPos;
      void main() {
        vec3 viewDir = normalize(vViewPos);
        float ndotv = clamp(abs(dot(vNormal, viewDir)), 0.0, 1.0);
        float rim = pow(1.0 - ndotv, uPower);
        float breathe = 0.9 + 0.1 * sin(uTime * 1.4);
        float alpha = rim * uOpacity * breathe;
        gl_FragColor = vec4(uColor * uIntensity * rim * breathe, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.FrontSide,
  });
}

function createAgarGlowMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uInner: { value: new THREE.Color(0x1680ab) },
      uOuter: { value: new THREE.Color(0x05283d) },
      uRing: { value: new THREE.Color(0x6ce5ff) },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uInner;
      uniform vec3 uOuter;
      uniform vec3 uRing;
      varying vec2 vUv;
      void main() {
        vec2 p = vUv - 0.5;
        float r = length(p) * 2.0;
        float base = smoothstep(1.0, 0.0, r);
        float pulseA = sin(r * 16.0 - uTime * 1.4) * 0.5 + 0.5;
        float wave = smoothstep(0.75, 1.0, pulseA) * smoothstep(1.0, 0.25, r) * 0.22;
        float edgeHalo = smoothstep(0.72, 0.98, r) * smoothstep(1.04, 0.93, r) * 0.55;
        vec3 col = mix(uOuter, uInner, base * 0.85) + uRing * (wave + edgeHalo);
        float alpha = smoothstep(1.02, 0.88, r) * 0.52;
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
}

export const MicrobiologyScene: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareGl();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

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
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x062030, 0.042);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 80);
    camera.position.set(0.3, 0.35, 11.4);

    // Zero-dependency procedural studio environment reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmrem.dispose();

    // Warm/cool microbiology optical lighting rig
    const hemi = new THREE.HemisphereLight(0x88e2ff, 0x062638, 1.05);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffdcb8, 1.6);
    keyLight.position.set(6, 7, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 2.2);
    rimLight.position.set(-7, 2, -4);
    scene.add(rimLight);

    const accentPoint = new THREE.PointLight(0x22d3ee, 14, 18, 2);
    accentPoint.position.set(-2.4, 0.6, 3.2);
    scene.add(accentPoint);

    const warmGlow = new THREE.PointLight(0xf59e0b, 4.5, 14, 2);
    warmGlow.position.set(-4.6, -2.0, 1.6);
    scene.add(warmGlow);

    // Disposables tracking
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];
    const haloShaders: THREE.ShaderMaterial[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };
    const trackHalo = (m: THREE.ShaderMaterial): THREE.ShaderMaterial => {
      materials.push(m);
      haloShaders.push(m);
      return m;
    };

    const haloSpriteTex = createHaloSpriteTexture();
    const dialTex = createCalibratedRingTexture();
    dialTex.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
    textures.push(haloSpriteTex, dialTex);

    // Root hero group shifted left so right side remains open for the login form
    const heroRig = new THREE.Group();
    heroRig.position.set(-2.35, -0.05, 0);
    scene.add(heroRig);

    // ------------------------------------------------------------------
    // 1. Optical 3D Petri Culture Dish with Luminous Zone-of-Inhibition Halos
    // ------------------------------------------------------------------
    const dishGroup = new THREE.Group();
    dishGroup.rotation.set(0.58, -0.34, 0.14);
    heroRig.add(dishGroup);

    const dishGlassMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x9be7ff,
        roughness: 0.08,
        metalness: 0.05,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        transparent: true,
        opacity: 0.24,
        depthWrite: false,
      })
    );

    const dishRimMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x7dd3fc,
        emissive: 0x0c4f73,
        emissiveIntensity: 0.65,
        roughness: 0.14,
        metalness: 0.2,
        clearcoat: 1.0,
        transparent: true,
        opacity: 0.62,
        depthWrite: false,
      })
    );

    // Dish bottom plate & outer beveled rim
    const dishBase = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(2.15, 2.08, 0.08, 72)), dishGlassMat);
    dishBase.position.y = -0.18;
    dishBase.renderOrder = 1;
    dishGroup.add(dishBase);

    const dishWall = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(2.16, 2.16, 0.42, 72, 1, true)),
      trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0x8be2ff,
          roughness: 0.1,
          metalness: 0.1,
          transparent: true,
          opacity: 0.2,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      )
    );
    dishWall.position.y = 0.02;
    dishWall.renderOrder = 2;
    dishGroup.add(dishWall);

    const outerLip = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.16, 0.042, 18, 96)), dishRimMat);
    outerLip.rotation.x = Math.PI / 2;
    outerLip.position.y = 0.22;
    dishGroup.add(outerLip);

    const lowerLip = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.11, 0.032, 16, 96)), dishRimMat);
    lowerLip.rotation.x = Math.PI / 2;
    lowerLip.position.y = -0.18;
    dishGroup.add(lowerLip);

    // Illuminated Agar Substrate with radial optical caustic shader
    const agarMat = trackMat(createAgarGlowMaterial());
    haloShaders.push(agarMat);
    const agarDisc = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(2.04, 72)), agarMat);
    agarDisc.rotation.x = -Math.PI / 2;
    agarDisc.position.y = -0.11;
    dishGroup.add(agarDisc);

    // Outer calibrated 3D halo dial ring (nod to original login dial)
    const dialGeo = trackGeo(new THREE.PlaneGeometry(6.35, 6.35));
    const dialMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: dialTex,
        transparent: true,
        opacity: 0.56,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    const dialRing = new THREE.Mesh(dialGeo, dialMat);
    dialRing.rotation.x = -Math.PI / 2;
    dialRing.position.y = -0.26;
    dishGroup.add(dialRing);

    // Glowing microbial colonies & concentric zone-of-inhibition halo rings inside dish
    const colonyCoreGeo = trackGeo(new THREE.SphereGeometry(1, 20, 16));
    const colonyHaloGeo = trackGeo(new THREE.RingGeometry(1.18, 1.85, 36));
    const colonyData = [
      { x: -0.78, z: -0.45, r: 0.16, c: 0x67e8f9 },
      { x: 0.42, z: -0.82, r: 0.13, c: 0x5eead4 },
      { x: 0.96, z: 0.24, r: 0.18, c: 0x38bdf8 },
      { x: -0.18, z: 0.36, r: 0.22, c: 0x7dd3fc },
      { x: -1.04, z: 0.68, r: 0.11, c: 0xfbbf24 },
      { x: 0.22, z: 1.05, r: 0.14, c: 0x67e8f9 },
      { x: -0.32, z: -1.06, r: 0.1, c: 0x5eead4 },
      { x: 1.18, z: -0.42, r: 0.09, c: 0x93c5fd },
    ];
    colonyData.forEach((col) => {
      const core = new THREE.Mesh(
        colonyCoreGeo,
        trackMat(
          new THREE.MeshPhysicalMaterial({
            color: col.c,
            emissive: col.c,
            emissiveIntensity: 0.9,
            roughness: 0.22,
            clearcoat: 0.8,
            transparent: true,
            opacity: 0.86,
          })
        )
      );
      core.scale.set(col.r, col.r * 0.56, col.r);
      core.position.set(col.x, -0.09, col.z);
      dishGroup.add(core);

      const zoneRing = new THREE.Mesh(
        colonyHaloGeo,
        trackMat(
          new THREE.MeshBasicMaterial({
            color: col.c,
            transparent: true,
            opacity: 0.36,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide,
          })
        )
      );
      zoneRing.scale.setScalar(col.r * 1.15);
      zoneRing.rotation.x = -Math.PI / 2;
      zoneRing.position.set(col.x, -0.095, col.z);
      dishGroup.add(zoneRing);
    });

    // Translucent 3D orbiting halo arcs framing the culture dish
    const outerHaloMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0x58d4ff,
        transparent: true,
        opacity: 0.26,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const orbitHalo1 = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.75, 0.014, 12, 120)),
      outerHaloMat
    );
    orbitHalo1.rotation.set(0.35, 0.2, 0);
    dishGroup.add(orbitHalo1);

    const orbitHalo2 = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(3.25, 0.009, 10, 120)),
      trackMat(
        new THREE.MeshBasicMaterial({
          color: 0x99e8ff,
          transparent: true,
          opacity: 0.16,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      )
    );
    orbitHalo2.rotation.set(1.22, -0.5, 0.25);
    dishGroup.add(orbitHalo2);

    // Soft additive halo aura sprite behind the Petri dish
    const backAura = new THREE.Sprite(
      trackMat(
        new THREE.SpriteMaterial({
          map: haloSpriteTex,
          color: 0x22b8e8,
          transparent: true,
          opacity: 0.42,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      )
    );
    backAura.scale.set(9.2, 9.2, 1);
    backAura.position.set(0, 0.05, -1.6);
    heroRig.add(backAura);

    // ------------------------------------------------------------------
    // 2. Sculpted 3D DNA Double Helix Floating Beside the Dish
    // ------------------------------------------------------------------
    const helixGroup = new THREE.Group();
    helixGroup.position.set(-2.35, 0.25, 0.85);
    helixGroup.rotation.set(0.22, 0.4, -0.44);
    heroRig.add(helixGroup);

    const helixHeight = 4.6;
    const helixRadius = 0.56;
    const turns = 2.4;
    const curvePtsA: THREE.Vector3[] = [];
    const curvePtsB: THREE.Vector3[] = [];
    const steps = 64;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const y = (t - 0.5) * helixHeight;
      const ang = t * Math.PI * 2 * turns;
      curvePtsA.push(new THREE.Vector3(Math.cos(ang) * helixRadius, y, Math.sin(ang) * helixRadius));
      curvePtsB.push(
        new THREE.Vector3(Math.cos(ang + Math.PI) * helixRadius, y, Math.sin(ang + Math.PI) * helixRadius)
      );
    }

    const strandGeoA = trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(curvePtsA), 72, 0.052, 10, false));
    const strandGeoB = trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(curvePtsB), 72, 0.052, 10, false));
    const strandMatA = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x7dd3fc,
        emissive: 0x0ea5e9,
        emissiveIntensity: 0.55,
        roughness: 0.22,
        metalness: 0.15,
        clearcoat: 1.0,
      })
    );
    const strandMatB = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x67e8f9,
        emissive: 0x0d9488,
        emissiveIntensity: 0.45,
        roughness: 0.24,
        metalness: 0.15,
        clearcoat: 1.0,
      })
    );
    helixGroup.add(new THREE.Mesh(strandGeoA, strandMatA));
    helixGroup.add(new THREE.Mesh(strandGeoB, strandMatB));

    const rungGeo = trackGeo(new THREE.CylinderGeometry(0.018, 0.018, helixRadius * 2, 8));
    rungGeo.rotateZ(Math.PI / 2);
    const rungMat = trackMat(
      new THREE.MeshBasicMaterial({ color: 0xa5f3fc, transparent: true, opacity: 0.52 })
    );
    const nodeGeo = trackGeo(new THREE.SphereGeometry(0.072, 14, 12));
    const nodeCyanMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xbae6fd,
        emissive: 0x38bdf8,
        emissiveIntensity: 1.05,
        roughness: 0.2,
      })
    );
    const nodeAmberMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xfde68a,
        emissive: 0xf59e0b,
        emissiveIntensity: 0.9,
        roughness: 0.22,
      })
    );

    const rungCount = 18;
    for (let i = 0; i < rungCount; i++) {
      const t = i / (rungCount - 1);
      const y = (t - 0.5) * helixHeight;
      const ang = t * Math.PI * 2 * turns;
      const rung = new THREE.Mesh(rungGeo, rungMat);
      rung.position.y = y;
      rung.rotation.y = -ang;
      helixGroup.add(rung);

      const nA = new THREE.Mesh(nodeGeo, i % 5 === 0 ? nodeAmberMat : nodeCyanMat);
      nA.position.set(Math.cos(ang) * helixRadius, y, Math.sin(ang) * helixRadius);
      helixGroup.add(nA);

      const nB = new THREE.Mesh(nodeGeo, nodeCyanMat);
      nB.position.set(Math.cos(ang + Math.PI) * helixRadius, y, Math.sin(ang + Math.PI) * helixRadius);
      helixGroup.add(nB);
    }

    // ------------------------------------------------------------------
    // 3. Floating 3D Cells / Microbes with Fresnel Luminous Halo Shells
    // ------------------------------------------------------------------
    interface FloatingCell {
      group: THREE.Group;
      basePos: THREE.Vector3;
      phase: number;
      speed: number;
      rotSpeed: THREE.Vector3;
    }
    const cells: FloatingCell[] = [];
    const cellGeo = trackGeo(new THREE.SphereGeometry(1, 28, 22));
    const bacillusGeo = trackGeo(new THREE.CapsuleGeometry(0.32, 0.78, 12, 22));
    const nucleusMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x38bdf8,
        emissive: 0x0c6b94,
        emissiveIntensity: 0.85,
        roughness: 0.28,
        metalness: 0.1,
        transparent: true,
        opacity: 0.72,
      })
    );
    const cellHaloMatCyan = trackHalo(createFresnelHaloMaterial(0x7be6ff, 1.55, 2.3, 0.88));
    const cellHaloMatTeal = trackHalo(createFresnelHaloMaterial(0x5eead4, 1.4, 2.5, 0.78));
    const cellHaloMatWarm = trackHalo(createFresnelHaloMaterial(0xfbbf24, 1.35, 2.4, 0.65));

    const cellSpecs = [
      { pos: [-4.1, 2.15, -1.8], scale: 0.62, kind: 'sphere', halo: cellHaloMatCyan },
      { pos: [1.55, 2.35, -2.4], scale: 0.5, kind: 'sphere', halo: cellHaloMatTeal },
      { pos: [2.2, -1.75, -1.2], scale: 0.44, kind: 'bacillus', halo: cellHaloMatCyan },
      { pos: [-0.85, 2.75, 0.6], scale: 0.28, kind: 'sphere', halo: cellHaloMatWarm },
      { pos: [0.65, -2.35, 0.9], scale: 0.34, kind: 'sphere', halo: cellHaloMatTeal },
      { pos: [-3.4, -2.25, 0.4], scale: 0.38, kind: 'bacillus', halo: cellHaloMatCyan },
      { pos: [3.2, 0.85, -3.5], scale: 0.56, kind: 'sphere', halo: cellHaloMatCyan },
      { pos: [-1.45, -1.25, 2.15], scale: 0.22, kind: 'sphere', halo: cellHaloMatWarm },
      { pos: [0.95, 1.15, 2.05], scale: 0.24, kind: 'bacillus', halo: cellHaloMatTeal },
    ] as const;

    cellSpecs.forEach((spec, idx) => {
      const g = new THREE.Group();
      const basePos = new THREE.Vector3(spec.pos[0], spec.pos[1], spec.pos[2]);
      g.position.copy(basePos);
      g.scale.setScalar(spec.scale);

      const outerShell = new THREE.Mesh(spec.kind === 'sphere' ? cellGeo : bacillusGeo, spec.halo);
      g.add(outerShell);

      // Inner translucent nucleus / organelle cluster for genuine cellular depth
      const inner = new THREE.Mesh(cellGeo, nucleusMat);
      inner.scale.setScalar(spec.kind === 'sphere' ? 0.42 : 0.24);
      g.add(inner);

      // Subtle glowing halo ring around select cells
      if (idx % 2 === 0) {
        const ring = new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(spec.kind === 'sphere' ? 1.32 : 0.92, 0.018, 8, 48)),
          trackMat(
            new THREE.MeshBasicMaterial({
              color: 0x93e6ff,
              transparent: true,
              opacity: 0.28,
              blending: THREE.AdditiveBlending,
              depthWrite: false,
            })
          )
        );
        ring.rotation.set(idx * 0.7, idx * 0.5, 0.2);
        g.add(ring);
      }

      heroRig.add(g);
      cells.push({
        group: g,
        basePos,
        phase: idx * 1.17,
        speed: 0.45 + (idx % 4) * 0.14,
        rotSpeed: new THREE.Vector3(
          0.12 + (idx % 3) * 0.05,
          0.18 + (idx % 2) * 0.08,
          0.08
        ),
      });
    });

    // ------------------------------------------------------------------
    // 4. Instanced Floating Fluorescent Micro-Spores (Depth Field)
    // ------------------------------------------------------------------
    const sporeCount = 260;
    const sporePositions = new Float32Array(sporeCount * 3);
    const sporeColors = new Float32Array(sporeCount * 3);
    const palette = [
      new THREE.Color(0x9be8ff),
      new THREE.Color(0x38bdf8),
      new THREE.Color(0x5eead4),
      new THREE.Color(0xfcd34d),
    ];

    for (let i = 0; i < sporeCount; i++) {
      // Deterministic pseudo-random distribution biased left/center
      const s1 = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
      const s2 = Math.sin(i * 93.9898 + 67.345) * 24634.6345;
      const s3 = Math.sin(i * 45.164 + 19.721) * 19532.4231;
      const rx = s1 - Math.floor(s1);
      const ry = s2 - Math.floor(s2);
      const rz = s3 - Math.floor(s3);

      sporePositions[i * 3] = (rx - 0.58) * 19;
      sporePositions[i * 3 + 1] = (ry - 0.5) * 11;
      sporePositions[i * 3 + 2] = (rz - 0.55) * 12;

      const c = palette[i % 17 === 0 ? 3 : i % 3];
      sporeColors[i * 3] = c.r;
      sporeColors[i * 3 + 1] = c.g;
      sporeColors[i * 3 + 2] = c.b;
    }

    const sporeGeo = trackGeo(new THREE.BufferGeometry());
    sporeGeo.setAttribute('position', new THREE.BufferAttribute(sporePositions, 3));
    sporeGeo.setAttribute('color', new THREE.BufferAttribute(sporeColors, 3));
    const sporeMat = trackMat(
      new THREE.PointsMaterial({
        size: 0.22,
        map: haloSpriteTex,
        vertexColors: true,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      })
    );
    const spores = new THREE.Points(sporeGeo, sporeMat);
    scene.add(spores);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const onPointerMove = (e: PointerEvent) => {
      _targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      _targetMouse.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      // Center hero slightly on narrow mobile screens
      heroRig.position.x = w < 960 ? 0 : -2.35;
      heroRig.scale.setScalar(w < 960 ? 0.78 : 1);
    };
    onResize();
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let elapsed = 0;
    let frameId = 0;
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.ALREADY_SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const updateFrame = (dt: number) => {
      elapsed += dt;
      // Smooth exponential damping for mouse parallax
      _curMouse.x = THREE.MathUtils.damp(_curMouse.x, _targetMouse.x, 3.2, dt);
      _curMouse.y = THREE.MathUtils.damp(_curMouse.y, _targetMouse.y, 3.2, dt);

      heroRig.rotation.y = _curMouse.x * 0.14;
      heroRig.rotation.x = _curMouse.y * 0.08;

      dishGroup.rotation.z = 0.14 + Math.sin(elapsed * 0.32) * 0.05;
      dishGroup.position.y = Math.sin(elapsed * 0.55) * 0.16;
      dialRing.rotation.z = elapsed * 0.06;
      orbitHalo1.rotation.z = -elapsed * 0.14;
      orbitHalo2.rotation.y = elapsed * 0.1;

      helixGroup.rotation.y = elapsed * 0.36;
      helixGroup.position.y = 0.25 + Math.cos(elapsed * 0.48) * 0.18;

      backAura.scale.setScalar(9.2 + Math.sin(elapsed * 0.8) * 0.45);

      for (let i = 0; i < haloShaders.length; i++) {
        haloShaders[i].uniforms.uTime.value = elapsed;
      }

      for (let i = 0; i < cells.length; i++) {
        const c = cells[i];
        _dummy.position.set(
          c.basePos.x + Math.sin(elapsed * c.speed + c.phase) * 0.22,
          c.basePos.y + Math.cos(elapsed * c.speed * 0.85 + c.phase) * 0.26,
          c.basePos.z + Math.sin(elapsed * c.speed * 0.6 + c.phase) * 0.18
        );
        c.group.position.copy(_dummy.position);
        c.group.rotation.x += c.rotSpeed.x * dt;
        c.group.rotation.y += c.rotSpeed.y * dt;
        c.group.rotation.z += c.rotSpeed.z * dt;
      }

      spores.rotation.y = elapsed * 0.025;
      spores.position.y = Math.sin(elapsed * 0.22) * 0.25;
    };

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      updateFrame(dt);
      renderer.render(scene, camera);
      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    };

    if (prefersReduced) {
      updateFrame(0.016);
      renderer.render(scene, camera);
    } else {
      tick();
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="em-three-mount" aria-hidden="true" />;
};
