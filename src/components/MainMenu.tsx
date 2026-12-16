import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Users, Shuffle, X } from 'lucide-react';
import {
  MENU_ITEMS,
  SEES_ROSTER,
  type ScreenId,
  type SeesMember
} from '../data/portfolioData';
import { p3Audio } from '../lib/audio';

interface MainMenuProps {
  activeMenuIndex: number;
  activeCharIndex: number;
  partyOpen: boolean;
  onHoverMenu: (index: number) => void;
  onSelectScreen: (screen: ScreenId, label: string) => void;
  onSelectChar: (index: number) => void;
  onToggleParty: (open: boolean) => void;
}

export const MainMenu: React.FC<MainMenuProps> = ({
  activeMenuIndex,
  activeCharIndex,
  partyOpen,
  onHoverMenu,
  onSelectScreen,
  onSelectChar,
  onToggleParty
}) => {
  const member: SeesMember = SEES_ROSTER[activeCharIndex];
  const activeMenu = MENU_ITEMS[activeMenuIndex];
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setParallax({ x: nx, y: ny });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  const handleRandomChar = () => {
    p3Audio.playSelect();
    let next = activeCharIndex;
    while (next === activeCharIndex) {
      next = Math.floor(Math.random() * SEES_ROSTER.length);
    }
    onSelectChar(next);
  };

  return (
    <main className="p3-menu-root">
      {/* Giant Slanted Kinetic Atlus Watermark */}
      <div
        className="p3-watermark"
        style={{
          transform: `rotate(-11deg) scale(1.12) translate3d(${parallax.x * -24}px, ${parallax.y * -14}px, 0)`
        }}
        aria-hidden="true"
      >
        <span className="p3-wm-stroke">{activeMenu.watermarkTop}</span>
        <span className="p3-wm-solid">{activeMenu.watermarkBot}</span>
      </div>

      {/* Left/Center-Left: Pure Submerged Official 3-Layer Character Stage (NO BOXES!) */}
      <div className="p3-char-stage" aria-hidden="true">
        {/* Diagonal Glass Eye Reflection Shard */}
        <motion.div
          key={`glass-${member.id}`}
          className="p3-glass-shard"
          initial={{ opacity: 0, x: -50, scale: 0.94 }}
          animate={{ opacity: 0.42, x: 0, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          style={{
            borderTopColor: member.accent,
            transform: `rotate(-7deg) translate3d(${parallax.x * 10}px, ${parallax.y * 8}px, 0)`
          }}
        >
          <img src={member.glass} alt="" className="p3-glass-shard-img" />
        </motion.div>

        {/* Official Layered Submerged Portrait (Shadow + Main with 3D depth separation!) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={member.id}
            className="p3-char-float"
            initial={{ opacity: 0, x: -46, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 30, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          >
            <img
              src={member.shadow}
              alt=""
              className="p3-char-shadow"
              style={{
                transform: `translate3d(calc(-50% - 18px + ${parallax.x * 28}px), ${10 + parallax.y * 16}px, 0)`,
                filter: `drop-shadow(0 0 32px ${member.accent}66)`
              }}
            />
            <img
              src={member.main}
              alt={member.fullName}
              className="p3-char-main"
              style={{
                transform: `translate3d(calc(-50% + ${parallax.x * 14}px), ${parallax.y * 8}px, 0)`
              }}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Right-Center: ICONIC ZERO-SLOP PERSONA 3 RELOAD SLANTED COMMAND LIST */}
      <nav className="p3-command-column" aria-label="Episode Aigis Main Menu">
        {MENU_ITEMS.map((item, idx) => {
          const isActive = idx === activeMenuIndex;
          const dist = Math.abs(idx - activeMenuIndex);

          return (
            <motion.button
              key={item.id}
              type="button"
              className={`p3-cmd-row ${isActive ? 'is-active' : ''}`}
              initial={{ opacity: 0, x: 90 }}
              animate={{
                opacity: isActive ? 1 : Math.max(0.42, 1 - dist * 0.2),
                x: isActive ? item.offsetX - 24 : item.offsetX,
                rotate: isActive ? -1.2 : item.rot,
                scale: isActive ? 1.09 : 1
              }}
              transition={{ type: 'spring', stiffness: 460, damping: 28 }}
              onMouseEnter={() => {
                if (activeMenuIndex !== idx) {
                  p3Audio.playHover();
                  onHoverMenu(idx);
                }
              }}
              onClick={() => {
                p3Audio.playSelect();
                onHoverMenu(idx);
                onSelectScreen(item.id, item.label);
              }}
            >
              {/* Framer Motion Shared-Layout Jagged Atlus Selection Blade! */}
              {isActive && (
                <>
                  <motion.span
                    layoutId="p3CrimsonShard"
                    className="p3-cmd-crimson"
                    transition={{ type: 'spring', stiffness: 520, damping: 30 }}
                  />
                  <motion.span
                    layoutId="p3WhiteBlade"
                    className="p3-cmd-blade"
                    transition={{ type: 'spring', stiffness: 560, damping: 32 }}
                  />
                </>
              )}

              <span
                className="p3-cmd-inner"
                style={{ transform: `skewX(${item.skewX}deg)` }}
              >
                <span className="p3-cmd-index">{item.index}</span>
                <span className="p3-cmd-text-stack">
                  <span
                    className="p3-cmd-label"
                    style={{ fontSize: `${item.size}px` }}
                  >
                    {item.label}
                  </span>
                  {isActive && (
                    <motion.span
                      className="p3-cmd-sub"
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {item.sub}
                    </motion.span>
                  )}
                </span>
              </span>
            </motion.button>
          );
        })}
      </nav>

      {/* Bottom-Left: Sleek Minimalist Atlus Party Switcher (ZERO SLOP!) */}
      <div className="p3-party-rail">
        <p className="p3-char-subtitle">
          <span className="p3-sub-accent" style={{ color: member.accent }}>
            {member.code}
          </span>
          <span className="p3-sub-sep">//</span>
          <span>{member.quote}</span>
        </p>

        <div className="p3-party-bar">
          <button
            type="button"
            className="p3-party-step"
            onMouseEnter={() => p3Audio.playHover()}
            onClick={() => {
              p3Audio.playSelect();
              onSelectChar((activeCharIndex - 1 + SEES_ROSTER.length) % SEES_ROSTER.length);
            }}
            aria-label="Previous Character"
            title="Previous Character (Q)"
          >
            <ChevronLeft size={16} />
          </button>

          <button
            type="button"
            className="p3-party-current"
            onMouseEnter={() => p3Audio.playHover()}
            onClick={() => {
              p3Audio.playSelect();
              onToggleParty(true);
            }}
            title="Open Full 12-Member S.E.E.S. Roster (Key: P)"
          >
            <span className="party-count">
              {String(activeCharIndex + 1).padStart(2, '0')}/{SEES_ROSTER.length}
            </span>
            <span className="party-name" style={{ color: member.accent }}>
              {member.shortName}
            </span>
            <span className="party-open-pill">
              <Users size={12} />
              <span>PARTY</span>
            </span>
          </button>

          <button
            type="button"
            className="p3-party-step"
            onMouseEnter={() => p3Audio.playHover()}
            onClick={() => {
              p3Audio.playSelect();
              onSelectChar((activeCharIndex + 1) % SEES_ROSTER.length);
            }}
            aria-label="Next Character"
            title="Next Character (E)"
          >
            <ChevronRight size={16} />
          </button>

          <button
            type="button"
            className="p3-party-step"
            onMouseEnter={() => p3Audio.playHover()}
            onClick={handleRandomChar}
            aria-label="Random Character"
            title="Random S.E.E.S. Member"
          >
            <Shuffle size={14} />
          </button>
        </div>
      </div>

      {/* Bottom-Right: Minimalist Key Guide (Desktop only) */}
      <div className="p3-key-hints" aria-hidden="true">
        <span><b>▲▼</b> MOVE</span>
        <span><b>ENTER</b> SELECT</span>
        <span><b>Q/E</b> MEMBER</span>
        <span><b>P</b> PARTY</span>
      </div>

      {/* Expandable 12-Member S.E.E.S. Party Selector Modal Sheet */}
      <AnimatePresence>
        {partyOpen && (
          <motion.div
            className="p3-party-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              p3Audio.playSelect();
              onToggleParty(false);
            }}
          >
            <motion.div
              className="p3-party-modal"
              initial={{ opacity: 0, y: 40, skewX: -4 }}
              animate={{ opacity: 1, y: 0, skewX: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p3-party-modal-head">
                <div>
                  <div className="p3-kicker">S.E.E.S. ROSTER // SELECT DISPLAY MEMBER</div>
                  <h2 className="p3-party-modal-title">PARTY MEMBERS</h2>
                </div>
                <div className="p3-party-modal-actions">
                  <button
                    type="button"
                    className="p3-modal-btn"
                    onClick={handleRandomChar}
                  >
                    <Shuffle size={14} />
                    <span>RANDOM</span>
                  </button>
                  <button
                    type="button"
                    className="p3-modal-btn btn-close"
                    onClick={() => {
                      p3Audio.playSelect();
                      onToggleParty(false);
                    }}
                  >
                    <X size={16} />
                    <span>CLOSE</span>
                  </button>
                </div>
              </div>

              <div className="p3-party-grid">
                {SEES_ROSTER.map((m, idx) => {
                  const selected = idx === activeCharIndex;
                  return (
                    <motion.button
                      key={m.id}
                      type="button"
                      className={`p3-member-card ${selected ? 'is-selected' : ''}`}
                      style={{ '--m-accent': m.accent } as React.CSSProperties}
                      whileHover={{ x: 6, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onMouseEnter={() => p3Audio.playHover()}
                      onClick={() => {
                        p3Audio.playSelect();
                        onSelectChar(idx);
                        onToggleParty(false);
                      }}
                    >
                      <img src={m.glass} alt="" className="member-card-eye" />
                      <div className="member-card-meta">
                        <span className="member-card-idx">{String(idx + 1).padStart(2, '0')}</span>
                        <span className="member-card-name">{m.shortName}</span>
                        <span className="member-card-arc">{m.arcana}</span>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};
