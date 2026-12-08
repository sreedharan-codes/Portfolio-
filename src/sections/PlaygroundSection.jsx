import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Box, Gamepad2, Type } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitText from '../components/SplitText';
import ArrowIcon from '../components/ArrowIcon';

gsap.registerPlugin(ScrollTrigger);

function KineticTypeLab() {
  const [tracking, setTracking] = useState(4);
  const [skew, setSkew] = useState(-6);
  const [bounce, setBounce] = useState(true);

  return (
    <div className="lab-card">
      <div className="lab-card-head">
        <span className="hand-bracket-label">[ lab_01 / css motion ]</span>
        <Type size={16} />
      </div>
      <h3 className="lab-card-title">Kinetic Type Toy</h3>
      <div className="lab-stage lab-type-stage">
        <span
          className={`lab-type-specimen ${bounce ? 'is-bouncing' : ''}`}
          style={{
            letterSpacing: `${tracking}px`,
            transform: `skewX(${skew}deg)`,
          }}
        >
          SREE LAB
        </span>
      </div>
      <div className="lab-controls">
        <label className="lab-range-label">
          <span>Track: {tracking}px</span>
          <input
            type="range"
            min="-4"
            max="16"
            value={tracking}
            onChange={(e) => setTracking(Number(e.target.value))}
          />
        </label>
        <label className="lab-range-label">
          <span>Skew: {skew}deg</span>
          <input
            type="range"
            min="-18"
            max="18"
            value={skew}
            onChange={(e) => setSkew(Number(e.target.value))}
          />
        </label>
        <button
          type="button"
          className={`lab-toggle-btn ${bounce ? 'is-on' : ''}`}
          onClick={() => setBounce((prev) => !prev)}
        >
          {bounce ? 'Pulse: ON' : 'Pulse: OFF'}
        </button>
      </div>
    </div>
  );
}

function ParticleCanvasLab() {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const [burstCount, setBurstCount] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = null;

    const spawn = (x, y, count = 14) => {
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const speed = 0.8 + Math.random() * 2.4;
        particlesRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          radius: 2 + Math.random() * 3.5,
        });
      }
    };

    // Initial subtle ambient burst
    spawn(canvas.width / 2, canvas.height / 2, 16);

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const next = [];
      const fg =
        getComputedStyle(document.documentElement)
          .getPropertyValue('--fg')
          .trim() || '#9E86B8';

      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.97;
        p.vy *= 0.97;
        p.life -= 0.016;
        if (p.life > 0.02) {
          ctx.globalAlpha = p.life;
          ctx.fillStyle = fg;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
          next.push(p);
        }
      }
      ctx.globalAlpha = 1;
      particlesRef.current = next;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleBurst = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const y = ((e.clientY - rect.top) / rect.height) * canvas.height;

    for (let i = 0; i < 18; i += 1) {
      const angle = (Math.PI * 2 * i) / 18 + Math.random() * 0.35;
      const speed = 1 + Math.random() * 2.8;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        radius: 2.2 + Math.random() * 3.5,
      });
    }
    setBurstCount((c) => c + 1);
  };

  return (
    <div className="lab-card">
      <div className="lab-card-head">
        <span className="hand-bracket-label">[ lab_02 / js canvas ]</span>
        <Sparkles size={16} />
      </div>
      <h3 className="lab-card-title">Particle Burst Field</h3>
      <div className="lab-stage lab-canvas-stage">
        <canvas
          ref={canvasRef}
          width={320}
          height={150}
          className="lab-particle-canvas"
          onClick={handleBurst}
          aria-label="Click anywhere inside canvas to spawn particle burst"
        />
        <span className="lab-canvas-hint">
          Click canvas to spark ({burstCount} bursts)
        </span>
      </div>
    </div>
  );
}

function Cube3DLab() {
  const [rotX, setRotX] = useState(-22);
  const [rotY, setRotY] = useState(34);

  return (
    <div className="lab-card">
      <div className="lab-card-head">
        <span className="hand-bracket-label">[ lab_03 / 3d space ]</span>
        <Box size={16} />
      </div>
      <h3 className="lab-card-title">3D CSS Perspective Cube</h3>
      <div className="lab-stage lab-cube-stage">
        <div
          className="lab-cube"
          style={{ transform: `rotateX(${rotX}deg) rotateY(${rotY}deg)` }}
        >
          <span className="cube-face face-front">01</span>
          <span className="cube-face face-back">02</span>
          <span className="cube-face face-right">03</span>
          <span className="cube-face face-left">04</span>
          <span className="cube-face face-top">TOP</span>
          <span className="cube-face face-bottom">BOT</span>
        </div>
      </div>
      <div className="lab-controls">
        <label className="lab-range-label">
          <span>X: {rotX}°</span>
          <input
            type="range"
            min="-180"
            max="180"
            value={rotX}
            onChange={(e) => setRotX(Number(e.target.value))}
          />
        </label>
        <label className="lab-range-label">
          <span>Y: {rotY}°</span>
          <input
            type="range"
            min="-180"
            max="180"
            value={rotY}
            onChange={(e) => setRotY(Number(e.target.value))}
          />
        </label>
      </div>
    </div>
  );
}

function MiniCatchGameLab() {
  const [playing, setPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [timeLeft, setTimeLeft] = useState(12);
  const [pos, setPos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setPlaying(false);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [playing]);

  useEffect(() => {
    if (score > best) setBest(score);
  }, [score, best]);

  const startGame = () => {
    setScore(0);
    setTimeLeft(12);
    setPlaying(true);
    setPos({
      x: 18 + Math.random() * 64,
      y: 22 + Math.random() * 56,
    });
  };

  const hitTarget = () => {
    if (!playing) return;
    setScore((s) => s + 1);
    setPos({
      x: 15 + Math.random() * 70,
      y: 20 + Math.random() * 60,
    });
  };

  return (
    <div className="lab-card">
      <div className="lab-card-head">
        <span className="hand-bracket-label">[ lab_04 / mini-game ]</span>
        <Gamepad2 size={16} />
      </div>
      <h3 className="lab-card-title">Dot Reflex Micro-Game</h3>
      <div className="lab-stage lab-game-stage">
        {playing ? (
          <>
            <div className="lab-game-hud">
              <span>Score: {score}</span>
              <span>{timeLeft}s</span>
            </div>
            <button
              type="button"
              className="lab-game-target"
              onClick={hitTarget}
              style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
              aria-label="Click target dot"
            />
          </>
        ) : (
          <div className="lab-game-idle">
            <p className="lab-game-stat">
              {timeLeft === 0 ? `Final Score: ${score} · ` : ''}Best: {best}
            </p>
            <button type="button" className="lab-toggle-btn is-on" onClick={startGame}>
              {timeLeft === 0 ? 'Play Again' : 'Start 12s Round'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function PlaygroundSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.lab-card', {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.playground-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="playground"
      ref={sectionRef}
      className="portfolio-section playground-section"
      aria-labelledby="playground-heading"
    >
      <div className="section-header-bar">
        <span className="hand-bracket-label">[ digital creative laboratory ]</span>
        <span className="section-rule" aria-hidden="true" />
        <span className="section-index-num">06</span>
      </div>

      <div className="section-title-row">
        <SplitText
          as="h2"
          id="playground-heading"
          className="section-display-title"
          text="My Creative Playground"
          delay={34}
        />

        <Link to="/archive" className="section-inline-link" data-cursor="CANVAS">
          <span>Open 2D Infinite Ideas Canvas</span>
          <ArrowIcon width={18} height={10} />
        </Link>
      </div>

      <div className="playground-grid">
        <KineticTypeLab />
        <ParticleCanvasLab />
        <Cube3DLab />
        <MiniCatchGameLab />
      </div>
    </section>
  );
}
