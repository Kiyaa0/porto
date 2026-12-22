import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { AOA_DATA, type AoaCharacter } from '../data/portfolioData';
import { p3Audio } from '../lib/audio';

interface AllOutAttackProps {
  open: boolean;
  character: AoaCharacter;
  onSwitchChar: (next: AoaCharacter) => void;
  onClose: () => void;
}

type AoaPhase = 'cutin' | 'rush' | 'finisher';

export const AllOutAttack: React.FC<AllOutAttackProps> = ({
  open,
  character,
  onSwitchChar,
  onClose
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<AoaPhase>('cutin');
  const [flash, setFlash] = useState(false);
  const [runKey, setRunKey] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const data = AOA_DATA[character];

  useEffect(() => {
    if (!open) return;

    if (prefersReducedMotion) {
      // WCAG SC 2.3.1 & SC 2.2.2: skip rapid rush/flash-bang for reduced-motion users
      setPhase('finisher');
      setFlash(false);
      p3Audio.playSelect();
      return;
    }

    setPhase('cutin');
    setFlash(false);
    p3Audio.playSelect();

    const t1 = window.setTimeout(() => {
      setPhase('rush');
      p3Audio.playSelect();
    }, 450);

    const t2 = window.setTimeout(() => p3Audio.playHover(), 640);
    const t3 = window.setTimeout(() => p3Audio.playSelect(), 820);

    const t4 = window.setTimeout(() => {
      setFlash(true);
      p3Audio.playSelect();
    }, 1020);

    const t5 = window.setTimeout(() => {
      setPhase('finisher');
    }, 1110);

    const t6 = window.setTimeout(() => {
      setFlash(false);
    }, 1480);

    return () => {
      [t1, t2, t3, t4, t5, t6].forEach((t) => window.clearTimeout(t));
    };
  }, [open, character, runKey, prefersReducedMotion]);

  useEffect(() => {
    if (open && phase === 'finisher') {
      closeBtnRef.current?.focus();
    }
  }, [open, phase]);

  // Stage 2: High-Speed Tactical Rush Canvas Animation
  useEffect(() => {
    if (!open || phase !== 'rush') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w;
    canvas.height = h;
    const isMetis = character === 'metis';

    const slashes = Array.from({ length: 24 }, () => ({
      len: 180 + Math.random() * 480,
      angle: (Math.random() - 0.5) * 1.4,
      width: 3 + Math.random() * 14,
      col:
        Math.random() > 0.55
          ? isMetis
            ? '#ff1744'
            : '#ffd54f'
          : Math.random() > 0.5
          ? '#22b8ff'
          : '#ffffff'
    }));

    const puffs = Array.from({ length: 18 }, () => ({
      x: w * 0.5 + (Math.random() - 0.5) * w * 0.55,
      y: h * 0.5 + (Math.random() - 0.5) * h * 0.45,
      r: 25 + Math.random() * 75,
      vx: (Math.random() - 0.5) * 16,
      vy: (Math.random() - 0.5) * 14
    }));

    let raf = 0;
    let frame = 0;
    const tick = () => {
      frame++;
      ctx.clearRect(0, 0, w, h);

      for (const p of puffs) {
        p.x += p.vx;
        p.y += p.vy;
        p.r += 3.5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = frame % 2 === 0 ? 'rgba(255,255,255,0.22)' : 'rgba(255,23,68,0.28)';
        ctx.fill();
      }

      for (const s of slashes) {
        ctx.save();
        ctx.translate(Math.random() * w, Math.random() * h);
        ctx.rotate(s.angle);
        ctx.fillStyle = s.col;
        ctx.beginPath();
        ctx.moveTo(-s.len * 0.5, 0);
        ctx.lineTo(0, -s.width);
        ctx.lineTo(s.len * 0.5, 0);
        ctx.lineTo(0, s.width);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      if (frame % 3 === 0) {
        ctx.save();
        ctx.translate(
          w * 0.5 + (Math.random() - 0.5) * 160,
          h * 0.5 + (Math.random() - 0.5) * 120
        );
        ctx.fillStyle = '#ffffff';
        for (let k = 0; k < 8; k++) {
          ctx.rotate(Math.PI / 4);
          ctx.fillRect(-4, -140, 8, 280);
        }
        ctx.restore();
      }

      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, [open, phase, character]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={`p3-aoa-root ${character === 'metis' ? 'aoa-metis' : ''}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => {
            if (!(e.target as HTMLElement).closest('.aoa-ctrl-bar')) {
              p3Audio.playSelect();
              onClose();
            }
          }}
          role="dialog"
          aria-modal="true"
          aria-label="All-Out Attack Finisher"
        >
          {/* STAGE 1: Glass Eye Cut-In */}
          {phase === 'cutin' && (
            <motion.div
              key={`cutin-${runKey}`}
              className="aoa-cutin-strip"
              initial={{ scaleY: 0, skewY: -4 }}
              animate={{ scaleY: 1, skewY: -4 }}
              exit={{ scaleY: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.img
                src={data.cutinGlass}
                alt=""
                className="aoa-cutin-eye"
                initial={{ scale: 1.32, x: -60 }}
                animate={{ scale: 1.06, x: 24 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              />
              <div className="aoa-cutin-label">{data.cutinText}</div>
            </motion.div>
          )}

          {/* STAGE 2: High-Speed Tactical Rush */}
          {phase === 'rush' && (
            <div className="aoa-rush-stage">
              <canvas ref={canvasRef} className="aoa-rush-canvas" />
              <div className="aoa-rush-words" aria-hidden="true">
                <span className="aoa-word w1">WEAK!!</span>
                <span className="aoa-word w2">CRITICAL!</span>
                <span className="aoa-word w3">LOCK ON!</span>
              </div>
            </div>
          )}

          {/* STAGE 3: Detonation Exposure Flash */}
          {flash && <div className="aoa-flash-bang" />}

          {/* STAGE 4 & 5: Official Finisher Splash Screen */}
          {phase === 'finisher' && (
            <motion.div
              key={`fin-${character}-${runKey}`}
              className="aoa-finisher"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.12 }}
            >
              <div className="aoa-halftone" />
              <div className="aoa-starburst" />
              <motion.div
                className="aoa-slash-blue"
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.div
                className="aoa-slash-crimson"
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                transition={{ duration: 0.38, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.div
                className="aoa-slash-gold"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              />
              <div className="aoa-slash-navy" />
              <div className="aoa-target-ring" />

              {/* Official Aigis / Metis Finisher Pose Slam */}
              <motion.div
                className="aoa-pose-wrap"
                initial={{ opacity: 0, x: 220, y: 140, scale: 1.2 }}
                animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              >
                <img src={data.a1} alt="" className="aoa-pose-ghost" />
                <img src={data.a1} alt="" className="aoa-pose-img aoa-pose-a1" />
                <motion.img
                  src={data.a2}
                  alt={data.kicker}
                  className="aoa-pose-img aoa-pose-a2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.88 }}
                  transition={{ duration: 0.7, delay: 0.22 }}
                />
              </motion.div>

              {/* Official Finisher Typography ("TARGET NEUTRALIZED." — screen blended!) */}
              <motion.div
                className="aoa-quote-plate"
                initial={{ opacity: 0, x: -160, skewX: -8, scale: 1.15 }}
                animate={{ opacity: 1, x: 0, skewX: -8, scale: 1 }}
                transition={{ type: 'spring', stiffness: 420, damping: 26, delay: 0.22 }}
              >
                <div className="aoa-quote-kicker">{data.kicker}</div>
                <img src={data.finishText} alt="TARGET NEUTRALIZED." className="aoa-quote-img" />
              </motion.div>

              <div className="aoa-ctrl-bar">
                <button
                  type="button"
                  className="aoa-ctrl-btn"
                  onMouseEnter={() => p3Audio.playHover()}
                  onClick={(e) => {
                    e.stopPropagation();
                    p3Audio.playSelect();
                    onSwitchChar(character === 'aigis' ? 'metis' : 'aigis');
                    setRunKey((k) => k + 1);
                  }}
                >
                  {data.switchLabel}
                </button>
                <button
                  type="button"
                  className="aoa-ctrl-btn"
                  onMouseEnter={() => p3Audio.playHover()}
                  onClick={(e) => {
                    e.stopPropagation();
                    p3Audio.playSelect();
                    setRunKey((k) => k + 1);
                  }}
                >
                  REPLAY
                </button>
                <button
                  ref={closeBtnRef}
                  type="button"
                  className="aoa-ctrl-btn ctrl-close"
                  onMouseEnter={() => p3Audio.playHover()}
                  onClick={(e) => {
                    e.stopPropagation();
                    p3Audio.playSelect();
                    onClose();
                  }}
                >
                  CONTINUE [ESC]
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
