import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  PROJECTS_DATA,
  RESUME_SECTIONS,
  SEES_ROSTER,
  SKILLS_DATA,
  SOCIAL_LINKS,
  SOCIAL_STATS,
  type ScreenId
} from '../data/portfolioData';
import { p3Audio } from '../lib/audio';

const springIn = {
  initial: { opacity: 0, x: 44, skewX: -4 },
  animate: { opacity: 1, x: 0, skewX: 0 },
  transition: { type: 'spring' as const, stiffness: 360, damping: 30 }
};

/* ==========================================================================
   1. STATUS / ABOUT ME SCREEN
   ========================================================================== */
export const StatusScreen: React.FC<{
  activeCharIndex: number;
  onSelectChar: (idx: number) => void;
  onGoScreen: (s: ScreenId, label: string) => void;
}> = ({ activeCharIndex, onSelectChar, onGoScreen }) => {
  const member = SEES_ROSTER[activeCharIndex];

  const radarPoints = useMemo(() => {
    const cx = 140;
    const cy = 125;
    const maxR = 95;
    return SOCIAL_STATS.map((stat, i) => {
      const angle = -Math.PI / 2 + (i * 2 * Math.PI) / SOCIAL_STATS.length;
      return {
        x: cx + Math.cos(angle) * maxR * stat.value,
        y: cy + Math.sin(angle) * maxR * stat.value
      };
    });
  }, []);

  const polyStr = radarPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  return (
    <main id="main-content" tabIndex={-1} className="p3-sub-scroll" aria-label="Status and About Me">
      <div className="p3-two-col">
        {/* Left Solid Ink Status Card */}
        <motion.aside className="p3-ink-block p3-spatial-card" {...springIn}>
          <div className="p3-kicker">{member.arcana}</div>
          <h2 className="p3-sub-h2">STATUS</h2>
          <p className="p3-sub-lead">RIZKI &bull; LV. 21 &bull; {member.fullName}</p>

          <div className="p3-portrait-frame" style={{ borderLeftColor: member.accent }}>
            <img src={member.glass} alt="" className="pf-glass" />
            <img src={member.shadow} alt="" className="pf-shadow" />
            <img src={member.main} alt={member.fullName} className="pf-main" />
            <div className="pf-gauges">
              <div className="gauge-row"><b>HP</b><i className="g-track"><span className="g-hp" /></i><span>999</span></div>
              <div className="gauge-row"><b>SP</b><i className="g-track"><span className="g-sp" /></i><span>540</span></div>
              <div className="gauge-row"><b>OG</b><i className="g-track"><span className="g-og" /></i><span>MAX</span></div>
            </div>
          </div>

          <div className="p3-char-cycle">
            <button
              type="button"
              className="p3-mini-btn"
              aria-label="Previous S.E.E.S. Member"
              onMouseEnter={() => p3Audio.playHover()}
              onClick={() => {
                p3Audio.playSelect();
                onSelectChar((activeCharIndex - 1 + SEES_ROSTER.length) % SEES_ROSTER.length);
              }}
            >
              <ChevronLeft size={15} aria-hidden="true" /> PREV
            </button>
            <span className="p3-char-pill" style={{ color: member.accent }}>
              {member.shortName}
            </span>
            <button
              type="button"
              className="p3-mini-btn"
              aria-label="Next S.E.E.S. Member"
              onMouseEnter={() => p3Audio.playHover()}
              onClick={() => {
                p3Audio.playSelect();
                onSelectChar((activeCharIndex + 1) % SEES_ROSTER.length);
              }}
            >
              NEXT <ChevronRight size={15} aria-hidden="true" />
            </button>
          </div>

          {/* Animated Social Stats Pentagon */}
          <div className="p3-radar-box">
            <div className="p3-radar-head">
              <span>SOCIAL &amp; DEV STATS</span>
              <span className="p3-rank-tag">AEON MAX</span>
            </div>
            <svg viewBox="-24 0 328 250" className="p3-radar-svg" role="img" aria-label="Developer Stats Pentagon">
              <polygon points="140,30 230,96 196,202 84,202 50,96" className="r-outer" />
              <polygon points="140,60 202,106 178,179 102,179 78,106" className="r-mid" />
              <polygon points="140,90 174,115 161,155 119,155 106,115" className="r-inner" />
              <line x1="140" y1="125" x2="140" y2="30" className="r-axis" />
              <line x1="140" y1="125" x2="230" y2="96" className="r-axis" />
              <line x1="140" y1="125" x2="196" y2="202" className="r-axis" />
              <line x1="140" y1="125" x2="84" y2="202" className="r-axis" />
              <line x1="140" y1="125" x2="50" y2="96" className="r-axis" />
              <motion.polygon
                className="r-poly"
                initial={{ points: '140,125 140,125 140,125 140,125 140,125' }}
                animate={{ points: polyStr }}
                transition={{ type: 'spring', stiffness: 180, damping: 18, delay: 0.12 }}
              />
              {radarPoints.map((pt, i) => (
                <circle key={i} cx={pt.x} cy={pt.y} r="4.5" className="r-node" />
              ))}
              <text x="140" y="18" textAnchor="middle" className="r-lbl">FRONTEND</text>
              <text x="242" y="96" textAnchor="start" className="r-lbl">BACKEND</text>
              <text x="206" y="222" textAnchor="middle" className="r-lbl">ALGO</text>
              <text x="74" y="222" textAnchor="middle" className="r-lbl">UI / UX</text>
              <text x="38" y="96" textAnchor="end" className="r-lbl">DATABASE</text>
            </svg>
          </div>
        </motion.aside>

        {/* Right Stark White Paper Dossier (Pure Atlus Graphic Contrast!) */}
        <motion.article
          className="p3-paper-sheet p3-spatial-card"
          initial={{ opacity: 0, x: 64 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28, delay: 0.08 }}
        >
          <div className="paper-badges">
            <span className="p-chip c-blue">S1 INFORMATICS ENGINEERING</span>
            <span className="p-chip c-red">KELAS PAGI B</span>
            <span className="p-chip c-gold">STT WASTUKANCANA</span>
          </div>

          <div className="paper-head">
            <h1 className="paper-name">RIZKI</h1>
            <p className="paper-role">FULL-STACK WEB ENGINEER &amp; INTERACTIVE UI ARCHITECT</p>
          </div>

          <p className="paper-bio">
            Hi! I&apos;m <strong>Rizki</strong>, an Informatics Engineering student at{' '}
            <strong>STT Wastukancana Purwakarta</strong>. I build practical web software—from
            symbolic calculus solvers to API-driven game catalogs—pairing clean backend architecture
            with high-craft, Atlus-inspired motion design.
          </p>

          <h3 className="paper-sec-title">CORE ACADEMIC FOCUS</h3>
          <div className="paper-tags">
            {['Algorithms & Data Structures', 'Discrete Mathematics', 'Statistics', 'Web Programming', 'Relational Databases'].map((t) => (
              <span key={t} className="paper-tag">{t}</span>
            ))}
          </div>

          <h3 className="paper-sec-title">MILESTONES</h3>
          <div className="paper-list">
            <div className="paper-row"><span>01</span><div>Informatics Engineering student (Kelas Pagi B) at <strong>STT Wastukancana Purwakarta</strong>.</div></div>
            <div className="paper-row"><span>02</span><div>Built &amp; deployed <strong>CalcKu</strong>, a Python Flask + SymPy symbolic calculus web app live on Vercel.</div></div>
            <div className="paper-row"><span>03</span><div>Engineered <strong>GamePedia</strong> (Laravel + RAWG API) and <strong>elaina-downloader</strong> (Python CLI) on GitHub (<code>@Kiyaa0</code>).</div></div>
            <div className="paper-row"><span>04</span><div>Primary stack: Laravel, Python Flask, TypeScript/React, MySQL, Git workflow &amp; Figma.</div></div>
          </div>

          <div className="paper-actions">
            <a
              href="https://github.com/Kiyaa0"
              target="_blank"
              rel="noopener noreferrer"
              className="p3-cta cta-ink"
              onMouseEnter={() => p3Audio.playHover()}
              onClick={() => p3Audio.playSelect()}
            >
              <span>GITHUB (@Kiyaa0)</span>
              <ExternalLink size={16} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="p3-cta cta-blue"
              onMouseEnter={() => p3Audio.playHover()}
              onClick={() => {
                p3Audio.playSelect();
                onGoScreen('projects', 'PROJECTS');
              }}
            >
              <span>VIEW PROJECTS ►</span>
            </button>
          </div>
        </motion.article>
      </div>
    </main>
  );
};

/* ==========================================================================
   2. PERSONA / SKILLS SCREEN
   ========================================================================== */
export const SkillsScreen: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'backend' | 'frontend' | 'tools'>('all');
  const [selectedIdx, setSelectedIdx] = useState(0);

  const list = useMemo(
    () => (filter === 'all' ? SKILLS_DATA : SKILLS_DATA.filter((s) => s.category === filter)),
    [filter]
  );
  const current = list[selectedIdx] ?? list[0];

  return (
    <main id="main-content" tabIndex={-1} className="p3-sub-scroll" aria-label="Persona Skills">
      <div className="p3-two-col">
        <motion.aside className="p3-ink-block p3-spatial-card" {...springIn}>
          <div className="p3-kicker">VELVET COMPENDIUM // ATHENA</div>
          <h1 className="p3-sub-h2">PERSONA<br /><span>SKILLS</span></h1>

          <div className="p3-filter-row" role="group" aria-label="Filter skills by category">
            {(['all', 'backend', 'frontend', 'tools'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={filter === cat}
                className={`p3-filter-pill ${filter === cat ? 'is-active' : ''}`}
                onMouseEnter={() => p3Audio.playHover()}
                onClick={() => {
                  p3Audio.playSelect();
                  setFilter(cat);
                  setSelectedIdx(0);
                }}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>

          {current ? (
            <div className="p3-spotlight">
              <div className="sp-arcana">{current.arcana}</div>
              <h2 className="sp-name">{current.name}</h2>
              <div className="sp-meta">
                <span>{current.role}</span>
                <strong>LV. {current.level}</strong>
              </div>
              <div className="sp-track" aria-hidden="true">
                <motion.div
                  key={current.name}
                  className="sp-fill"
                  initial={{ width: 0 }}
                  animate={{ width: `${current.level}%` }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
              <p className="sp-desc">{current.desc}</p>
              <div className="sp-tags">
                {current.tags.map((t) => (
                  <span key={t} className="sp-tag">{t}</span>
                ))}
              </div>
            </div>
          ) : (
            <div className="p3-spotlight">
              <p className="sp-desc">No skills match this filter.</p>
            </div>
          )}
        </motion.aside>

        <div className="p3-skill-grid">
          {list.map((skill, idx) => {
            const active = idx === selectedIdx;
            return (
              <motion.button
                key={skill.name}
                type="button"
                aria-pressed={active}
                className={`p3-arcana-card ${active ? 'is-active' : ''}`}
                data-roman={skill.roman}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: idx * 0.06, ease: [0.23, 1, 0.32, 1] }}
                whileHover={{ x: -4, y: -4 }}
                whileTap={{ scale: 0.97 }}
                onMouseEnter={() => {
                  if (selectedIdx !== idx) {
                    p3Audio.playHover();
                    setSelectedIdx(idx);
                  }
                }}
                onClick={() => {
                  p3Audio.playSelect();
                  setSelectedIdx(idx);
                }}
              >
                <div className="ac-arc">{skill.arcana}</div>
                <div className="ac-name">{skill.name}</div>
                <div className="ac-role">{skill.role}</div>
                <div className="ac-meter">
                  <div className="ac-track" aria-hidden="true"><div className="ac-fill" style={{ width: `${skill.level}%` }} /></div>
                  <span>LV.{skill.level}</span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </main>
  );
};

/* ==========================================================================
   3. PROJECTS / MISSIONS SCREEN
   ========================================================================== */
export const ProjectsScreen: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const proj = PROJECTS_DATA[idx];

  return (
    <main id="main-content" tabIndex={-1} className="p3-sub-scroll" aria-label="Projects Archive">
      <div className="p3-projects-wrap">
        <div className="p3-proj-header">
          <div>
            <div className="p3-kicker">ABYSS OF TIME // COMPLETED MISSIONS</div>
            <h1 className="p3-sub-h2">PROJECTS</h1>
          </div>
          <div className="p3-proj-counter" aria-label={`Project ${idx + 1} of ${PROJECTS_DATA.length}`}>
            <strong>{String(idx + 1).padStart(2, '0')}</strong>
            <span>/ {String(PROJECTS_DATA.length).padStart(2, '0')}</span>
          </div>
        </div>

        <div className="p3-two-col">
          <div className="p3-proj-list">
            {PROJECTS_DATA.map((p, i) => (
              <motion.button
                key={p.title}
                type="button"
                aria-pressed={i === idx}
                className={`p3-proj-row ${i === idx ? 'is-active' : ''}`}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.28, delay: i * 0.08, ease: [0.23, 1, 0.32, 1] }}
                whileHover={{ x: 6 }}
                whileTap={{ scale: 0.98 }}
                onMouseEnter={() => {
                  if (idx !== i) {
                    p3Audio.playHover();
                    setIdx(i);
                  }
                }}
                onClick={() => {
                  p3Audio.playSelect();
                  setIdx(i);
                }}
              >
                <span className="pr-num">{p.roman}</span>
                <div className="pr-txt">
                  <div className="pr-title">{p.title}</div>
                  <div className="pr-sub">{p.sub}</div>
                </div>
                <span className="pr-badge">{p.badge}</span>
              </motion.button>
            ))}
          </div>

          <motion.article
            key={proj.title}
            className="p3-proj-detail p3-spatial-card"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
          >
            <div className="pd-banner">
              <span className="pd-roman">{proj.roman}</span>
              <span className="pd-status">{proj.status}</span>
            </div>
            <div className="pd-body">
              <h2 className="pd-title">{proj.title}</h2>
              <p className="pd-sub">{proj.sub}</p>
              <p className="pd-desc">{proj.desc}</p>

              <div className="pd-meta-grid">
                <div>
                  <span className="pd-meta-lbl">TECH STACK</span>
                  <div className="pd-pills">
                    {proj.stack.map((s) => (
                      <span key={s} className="pd-pill">{s}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="pd-meta-lbl">KEY FEATURE</span>
                  <p className="pd-hl">{proj.highlight}</p>
                </div>
              </div>

              <div className="paper-actions">
                {proj.demoUrl && (
                  <a
                    href={proj.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p3-cta cta-blue"
                    onMouseEnter={() => p3Audio.playHover()}
                    onClick={() => p3Audio.playSelect()}
                  >
                    <span>LIVE DEMO</span>
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                )}
                <a
                  href={proj.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p3-cta cta-ink"
                  onMouseEnter={() => p3Audio.playHover()}
                  onClick={() => p3Audio.playSelect()}
                >
                  <span>GITHUB REPO</span>
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </main>
  );
};

/* ==========================================================================
   4. RESUME / CHRONICLE SCREEN
   ========================================================================== */
export const ResumeScreen: React.FC = () => {
  const [secIdx, setSecIdx] = useState(0);
  const [rowIdx, setRowIdx] = useState(0);

  const curSec = RESUME_SECTIONS[secIdx];
  const curRow = curSec.rows[rowIdx] ?? curSec.rows[0];

  return (
    <main id="main-content" tabIndex={-1} className="p3-sub-scroll" aria-label="Resume Chronicle">
      <div className="p3-two-col">
        <motion.aside {...springIn}>
          <div className="p3-kicker">CHRONICLE // MEMORY RECORD</div>
          <h1 className="p3-sub-h2">RESUME</h1>
          <div className="p3-proj-list" style={{ marginTop: 14 }}>
            {RESUME_SECTIONS.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={i === secIdx}
                className={`p3-res-nav ${i === secIdx ? 'is-active' : ''}`}
                onMouseEnter={() => {
                  if (secIdx !== i) {
                    p3Audio.playHover();
                    setSecIdx(i);
                    setRowIdx(0);
                  }
                }}
                onClick={() => {
                  p3Audio.playSelect();
                  setSecIdx(i);
                  setRowIdx(0);
                }}
              >
                <div className="rn-title">{s.title}</div>
                <div className="rn-sub">{s.subtitle}</div>
              </button>
            ))}
          </div>
        </motion.aside>

        <motion.div className="p3-ink-block p3-spatial-card" {...springIn}>
          <div className="p3-res-head">
            <h2>{curSec.title}</h2>
            <p>{curSec.subtitle}</p>
          </div>
          <div className="p3-res-rows">
            {curSec.rows.map((r, i) => (
              <button
                key={r.title}
                type="button"
                aria-pressed={i === rowIdx}
                className={`p3-res-row ${i === rowIdx ? 'is-focused' : ''}`}
                onMouseEnter={() => {
                  if (rowIdx !== i) {
                    p3Audio.playHover();
                    setRowIdx(i);
                  }
                }}
                onClick={() => {
                  p3Audio.playSelect();
                  setRowIdx(i);
                  if ('href' in r && r.href) {
                    window.open(r.href, '_blank', 'noopener,noreferrer');
                  }
                }}
              >
                <div>
                  <div className="rr-title">{r.title}</div>
                  <div className="rr-meta">{r.meta}</div>
                </div>
                {'href' in r && r.href && <span className="rr-cta">OPEN ↗</span>}
              </button>
            ))}
          </div>
          <div className="p3-res-detail">
            <h3>DOSSIER DETAILS</h3>
            <p>{curRow?.description}</p>
          </div>
        </motion.div>
      </div>
    </main>
  );
};

/* ==========================================================================
   5. SOCIAL LINKS SCREEN (OFFICIAL P3R COMMU BUSTUP + DLC ARTWORK!)
   ========================================================================== */
export const SocialLinksScreen: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <main id="main-content" tabIndex={-1} className="p3-sub-scroll" aria-label="Social Links">
      <div className="p3-socials-wrap">
        <div className="p3-kicker">AEON BONDS // OFFICIAL S.LINK ARCHIVE</div>
        <h1 className="p3-sub-h2" style={{ marginBottom: 22 }}>SOCIAL LINKS</h1>

        <div className="p3-sl-list">
          {SOCIAL_LINKS.map((soc, i) => {
            const active = i === activeIdx;
            return (
              <motion.a
                key={soc.title}
                href={soc.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`p3-sl-outer ${active ? 'is-active' : ''}`}
                initial={{ opacity: 0, x: -70 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ type: 'spring', stiffness: 360, damping: 28, delay: i * 0.08 }}
                onFocus={() => {
                  if (activeIdx !== i) {
                    p3Audio.playHover();
                    setActiveIdx(i);
                  }
                }}
                onMouseEnter={() => {
                  if (activeIdx !== i) {
                    p3Audio.playHover();
                    setActiveIdx(i);
                  }
                }}
                onClick={() => p3Audio.playSelect()}
              >
                <span className="sl-red-slash" aria-hidden="true" />
                <span className="sl-bar">
                  <img src={soc.charImg} alt="" className="sl-char" />
                  <span className="sl-info">
                    <span className="sl-arc">{soc.arcana}</span>
                    <span className="sl-name">{soc.title}</span>
                    <span className="sl-sub">{soc.subtitle}</span>
                  </span>
                  <span className="sl-right">
                    <span className="sl-stars" aria-hidden="true">{soc.rank}</span>
                    <span className="sl-btn">{soc.actionLabel}</span>
                  </span>
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </main>
  );
};
