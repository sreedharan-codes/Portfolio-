import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const QUAD_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = position.xy * 0.5 + 0.5;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const ADVECTION_FRAG = `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uVelocity;
  uniform vec2 uTexelSize;
  uniform float uDt;
  uniform float uDissipation;

  void main() {
    vec2 vel = texture2D(uVelocity, vUv).xy;
    vec2 backUv = clamp(vUv - vel * uDt * uTexelSize * 20.0, vec2(0.002), vec2(0.998));
    vec2 advected = texture2D(uVelocity, backUv).xy * uDissipation;
    gl_FragColor = vec4(advected, 0.0, 1.0);
  }
`;

const SPLAT_FRAG = `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uTarget;
  uniform vec2 uPoint;
  uniform vec2 uDelta;
  uniform float uRadius;
  uniform float uAspect;
  uniform float uSpeed;

  void main() {
    vec4 base = texture2D(uTarget, vUv);
    vec2 diff = vUv - uPoint;
    diff.x *= uAspect;
    float dist = length(diff);
    float falloff = max(0.0, 1.0 - dist / uRadius);
    float splat = falloff * falloff;

    vec2 radialDir = dist > 0.0001 ? normalize(diff) : vec2(0.0);
    vec2 impulse = uDelta * splat + radialDir * (uSpeed * 0.22 * splat);
    vec2 nextVel = clamp(base.xy + impulse, vec2(-4.5), vec2(4.5));
    gl_FragColor = vec4(nextVel, 0.0, 1.0);
  }
`;

const DIVERGENCE_FRAG = `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uVelocity;
  uniform vec2 uTexelSize;

  void main() {
    float L = texture2D(uVelocity, vUv - vec2(uTexelSize.x, 0.0)).x;
    float R = texture2D(uVelocity, vUv + vec2(uTexelSize.x, 0.0)).x;
    float B = texture2D(uVelocity, vUv - vec2(0.0, uTexelSize.y)).y;
    float T = texture2D(uVelocity, vUv + vec2(0.0, uTexelSize.y)).y;
    gl_FragColor = vec4(0.5 * (R - L + T - B), 0.0, 0.0, 1.0);
  }
`;

const PRESSURE_FRAG = `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uPressure;
  uniform sampler2D uDivergence;
  uniform vec2 uTexelSize;

  void main() {
    float L = texture2D(uPressure, vUv - vec2(uTexelSize.x, 0.0)).x;
    float R = texture2D(uPressure, vUv + vec2(uTexelSize.x, 0.0)).x;
    float B = texture2D(uPressure, vUv - vec2(0.0, uTexelSize.y)).x;
    float T = texture2D(uPressure, vUv + vec2(0.0, uTexelSize.y)).x;
    float div = texture2D(uDivergence, vUv).x;
    gl_FragColor = vec4(0.25 * (L + R + B + T - div), 0.0, 0.0, 1.0);
  }
`;

const GRADIENT_FRAG = `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uPressure;
  uniform sampler2D uVelocity;
  uniform vec2 uTexelSize;

  void main() {
    float L = texture2D(uPressure, vUv - vec2(uTexelSize.x, 0.0)).x;
    float R = texture2D(uPressure, vUv + vec2(uTexelSize.x, 0.0)).x;
    float B = texture2D(uPressure, vUv - vec2(0.0, uTexelSize.y)).x;
    float T = texture2D(uPressure, vUv + vec2(0.0, uTexelSize.y)).x;
    vec2 vel = texture2D(uVelocity, vUv).xy;
    vel -= 0.5 * vec2(R - L, T - B);
    gl_FragColor = vec4(vel, 0.0, 1.0);
  }
`;

const REVEAL_DISPLAY_FRAG = `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uVelocity;
  uniform sampler2D uTopTex;
  uniform sampler2D uRevealTex;
  uniform float uCanvasAspect;
  uniform float uTopAspect;
  uniform float uRevealAspect;
  uniform float uReady;

  vec2 getCoverUv(vec2 uv, float containerAspect, float imageAspect) {
    vec2 s = vec2(1.0);
    if (containerAspect > imageAspect) {
      s.y = imageAspect / containerAspect;
    } else {
      s.x = containerAspect / imageAspect;
    }
    return (uv - 0.5) * s + 0.5;
  }

  void main() {
    if (uReady < 0.5) {
      gl_FragColor = vec4(0.0);
      return;
    }
    vec2 topUv = getCoverUv(vUv, uCanvasAspect, uTopAspect);
    vec2 revUv = getCoverUv(vUv, uCanvasAspect, uRevealAspect);

    vec4 topCol = texture2D(uTopTex, topUv);
    vec4 revCol = texture2D(uRevealTex, revUv);

    float mag = length(texture2D(uVelocity, vUv).xy);
    float mask = smoothstep(0.085, 0.115, mag);

    gl_FragColor = mix(topCol, revCol, mask);
  }
`;

/**
 * Interactive dual-layer portrait canvas:
 * Layer 1 (topSrc) is displayed by default; moving or dragging the cursor across
 * the portrait generates a WebGL Navier-Stokes liquid blob that reveals Layer 2 (revealSrc).
 */
export default function AboutPortraitReveal({ topSrc, revealSrc, alt }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const [reducedMotionReveal, setReducedMotionReveal] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return undefined;
    }

    const gl = renderer.getContext();
    const isWebGL2 = renderer.capabilities.isWebGL2;
    const hasHalfFloat = isWebGL2
      ? Boolean(gl.getExtension('EXT_color_buffer_float'))
      : Boolean(gl.getExtension('OES_texture_half_float') && gl.getExtension('EXT_color_buffer_half_float'));

    if (!hasHalfFloat && !isWebGL2) {
      renderer.dispose();
      return undefined;
    }

    const simType = THREE.HalfFloatType;
    const FBO_RES = 140;

    const createTarget = (w, h, filter = THREE.LinearFilter) =>
      new THREE.WebGLRenderTarget(w, h, {
        type: simType,
        format: THREE.RGBAFormat,
        minFilter: filter,
        magFilter: filter,
        depthBuffer: false,
        stencilBuffer: false,
      });

    let cw = wrap.clientWidth || 420;
    let ch = wrap.clientHeight || 560;
    let aspect = cw / (ch || 1);
    let fboW = Math.max(80, Math.round(FBO_RES * aspect));
    let fboH = FBO_RES;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(cw, ch, false);

    let velA = createTarget(fboW, fboH, THREE.LinearFilter);
    let velB = createTarget(fboW, fboH, THREE.LinearFilter);
    let divTarget = createTarget(fboW, fboH, THREE.NearestFilter);
    let pressA = createTarget(fboW, fboH, THREE.NearestFilter);
    let pressB = createTarget(fboW, fboH, THREE.NearestFilter);

    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const scene = new THREE.Scene();
    const quadGeo = new THREE.PlaneGeometry(2, 2);
    const texel = new THREE.Vector2(1 / fboW, 1 / fboH);

    const advectMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERTEX,
      fragmentShader: ADVECTION_FRAG,
      uniforms: {
        uVelocity: { value: null },
        uTexelSize: { value: texel },
        uDt: { value: 0.016 },
        uDissipation: { value: 0.962 },
      },
      depthTest: false,
      depthWrite: false,
    });

    const splatMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERTEX,
      fragmentShader: SPLAT_FRAG,
      uniforms: {
        uTarget: { value: null },
        uPoint: { value: new THREE.Vector2(0.5, 0.5) },
        uDelta: { value: new THREE.Vector2(0, 0) },
        uRadius: { value: 0.16 },
        uAspect: { value: aspect },
        uSpeed: { value: 0 },
      },
      depthTest: false,
      depthWrite: false,
    });

    const divMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERTEX,
      fragmentShader: DIVERGENCE_FRAG,
      uniforms: {
        uVelocity: { value: null },
        uTexelSize: { value: texel },
      },
      depthTest: false,
      depthWrite: false,
    });

    const pressMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERTEX,
      fragmentShader: PRESSURE_FRAG,
      uniforms: {
        uPressure: { value: null },
        uDivergence: { value: null },
        uTexelSize: { value: texel },
      },
      depthTest: false,
      depthWrite: false,
    });

    const gradMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERTEX,
      fragmentShader: GRADIENT_FRAG,
      uniforms: {
        uPressure: { value: null },
        uVelocity: { value: null },
        uTexelSize: { value: texel },
      },
      depthTest: false,
      depthWrite: false,
    });

    const displayMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERTEX,
      fragmentShader: REVEAL_DISPLAY_FRAG,
      uniforms: {
        uVelocity: { value: null },
        uTopTex: { value: null },
        uRevealTex: { value: null },
        uCanvasAspect: { value: aspect },
        uTopAspect: { value: 0.75 },
        uRevealAspect: { value: 0.75 },
        uReady: { value: 0 },
      },
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });

    const quadMesh = new THREE.Mesh(quadGeo, displayMat);
    scene.add(quadMesh);

    const runPass = (material, target) => {
      quadMesh.material = material;
      renderer.setRenderTarget(target);
      renderer.render(scene, camera);
    };

    let disposed = false;
    let loadedCount = 0;
    let topTex = null;
    let revealTex = null;

    const renderStaticTop = () => {
      if (disposed || loadedCount < 2) return;
      displayMat.uniforms.uVelocity.value = velA.texture;
      quadMesh.material = displayMat;
      renderer.setRenderTarget(null);
      renderer.render(scene, camera);
    };

    const loader = new THREE.TextureLoader();
    loader.load(topSrc, (tex) => {
      if (disposed) {
        tex.dispose();
        return;
      }
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      topTex = tex;
      displayMat.uniforms.uTopTex.value = tex;
      if (tex.image?.width && tex.image?.height) {
        displayMat.uniforms.uTopAspect.value = tex.image.width / tex.image.height;
      }
      loadedCount += 1;
      if (loadedCount === 2) {
        displayMat.uniforms.uReady.value = 1;
        renderStaticTop();
      }
    });

    loader.load(revealSrc, (tex) => {
      if (disposed) {
        tex.dispose();
        return;
      }
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      revealTex = tex;
      displayMat.uniforms.uRevealTex.value = tex;
      if (tex.image?.width && tex.image?.height) {
        displayMat.uniforms.uRevealAspect.value = tex.image.width / tex.image.height;
      }
      loadedCount += 1;
      if (loadedCount === 2) {
        displayMat.uniforms.uReady.value = 1;
        renderStaticTop();
      }
    });

    const pointer = {
      x: 0.5,
      y: 0.5,
      prevX: 0.5,
      prevY: 0.5,
      hasPrev: false,
      dirty: false,
      idleFrames: 120,
    };

    let rafId = null;

    const step = () => {
      if (disposed) return;

      if (pointer.dirty) {
        const dx = pointer.x - pointer.prevX;
        const dy = pointer.y - pointer.prevY;
        const speed = Math.hypot(dx * aspect, dy);
        const clampedSpeed = Math.min(speed, 0.22);
        const forceScale = 26.0;
        const popBoost = speed > 0.0005 ? Math.max(0.28, clampedSpeed * 10.0) : 0;

        splatMat.uniforms.uTarget.value = velA.texture;
        splatMat.uniforms.uPoint.value.set(pointer.x, pointer.y);
        splatMat.uniforms.uDelta.value.set(dx * forceScale, dy * forceScale);
        splatMat.uniforms.uRadius.value = 0.14 + Math.min(clampedSpeed * 0.6, 0.1);
        splatMat.uniforms.uSpeed.value = popBoost;

        runPass(splatMat, velB);
        [velA, velB] = [velB, velA];

        pointer.prevX = pointer.x;
        pointer.prevY = pointer.y;
        pointer.dirty = false;
      } else {
        pointer.idleFrames += 1;
      }

      divMat.uniforms.uVelocity.value = velA.texture;
      runPass(divMat, divTarget);

      pressMat.uniforms.uDivergence.value = divTarget.texture;
      for (let i = 0; i < 6; i += 1) {
        pressMat.uniforms.uPressure.value = pressA.texture;
        runPass(pressMat, pressB);
        [pressA, pressB] = [pressB, pressA];
      }

      gradMat.uniforms.uPressure.value = pressA.texture;
      gradMat.uniforms.uVelocity.value = velA.texture;
      runPass(gradMat, velB);
      [velA, velB] = [velB, velA];

      advectMat.uniforms.uVelocity.value = velA.texture;
      runPass(advectMat, velB);
      [velA, velB] = [velB, velA];

      renderStaticTop();

      if (pointer.idleFrames < 135) {
        rafId = requestAnimationFrame(step);
      } else {
        rafId = null;
      }
    };

    const injectAtClientPoint = (clientX, clientY) => {
      const rect = wrap.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const nx = (clientX - rect.left) / rect.width;
      const ny = 1.0 - (clientY - rect.top) / rect.height;

      if (!pointer.hasPrev) {
        pointer.prevX = nx - 0.015;
        pointer.prevY = ny - 0.015;
        pointer.hasPrev = true;
      }

      pointer.x = nx;
      pointer.y = ny;
      pointer.dirty = true;
      pointer.idleFrames = 0;

      if (rafId === null) {
        rafId = requestAnimationFrame(step);
      }
    };

    const handlePointerMove = (e) => {
      injectAtClientPoint(e.clientX, e.clientY);
    };

    const handlePointerDown = (e) => {
      pointer.hasPrev = false;
      injectAtClientPoint(e.clientX, e.clientY);
    };

    const handlePointerLeave = () => {
      pointer.hasPrev = false;
    };

    const handleResize = () => {
      cw = wrap.clientWidth || 420;
      ch = wrap.clientHeight || 560;
      aspect = cw / (ch || 1);
      fboW = Math.max(80, Math.round(FBO_RES * aspect));
      fboH = FBO_RES;

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(cw, ch, false);

      velA.dispose();
      velB.dispose();
      divTarget.dispose();
      pressA.dispose();
      pressB.dispose();

      velA = createTarget(fboW, fboH, THREE.LinearFilter);
      velB = createTarget(fboW, fboH, THREE.LinearFilter);
      divTarget = createTarget(fboW, fboH, THREE.NearestFilter);
      pressA = createTarget(fboW, fboH, THREE.NearestFilter);
      pressB = createTarget(fboW, fboH, THREE.NearestFilter);

      texel.set(1 / fboW, 1 / fboH);
      splatMat.uniforms.uAspect.value = aspect;
      displayMat.uniforms.uCanvasAspect.value = aspect;
      renderStaticTop();
    };

    wrap.addEventListener('pointermove', handlePointerMove, { passive: true });
    wrap.addEventListener('pointerdown', handlePointerDown, { passive: true });
    wrap.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('resize', handleResize);

    return () => {
      disposed = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      wrap.removeEventListener('pointermove', handlePointerMove);
      wrap.removeEventListener('pointerdown', handlePointerDown);
      wrap.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', handleResize);

      if (topTex) topTex.dispose();
      if (revealTex) revealTex.dispose();
      quadGeo.dispose();
      advectMat.dispose();
      splatMat.dispose();
      divMat.dispose();
      pressMat.dispose();
      gradMat.dispose();
      displayMat.dispose();
      velA.dispose();
      velB.dispose();
      divTarget.dispose();
      pressA.dispose();
      pressB.dispose();
      renderer.dispose();
    };
  }, [topSrc, revealSrc]);

  return (
    <div
      ref={wrapRef}
      className="about-portrait-stage"
      data-liquid-reveal="true"
      onClick={() => setReducedMotionReveal((prev) => !prev)}
    >
      {/* Fallback image layer (visible prior to WebGL load or under reduced motion) */}
      <img
        src={reducedMotionReveal ? revealSrc : topSrc}
        alt={alt}
        className="about-portrait-img"
        draggable={false}
      />
      <canvas
        ref={canvasRef}
        className="about-portrait-canvas"
        aria-hidden="true"
      />
    </div>
  );
}
