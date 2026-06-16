import { useRef, useState, useEffect } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from 'framer-motion';
import { team } from '../data';

/* ── Scroll-reveal hook ── */
function useScrollReveal(ref) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return visible;
}

/* ── Social SVGs ── */
const LIIcon = () => (
  <svg width={13} height={13} viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);
const GHIcon = () => (
  <svg width={13} height={13} viewBox="0 0 24 24" fill="currentColor">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
  </svg>
);
const TWIcon = () => (
  <svg width={13} height={13} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

/* ── Role / badge config ── */
const ROLE_COLOR = {
  'Founder':             '#818cf8',
  'Co-Founder':          '#a78bfa',
  'Fullstack Developer': '#60a5fa',
  'Frontend Developer':  '#2dd4bf',
  'Graphics Designer':   '#f472b6',
  'Business Analyst':    '#fbbf24',
};
const FOUNDER_BADGE = {
  'Founder':    { c1: '#4f46e5', c2: '#7c3aed' },
  'Co-Founder': { c1: '#7c3aed', c2: '#6366f1' },
};

/* ── Spring config ── */
const SPRING = { stiffness: 280, damping: 22, mass: 0.45 };

/* ── Individual card ── */
function TiltCard({ member, index, visible }) {
  const cardRef  = useRef(null);
  const [hovered, setHovered] = useState(false);

  /* raw mouse position [0 → 1] */
  const rawX = useMotionValue(0.5);
  const rawY = useMotionValue(0.5);

  /* spring-smoothed position */
  const sX = useSpring(rawX, SPRING);
  const sY = useSpring(rawY, SPRING);

  /* 3-D tilt: ±12° */
  const rotateX = useTransform(sY, [0, 1], [12, -12]);
  const rotateY = useTransform(sX, [0, 1], [-12, 12]);

  /* cursor-following glow centre */
  const glowX = useTransform(sX, v => `${v * 100}%`);
  const glowY = useTransform(sY, v => `${v * 100}%`);
  const glowBg = useMotionTemplate`radial-gradient(400px circle at ${glowX} ${glowY}, rgba(124,58,237,.16), transparent 42%)`;

  function onMouseMove(e) {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    rawX.set((e.clientX - rect.left) / rect.width);
    rawY.set((e.clientY - rect.top) / rect.height);
  }

  function onMouseLeave() {
    /* spring auto-returns to 0.5 → flat */
    rawX.set(0.5);
    rawY.set(0.5);
    setHovered(false);
  }

  const bdg = FOUNDER_BADGE[member.role];
  const rc  = ROLE_COLOR[member.role] || '#818cf8';

  return (
    /* ── outer: staggered scroll-triggered entrance ── */
    <motion.div
      initial={{ opacity: 0, y: 44, scale: 0.95 }}
      animate={visible ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ delay: index * 0.09, duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {/* ── inner: spring tilt + CSS hover effects ── */}
      <motion.div
        ref={cardRef}
        className="ab-v3-card"
        style={{ '--rc': rc, rotateX, rotateY, transformPerspective: 800, cursor: 'pointer' }}
        onMouseMove={onMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={onMouseLeave}
      >
        {/* Cursor-following radial glow — Framer Motion drives background via MotionValue */}
        <motion.div
          aria-hidden
          style={{
            position: 'absolute', inset: 0, borderRadius: 'inherit',
            background: glowBg, pointerEvents: 'none', zIndex: 1,
          }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.28 }}
        />

        {/* ── Photo ── */}
        <div className="ab-v3-photo-wrap">
          <img src={member.img} alt={member.name} className="ab-v3-photo" />
          <div className="ab-v3-photo-fade" />
          {bdg && (
            <span
              className="ab-v3-badge"
              style={{ background: `linear-gradient(135deg,${bdg.c1},${bdg.c2})` }}
            >
              {member.role}
            </span>
          )}
        </div>

        {/* ── Info ── */}
        <div className="ab-v3-info" style={{ position: 'relative', zIndex: 2 }}>
          <div className="ab-v3-name">{member.name}</div>
          <div className="ab-v3-role">{member.role}</div>
          <div className="ab-v3-social">
            <a href="#" className="ab-v3-sicon" onClick={e => e.preventDefault()} aria-label="LinkedIn">
              <LIIcon />
            </a>
            <a href="#" className="ab-v3-sicon" onClick={e => e.preventDefault()} aria-label="GitHub">
              <GHIcon />
            </a>
            <a href="#" className="ab-v3-sicon" onClick={e => e.preventDefault()} aria-label="Twitter">
              <TWIcon />
            </a>
          </div>
        </div>

        {/* Bottom accent line — controlled by CSS hover */}
        <div className="ab-v3-accent" />
      </motion.div>
    </motion.div>
  );
}

/* ── Section ── */
export default function Team() {
  const gridRef = useRef(null);
  const visible = useScrollReveal(gridRef);

  return (
    <section id="team" style={{ padding: '100px 28px 120px', background: '#fff' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Heading */}
        <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 64px' }}>
          <span
            data-reveal
            style={{
              '--reveal-delay': '0ms', display: 'block',
              fontFamily: 'JetBrains Mono', fontSize: 12.5,
              letterSpacing: '.16em', fontWeight: 700, marginBottom: 14,
              background: 'linear-gradient(120deg,#1d4ed8,#7c3aed)',
              WebkitBackgroundClip: 'text', backgroundClip: 'text',
              WebkitTextFillColor: 'transparent', color: 'transparent',
            }}
          >
            MEET OUR TEAM
          </span>
          <h2
            data-reveal
            style={{
              '--reveal-delay': '110ms',
              fontFamily: 'Space Grotesk', fontWeight: 700,
              fontSize: 'clamp(28px,3.4vw,42px)', letterSpacing: '-.025em',
              margin: '0 0 14px', lineHeight: 1.1,
              background: 'linear-gradient(120deg,#0f172a,#1d4ed8 55%,#7c3aed)',
              WebkitBackgroundClip: 'text', backgroundClip: 'text',
              WebkitTextFillColor: 'transparent', color: 'transparent',
            }}
          >
            Skilled professionals powering our innovation
          </h2>
          <p
            data-reveal
            style={{ '--reveal-delay': '210ms', fontSize: 16.5, color: '#64748b', lineHeight: 1.65 }}
          >
            A passionate team of builders, designers, and strategists driving digital transformation.
          </p>
        </div>

        {/* Cards grid */}
        <div
          ref={gridRef}
          className="ab-grid-5"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 22 }}
        >
          {team.map((member, i) => (
            <TiltCard key={member.name} member={member} index={i} visible={visible} />
          ))}
        </div>

      </div>
    </section>
  );
}
