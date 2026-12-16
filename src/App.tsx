import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  MENU_ITEMS,
  SEES_ROSTER,
  type ScreenId,
  type ThemeMode
} from './data/portfolioData';
import { p3Audio } from './lib/audio';
import { AbyssWebGL } from './components/AbyssWebGL';
import { IntroCurtain } from './components/IntroCurtain';
import { TopHud } from './components/TopHud';
import { MainMenu } from './components/MainMenu';
import {
  ProjectsScreen,
  ResumeScreen,
  SkillsScreen,
  SocialLinksScreen,
  StatusScreen
} from './components/SubScreens';
import { TransitionOverlay } from './components/TransitionOverlay';

const THEME_CYCLE: ThemeMode[] = ['aigis', 'abyss'];

export const App: React.FC = () => {
  const [introOpen, setIntroOpen] = useState(true);
  const [theme, setTheme] = useState<ThemeMode>('aigis');
  const [orgia, setOrgia] = useState(false);
  const [bgmPlaying, setBgmPlaying] = useState(false);

  const [screen, setScreen] = useState<ScreenId>('menu');
  const [activeMenuIndex, setActiveMenuIndex] = useState(0);
  const [activeCharIndex, setActiveCharIndex] = useState(0);
  const [partyOpen, setPartyOpen] = useState(false);

  const [transitioning, setTransitioning] = useState(false);
  const [transLabel, setTransLabel] = useState('STATUS');

  // Sync theme & orgia classes onto document body
  useEffect(() => {
    document.body.classList.remove('theme-aigis', 'theme-abyss');
    document.body.classList.add(`theme-${theme}`);
  }, [theme]);

  useEffect(() => {
    document.body.classList.toggle('orgia-active', orgia);
  }, [orgia]);

  // Sync active character accent color variable
  useEffect(() => {
    const member = SEES_ROSTER[activeCharIndex];
    document.documentElement.style.setProperty('--p3-char-accent', member.accent);
  }, [activeCharIndex]);

  const navigateTo = useCallback(
    (target: ScreenId, label?: string) => {
      if (transitioning || target === screen) return;
      setTransitioning(true);
      setTransLabel(label || target.toUpperCase());

      window.setTimeout(() => {
        setScreen(target);
      }, 240);

      window.setTimeout(() => {
        setTransitioning(false);
      }, 600);
    },
    [screen, transitioning]
  );

  const cycleTheme = useCallback(() => {
    setTheme((prev) => {
      const idx = THEME_CYCLE.indexOf(prev);
      return THEME_CYCLE[(idx + 1) % THEME_CYCLE.length];
    });
  }, []);

  const handleToggleBgm = useCallback(async () => {
    const next = await p3Audio.toggleBgm();
    setBgmPlaying(next);
  }, []);

  // Global keyboard & wheel navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      const key = e.key.toLowerCase();

      if (introOpen) {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
          e.preventDefault();
          p3Audio.playSelect();
          setIntroOpen(false);
        }
        return;
      }

      if (partyOpen) {
        if (e.key === 'Escape' || key === 'p') {
          e.preventDefault();
          p3Audio.playSelect();
          setPartyOpen(false);
        }
        return;
      }

      if (key === 'o') {
        e.preventDefault();
        p3Audio.playSelect();
        setOrgia((v) => !v);
        return;
      }
      if (key === 'h') {
        e.preventDefault();
        p3Audio.playSelect();
        cycleTheme();
        return;
      }
      if (key === 'm') {
        e.preventDefault();
        p3Audio.playSelect();
        void handleToggleBgm();
        return;
      }
      if (key === 'p' && screen === 'menu') {
        e.preventDefault();
        p3Audio.playSelect();
        setPartyOpen(true);
        return;
      }
      if (key === 'q' && (screen === 'menu' || screen === 'about')) {
        e.preventDefault();
        p3Audio.playSelect();
        setActiveCharIndex((i) => (i - 1 + SEES_ROSTER.length) % SEES_ROSTER.length);
        return;
      }
      if (key === 'e' && (screen === 'menu' || screen === 'about')) {
        e.preventDefault();
        p3Audio.playSelect();
        setActiveCharIndex((i) => (i + 1) % SEES_ROSTER.length);
        return;
      }

      if (transitioning) return;

      if (screen === 'menu') {
        if (e.key === 'ArrowUp' || key === 'w') {
          e.preventDefault();
          p3Audio.playHover();
          setActiveMenuIndex((i) => (i - 1 + MENU_ITEMS.length) % MENU_ITEMS.length);
        } else if (e.key === 'ArrowDown' || key === 's') {
          e.preventDefault();
          p3Audio.playHover();
          setActiveMenuIndex((i) => (i + 1) % MENU_ITEMS.length);
        } else if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          p3Audio.playSelect();
          const item = MENU_ITEMS[activeMenuIndex];
          navigateTo(item.id, item.label);
        }
      } else if (e.key === 'Escape' || e.key === 'Backspace') {
        e.preventDefault();
        p3Audio.playSelect();
        navigateTo('menu', 'EPISODE AIGIS');
      }
    };

    let wheelLock = false;
    const onWheel = (e: WheelEvent) => {
      if (introOpen || partyOpen || transitioning || screen !== 'menu' || wheelLock) return;
      if (Math.abs(e.deltaY) < 12) return;
      wheelLock = true;
      p3Audio.playHover();
      setActiveMenuIndex((i) =>
        e.deltaY > 0
          ? (i + 1) % MENU_ITEMS.length
          : (i - 1 + MENU_ITEMS.length) % MENU_ITEMS.length
      );
      window.setTimeout(() => {
        wheelLock = false;
      }, 130);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('wheel', onWheel, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('wheel', onWheel);
    };
  }, [
    introOpen,
    partyOpen,
    screen,
    activeMenuIndex,
    transitioning,
    cycleTheme,
    handleToggleBgm,
    navigateTo
  ]);

  return (
    <div id="p3-app">
      {/* Real-Time Three.js GLSL Underwater Abyss of Time Shader (Default: Episode Aigis DLC!) */}
      <AbyssWebGL theme={theme} orgia={orgia} screen={screen} activeMenuIndex={activeMenuIndex} />

      {/* Switchable Base-Game Video Backdrop (ONLY visible in ABYSS mode!) */}
      {theme !== 'aigis' && (
        <div className="p3-legacy-video-wrap" aria-hidden="true">
          <video
            className="p3-legacy-video"
            autoPlay
            muted
            loop
            playsInline
            poster={`${import.meta.env.BASE_URL}assets/persona-3-reload-persona.gif`}
          >
            <source src={`${import.meta.env.BASE_URL}assets/main1.mp4`} type="video/mp4" />
          </video>
        </div>
      )}

      {/* Episode Aigis Intro Curtain */}
      <AnimatePresence>
        {introOpen && <IntroCurtain onDismiss={() => setIntroOpen(false)} />}
      </AnimatePresence>

      {/* Minimalist Top HUD */}
      <TopHud
        screen={screen}
        theme={theme}
        orgia={orgia}
        bgmPlaying={bgmPlaying}
        onBack={() => navigateTo('menu', 'EPISODE AIGIS')}
        onCycleTheme={cycleTheme}
        onToggleOrgia={() => setOrgia((v) => !v)}
        onToggleBgm={() => void handleToggleBgm()}
      />

      {/* Active Screen */}
      {screen === 'menu' && (
        <MainMenu
          activeMenuIndex={activeMenuIndex}
          activeCharIndex={activeCharIndex}
          partyOpen={partyOpen}
          onHoverMenu={setActiveMenuIndex}
          onSelectScreen={navigateTo}
          onSelectChar={setActiveCharIndex}
          onToggleParty={setPartyOpen}
        />
      )}

      {screen === 'about' && (
        <StatusScreen
          activeCharIndex={activeCharIndex}
          onSelectChar={setActiveCharIndex}
          onGoScreen={navigateTo}
        />
      )}

      {screen === 'skills' && <SkillsScreen />}

      {screen === 'projects' && <ProjectsScreen />}

      {screen === 'resume' && <ResumeScreen />}

      {screen === 'socials' && <SocialLinksScreen />}

      {/* 3-Blade Diagonal Shard Screen Transition */}
      <TransitionOverlay active={transitioning} label={transLabel} />
    </div>
  );
};
