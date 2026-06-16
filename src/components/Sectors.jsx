import { useState, useRef, useEffect } from 'react';
import { industries } from '../data';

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

const FILTERS = ['All', 'SMEs & MSMEs', 'Startups', 'Government'];

const META = {
  'Retail & E-commerce':      { c1:'#f97316', c2:'#ec4899', glow:'rgba(249,115,22,.38)',  tags:['SMEs & MSMEs','Startups'] },
  'Manufacturing':             { c1:'#2563eb', c2:'#0ea5e9', glow:'rgba(37,99,235,.38)',   tags:['SMEs & MSMEs','Government'] },
  'Logistics & Supply Chain':  { c1:'#059669', c2:'#0d9488', glow:'rgba(5,150,105,.38)',   tags:['SMEs & MSMEs'] },
  'Real Estate':               { c1:'#d97706', c2:'#dc2626', glow:'rgba(217,119,6,.38)',   tags:['SMEs & MSMEs','Startups'] },
  'Hospitality & Travel':      { c1:'#8b5cf6', c2:'#db2777', glow:'rgba(139,92,246,.38)',  tags:['SMEs & MSMEs','Startups'] },
  'Fintech':                   { c1:'#1d4ed8', c2:'#4f46e5', glow:'rgba(29,78,216,.38)',   tags:['Startups'] },
  'HealthTech':                { c1:'#059669', c2:'#0284c7', glow:'rgba(5,150,105,.38)',   tags:['Startups','Government'] },
  'EdTech':                    { c1:'#7c3aed', c2:'#2563eb', glow:'rgba(124,58,237,.38)',  tags:['Startups','Government'] },
  'FoodTech':                  { c1:'#dc2626', c2:'#ea580c', glow:'rgba(220,38,38,.38)',   tags:['Startups'] },
};

const ICON = {
  'Retail & E-commerce': (
    <><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></>
  ),
  'Manufacturing': (
    <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></>
  ),
  'Logistics & Supply Chain': (
    <><rect x="1" y="3" width="15" height="13" rx="1"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></>
  ),
  'Real Estate': (
    <><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></>
  ),
  'Hospitality & Travel': (
    <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21 4 19 2c-2-2-4-1-5.5.5L10 6 1.8 6.3l-1 1 5.7 2.5L5 12l-1.5.5 1.5 1.5 1.5 1.5.5-1.5 1.5-1.5 2.5 5.7z"/>
  ),
  'Fintech': (
    <><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></>
  ),
  'HealthTech': (
    <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
  ),
  'EdTech': (
    <><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></>
  ),
  'FoodTech': (
    <><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/></>
  ),
};

export default function Sectors() {
  const [filter, setFilter]       = useState('All');
  const [transitioning, setTrans] = useState(false);
  const [animKey, setAnimKey]     = useState(0);

  const gridRef = useRef(null);
  const revealed = useScrollReveal(gridRef);

  const filteredInds = industries.filter(ind =>
    filter === 'All' || META[ind.title]?.tags.includes(filter)
  );

  const handleFilter = (f) => {
    if (f === filter) return;
    setTrans(true);
    setTimeout(() => { setFilter(f); setAnimKey(k => k + 1); setTrans(false); }, 220);
  };

  return (
    <section id="sectors" style={{ padding: '96px 28px', background: 'linear-gradient(180deg,#f6f8fd 0%,#fff 100%)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 24, marginBottom: 52 }}>
          <div style={{ maxWidth: 560 }}>
            <span data-reveal style={{ '--reveal-delay': '0ms', display: 'block', fontFamily: 'JetBrains Mono', fontSize: 12.5, letterSpacing: '.16em', fontWeight: 700, background: 'linear-gradient(120deg,#1d4ed8,#7c3aed)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
              SECTORS WE SERVE
            </span>
            <h2 data-reveal style={{ '--reveal-delay': '110ms', fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 'clamp(30px,3.6vw,44px)', letterSpacing: '-.025em', margin: '14px 0 0', lineHeight: 1.08, background: 'linear-gradient(120deg,#0f172a,#1d4ed8 55%,#7c3aed)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
              Chosen by innovators to build smarter futures
            </h2>
          </div>

          {/* Filter pills */}
          <div data-reveal style={{ '--reveal-delay': '200ms', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {FILTERS.map(f => (
              <button key={f} onClick={() => handleFilter(f)} style={{
                padding: '9px 20px', borderRadius: 999, fontFamily: 'Plus Jakarta Sans',
                fontSize: 13.5, fontWeight: 600, cursor: 'pointer', outline: 'none',
                border: filter === f ? 'none' : '1.5px solid #e3e9f5',
                background: filter === f ? 'linear-gradient(120deg,#1d4ed8,#7c3aed)' : '#fff',
                color: filter === f ? '#fff' : '#334155',
                boxShadow: filter === f ? '0 6px 22px rgba(29,78,216,.28)' : '0 1px 4px rgba(11,27,59,.05)',
                transform: filter === f ? 'translateY(-1px)' : 'none',
                transition: 'all .25s cubic-bezier(.2,.7,.2,1)',
              }}>{f}</button>
            ))}
          </div>
        </div>

        {/* Cards grid */}
        <div
          ref={gridRef}
          key={animKey}
          className="ab-grid-3"
          style={{
            display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 22,
            opacity: transitioning ? 0 : 1,
            transform: transitioning ? 'translateY(10px) scale(.99)' : 'none',
            transition: 'opacity .22s, transform .22s',
          }}
        >
          {filteredInds.map((ind, i) => {
            const m = META[ind.title] || { c1:'#1d4ed8', c2:'#7c3aed', glow:'rgba(29,78,216,.3)', tags:[] };
            return (
              <div
                key={ind.title}
                className="ab-sector-card-v2"
                style={{
                  '--sc1': m.c1, '--sc2': m.c2, '--sglow': m.glow,
                  opacity: revealed ? undefined : 0,
                  animation: revealed ? `ab-card-in .5s ${i * 65}ms cubic-bezier(.2,.7,.2,1) both` : 'none',
                }}
              >
                {/* Background image */}
                <img className="ab-sector-img" src={ind.img} alt={ind.title} />

                {/* Dark gradient overlay */}
                <div className="ab-sector-base-ov" />

                {/* Colour tint on hover */}
                <div className="ab-sector-tint-ov" />

                {/* Card number (top-right) */}
                <span className="ab-sector-num">{String(i + 1).padStart(2, '0')}</span>

                {/* Sector icon badge (top-left) */}
                <div className="ab-sector-icon-badge">
                  <svg width={22} height={22} viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth={1.9}
                    strokeLinecap="round" strokeLinejoin="round">
                    {ICON[ind.title]}
                  </svg>
                </div>

                {/* Bottom content */}
                <div className="ab-sector-content">
                  {/* Category tag pills */}
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
                    {m.tags.map(tag => (
                      <span key={tag} className="ab-sector-tag">{tag}</span>
                    ))}
                  </div>

                  <h3 className="ab-sector-title">{ind.title}</h3>
                  <p className="ab-sector-desc">{ind.desc}</p>

                  <div className="ab-sector-arrow">
                    <svg width={15} height={15} viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth={2.4}
                      strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                    <span style={{ fontSize: 12, fontWeight: 600, fontFamily: 'Plus Jakarta Sans' }}>
                      Explore solutions
                    </span>
                  </div>
                </div>

                {/* Bottom gradient bar sweeps in on hover */}
                <div className="ab-sector-bar" />
              </div>
            );
          })}
        </div>

        {!transitioning && filteredInds.length === 0 && (
          <p style={{ textAlign: 'center', padding: '60px 0', color: '#94a3b8', fontSize: 16 }}>
            No sectors match this filter.
          </p>
        )}
      </div>
    </section>
  );
}
