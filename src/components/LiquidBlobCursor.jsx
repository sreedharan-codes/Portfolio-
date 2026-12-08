import { useEffect, useRef } from 'react';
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
    vec2 backUv = clamp(vUv - vel * uDt * uTexelSize * 24.0, vec2(0.002), vec2(0.998));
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

    // Directional wake + slight outward pop impulse so the blob blooms immediately on move
    vec2 radialDir = dist > 0.0001 ? normalize(diff) : vec2(0.0);
    vec2 impulse = uDelta * splat + radialDir * (uSpeed * 0.16 * splat);
    vec2 nextVel = clamp(base.xy + impulse, vec2(-4.0), vec2(4.0));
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
    float div = 0.5 * (R - L + T - B);
    gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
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
    float p = 0.25 * (L + R + B + T - div);
    gl_FragColor = vec4(p, 0.0, 0.0, 1.0);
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

const DISPLAY_FRAG = `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uVelocity;

  void main() {
    vec2 vel = texture2D(uVelocity, vUv).xy;
    float mag = length(vel);
    // Razor-sharp hard-edged liquid contour (matches Lando's step-thresholded fluid silhouette)
    float mask = smoothstep(0.11, 0.14, mag);
    if (mask < 0.005) discard;
    gl_FragColor = vec4(1.0, 1.0, 1.0, mask);
  }
`;

/**
 * 2D Navier-Stokes WebGL fluid cursor rendered in pure white over mix-blend-mode: difference,
 * producing an organic, hard-edged negative/inverted liquid blob whenever the cursor moves.
 */
export default function LiquidBlobCursor() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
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
    const FBO_SCALE = 0.13;

    const createTarget = (w, h, filter = THREE.LinearFilter) =>
      new THREE.WebGLRenderTarget(w, h, {
        type: simType,
        format: THREE.RGBAFormat,
        minFilter: filter,
        magFilter: filter,
        depthBuffer: false,
        stencilBuffer: false,
      });

    let vw = window.innerWidth || 1440;
    let vh = window.innerHeight || 900;
    let fboW = Math.max(64, Math.round(vw * FBO_SCALE));
    let fboH = Math.max(64, Math.round(vh * FBO_SCALE));

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(vw, vh, false);
    renderer.setClearColor(0x000000, 0);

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
        uDissipation: { value: 0.952 },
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
        uRadius: { value: 0.085 },
        uAspect: { value: vw / vh },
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
      fragmentShader: DISPLAY_FRAG,
      uniforms: {
        uVelocity: { value: null },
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

    const pointer = {
      x: 0.5,
      y: 0.5,
      prevX: 0.5,
      prevY: 0.5,
      hasMoved: false,
      dirty: false,
      idleFrames: 120,
    };

    let rafId = null;

    const handlePointerMove = (e) => {
      // Pause global negative blob while hovering/dragging inside the About portrait liquid reveal
      if (e.target?.closest?.('[data-liquid-reveal]')) {
        pointer.hasMoved = false;
        return;
      }

      const nx = e.clientX / (vw || 1);
      const ny = 1.0 - e.clientY / (vh || 1);

      if (!pointer.hasMoved) {
        // Seed slight initial pop right where pointer enters/moves
        pointer.prevX = nx - 0.008;
        pointer.prevY = ny - 0.008;
        pointer.hasMoved = true;
      }

      pointer.x = nx;
      pointer.y = ny;
      pointer.dirty = true;
      pointer.idleFrames = 0;

      if (rafId === null) {
        rafId = requestAnimationFrame(step);
      }
    };

    const handleResize = () => {
      vw = window.innerWidth || 1440;
      vh = window.innerHeight || 900;
      fboW = Math.max(64, Math.round(vw * FBO_SCALE));
      fboH = Math.max(64, Math.round(vh * FBO_SCALE));

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(vw, vh, false);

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
      splatMat.uniforms.uAspect.value = vw / vh;
    };

    const step = () => {
      // 1. Inject force when pointer moved
      if (pointer.dirty) {
        const dx = pointer.x - pointer.prevX;
        const dy = pointer.y - pointer.prevY;
        const speed = Math.hypot(dx * (vw / vh), dy);
        const clampedSpeed = Math.min(speed, 0.14);

        // Give even gentle cursor motion enough lift to pop out cleanly
        const forceScale = 34.0;
        const popBoost = speed > 0.0005 ? Math.max(0.22, clampedSpeed * 12.0) : 0;

        splatMat.uniforms.uTarget.value = velA.texture;
        splatMat.uniforms.uPoint.value.set(pointer.x, pointer.y);
        splatMat.uniforms.uDelta.value.set(dx * forceScale, dy * forceScale);
        splatMat.uniforms.uRadius.value = 0.072 + Math.min(clampedSpeed * 0.45, 0.055);
        splatMat.uniforms.uSpeed.value = popBoost;

        runPass(splatMat, velB);
        [velA, velB] = [velB, velA];

        pointer.prevX = pointer.x;
        pointer.prevY = pointer.y;
        pointer.dirty = false;
      } else {
        pointer.idleFrames += 1;
      }

      // 2. Divergence
      divMat.uniforms.uVelocity.value = velA.texture;
      runPass(divMat, divTarget);

      // 3. Poisson Pressure Solver (6 Jacobi iterations for swirling curls & droplets)
      pressMat.uniforms.uDivergence.value = divTarget.texture;
      for (let i = 0; i < 6; i += 1) {
        pressMat.uniforms.uPressure.value = pressA.texture;
        runPass(pressMat, pressB);
        [pressA, pressB] = [pressB, pressA];
      }

      // 4. Gradient Subtraction (incompressible liquid motion)
      gradMat.uniforms.uPressure.value = pressA.texture;
      gradMat.uniforms.uVelocity.value = velA.texture;
      runPass(gradMat, velB);
      [velA, velB] = [velB, velA];

      // 5. Advection with smooth dissipation
      advectMat.uniforms.uVelocity.value = velA.texture;
      runPass(advectMat, velB);
      [velA, velB] = [velB, velA];

      // 6. Render sharp-edged white fluid silhouette to screen (difference blend inverts page!)
      displayMat.uniforms.uVelocity.value = velA.texture;
      quadMesh.material = displayMat;
      renderer.setRenderTarget(null);
      renderer.clear();
      renderer.render(scene, camera);

      if (pointer.idleFrames < 105) {
        rafId = requestAnimationFrame(step);
      } else {
        // Fully dissipated: clear canvas once and sleep until next pointer movement
        renderer.setRenderTarget(null);
        renderer.clear();
        rafId = null;
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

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
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="liquid-blob-cursor"
      aria-hidden="true"
    />
  );
}
