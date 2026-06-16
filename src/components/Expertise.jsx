import { useRef, useState, useEffect } from 'react';
import { services } from '../data';
import { ServiceIcon, ArrowIcon } from '../icons';

const COLORS = {
  mobile:    { icon: '#3b82f6', bg: 'linear-gradient(135deg,#eff6ff,#dbeafe)', glow: 'rgba(59,130,246,.26)',  border: '#bfdbfe' },
  web:       { icon: '#8b5cf6', bg: 'linear-gradient(135deg,#f5f3ff,#ede9fe)', glow: 'rgba(139,92,246,.26)', border: '#ddd6fe' },
  chat:      { icon: '#10b981', bg: 'linear-gradient(135deg,#ecfdf5,#d1fae5)', glow: 'rgba(16,185,129,.26)', border: '#6ee7b7' },
  analytics: { icon: '#f59e0b', bg: 'linear-gradient(135deg,#fffbeb,#fef3c7)', glow: 'rgba(245,158,11,.26)', border: '#fde68a' },
  gear:      { icon: '#f97316', bg: 'linear-gradient(135deg,#fff7ed,#ffedd5)', glow: 'rgba(249,115,22,.26)', border: '#fed7aa' },
  cloud:     { icon: '#0ea5e9', bg: 'linear-gradient(135deg,#f0f9ff,#e0f2fe)', glow: 'rgba(14,165,233,.26)', border: '#bae6fd' },
  brain:     { icon: '#a855f7', bg: 'linear-gradient(135deg,#faf5ff,#f3e8ff)', glow: 'rgba(168,85,247,.26)', border: '#e9d5ff' },
  chip:      { icon: '#ef4444', bg: 'linear-gradient(135deg,#fef2f2,#fee2e2)', glow: 'rgba(239,68,68,.26)',  border: '#fecaca' },
  server:    { icon: '#14b8a6', bg: 'linear-gradient(135deg,#f0fdfa,#ccfbf1)', glow: 'rgba(20,184,166,.26)', border: '#99f6e4' },
  gateway:   { icon: '#6366f1', bg: 'linear-gradient(135deg,#eef2ff,#e0e7ff)', glow: 'rgba(99,102,241,.26)', border: '#c7d2fe' },
  api:       { icon: '#ec4899', bg: 'linear-gradient(135deg,#fdf2f8,#fce7f3)', glow: 'rgba(236,72,153,.26)', border: '#f9a8d4' },
  custom:    { icon: '#475569', bg: 'linear-gradient(135deg,#f8fafc,#f1f5f9)', glow: 'rgba(71,85,105,.18)',  border: '#cbd5e1' },
};

function useScrollReveal(ref) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return visible;
}

export default function Expertise() {
  const gridRef = useRef(null);
  const visible = useScrollReveal(gridRef);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = e => { if (e.key === 'Escape') setSelected(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  const selectedColor = selected ? (COLORS[selected.k] || COLORS.custom) : null;

  return (
    <section id="expertise" style={{ padding: '96px 28px', background: '#fff' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Heading */}
        <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 56px' }}>
          <span data-reveal style={{ '--reveal-delay': '0ms', display: 'block', fontFamily: 'JetBrains Mono', fontSize: 12.5, letterSpacing: '.16em', fontWeight: 700, background: 'linear-gradient(120deg,#1d4ed8,#7c3aed)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
            OUR EXPERTISE
          </span>
          <h2 data-reveal style={{ '--reveal-delay': '110ms', fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 'clamp(30px,3.6vw,44px)', letterSpacing: '-.025em', margin: '14px 0 14px', lineHeight: 1.08, background: 'linear-gradient(120deg,#0f172a,#1d4ed8 55%,#7c3aed)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
            Technology that scales with your ambition
          </h2>
          <p data-reveal style={{ '--reveal-delay': '210ms', fontSize: 17, color: '#64748b', lineHeight: 1.6 }}>
            Transforming businesses with innovative solutions to scale faster, automate smarter, and stay ready for tomorrow.
          </p>
        </div>

        {/* Cards grid */}
        <div
          ref={gridRef}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 18 }}
          className="ab-grid-4"
        >
          {services.map((s, i) => {
            const c = COLORS[s.k] || COLORS.custom;
            const delay = `${i * 55}ms`;
            return (
              <div
                key={s.k}
                className="ab-service-card"
                onClick={() => setSelected(s)}
                style={{
                  '--card-color': c.border,
                  '--icon-glow': c.glow,
                  '--icon-color': c.icon,
                  opacity: visible ? undefined : 0,
                  animation: visible ? `ab-card-in .55s ${delay} cubic-bezier(.2,.7,.2,1) both` : 'none',
                }}
              >
                <div className="ab-service-icon" style={{ background: c.bg, color: c.icon }}>
                  <ServiceIcon name={s.k} />
                </div>
                <h3 className="ab-service-title">{s.title}</h3>
                <p className="ab-service-desc">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {selected && (
        <div className="ab-modal-overlay" onClick={() => setSelected(null)}>
          <div className="ab-modal-card" onClick={e => e.stopPropagation()}>
            <button className="ab-modal-close" onClick={() => setSelected(null)} aria-label="Close">×</button>

            <div className="ab-modal-icon" style={{ background: selectedColor.bg, color: selectedColor.icon }}>
              <ServiceIcon name={selected.k} />
            </div>

            <div className="ab-modal-heading-row">
              <span className="ab-modal-bar" />
              <h3 className="ab-modal-title">{selected.title}</h3>
            </div>

            <p className="ab-modal-desc">{selected.desc}</p>

            <a href="#contact" className="ab-modal-cta" onClick={() => setSelected(null)}>
              Discuss this service <ArrowIcon size={14} />
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
