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
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (ctx) {
    const half = size / 2;
    const g = ctx.createRadialGradient(half, half, 0, half, half, half);
    g.addColorStop(0.0, 'rgba(240, 252, 255, 1.0)');
    g.addColorStop(0.09, 'rgba(182, 240, 255, 0.94)');
    g.addColorStop(0.24, 'rgba(84, 212, 255, 0.48)');
    g.addColorStop(0.52, 'rgba(22, 148, 206, 0.14)');
    g.addColorStop(1.0, 'rgba(6, 58, 92, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createCalibratedRingTexture(): THREE.CanvasTexture {
  const size = 1024;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    ctx.translate(size / 2, size / 2);

    // Outer razor-thin concentric optical rings
    ctx.strokeStyle = 'rgba(138, 232, 255, 0.34)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(0, 0, 466, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(110, 218, 252, 0.18)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(0, 0, 452, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(92, 208, 246, 0.22)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, 396, 0, Math.PI * 2);
    ctx.stroke();

    // Precision 180-tick radial micrometer scale
    const totalTicks = 180;
    for (let i = 0; i < totalTicks; i++) {
      const a = (i / totalTicks) * Math.PI * 2;
      const isCardinal = i % 45 === 0;
      const isMajor = i % 15 === 0;
      const isMid = i % 5 === 0;
      const rOuter = 452;
      const rInner = isCardinal ? 404 : isMajor ? 414 : isMid ? 426 : 436;
      ctx.strokeStyle = isCardinal
        ? 'rgba(220, 248, 255, 0.92)'
        : isMajor
          ? 'rgba(162, 236, 255, 0.72)'
          : isMid
            ? 'rgba(114, 216, 248, 0.46)'
            : 'rgba(92, 198, 236, 0.26)';
      ctx.lineWidth = isCardinal ? 3.2 : isMajor ? 2.2 : isMid ? 1.5 : 1.0;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * rInner, Math.sin(a) * rInner);
      ctx.lineTo(Math.cos(a) * rOuter, Math.sin(a) * rOuter);
      ctx.stroke();
    }

    // Crisp arc segments evoking optical objective caliper
    ctx.lineCap = 'butt';
    ctx.strokeStyle = 'rgba(98, 218, 255, 0.36)';
    ctx.lineWidth = 14;
    for (let i = 0; i < 4; i++) {
      const start = i * (Math.PI / 2) + 0.16;
      ctx.beginPath();
      ctx.arc(0, 0, 366, start, start + 0.88);
      ctx.stroke();
    }

    // Hairline inner reticle arc dashes
    ctx.strokeStyle = 'rgba(176, 242, 255, 0.38)';
    ctx.lineWidth = 2.0;
    for (let i = 0; i < 12; i++) {
      const start = i * (Math.PI / 6) + 0.08;
      ctx.beginPath();
      ctx.arc(0, 0, 344, start, start + 0.26);
      ctx.stroke();
    }

    // Subtle cardinal angle markers
    ctx.font = '600 18px "Orbitron", "Source Sans 3", sans-serif';
    ctx.fillStyle = 'rgba(208, 246, 255, 0.74)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const labels: [string, number][] = [
      ['000', -Math.PI / 2],
      ['090', 0],
      ['180', Math.PI / 2],
      ['270', Math.PI],
    ];
    for (const [text, angle] of labels) {
      const lx = Math.cos(angle) * 488;
      const ly = Math.sin(angle) * 488;
      ctx.fillText(text, lx, ly);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (ctx) {
    const half = size / 2;
    const g = ctx.createRadialGradient(half, half, 0, half, half, half);
    g.addColorStop(0.0, 'rgba(2, 16, 26, 0.56)');
    g.addColorStop(0.55, 'rgba(3, 20, 34, 0.24)');
    g.addColorStop(1.0, 'rgba(3, 20, 34, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createFresnelHaloMaterial(
  colorHex: number,
  intensity = 1.25,
  power = 2.9,
  opacity = 0.85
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
        float crispEdge = smoothstep(0.32, 0.04, ndotv) * 0.45;
        float breathe = 0.92 + 0.08 * sin(uTime * 1.4);
        float strength = (rim + crispEdge) * breathe;
        vec3 col = uColor * uIntensity * strength + vec3(0.75, 0.96, 1.0) * crispEdge * 0.38;
        gl_FragColor = vec4(col, clamp(strength * uOpacity, 0.0, 1.0));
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
      uInner: { value: new THREE.Color(0x1688b5) },
      uOuter: { value: new THREE.Color(0x042336) },
      uRing: { value: new THREE.Color(0x8beeff) },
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
        float ang = atan(p.y, p.x);

        float base = smoothstep(1.0, 0.0, r);
        float pulseA = sin(r * 22.0 - uTime * 1.35) * 0.5 + 0.5;
        float wave = smoothstep(0.84, 1.0, pulseA) * smoothstep(1.0, 0.2, r) * 0.24;

        // Crisp concentric laboratory reticle rings etched optically across the agar
        float gridRing1 = smoothstep(0.012, 0.0, abs(r - 0.36)) * 0.14;
        float gridRing2 = smoothstep(0.010, 0.0, abs(r - 0.68)) * 0.16;
        float crossHair = (
          smoothstep(0.008, 0.0, abs(p.x)) +
          smoothstep(0.008, 0.0, abs(p.y))
        ) * smoothstep(0.95, 0.12, r) * 0.055;

        // Subtle sweeping optical caustic arc
        float caustic = pow(max(0.0, sin(ang * 3.0 + r * 5.0 - uTime * 0.38)), 6.0)
          * smoothstep(0.96, 0.24, r) * 0.12;

        float edgeHalo = smoothstep(0.82, 0.975, r) * smoothstep(1.02, 0.95, r) * 0.72;
        vec3 col = mix(uOuter, uInner, base * 0.9)
          + uRing * (wave + edgeHalo + gridRing1 + gridRing2 + crossHair + caustic);
        float alpha = smoothstep(1.015, 0.92, r) * 0.62;
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
}

function createSporeMaterial(spriteTex: THREE.CanvasTexture, pixelRatio: number): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uMap: { value: spriteTex },
      uTime: { value: 0 },
      uPixelRatio: { value: pixelRatio },
    },
    vertexShader: `
      attribute float aSize;
      attribute float aPhase;
      attribute vec3 aColor;
      uniform float uTime;
      uniform float uPixelRatio;
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vColor = aColor;
        float twinkle = 0.72 + 0.28 * sin(uTime * 1.45 + aPhase);
        vAlpha = twinkle * 0.85;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        float dist = max(-mvPosition.z, 1.0);
        gl_PointSize = clamp(aSize * uPixelRatio * (185.0 / dist), 1.5, 22.0);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform sampler2D uMap;
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vec4 tex = texture2D(uMap, gl_PointCoord);
        float alpha = tex.a * vAlpha;
        if (alpha < 0.02) discard;
        gl_FragColor = vec4(vColor * tex.rgb * 1.15, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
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
    const targetDpr = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
        stencil: false,
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.24;
    renderer.setPixelRatio(targetDpr);
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost, false);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x051b29, 0.022);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 80);
    camera.position.set(0.28, 0.3, 11.2);

    // Zero-dependency procedural studio environment reflections for crisp glass/speculars
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.035);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmrem.dispose();

    // Precision optical laboratory lighting rig (warm key + crisp cool rim separation)
    const hemi = new THREE.HemisphereLight(0x9be8ff, 0x052436, 1.12);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff0dc, 1.9);
    keyLight.position.set(6, 7.5, 6.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 2.8);
    rimLight.position.set(-7, 2.5, -4);
    scene.add(rimLight);

    const specLight = new THREE.DirectionalLight(0xe4f7ff, 1.15);
    specLight.position.set(-1.5, 8.5, 3.2);
    scene.add(specLight);

    const accentPoint = new THREE.PointLight(0x22d3ee, 16, 20, 2);
    accentPoint.position.set(-2.3, 0.7, 3.4);
    scene.add(accentPoint);

    const warmGlow = new THREE.PointLight(0xf59e0b, 5.2, 16, 2);
    warmGlow.position.set(-4.8, -2.1, 1.8);
    scene.add(warmGlow);

    // Disposables tracking
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];
    const timeShaders: THREE.ShaderMaterial[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };
    const trackTimeShader = (m: THREE.ShaderMaterial): THREE.ShaderMaterial => {
      materials.push(m);
      timeShaders.push(m);
      return m;
    };

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const haloSpriteTex = createHaloSpriteTexture();
    const dialTex = createCalibratedRingTexture();
    dialTex.anisotropy = maxAniso;
    const shadowTex = createContactShadowTexture();
    textures.push(haloSpriteTex, dialTex, shadowTex);

    // Root hero group shifted left so right side remains clear for the login card
    const heroRig = new THREE.Group();
    heroRig.position.set(-2.35, -0.05, 0);
    scene.add(heroRig);

    // ------------------------------------------------------------------
    // 1. Optical 3D Borosilicate Petri Dish with Layered Glass Lid & Halos
    // ------------------------------------------------------------------
    const dishGroup = new THREE.Group();
    dishGroup.rotation.set(0.56, -0.34, 0.14);
    heroRig.add(dishGroup);

    const dishGlassMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xaeeeff,
        roughness: 0.05,
        metalness: 0.04,
        ior: 1.52,
        reflectivity: 0.9,
        clearcoat: 1.0,
        clearcoatRoughness: 0.03,
        transparent: true,
        opacity: 0.2,
        depthWrite: false,
      })
    );

    const dishRimMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x9ce3ff,
        emissive: 0x0b567d,
        emissiveIntensity: 0.72,
        roughness: 0.08,
        metalness: 0.28,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        transparent: true,
        opacity: 0.76,
        depthWrite: false,
      })
    );

    const dishLidLipMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xd9f7ff,
        emissive: 0x1680b0,
        emissiveIntensity: 0.38,
        roughness: 0.05,
        metalness: 0.18,
        clearcoat: 1.0,
        clearcoatRoughness: 0.02,
        transparent: true,
        opacity: 0.44,
        depthWrite: false,
      })
    );

    // Grounded contact shadow beneath the culture plate
    const dishShadow = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(5.6, 5.6)),
      trackMat(
        new THREE.MeshBasicMaterial({
          map: shadowTex,
          transparent: true,
          opacity: 0.52,
          depthWrite: false,
        })
      )
    );
    dishShadow.rotation.x = -Math.PI / 2;
    dishShadow.position.y = -0.34;
    dishGroup.add(dishShadow);

    // High-segment dish base & beveled walls
    const dishBase = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(2.15, 2.08, 0.08, 96)),
      dishGlassMat
    );
    dishBase.position.y = -0.18;
    dishBase.renderOrder = 1;
    dishGroup.add(dishBase);

    const dishWall = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(2.16, 2.16, 0.42, 96, 1, true)),
      trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0x9ceaff,
          roughness: 0.06,
          metalness: 0.08,
          clearcoat: 1.0,
          clearcoatRoughness: 0.03,
          transparent: true,
          opacity: 0.18,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      )
    );
    dishWall.position.y = 0.02;
    dishWall.renderOrder = 2;
    dishGroup.add(dishWall);

    const outerLip = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.16, 0.044, 20, 128)),
      dishRimMat
    );
    outerLip.rotation.x = Math.PI / 2;
    outerLip.position.y = 0.22;
    outerLip.renderOrder = 3;
    dishGroup.add(outerLip);

    const meniscusRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.05, 0.016, 12, 128)),
      trackMat(
        new THREE.MeshBasicMaterial({
          color: 0xcff6ff,
          transparent: true,
          opacity: 0.56,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      )
    );
    meniscusRing.rotation.x = Math.PI / 2;
    meniscusRing.position.y = -0.095;
    dishGroup.add(meniscusRing);

    const lowerLip = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.11, 0.034, 18, 128)),
      dishRimMat
    );
    lowerLip.rotation.x = Math.PI / 2;
    lowerLip.position.y = -0.18;
    dishGroup.add(lowerLip);

    // Subtle elevated optical glass lid rim for layered depth
    const lidRim = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.26, 0.024, 16, 128)),
      dishLidLipMat
    );
    lidRim.rotation.x = Math.PI / 2;
    lidRim.position.y = 0.34;
    lidRim.renderOrder = 4;
    dishGroup.add(lidRim);

    // Illuminated Agar Substrate with radial optical caustic & micrometer reticle shader
    const agarMat = trackTimeShader(createAgarGlowMaterial());
    const agarDisc = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(2.04, 96)), agarMat);
    agarDisc.rotation.x = -Math.PI / 2;
    agarDisc.position.y = -0.11;
    dishGroup.add(agarDisc);

    // Outer calibrated 1024px 3D optical micrometer dial ring
    const dialGeo = trackGeo(new THREE.PlaneGeometry(6.55, 6.55));
    const dialMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: dialTex,
        transparent: true,
        opacity: 0.68,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    const dialRing = new THREE.Mesh(dialGeo, dialMat);
    dialRing.rotation.x = -Math.PI / 2;
    dialRing.position.y = -0.26;
    dishGroup.add(dialRing);

    // Crisp luminous microbial colonies & concentric zone-of-inhibition halo rings inside dish
    const colonyCoreGeo = trackGeo(new THREE.SphereGeometry(1, 32, 24));
    const colonyHaloGeo = trackGeo(new THREE.RingGeometry(1.18, 1.48, 64));
    const colonyHaloOuterGeo = trackGeo(new THREE.RingGeometry(1.62, 1.72, 64));
    const colonyData = [
      { x: -0.78, z: -0.45, r: 0.16, c: 0x7beeff },
      { x: 0.42, z: -0.82, r: 0.13, c: 0x5eead4 },
      { x: 0.96, z: 0.24, r: 0.18, c: 0x38bdf8 },
      { x: -0.18, z: 0.36, r: 0.22, c: 0x99e8ff },
      { x: -1.04, z: 0.68, r: 0.11, c: 0xfcd34d },
      { x: 0.22, z: 1.05, r: 0.14, c: 0x67e8f9 },
      { x: -0.32, z: -1.06, r: 0.1, c: 0x5eead4 },
      { x: 1.18, z: -0.42, r: 0.09, c: 0xbae6fd },
    ];
    colonyData.forEach((col) => {
      const core = new THREE.Mesh(
        colonyCoreGeo,
        trackMat(
          new THREE.MeshPhysicalMaterial({
            color: col.c,
            emissive: col.c,
            emissiveIntensity: 0.95,
            roughness: 0.14,
            clearcoat: 1.0,
            clearcoatRoughness: 0.04,
            transparent: true,
            opacity: 0.92,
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
            opacity: 0.46,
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

      const zoneOuter = new THREE.Mesh(
        colonyHaloOuterGeo,
        trackMat(
          new THREE.MeshBasicMaterial({
            color: col.c,
            transparent: true,
            opacity: 0.24,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide,
          })
        )
      );
      zoneOuter.scale.setScalar(col.r * 1.38);
      zoneOuter.rotation.x = -Math.PI / 2;
      zoneOuter.position.set(col.x, -0.096, col.z);
      dishGroup.add(zoneOuter);
    });

    // Crisp 3D orbiting halo arcs framing the culture dish
    const orbitHalo1 = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.78, 0.015, 14, 128)),
      trackMat(
        new THREE.MeshBasicMaterial({
          color: 0x7be0ff,
          transparent: true,
          opacity: 0.34,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      )
    );
    orbitHalo1.rotation.set(0.35, 0.2, 0);
    dishGroup.add(orbitHalo1);

    const orbitHalo2 = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(3.28, 0.01, 12, 128)),
      trackMat(
        new THREE.MeshBasicMaterial({
          color: 0xc2f2ff,
          transparent: true,
          opacity: 0.2,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      )
    );
    orbitHalo2.rotation.set(1.22, -0.5, 0.25);
    dishGroup.add(orbitHalo2);

    // Instanced orbital precision beads riding along outer halo
    const beadCount = 24;
    const beadGeo = trackGeo(new THREE.SphereGeometry(0.028, 12, 10));
    const beadMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xd9f7ff,
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const orbitBeads = new THREE.InstancedMesh(beadGeo, beadMat, beadCount);
    for (let i = 0; i < beadCount; i++) {
      const a = (i / beadCount) * Math.PI * 2;
      _dummy.position.set(Math.cos(a) * 2.78, Math.sin(a) * 2.78, 0);
      _dummy.scale.setScalar(i % 6 === 0 ? 1.55 : 0.75);
      _dummy.updateMatrix();
      orbitBeads.setMatrixAt(i, _dummy.matrix);
    }
    orbitBeads.instanceMatrix.needsUpdate = true;
    orbitBeads.computeBoundingSphere();
    orbitHalo1.add(orbitBeads);

    // Soft additive halo aura sprite behind the Petri dish
    const backAura = new THREE.Sprite(
      trackMat(
        new THREE.SpriteMaterial({
          map: haloSpriteTex,
          color: 0x22b8e8,
          transparent: true,
          opacity: 0.34,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      )
    );
    backAura.scale.set(8.6, 8.6, 1);
    backAura.position.set(0, 0.05, -1.7);
    heroRig.add(backAura);

    // ------------------------------------------------------------------
    // 2. High-Detail Sculpted 3D DNA Double Helix Floating Beside the Dish
    // ------------------------------------------------------------------
    const helixGroup = new THREE.Group();
    helixGroup.position.set(-2.35, 0.25, 0.85);
    helixGroup.rotation.set(0.22, 0.4, -0.44);
    heroRig.add(helixGroup);

    const helixHeight = 4.65;
    const helixRadius = 0.56;
    const turns = 2.4;
    const curvePtsA: THREE.Vector3[] = [];
    const curvePtsB: THREE.Vector3[] = [];
    const steps = 120;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const y = (t - 0.5) * helixHeight;
      const ang = t * Math.PI * 2 * turns;
      curvePtsA.push(new THREE.Vector3(Math.cos(ang) * helixRadius, y, Math.sin(ang) * helixRadius));
      curvePtsB.push(
        new THREE.Vector3(Math.cos(ang + Math.PI) * helixRadius, y, Math.sin(ang + Math.PI) * helixRadius)
      );
    }

    const strandGeoA = trackGeo(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(curvePtsA), 112, 0.052, 16, false)
    );
    const strandGeoB = trackGeo(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(curvePtsB), 112, 0.052, 16, false)
    );
    const strandMatA = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x8be2ff,
        emissive: 0x0ea5e9,
        emissiveIntensity: 0.52,
        roughness: 0.14,
        metalness: 0.22,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
      })
    );
    const strandMatB = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x71f0e2,
        emissive: 0x0d9488,
        emissiveIntensity: 0.44,
        roughness: 0.16,
        metalness: 0.22,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
      })
    );
    helixGroup.add(new THREE.Mesh(strandGeoA, strandMatA));
    helixGroup.add(new THREE.Mesh(strandGeoB, strandMatB));

    // Dual-tone base-pair half-rungs for crisper scientific authenticity
    const halfRungLen = helixRadius * 0.94;
    const halfRungGeo = trackGeo(new THREE.CylinderGeometry(0.018, 0.018, halfRungLen, 12));
    halfRungGeo.rotateZ(Math.PI / 2);

    const rungCyanMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xbaf2ff,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.48,
        roughness: 0.22,
        metalness: 0.18,
      })
    );
    const rungTealMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x99f6e4,
        emissive: 0x14b8a6,
        emissiveIntensity: 0.4,
        roughness: 0.24,
        metalness: 0.18,
      })
    );
    const rungAmberMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xfde68a,
        emissive: 0xf59e0b,
        emissiveIntensity: 0.5,
        roughness: 0.22,
        metalness: 0.18,
      })
    );

    const nodeGeo = trackGeo(new THREE.SphereGeometry(0.074, 24, 18));
    const nodeCyanMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xd9f7ff,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.95,
        roughness: 0.12,
        clearcoat: 1.0,
      })
    );
    const nodeAmberMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xfef08a,
        emissive: 0xf59e0b,
        emissiveIntensity: 0.88,
        roughness: 0.14,
        clearcoat: 1.0,
      })
    );

    const rungCount = 20;
    for (let i = 0; i < rungCount; i++) {
      const t = i / (rungCount - 1);
      const y = (t - 0.5) * helixHeight;
      const ang = t * Math.PI * 2 * turns;

      const pair = new THREE.Group();
      pair.position.y = y;
      pair.rotation.y = -ang;

      const leftBar = new THREE.Mesh(halfRungGeo, i % 5 === 0 ? rungAmberMat : rungCyanMat);
      leftBar.position.x = halfRungLen * 0.5 + 0.025;
      pair.add(leftBar);

      const rightBar = new THREE.Mesh(halfRungGeo, rungTealMat);
      rightBar.position.x = -(halfRungLen * 0.5 + 0.025);
      pair.add(rightBar);

      helixGroup.add(pair);

      const nA = new THREE.Mesh(nodeGeo, i % 5 === 0 ? nodeAmberMat : nodeCyanMat);
      nA.position.set(Math.cos(ang) * helixRadius, y, Math.sin(ang) * helixRadius);
      helixGroup.add(nA);

      const nB = new THREE.Mesh(nodeGeo, nodeCyanMat);
      nB.position.set(Math.cos(ang + Math.PI) * helixRadius, y, Math.sin(ang + Math.PI) * helixRadius);
      helixGroup.add(nB);
    }

    // ------------------------------------------------------------------
    // 3. Floating 3D Cells / Microbes with Crisp Fresnel Halo Shells
    // ------------------------------------------------------------------
    interface FloatingCell {
      group: THREE.Group;
      basePos: THREE.Vector3;
      phase: number;
      speed: number;
      rotSpeed: THREE.Vector3;
    }
    const cells: FloatingCell[] = [];
    const cellGeo = trackGeo(new THREE.SphereGeometry(1, 36, 28));
    const bacillusGeo = trackGeo(new THREE.CapsuleGeometry(0.32, 0.78, 16, 28));
    const organelleGeo = trackGeo(new THREE.SphereGeometry(1, 18, 14));

    const nucleusMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x5ed0ff,
        emissive: 0x0c6b94,
        emissiveIntensity: 0.92,
        roughness: 0.16,
        metalness: 0.12,
        clearcoat: 0.9,
        transparent: true,
        opacity: 0.84,
      })
    );
    const organelleMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xc2f5ff,
        emissive: 0x22d3ee,
        emissiveIntensity: 0.75,
        roughness: 0.2,
        transparent: true,
        opacity: 0.76,
      })
    );

    const cellHaloMatCyan = trackTimeShader(createFresnelHaloMaterial(0x88ebff, 1.5, 2.8, 0.9));
    const cellHaloMatTeal = trackTimeShader(createFresnelHaloMaterial(0x5eead4, 1.38, 3.0, 0.82));
    const cellHaloMatWarm = trackTimeShader(createFresnelHaloMaterial(0xfcd34d, 1.32, 2.85, 0.72));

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

      // Inner nucleus
      const inner = new THREE.Mesh(organelleGeo, nucleusMat);
      inner.scale.setScalar(spec.kind === 'sphere' ? 0.38 : 0.22);
      g.add(inner);

      // Secondary organelle vesicles inside cell for crisp microscopic depth
      const vesicleCount = spec.kind === 'sphere' ? 3 : 2;
      for (let v = 0; v < vesicleCount; v++) {
        const ang = (v / vesicleCount) * Math.PI * 2 + idx * 0.9;
        const ves = new THREE.Mesh(organelleGeo, organelleMat);
        ves.scale.setScalar(spec.kind === 'sphere' ? 0.11 : 0.085);
        ves.position.set(
          Math.cos(ang) * (spec.kind === 'sphere' ? 0.52 : 0.1),
          spec.kind === 'sphere' ? Math.sin(ang * 1.3) * 0.26 : (v === 0 ? 0.36 : -0.34),
          Math.sin(ang) * (spec.kind === 'sphere' ? 0.44 : 0.08)
        );
        g.add(ves);
      }

      // Crisp orbital halo ring around select cells
      if (idx % 2 === 0) {
        const ring = new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(spec.kind === 'sphere' ? 1.3 : 0.92, 0.017, 12, 84)),
          trackMat(
            new THREE.MeshBasicMaterial({
              color: 0xa8ecff,
              transparent: true,
              opacity: 0.34,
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
    // 4. Crisp Twinkling Micro-Spores Depth Field (Per-Particle Size/Phase)
    // ------------------------------------------------------------------
    const sporeCount = 240;
    const sporePositions = new Float32Array(sporeCount * 3);
    const sporeColors = new Float32Array(sporeCount * 3);
    const sporeSizes = new Float32Array(sporeCount);
    const sporePhases = new Float32Array(sporeCount);
    const palette = [
      new THREE.Color(0xb8f0ff),
      new THREE.Color(0x38bdf8),
      new THREE.Color(0x5eead4),
      new THREE.Color(0xfcd34d),
    ];

    for (let i = 0; i < sporeCount; i++) {
      const s1 = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
      const s2 = Math.sin(i * 93.9898 + 67.345) * 24634.6345;
      const s3 = Math.sin(i * 45.164 + 19.721) * 19532.4231;
      const s4 = Math.sin(i * 31.415 + 41.227) * 31741.8912;
      const rx = s1 - Math.floor(s1);
      const ry = s2 - Math.floor(s2);
      const rz = s3 - Math.floor(s3);
      const rs = s4 - Math.floor(s4);

      sporePositions[i * 3] = (rx - 0.58) * 19.5;
      sporePositions[i * 3 + 1] = (ry - 0.5) * 11.2;
      sporePositions[i * 3 + 2] = (rz - 0.55) * 12.5;

      const c = palette[i % 19 === 0 ? 3 : i % 3];
      sporeColors[i * 3] = c.r;
      sporeColors[i * 3 + 1] = c.g;
      sporeColors[i * 3 + 2] = c.b;

      sporeSizes[i] = rs > 0.86 ? 0.58 + rs * 0.48 : 0.16 + rs * 0.3;
      sporePhases[i] = rs * Math.PI * 2;
    }

    const sporeGeo = trackGeo(new THREE.BufferGeometry());
    sporeGeo.setAttribute('position', new THREE.BufferAttribute(sporePositions, 3));
    sporeGeo.setAttribute('aColor', new THREE.BufferAttribute(sporeColors, 3));
    sporeGeo.setAttribute('aSize', new THREE.BufferAttribute(sporeSizes, 1));
    sporeGeo.setAttribute('aPhase', new THREE.BufferAttribute(sporePhases, 1));

    const sporeMat = trackTimeShader(createSporeMaterial(haloSpriteTex, targetDpr));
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
      const dpr = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h);
      sporeMat.uniforms.uPixelRatio.value = dpr;
      heroRig.position.x = w < 960 ? 0 : -2.35;
      heroRig.scale.setScalar(w < 960 ? 0.78 : 1);
    };
    onResize();
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let elapsed = 0;
    let frameId = 0;
    let disposed = false;
    let paused = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed || paused) {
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
      _curMouse.x = THREE.MathUtils.damp(_curMouse.x, _targetMouse.x, 3.2, dt);
      _curMouse.y = THREE.MathUtils.damp(_curMouse.y, _targetMouse.y, 3.2, dt);

      heroRig.rotation.y = _curMouse.x * 0.14;
      heroRig.rotation.x = _curMouse.y * 0.08;

      dishGroup.rotation.z = 0.14 + Math.sin(elapsed * 0.32) * 0.045;
      dishGroup.position.y = Math.sin(elapsed * 0.55) * 0.15;
      lidRim.position.y = 0.34 + Math.sin(elapsed * 0.55 + 0.6) * 0.035;
      dialRing.rotation.z = elapsed * 0.055;
      orbitHalo1.rotation.z = -elapsed * 0.13;
      orbitHalo2.rotation.y = elapsed * 0.095;

      helixGroup.rotation.y = elapsed * 0.34;
      helixGroup.position.y = 0.25 + Math.cos(elapsed * 0.48) * 0.16;

      backAura.scale.setScalar(8.6 + Math.sin(elapsed * 0.8) * 0.38);

      for (let i = 0; i < timeShaders.length; i++) {
        timeShaders[i].uniforms.uTime.value = elapsed;
      }

      for (let i = 0; i < cells.length; i++) {
        const c = cells[i];
        _dummy.position.set(
          c.basePos.x + Math.sin(elapsed * c.speed + c.phase) * 0.2,
          c.basePos.y + Math.cos(elapsed * c.speed * 0.85 + c.phase) * 0.24,
          c.basePos.z + Math.sin(elapsed * c.speed * 0.6 + c.phase) * 0.16
        );
        c.group.position.copy(_dummy.position);
        c.group.rotation.x += c.rotSpeed.x * dt;
        c.group.rotation.y += c.rotSpeed.y * dt;
        c.group.rotation.z += c.rotSpeed.z * dt;
      }

      spores.rotation.y = elapsed * 0.022;
      spores.position.y = Math.sin(elapsed * 0.22) * 0.22;
    };

    const tick = () => {
      if (disposed || paused) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      updateFrame(dt);
      renderer.render(scene, camera);
      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    };

    const onVisibilityChange = () => {
      if (prefersReduced) return;
      if (document.hidden) {
        paused = true;
        cancelAnimationFrame(frameId);
        clearTimeout(frameId);
      } else if (paused && !disposed) {
        paused = false;
        clock.getDelta();
        tick();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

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
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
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
