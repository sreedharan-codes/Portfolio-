import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import FOG from 'vanta/dist/vanta.fog.min';
import { useTheme } from '../hooks/useTheme';

function hexToInt(hex) {
  return parseInt(hex.replace('#', ''), 16);
}

function getBlendedMidtone(bgHex, fgHex) {
  const c = new THREE.Color(bgHex);
  c.lerp(new THREE.Color(fgHex), 0.35);
  return c.getHex();
}

/**
 * Ambient WebGL fog layer via Vanta.js (cursor-free, theme-synchronized).
 */
export default function VantaFogBackdrop() {
  const containerRef = useRef(null);
  const effectRef = useRef(null);
  const { currentTheme } = useTheme();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return undefined;

    if (typeof window !== 'undefined' && !window.THREE) {
      window.THREE = THREE;
    }

    const createFog =
      typeof FOG === 'function'
        ? FOG
        : typeof FOG?.default === 'function'
          ? FOG.default
          : window.VANTA?.FOG;

    if (typeof createFog !== 'function') {
      return undefined;
    }

    try {
      effectRef.current = createFog({
        el,
        THREE,
        mouseControls: false,
        touchControls: false,
        gyroControls: false,
        minHeight: 200.0,
        minWidth: 200.0,
        highlightColor: hexToInt(currentTheme.fg),
        midtoneColor: getBlendedMidtone(currentTheme.bg, currentTheme.fg),
        lowlightColor: hexToInt(currentTheme.bg),
        baseColor: hexToInt(currentTheme.bg),
        blurFactor: 0.78,
        speed: 0.65,
        zoom: 0.9,
      });
    } catch (err) {
      console.warn('Vanta fog fallback:', err);
      effectRef.current = null;
    }

    return () => {
      if (effectRef.current) {
        effectRef.current.destroy();
        effectRef.current = null;
      }
    };
    // Initialize once; subsequent palette switches call setOptions below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!effectRef.current) return;
    try {
      effectRef.current.setOptions({
        highlightColor: hexToInt(currentTheme.fg),
        midtoneColor: getBlendedMidtone(currentTheme.bg, currentTheme.fg),
        lowlightColor: hexToInt(currentTheme.bg),
        baseColor: hexToInt(currentTheme.bg),
      });
    } catch {
      // Ignore WebGL setOptions errors on destroyed instances
    }
  }, [currentTheme]);

  return <div ref={containerRef} className="vanta-fog-layer" aria-hidden="true" />;
}
