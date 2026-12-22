import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { ScreenId, ThemeMode } from '../data/portfolioData';

interface AbyssWebGLProps {
  theme: ThemeMode;
  orgia: boolean;
  screen: ScreenId;
  activeMenuIndex: number;
}

const VERT_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

// Real-time Episode Aigis DLC Underwater Caustics, Volumetric Light Rays & Abyss Waves Shader!
const FRAG_SHADER = /* glsl */ `
  precision highp float;
  varying vec2 vUv;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform vec3 uColorDeep;
  uniform vec3 uColorMid;
  uniform vec3 uColorAccent;
  uniform vec3 uColorRay;
  uniform float uOrgia;

  // Smooth procedural ocean caustic pattern
  float caustic(vec2 uv, float t) {
    vec2 p = mod(uv * 6.2831853, 6.2831853) - 250.0;
    vec2 i = p;
    float c = 1.0;
    float inten = 0.0055;
    for (int n = 0; n < 4; n++) {
      float time = t * (1.0 - (3.5 / float(n + 1)));
      i = p + vec2(
        cos(time - i.x) + sin(time + i.y),
        sin(time - i.y) + cos(time + i.x)
      );
      c += 1.0 / length(vec2(
        p.x / (sin(i.x + time) / inten),
        p.y / (cos(i.y + time) / inten)
      ));
    }
    c /= 4.0;
    c = 1.17 - pow(c, 1.4);
    return clamp(pow(abs(c), 7.5), 0.0, 1.0);
  }

  void main() {
    vec2 uv = vUv;
    vec2 aspectUv = (uv - 0.5) * vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    float t = uTime * (0.45 + uOrgia * 0.45);

    // Gentle underwater refraction ripple
    vec2 warp = vec2(
      sin(uv.y * 5.0 + t * 1.1) * 0.015,
      cos(uv.x * 4.0 - t * 0.9) * 0.015
    );
    vec2 wUv = uv + warp + uMouse * 0.025;

    // Base oceanic gradient (deep abyss bottom -> luminous cobalt/crimson upper sea)
    float depth = smoothstep(0.0, 1.0, wUv.y);
    vec3 col = mix(uColorDeep, uColorMid, pow(depth, 0.85));

    // Episode Aigis crimson/accent undercurrent diagonal sweep
    float diagBand = smoothstep(0.15, 0.85, (wUv.x * 0.65 + (1.0 - wUv.y) * 0.55));
    col = mix(col, uColorAccent * 0.52, diagBand * 0.46);

    // Volumetric underwater god-rays streaming diagonally from ocean surface
    float rayAngle = (aspectUv.x * 1.35 + (1.0 - uv.y) * 0.42);
    float rays = 0.0;
    rays += pow(max(0.0, sin(rayAngle * 5.5 + t * 0.6)), 6.0) * 0.35;
    rays += pow(max(0.0, sin(rayAngle * 9.0 - t * 0.45 + 1.8)), 8.0) * 0.25;
    rays *= smoothstep(0.05, 0.95, uv.y);
    col += uColorRay * rays * 0.42;

    // Shimmering water caustics
    float caust = caustic(wUv * vec2(1.4, 1.1) + vec2(t * 0.04, -t * 0.03), t * 0.6);
    col += mix(uColorRay, uColorAccent, 0.25) * caust * (0.28 + 0.25 * depth);

    // Subtle Orgia overdrive crimson pulse along edges
    float edgeDist = length(aspectUv);
    col += uColorAccent * smoothstep(0.55, 1.25, edgeDist) * (0.14 + uOrgia * 0.22);

    // Crisp vignette for foreground typography contrast
    float vig = smoothstep(1.38, 0.25, edgeDist);
    col *= mix(0.48, 1.04, vig);

    gl_FragColor = vec4(col, 1.0);
  }
`;

const THEME_PALETTES: Record<
  ThemeMode,
  { deep: string; mid: string; accent: string; ray: string; shard: number; shard2: number }
> = {
  aigis: {
    deep: '#04071a',
    mid: '#0032b8',
    accent: '#d90036',
    ray: '#42ccff',
    shard: 0xffd54f,
    shard2: 0xff1744
  },
  abyss: {
    deep: '#01081c',
    mid: '#0046e8',
    accent: '#00b7ff',
    ray: '#82f0ff',
    shard: 0x16cffb,
    shard2: 0x94f4ff
  }
};

export const AbyssWebGL: React.FC<AbyssWebGLProps> = ({ theme, orgia, screen, activeMenuIndex }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({ theme, orgia, screen, activeMenuIndex });
  const [webglFailed, setWebglFailed] = React.useState(false);

  useEffect(() => {
    stateRef.current = { theme, orgia, screen, activeMenuIndex };
  }, [theme, orgia, screen, activeMenuIndex]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;
    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
    };
    motionQuery.addEventListener('change', onMotionChange);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance'
      });
    } catch {
      setWebglFailed(true);
      motionQuery.removeEventListener('change', onMotionChange);
      return;
    }

    const maxDpr = window.innerWidth < 768 ? 1 : 1.5;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost, false);

    // 1. Background GLSL Fullscreen Ocean Scene
    const bgScene = new THREE.Scene();
    const bgCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const initPal = THEME_PALETTES[stateRef.current.theme];
    const uniforms = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uColorDeep: { value: new THREE.Color(initPal.deep) },
      uColorMid: { value: new THREE.Color(initPal.mid) },
      uColorAccent: { value: new THREE.Color(initPal.accent) },
      uColorRay: { value: new THREE.Color(initPal.ray) },
      uOrgia: { value: 0 }
    };

    const bgQuad = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({
        vertexShader: VERT_SHADER,
        fragmentShader: FRAG_SHADER,
        uniforms,
        depthWrite: false,
        depthTest: false
      })
    );
    bgScene.add(bgQuad);

    // 2. Foreground 3D Glass Shards, Rising Bubbles & Rotating Abyss Clock Rings
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 14);

    // Floating 3D Glass Shards (Thin elongated octahedra/triangles catching light!)
    const shardGroup = new THREE.Group();
    scene.add(shardGroup);

    const shardGeo = new THREE.ConeGeometry(0.32, 1.35, 3);
    const shardMatPrimary = new THREE.MeshBasicMaterial({
      color: initPal.shard,
      transparent: true,
      opacity: 0.24,
      wireframe: false
    });
    const shardMatWire = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.34,
      wireframe: true
    });
    const shardMatSecondary = new THREE.MeshBasicMaterial({
      color: initPal.shard2,
      transparent: true,
      opacity: 0.26
    });

    interface ShardItem {
      mesh: THREE.Mesh;
      vy: number;
      rx: number;
      ry: number;
      rz: number;
    }

    const shardItems: ShardItem[] = [];
    for (let i = 0; i < 28; i++) {
      const mat = i % 3 === 0 ? shardMatWire : i % 2 === 0 ? shardMatPrimary : shardMatSecondary;
      const m = new THREE.Mesh(shardGeo, mat);
      const scale = 0.45 + Math.random() * 1.45;
      m.scale.set(scale * 0.7, scale * 1.3, scale * 0.25);
      m.position.set((Math.random() - 0.5) * 26, (Math.random() - 0.5) * 16, (Math.random() - 0.5) * 12);
      m.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      shardGroup.add(m);
      shardItems.push({
        mesh: m,
        vy: 0.004 + Math.random() * 0.012,
        rx: (Math.random() - 0.5) * 0.01,
        ry: (Math.random() - 0.5) * 0.012,
        rz: (Math.random() - 0.5) * 0.008
      });
    }

    // 3D Underwater Air Bubbles / Luminous Abyss Dust
    const bubbleCount = 130;
    const bubblePositions = new Float32Array(bubbleCount * 3);
    const bubbleSpeeds = new Float32Array(bubbleCount);
    for (let i = 0; i < bubbleCount; i++) {
      bubblePositions[i * 3] = (Math.random() - 0.5) * 28;
      bubblePositions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      bubblePositions[i * 3 + 2] = (Math.random() - 0.5) * 12;
      bubbleSpeeds[i] = 0.008 + Math.random() * 0.022;
    }
    const bubbleGeo = new THREE.BufferGeometry();
    bubbleGeo.setAttribute('position', new THREE.BufferAttribute(bubblePositions, 3));
    const bubbleMat = new THREE.PointsMaterial({
      color: 0xbcf4ff,
      size: 0.14,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const bubblesPoints = new THREE.Points(bubbleGeo, bubbleMat);
    scene.add(bubblesPoints);

    // 3D Abyss of Time Mechanical Clock Ring floating in background space
    const ringGroup = new THREE.Group();
    ringGroup.position.set(4.5, 0.2, -5.5);
    scene.add(ringGroup);

    const outerRing = new THREE.Mesh(
      new THREE.RingGeometry(5.6, 5.72, 64),
      new THREE.MeshBasicMaterial({ color: 0xffd54f, transparent: true, opacity: 0.18, side: THREE.DoubleSide })
    );
    const innerRing = new THREE.Mesh(
      new THREE.RingGeometry(4.2, 4.26, 48),
      new THREE.MeshBasicMaterial({ color: 0xff1744, transparent: true, opacity: 0.2, side: THREE.DoubleSide })
    );
    ringGroup.add(outerRing, innerRing);

    // Mouse parallax tracking
    const mouseTarget = new THREE.Vector2(0, 0);
    const mouseSmooth = new THREE.Vector2(0, 0);
    const onPointerMove = (e: PointerEvent) => {
      mouseTarget.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseTarget.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      const dpr = window.innerWidth < 768 ? 1 : 1.5;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dpr));
      renderer.setSize(window.innerWidth, window.innerHeight);
      uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', onResize);

    // Smooth color lerp targets
    const targetDeep = new THREE.Color();
    const targetMid = new THREE.Color();
    const targetAccent = new THREE.Color();
    const targetRay = new THREE.Color();
    const targetShard = new THREE.Color();
    const targetShard2 = new THREE.Color();

    renderer.autoClear = false;
    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const { theme: curTheme, orgia: isOrgia, screen: curScreen, activeMenuIndex: menuIdx } = stateRef.current;
      const pal = THEME_PALETTES[curTheme];

      if (!reducedMotion) {
        uniforms.uTime.value += dt;
      }
      uniforms.uOrgia.value += ((isOrgia ? 1 : 0) - uniforms.uOrgia.value) * (reducedMotion ? 1 : 0.06);

      // Smoothly transition shader & 3D shard colors on theme change
      targetDeep.set(pal.deep);
      targetMid.set(pal.mid);
      targetAccent.set(pal.accent);
      targetRay.set(pal.ray);
      targetShard.set(pal.shard);
      targetShard2.set(pal.shard2);

      const lerpStep = reducedMotion ? 1 : 0.05;
      uniforms.uColorDeep.value.lerp(targetDeep, lerpStep);
      uniforms.uColorMid.value.lerp(targetMid, lerpStep);
      uniforms.uColorAccent.value.lerp(targetAccent, lerpStep);
      uniforms.uColorRay.value.lerp(targetRay, lerpStep);
      shardMatPrimary.color.lerp(targetShard, lerpStep);
      shardMatSecondary.color.lerp(targetShard2, lerpStep);

      if (reducedMotion) {
        mouseSmooth.set(0, 0);
      } else {
        mouseSmooth.lerp(mouseTarget, 0.06);
      }
      uniforms.uMouse.value.copy(mouseSmooth);

      // 3D Camera pans dynamically per hovered menu item & screen just like Persona 3 Reload!
      const menuOffset = reducedMotion ? 0 : (menuIdx - 2) * 0.55;
      const camTargetX = curScreen === 'menu' ? mouseSmooth.x * 0.95 + menuOffset * 0.45 : -2.2 + mouseSmooth.x * 0.45;
      const camTargetY = curScreen === 'menu' ? mouseSmooth.y * 0.6 - menuOffset * 0.35 : 0.6 + mouseSmooth.y * 0.35;
      const camTargetZ = curScreen === 'menu' ? 14 - Math.abs(menuOffset) * 0.35 : 11.8;
      camera.position.x += (camTargetX - camera.position.x) * (reducedMotion ? 1 : 0.05);
      camera.position.y += (camTargetY - camera.position.y) * (reducedMotion ? 1 : 0.05);
      camera.position.z += (camTargetZ - camera.position.z) * (reducedMotion ? 1 : 0.05);
      camera.lookAt(0, 0, 0);

      const speedMult = reducedMotion ? 0 : isOrgia ? 2.4 : 1.0;

      if (speedMult > 0) {
        // Animate 3D Shards
        for (let i = 0; i < shardItems.length; i++) {
          const s = shardItems[i];
          s.mesh.position.y += s.vy * speedMult;
          s.mesh.rotation.x += s.rx * speedMult;
          s.mesh.rotation.y += s.ry * speedMult;
          s.mesh.rotation.z += s.rz * speedMult;
          if (s.mesh.position.y > 9.5) s.mesh.position.y = -9.5;
        }

        // Animate Rising Bubbles
        const posAttr = bubbleGeo.getAttribute('position') as THREE.BufferAttribute;
        for (let i = 0; i < bubbleCount; i++) {
          let y = posAttr.getY(i) + bubbleSpeeds[i] * speedMult;
          const x = posAttr.getX(i) + Math.sin(uniforms.uTime.value * 1.2 + i) * 0.004;
          if (y > 9.5) y = -9.5;
          posAttr.setXY(i, x, y);
        }
        posAttr.needsUpdate = true;

        // Rotate Abyss Clock Rings
        ringGroup.rotation.z -= 0.002 * speedMult;
        ringGroup.rotation.y = Math.sin(uniforms.uTime.value * 0.25) * 0.22;
      }

      renderer.clear();
      renderer.render(bgScene, bgCamera);
      renderer.clearDepth();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      motionQuery.removeEventListener('change', onMotionChange);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      shardGeo.dispose();
      shardMatPrimary.dispose();
      shardMatWire.dispose();
      shardMatSecondary.dispose();
      bubbleGeo.dispose();
      bubbleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`p3-webgl-host ${webglFailed ? 'p3-webgl-fallback' : ''}`}
      aria-hidden="true"
    />
  );
};
