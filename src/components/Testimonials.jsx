import { useRef, useState, useEffect } from 'react';
import { testimonials } from '../data';

function useScrollReveal(ref) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return visible;
}

const META = [
  { c1: '#2563eb', c2: '#0ea5e9', glow: 'rgba(37,99,235,.15)',   tag: 'Government · GST'     },
  { c1: '#7c3aed', c2: '#ec4899', glow: 'rgba(124,58,237,.15)',  tag: 'Government · Tax Dept' },
  { c1: '#0d9488', c2: '#059669', glow: 'rgba(13,148,136,.15)',  tag: 'Government · IT Head'  },
];

export default function Testimonials() {
  const gridRef = useRef(null);
  const visible = useScrollReveal(gridRef);

  return (
    <section style={{
      padding: '96px 28px 110px',
      background: 'linear-gradient(180deg,#f8faff 0%,#fff 60%)',
      position: 'relative', overflow: 'hidden',
    }}>

      {/* Giant faded quote marks — section decoration */}
      <div aria-hidden style={{
        position: 'absolute', top: 20, left: '1%',
        fontFamily: 'Georgia,serif', fontSize: 340, lineHeight: 1, fontWeight: 700,
        color: 'rgba(29,78,216,.04)', pointerEvents: 'none', userSelect: 'none',
      }}>&ldquo;</div>
      <div aria-hidden style={{
        position: 'absolute', bottom: 10, right: '2%',
        fontFamily: 'Georgia,serif', fontSize: 340, lineHeight: 1, fontWeight: 700,
        color: 'rgba(124,58,237,.04)', pointerEvents: 'none', userSelect: 'none',
        transform: 'rotate(180deg)',
      }}>&ldquo;</div>

      {/* Soft glow behind centre */}
      <div style={{
        position: 'absolute', top: '30%', left: '50%', transform: 'translateX(-50%)',
        width: 600, height: 300, borderRadius: '50%',
        background: 'radial-gradient(ellipse,rgba(29,78,216,.06) 0%,transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ position: 'relative', maxWidth: 1200, margin: '0 auto' }}>

        {/* ── Heading ── */}
        <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 72px' }}>
          <span data-reveal style={{ '--reveal-delay': '0ms', display: 'block', fontFamily: 'JetBrains Mono', fontSize: 12.5, letterSpacing: '.16em', fontWeight: 700, background: 'linear-gradient(120deg,#1d4ed8,#7c3aed)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
            TESTIMONIALS
          </span>
          <h2 data-reveal style={{ '--reveal-delay': '110ms', fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 'clamp(30px,3.6vw,44px)', letterSpacing: '-.025em', margin: '14px 0 14px', lineHeight: 1.08, background: 'linear-gradient(120deg,#0f172a,#1d4ed8 55%,#7c3aed)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
            Trusted by those who shape India's digital future
          </h2>
          <p data-reveal style={{ '--reveal-delay': '210ms', fontSize: 17, color: '#64748b', lineHeight: 1.6 }}>
            Government departments, enterprises, and fast-growing startups — here's what they say.
          </p>
        </div>

        {/* ── Cards ── */}
        <div
          ref={gridRef}
          className="ab-grid-3"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24, alignItems: 'start' }}
        >
          {testimonials.map((t, i) => {
            const m = META[i];
            const isCenter = i === 1;
            return (
              /* Outer wrapper shifts outer cards DOWN so centre appears elevated */
              <div key={t.name} style={{ paddingTop: isCenter ? 0 : 30 }}>
                <div
                  className="ab-testi-card"
                  style={{
                    '--tc1': m.c1, '--tc2': m.c2, '--tglow': m.glow,
                    opacity: visible ? undefined : 0,
                    animation: visible
                      ? `ab-card-in .58s ${i * 110}ms cubic-bezier(.2,.7,.2,1) both`
                      : 'none',
                  }}
                >
                  {/* Big faded " background (per card) */}
                  <div className="ab-testi-deco-q">&ldquo;</div>

                  {/* Top row: quote badge + sector tag */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, position: 'relative', zIndex: 1 }}>
                    {/* Gradient quote badge */}
                    <div className="ab-testi-badge">
                      <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor" stroke="none">
                        <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/>
                        <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>
                      </svg>
                    </div>
                    {/* Sector tag */}
                    <span style={{
                      fontFamily: 'JetBrains Mono', fontSize: 10, fontWeight: 700,
                      letterSpacing: '.08em', color: m.c1,
                      background: `color-mix(in srgb, ${m.c1} 10%, transparent)`,
                      border: `1px solid color-mix(in srgb, ${m.c1} 22%, transparent)`,
                      padding: '4px 10px', borderRadius: 99,
                    }}>{m.tag}</span>
                  </div>

                  {/* Stars */}
                  <div style={{ display: 'flex', gap: 4, marginBottom: 18, position: 'relative', zIndex: 1 }}>
                    {[0,1,2,3,4].map(si => (
                      <svg
                        key={si} width={15} height={15} viewBox="0 0 24 24"
                        fill="#f59e0b" stroke="none"
                        style={{
                          opacity: visible ? 1 : 0,
                          animation: visible
                            ? `ab-star-pop .35s ${i * 110 + si * 55 + 200}ms cubic-bezier(.2,.7,.2,1) both`
                            : 'none',
                        }}
                      >
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                      </svg>
                    ))}
                  </div>

                  {/* Quote text */}
                  <p className="ab-testi-quote">"{t.quote}"</p>

                  {/* Gradient divider */}
                  <div className="ab-testi-divider" />

                  {/* Author */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14, position: 'relative', zIndex: 1 }}>
                    <div className="ab-testi-avatar">{t.initial}</div>
                    <div>
                      <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 15, color: '#0b1b3b' }}>{t.name}</div>
                      <div style={{ fontSize: 12.5, color: '#64748b', marginTop: 2 }}>{t.role}</div>
                    </div>
                    {/* Verified check */}
                    <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 5 }}>
                      <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke={m.c1} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                        <polyline points="22 4 12 14.01 9 11.01"/>
                      </svg>
                      <span style={{ fontSize: 10.5, fontWeight: 700, color: m.c1, fontFamily: 'JetBrains Mono' }}>VERIFIED</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
