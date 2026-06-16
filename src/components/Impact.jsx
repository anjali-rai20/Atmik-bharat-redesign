import { useEffect, useRef, useState } from 'react';
import { stats } from '../data';

/* ── Scroll reveal hook ── */
function useScrollReveal(ref) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.06 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return visible;
}

/* ── Count-up animation — unchanged ── */
function Counter({ value, prefix = '', suffix = '', decimals = 0 }) {
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const fmt = (v) =>
      prefix + (decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString('en-IN')) + suffix;

    const animate = () => {
      if (started.current) return;
      started.current = true;
      const dur = 1600;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - start) / dur);
        el.textContent = fmt(value * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = fmt(value);
      };
      requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) animate(); },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value, prefix, suffix, decimals]);

  return (
    <div ref={ref} style={{
      fontFamily: 'Space Grotesk', fontWeight: 800, fontSize: 'clamp(38px,4.4vw,52px)',
      letterSpacing: '-.03em', background: 'linear-gradient(120deg,#fff,#9db0d8)',
      WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
      lineHeight: 1,
    }}>
      {prefix}0{suffix}
    </div>
  );
}

/* ── Per-stat metadata ── */
const COLORS = [
  { c1: '#3b82f6', c2: '#22d3ee', glow: 'rgba(59,130,246,.22)'  },   // projects
  { c1: '#f59e0b', c2: '#f97316', glow: 'rgba(245,158,11,.22)'  },   // satisfaction
  { c1: '#8b5cf6', c2: '#ec4899', glow: 'rgba(139,92,246,.22)'  },   // users
  { c1: '#10b981', c2: '#14b8a6', glow: 'rgba(16,185,129,.22)'  },   // uptime
  { c1: '#f59e0b', c2: '#dc2626', glow: 'rgba(245,158,11,.22)'  },   // savings
  { c1: '#6366f1', c2: '#8b5cf6', glow: 'rgba(99,102,241,.22)'  },   // apis
];

const ICONS = [
  /* code brackets — projects */
  <svg key="a" width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
  </svg>,
  /* star — satisfaction */
  <svg key="b" width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>,
  /* users — end-users */
  <svg key="c" width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>,
  /* shield — uptime */
  <svg key="d" width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    <polyline points="9 12 11 14 15 10"/>
  </svg>,
  /* trending-up — savings */
  <svg key="e" width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
    <polyline points="17 6 23 6 23 12"/>
  </svg>,
  /* link — apis */
  <svg key="f" width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
  </svg>,
];

export default function Impact() {
  const gridRef = useRef(null);
  const gridVisible = useScrollReveal(gridRef);

  return (
    <section id="impact" style={{ padding: '96px 28px', background: '#0b1b3b', position: 'relative', overflow: 'hidden' }}>

      {/* Dot-grid background */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px)',
        backgroundSize: '52px 52px',
        WebkitMaskImage: 'radial-gradient(900px 500px at 50% 0%,#000,transparent 80%)',
        maskImage: 'radial-gradient(900px 500px at 50% 0%,#000,transparent 80%)',
        pointerEvents: 'none',
      }} />

      {/* Atmosphere orbs */}
      <div style={{ position:'absolute', top:'-200px', left:'4%',  width:520, height:520, borderRadius:'50%', background:'radial-gradient(circle,rgba(99,102,241,.15) 0%,transparent 65%)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', bottom:'-130px', right:'6%', width:400, height:400, borderRadius:'50%', background:'radial-gradient(circle,rgba(139,92,246,.12) 0%,transparent 65%)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', top:'45%', right:'36%',  width:260, height:260, borderRadius:'50%', background:'radial-gradient(circle,rgba(59,130,246,.08) 0%,transparent 65%)', pointerEvents:'none' }} />

      <div style={{ position: 'relative', maxWidth: 1200, margin: '0 auto' }}>

        {/* ── Heading ── */}
        <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 64px' }}>
          <span data-reveal style={{ '--reveal-delay': '0ms', display: 'block', fontFamily: 'JetBrains Mono', fontSize: 12.5, letterSpacing: '.16em', fontWeight: 700, background: 'linear-gradient(120deg,#60a5fa,#c4b5fd)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
            IMPACT WE'VE CREATED
          </span>
          <h2 data-reveal style={{ '--reveal-delay': '110ms', fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 'clamp(30px,3.6vw,44px)', letterSpacing: '-.025em', margin: '14px 0 14px', lineHeight: 1.08, background: 'linear-gradient(120deg,#e0f2fe,#93c5fd 50%,#c4b5fd)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
            Measurable success, real growth
          </h2>
          <p data-reveal style={{ '--reveal-delay': '210ms', fontSize: 17, color: '#9db0d8', lineHeight: 1.6 }}>
            Showcasing the outcomes we've driven through dependable, impactful solutions.
          </p>
        </div>

        {/* ── Bento stat grid (4-col desktop) ── */}
        <div
          ref={gridRef}
          className="ab-impact-grid"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 18 }}
        >
          {stats.map((st, i) => {
            const m = COLORS[i];
            const featured = i === 0 || i === 5; // bookend cards span 2 cols
            return (
              <div
                key={st.label}
                className="ab-impact-card"
                style={{
                  '--ic1': m.c1, '--ic2': m.c2, '--iglow': m.glow,
                  gridColumn: featured ? 'span 2' : 'span 1',
                  opacity: gridVisible ? undefined : 0,
                  animation: gridVisible ? `ab-card-in .56s ${i * 85}ms cubic-bezier(.2,.7,.2,1) both` : 'none',
                }}
              >
                {/* Glow disc bottom-right */}
                <div className="ab-impact-disc" />

                {featured ? (
                  /* Featured (wide) card — icon + stat side by side */
                  <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
                    <div className="ab-impact-icon">{ICONS[i]}</div>
                    <div>
                      <Counter value={st.value} prefix={st.prefix} suffix={st.suffix} decimals={st.decimals} />
                      <div className="ab-impact-label" style={{ marginTop: 8 }}>{st.label}</div>
                    </div>
                  </div>
                ) : (
                  /* Normal card — vertical stack */
                  <>
                    <div className="ab-impact-icon">{ICONS[i]}</div>
                    <Counter value={st.value} prefix={st.prefix} suffix={st.suffix} decimals={st.decimals} />
                    <div className="ab-impact-label" style={{ marginTop: 8 }}>{st.label}</div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
