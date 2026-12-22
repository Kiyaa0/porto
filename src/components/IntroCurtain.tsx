import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { SEES_ROSTER } from '../data/portfolioData';
import { p3Audio } from '../lib/audio';

interface IntroCurtainProps {
  onDismiss: () => void;
}

export const IntroCurtain: React.FC<IntroCurtainProps> = ({ onDismiss }) => {
  const aigisGlass = SEES_ROSTER[0].glass;
  const ctaRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    ctaRef.current?.focus();
  }, []);

  return (
    <motion.div
      className="p3-intro"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.09, filter: 'brightness(1.4)' }}
      transition={{ duration: 0.55, ease: [0.77, 0, 0.175, 1] }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          p3Audio.playSelect();
          onDismiss();
        }
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="p3-intro-title"
    >
      <div className="p3-intro-aigis-shard" aria-hidden="true">
        <img src={aigisGlass} alt="" className="intro-glass-img" />
      </div>

      <div className="p3-intro-clock" aria-hidden="true">
        <svg viewBox="0 0 240 240" className="intro-clock-svg">
          <circle cx="120" cy="120" r="108" className="clock-ring-outer" />
          <circle cx="120" cy="120" r="92" className="clock-ring-inner" />
          <circle cx="120" cy="120" r="76" className="clock-ring-mech" />
          <g className="clock-ticks">
            <line x1="120" y1="16" x2="120" y2="30" />
            <line x1="224" y1="120" x2="210" y2="120" />
            <line x1="120" y1="224" x2="120" y2="210" />
            <line x1="16" y1="120" x2="30" y2="120" />
          </g>
          <text x="120" y="50" textAnchor="middle" className="clock-roman">XII</text>
          <text x="192" y="126" textAnchor="middle" className="clock-roman">III</text>
          <text x="120" y="202" textAnchor="middle" className="clock-roman">VI</text>
          <text x="48" y="126" textAnchor="middle" className="clock-roman">IX</text>
          <line x1="120" y1="120" x2="120" y2="56" className="clock-hand-hour" />
          <line x1="120" y1="120" x2="120" y2="36" className="clock-hand-min" />
          <circle cx="120" cy="120" r="5.5" className="clock-center" />
        </svg>
      </div>

      <motion.div
        className="p3-intro-content"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="p3-intro-memento">EPISODE AIGIS : THE ANSWER // MEMENTO MORI</p>
        <h1 id="p3-intro-title" className="p3-intro-title" data-text="RIZKI // PORTFOLIO">
          RIZKI // PORTFOLIO
        </h1>
        <p className="p3-intro-sub">ABYSS OF TIME &bull; FULL-STACK ENGINEERING &amp; MOTION UI</p>
        <motion.button
          ref={ctaRef}
          type="button"
          className="p3-intro-btn"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onMouseEnter={() => p3Audio.playHover()}
          onClick={() => {
            p3Audio.playSelect();
            onDismiss();
          }}
        >
          <span className="p3-intro-btn-bg" />
          <span className="p3-intro-btn-text">DIVE INTO THE ABYSS</span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
};
