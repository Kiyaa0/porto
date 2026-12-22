import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Zap } from 'lucide-react';
import type { ScreenId, ThemeMode } from '../data/portfolioData';
import { p3Audio } from '../lib/audio';

interface TopHudProps {
  screen: ScreenId;
  theme: ThemeMode;
  orgia: boolean;
  bgmPlaying: boolean;
  onBack: () => void;
  onCycleTheme: () => void;
  onToggleOrgia: () => void;
  onToggleBgm: () => void;
}

function getMoonAndDate(theme: ThemeMode, orgia: boolean) {
  const now = new Date();
  const weekdays = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const weekday = weekdays[now.getDay()];
  const hrs = now.getHours();
  const mins = String(now.getMinutes()).padStart(2, '0');

  let period = 'ABYSS OF TIME';
  if (orgia) period = 'ORGIA OVERDRIVE';
  else if (theme === 'abyss') {
    if (hrs >= 5 && hrs < 12) period = 'MORNING';
    else if (hrs >= 12 && hrs < 15) period = 'AFTERNOON';
    else if (hrs >= 15 && hrs < 18) period = 'AFTER SCHOOL';
    else if (hrs >= 18 && hrs < 23) period = 'EVENING';
    else period = 'LATE NIGHT';
  }

  const synodicMonth = 29.53058867;
  const refNewMoon = Date.UTC(2000, 0, 6, 18, 14, 0);
  const cycleAge = (((now.getTime() - refNewMoon) / 86400000) % synodicMonth + synodicMonth) % synodicMonth;
  let daysToFull = Math.round(synodicMonth / 2 - cycleAge);
  if (daysToFull < 0) daysToFull += Math.round(synodicMonth);

  let phase = 'WAXING';
  if (cycleAge < 1.8 || cycleAge > 27.7) phase = 'NEW MOON';
  else if (cycleAge < 6.4) phase = 'CRESCENT';
  else if (cycleAge < 8.4) phase = 'HALF MOON';
  else if (cycleAge < 13.5) phase = 'GIBBOUS';
  else if (cycleAge < 16.2) phase = 'FULL MOON';
  else if (cycleAge < 21.2) phase = 'GIBBOUS';
  else if (cycleAge < 23.2) phase = 'HALF MOON';
  else phase = 'CRESCENT';

  const shadowOffset = (cycleAge / synodicMonth - 0.5) * 200;
  const clock = `${String(hrs).padStart(2, '0')}:${mins}`;

  return { month, day, weekday, period, clock, phase, daysToFull, shadowOffset };
}

const THEME_LABELS: Record<ThemeMode, string> = {
  aigis: 'AIGIS DLC',
  abyss: 'ABYSS'
};

export const TopHud: React.FC<TopHudProps> = ({
  screen,
  theme,
  orgia,
  bgmPlaying,
  onBack,
  onCycleTheme,
  onToggleOrgia,
  onToggleBgm
}) => {
  const [cal, setCal] = useState(() => getMoonAndDate(theme, orgia));

  useEffect(() => {
    setCal(getMoonAndDate(theme, orgia));
    const timer = window.setInterval(() => setCal(getMoonAndDate(theme, orgia)), 15000);
    return () => window.clearInterval(timer);
  }, [theme, orgia]);

  return (
    <header className="p3-hud-top">
      {/* Left: Ultra-clean! Only shows BACK on subscreens */}
      <div className="p3-hud-left">
        <AnimatePresence>
          {screen !== 'menu' && (
            <motion.button
              type="button"
              className="p3-back-blade"
              initial={{ opacity: 0, x: -36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -36 }}
              transition={{ type: 'spring', stiffness: 480, damping: 32 }}
              onMouseEnter={() => p3Audio.playHover()}
              onClick={() => {
                p3Audio.playSelect();
                onBack();
              }}
              aria-label="Back to Main Menu"
            >
              <span className="p3-back-arrow">◄</span>
              <span>BACK</span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Right: Authentic Razor-Sharp P3R Calendar + Compact Utility Strip */}
      <div className="p3-hud-right">
        <button
          type="button"
          className="p3-cal-strip"
          onClick={() => {
            p3Audio.playSelect();
            onCycleTheme();
          }}
          onMouseEnter={() => p3Audio.playHover()}
          aria-label={`Current date ${cal.month}/${cal.day} ${cal.weekday}, ${cal.period}. Activate to switch theme`}
          title="Click to switch theme (Aigis DLC / Abyss)"
        >
          <div className="p3-cal-left">
            <div className="p3-cal-date">
              <span className="cal-num">{cal.month}</span>
              <span className="cal-sep" aria-hidden="true">/</span>
              <span className="cal-num">{cal.day}</span>
              <span className="cal-wk">{cal.weekday}</span>
            </div>
            <div className="p3-cal-sub">
              <span className="cal-period">{cal.period}</span>
              <span className="cal-time">{cal.clock}</span>
            </div>
          </div>

          <div className="p3-moon-block" aria-hidden="true">
            <div className="p3-moon-orb">
              <div
                className="p3-moon-shadow"
                style={{ transform: `translateX(${cal.shadowOffset}%)` }}
              />
            </div>
            <div className="p3-moon-txt">
              <span className="moon-name">{cal.phase}</span>
              <span className="moon-days">
                {cal.daysToFull === 0 ? 'TONIGHT' : `FULL ${cal.daysToFull}D`}
              </span>
            </div>
          </div>
        </button>

        {/* Crisp minimal action pills — zero clutter */}
        <div className="p3-hud-utils" role="toolbar" aria-label="Portfolio Controls">
          <button
            type="button"
            className={`p3-util-btn ${orgia ? 'util-active' : ''}`}
            onMouseEnter={() => p3Audio.playHover()}
            onClick={() => {
              p3Audio.playSelect();
              onToggleOrgia();
            }}
            aria-pressed={orgia}
            title="Orgia Mode (Key: O)"
          >
            <Zap size={13} aria-hidden="true" />
            <span>{orgia ? 'ORGIA MAX' : 'ORGIA'}</span>
          </button>

          <button
            type="button"
            className="p3-util-btn"
            onMouseEnter={() => p3Audio.playHover()}
            onClick={() => {
              p3Audio.playSelect();
              onCycleTheme();
            }}
            aria-label={`Switch visual theme, current: ${THEME_LABELS[theme]}`}
            title="Switch Theme (Key: H)"
          >
            <span>{THEME_LABELS[theme]}</span>
          </button>

          <button
            type="button"
            className={`p3-util-btn ${bgmPlaying ? 'util-bgm-on' : ''}`}
            onMouseEnter={() => p3Audio.playHover()}
            onClick={() => {
              p3Audio.playSelect();
              onToggleBgm();
            }}
            aria-pressed={bgmPlaying}
            title="Toggle BGM (Key: M)"
            aria-label={bgmPlaying ? 'Pause Background Music' : 'Play Background Music'}
          >
            {bgmPlaying ? <Volume2 size={14} aria-hidden="true" /> : <VolumeX size={14} aria-hidden="true" />}
            <span>{bgmPlaying ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
