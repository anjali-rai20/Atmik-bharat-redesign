import { useState } from 'react';
import { ArrowIcon } from '../icons';

function Sparkline({ d, fill, stroke, id }) {
  return (
    <svg viewBox="0 0 72 28" style={{ width: 64, height: 24, display: 'block' }}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={stroke} stopOpacity={0.3} />
          <stop offset="1" stopColor={stroke} stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d={fill} fill={`url(#${id})`} />
      <path d={d} stroke={stroke} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HeroChart() {
  return (
    <svg viewBox="0 0 320 118" style={{ width: '100%', display: 'block', overflow: 'visible' }}>
      <defs>
        <linearGradient id="hcg1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b82f6" stopOpacity={0.22} />
          <stop offset="1" stopColor="#3b82f6" stopOpacity={0} />
        </linearGradient>
        <linearGradient id="hcg2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#22d3ee" stopOpacity={0.14} />
          <stop offset="1" stopColor="#22d3ee" stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* Horizontal grid lines */}
      {[20, 45, 70, 95].map(y => (
        <line key={y} x1={0} y1={y} x2={320} y2={y} stroke="rgba(255,255,255,.05)" strokeWidth={1} />
      ))}

      {/* Area fills */}
      <path d="M0 98 C40 88 70 92 110 60 C140 38 170 44 200 28 C220 18 260 22 280 14 L320 10 L320 118 L0 118 Z"
        fill="url(#hcg1)" />
      <path d="M0 108 C40 100 70 104 110 82 C140 66 170 72 200 58 C220 50 260 54 280 44 L320 38 L320 118 L0 118 Z"
        fill="url(#hcg2)" />

      {/* Line 2 (teal) — draws after line 1 */}
      <path d="M0 108 C40 100 70 104 110 82 C140 66 170 72 200 58 C220 50 260 54 280 44 L320 38"
        stroke="#22d3ee" strokeWidth={1.5} fill="none" strokeLinecap="round"
        strokeDasharray={1000}
        style={{ animation: 'ab-draw-line2 2.8s .4s cubic-bezier(.4,0,.2,1) both' }} />

      {/* Line 1 (blue) */}
      <path d="M0 98 C40 88 70 92 110 60 C140 38 170 44 200 28 C220 18 260 22 280 14 L320 10"
        stroke="#3b82f6" strokeWidth={2} fill="none" strokeLinecap="round"
        strokeDasharray={1000}
        style={{ animation: 'ab-draw-line 2.2s cubic-bezier(.4,0,.2,1) both' }} />

      {/* Peak dot + ping */}
      <circle cx={280} cy={14} r={4} fill="#3b82f6"
        style={{ animation: 'ab-slide-up .5s 2.4s both' }} />
      <circle cx={280} cy={14} r={4} fill="none" stroke="#3b82f6" strokeWidth={1.5}
        style={{ transformBox: 'fill-box', transformOrigin: 'center', animation: 'ab-ping 1.8s 2.6s ease-out infinite' }} />

      {/* Tooltip at peak */}
      <g style={{ animation: 'ab-slide-up .4s 2.7s both', opacity: 0 }}>
        <rect x={256} y={-22} width={48} height={18} rx={5} fill="#3b82f6" />
        <text x={280} y={-9} fontSize={9} fill="#fff" textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={600}>₹24.8L</text>
      </g>

      {/* X-axis labels */}
      {['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'].map((m, i) => (
        <text key={m} x={i * 60 + 8} y={116} fontSize={8.5} fill="rgba(255,255,255,.28)" fontFamily="JetBrains Mono">{m}</text>
      ))}
    </svg>
  );
}

const TABS = ['Overview', 'Analytics', 'Deployments'];

const KPIS = [
  {
    label: 'Monthly Revenue', value: '₹24.8L', change: '+18.2%',
    d: 'M0 20 L12 17 L24 19 L36 11 L48 13 L60 5 L72 3',
    fill: 'M0 20 L12 17 L24 19 L36 11 L48 13 L60 5 L72 3 L72 28 L0 28 Z',
    color: '#3b82f6', id: 'sk1',
  },
  {
    label: 'Active Users', value: '12,490', change: '+9.4%',
    d: 'M0 22 L12 19 L24 21 L36 15 L48 17 L60 9 L72 6',
    fill: 'M0 22 L12 19 L24 21 L36 15 L48 17 L60 9 L72 6 L72 28 L0 28 Z',
    color: '#0ea5e9', id: 'sk2',
  },
  {
    label: 'API Calls / hr', value: '84.2K', change: '+31%',
    d: 'M0 21 L12 18 L24 20 L36 12 L48 14 L60 6 L72 4',
    fill: 'M0 21 L12 18 L24 20 L36 12 L48 14 L60 6 L72 4 L72 28 L0 28 Z',
    color: '#22d3ee', id: 'sk3',
  },
];

const PIPELINE = [
  { name: 'GST Portal API', status: 'Live', dot: '#0f9d58', delay: '0s' },
  { name: 'CRM Automation v3', status: 'Deploying', dot: '#f59e0b', delay: '.15s' },
  { name: 'HR Payroll Suite', status: 'Building', dot: '#3b82f6', delay: '.3s' },
];

const SIDEBAR_ICONS = [
  <path key="a" d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round" />,
  <><line key="b1" x1={4} y1={20} x2={20} y2={20} /><rect key="b2" x={6} y={12} width={3} height={6} rx={1} fill="none" stroke="currentColor" strokeWidth={1.6} /><rect key="b3" x={11} y={8} width={3} height={10} rx={1} fill="none" stroke="currentColor" strokeWidth={1.6} /><rect key="b4" x={16} y={4} width={3} height={14} rx={1} fill="none" stroke="currentColor" strokeWidth={1.6} /></>,
  <><circle key="c1" cx={12} cy={12} r={9} fill="none" stroke="currentColor" strokeWidth={1.6} /><path key="c2" d="M12 7v5l3 2" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" fill="none" /></>,
  <path key="d" d="M21 11.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0zm-9 3v.5m0-7v4" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" />,
];

export default function Hero() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="top" style={{
      position: 'relative',
      background: 'linear-gradient(180deg,#f0f4ff 0%,#ffffff 100%)',
      padding: '128px 28px 100px',
      overflow: 'hidden',
    }}>

      {/* Grid bg */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(#e2e8f7 1px,transparent 1px),linear-gradient(90deg,#e2e8f7 1px,transparent 1px)',
        backgroundSize: '46px 46px',
        WebkitMaskImage: 'radial-gradient(ellipse 90% 70% at 62% 12%,#000 0%,transparent 70%)',
        maskImage: 'radial-gradient(ellipse 90% 70% at 62% 12%,#000 0%,transparent 70%)',
        opacity: .55, pointerEvents: 'none',
      }} />

      {/* Glow orbs */}
      <div style={{ position: 'absolute', top: -160, right: '8%', width: 680, height: 680, borderRadius: '50%', background: 'radial-gradient(circle,rgba(37,99,235,.13) 0%,transparent 65%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -100, right: '28%', width: 440, height: 440, borderRadius: '50%', background: 'radial-gradient(circle,rgba(14,165,164,.08) 0%,transparent 65%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: '30%', left: '2%', width: 320, height: 320, borderRadius: '50%', background: 'radial-gradient(circle,rgba(99,102,241,.06) 0%,transparent 65%)', pointerEvents: 'none' }} />

      <div style={{ position: 'relative', maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1.05fr .95fr', gap: 64, alignItems: 'center' }} className="ab-hero-grid">

        {/* ── LEFT ── */}
        <div data-reveal style={{ '--reveal-delay': '0ms' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 9, background: '#fff', border: '1px solid #e3e9f5', borderRadius: 999, padding: '7px 15px 7px 9px', boxShadow: '0 4px 14px rgba(11,27,59,.06)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#eafaf1', color: '#0f9d58', fontSize: 11, fontWeight: 700, fontFamily: 'JetBrains Mono', padding: '4px 9px', borderRadius: 999 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#0f9d58', animation: 'ab-blink 1.6s infinite' }} />
              LIVE
            </span>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#475569' }}>End-to-end SaaS for a Digital India</span>
          </div>

          <h1 style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 'clamp(38px,5.2vw,62px)', lineHeight: 1.04, letterSpacing: '-.03em', margin: '22px 0 0', color: '#0b1b3b' }}>
            Ship SaaS Products Faster with{' '}
            <span style={{ background: 'linear-gradient(135deg,#3b82f6 0%,#8b5cf6 60%,#ec4899 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
              AI&#8209;Powered Dev
            </span>
          </h1>

          <p style={{ fontSize: 17.5, lineHeight: 1.65, color: '#475569', margin: '24px 0 0', maxWidth: 500 }}>
            From CRM to cloud infrastructure — we design, build, and deploy full-stack SaaS platforms with AI, automation, and enterprise-grade reliability baked in from day one.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 34 }}>
            <a href="#contact" className="ab-btn-primary">Start a Project <ArrowIcon /></a>
            <a href="#expertise" className="ab-btn-secondary">See Live Demo</a>
          </div>

          {/* Stats */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 26, marginTop: 40, flexWrap: 'wrap' }}>
            {[
              { value: '150+', label: 'Products shipped' },
              { value: '25M+', label: 'End-users served' },
              { value: '99.9%', label: 'Uptime SLA' },
            ].map((stat, i) => (
              <div key={stat.value} style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
                {i > 0 && <div style={{ width: 1, height: 34, background: '#e3e9f5' }} />}
                <div>
                  <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 24, background: 'linear-gradient(120deg,#1d4ed8,#7c3aed)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>{stat.value}</div>
                  <div style={{ fontSize: 12.5, color: '#64748b', fontWeight: 500 }}>{stat.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Tech chips */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 28 }}>
            {['React', 'Node.js', 'AWS', 'Python AI', 'PostgreSQL', 'Docker'].map(t => (
              <span key={t} style={{ fontSize: 11.5, fontFamily: 'JetBrains Mono', fontWeight: 600, color: '#1d4ed8', background: '#eef3ff', border: '1px solid #dde9ff', borderRadius: 6, padding: '4px 10px' }}>{t}</span>
            ))}
          </div>
        </div>

        {/* ── RIGHT — SaaS Dashboard Illustration ── */}
        <div data-reveal style={{ '--reveal-delay': '180ms', position: 'relative', paddingTop: 36, paddingBottom: 36 }}>

          {/* Floating badge — Deploy */}
          <div style={{
            position: 'absolute', top: 4, right: -8, zIndex: 5,
            background: '#fff', border: '1px solid #e8edf7', borderRadius: 14,
            padding: '10px 14px', boxShadow: '0 12px 32px rgba(11,27,59,.14)',
            animation: 'ab-float 5.5s ease-in-out infinite',
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <span style={{ display: 'grid', placeItems: 'center', width: 30, height: 30, borderRadius: 8, background: '#eafaf1' }}>
              <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="#0f9d58" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </span>
            <div>
              <div style={{ fontSize: 10.5, color: '#64748b', fontWeight: 600 }}>Deploy successful</div>
              <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 13.5, color: '#0b1b3b' }}>v2.4.1 is live</div>
            </div>
          </div>

          {/* Floating badge — AI Agent */}
          <div style={{
            position: 'absolute', bottom: 10, left: -20, zIndex: 5,
            background: 'linear-gradient(140deg,#1e1b4b,#2d2a6e)',
            borderRadius: 14, padding: '11px 14px',
            boxShadow: '0 14px 40px rgba(49,46,129,.4)',
            animation: 'ab-float-alt 6.5s 1.2s ease-in-out infinite',
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <div style={{ width: 30, height: 30, borderRadius: 8, background: 'rgba(167,139,250,.18)', display: 'grid', placeItems: 'center' }}>
              <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                <circle cx={12} cy={8} r={4} /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" /><path d="M12 14v2m-2 2h4" />
              </svg>
            </div>
            <div>
              <div style={{ fontSize: 9.5, color: 'rgba(255,255,255,.5)', fontWeight: 700, fontFamily: 'JetBrains Mono', letterSpacing: '.1em', marginBottom: 2 }}>AI AGENT</div>
              <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 12.5, color: '#e2e8f0', marginBottom: 5 }}>Analyzing patterns…</div>
              <div style={{ width: 88, height: 3.5, background: 'rgba(255,255,255,.12)', borderRadius: 99, overflow: 'hidden' }}>
                <div style={{ height: '100%', background: 'linear-gradient(90deg,#818cf8,#a78bfa)', borderRadius: 99, animation: 'ab-progress-bar 2.6s ease-in-out infinite' }} />
              </div>
            </div>
          </div>

          {/* Floating badge — Integrations */}
          <div style={{
            position: 'absolute', top: '44%', right: -28, zIndex: 5,
            background: '#fff', border: '1px solid #e8edf7', borderRadius: 12,
            padding: '9px 13px', boxShadow: '0 10px 28px rgba(11,27,59,.12)',
            animation: 'ab-float 8s 2s ease-in-out infinite',
            display: 'flex', alignItems: 'center', gap: 8,
          }}>
            <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="#1d4ed8" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </svg>
            <div>
              <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 13, color: '#0b1b3b' }}>500+ APIs</div>
              <div style={{ fontSize: 10, color: '#64748b', fontWeight: 500 }}>integrated</div>
            </div>
          </div>

          {/* Main dashboard card */}
          <div style={{
            background: 'linear-gradient(165deg,#0f172a 0%,#0b1b3b 100%)',
            borderRadius: 20, overflow: 'hidden',
            boxShadow: '0 32px 80px rgba(11,27,59,.42), inset 0 1px 0 rgba(255,255,255,.08)',
            border: '1px solid rgba(255,255,255,.06)',
          }}>

            {/* Title bar */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,.06)', background: 'rgba(0,0,0,.15)' }}>
              <div style={{ display: 'flex', gap: 5.5 }}>
                {['#ff5f57', '#febc2e', '#28c840'].map(c => <span key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c, display: 'block' }} />)}
              </div>
              <div style={{ flex: 1, background: 'rgba(255,255,255,.07)', borderRadius: 7, padding: '5px 12px', display: 'flex', alignItems: 'center', gap: 6, maxWidth: 200, margin: '0 auto' }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#28c840', animation: 'ab-blink 2.2s infinite', flexShrink: 0 }} />
                <span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: '#8aa0d6', letterSpacing: '.04em', whiteSpace: 'nowrap' }}>app.atmikbharat.com</span>
              </div>
              <div style={{ display: 'flex', gap: 6, marginLeft: 'auto' }}>
                {['Share', 'Export'].map(t => (
                  <span key={t} style={{ fontSize: 10, color: '#8aa0d6', background: 'rgba(255,255,255,.07)', padding: '3px 9px', borderRadius: 5, fontWeight: 600 }}>{t}</span>
                ))}
              </div>
            </div>

            {/* App body */}
            <div style={{ display: 'flex' }}>
              {/* Sidebar */}
              <div style={{ width: 46, borderRight: '1px solid rgba(255,255,255,.05)', padding: '14px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, background: 'rgba(0,0,0,.1)' }}>
                {SIDEBAR_ICONS.map((icon, i) => (
                  <div key={i} style={{
                    width: 32, height: 32, borderRadius: 8, display: 'grid', placeItems: 'center',
                    background: i === 0 ? 'rgba(59,130,246,.18)' : 'transparent',
                    color: i === 0 ? '#60a5fa' : '#4e6690',
                    transition: 'background .2s',
                  }}>
                    <svg width={15} height={15} viewBox="0 0 24 24">{icon}</svg>
                  </div>
                ))}
              </div>

              {/* Main content */}
              <div style={{ flex: 1, padding: '13px 14px', minWidth: 0 }}>

                {/* Tabs */}
                <div style={{ display: 'flex', background: 'rgba(255,255,255,.05)', borderRadius: 8, padding: 3, marginBottom: 13, gap: 2 }}>
                  {TABS.map((tab, i) => (
                    <button key={tab} onClick={() => setActiveTab(i)} style={{
                      flex: 1, padding: '5px 6px', borderRadius: 6, border: 'none', cursor: 'pointer',
                      fontFamily: 'Plus Jakarta Sans', fontSize: 10.5, fontWeight: 600,
                      background: activeTab === i ? 'rgba(59,130,246,.22)' : 'transparent',
                      color: activeTab === i ? '#60a5fa' : '#506a99',
                      transition: 'all .2s',
                    }}>{tab}</button>
                  ))}
                </div>

                {/* KPI cards */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 7, marginBottom: 12 }}>
                  {KPIS.map((k, i) => (
                    <div key={k.label} style={{
                      background: 'rgba(255,255,255,.05)', border: '1px solid rgba(255,255,255,.07)',
                      borderRadius: 10, padding: '9px 9px 7px',
                      animation: `ab-slide-up .45s ${.1 * i}s both`,
                    }}>
                      <div style={{ fontSize: 8.5, color: '#7a91bb', fontFamily: 'JetBrains Mono', marginBottom: 4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{k.label}</div>
                      <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, color: '#f1f5f9', fontSize: 14 }}>{k.value}</div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 5 }}>
                        <span style={{ fontSize: 9.5, color: '#22c55e', fontWeight: 700 }}>↑ {k.change}</span>
                        <Sparkline d={k.d} fill={k.fill} stroke={k.color} id={k.id} />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Chart */}
                <div style={{ background: 'rgba(255,255,255,.03)', borderRadius: 10, padding: '10px 10px 6px', marginBottom: 10, border: '1px solid rgba(255,255,255,.05)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <span style={{ fontSize: 10, color: '#cbd5e1', fontWeight: 600 }}>Revenue & User Growth</span>
                    <div style={{ display: 'flex', gap: 10 }}>
                      {[{ color: '#3b82f6', label: 'Revenue' }, { color: '#22d3ee', label: 'Users' }].map(l => (
                        <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                          <span style={{ width: 12, height: 2, background: l.color, borderRadius: 9, display: 'block' }} />
                          <span style={{ fontSize: 8.5, color: '#8aa0d6' }}>{l.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <HeroChart />
                </div>

                {/* Deployment pipeline */}
                <div>
                  <div style={{ fontSize: 8.5, color: '#506a99', fontFamily: 'JetBrains Mono', letterSpacing: '.12em', marginBottom: 7 }}>ACTIVE DEPLOYMENTS</div>
                  {PIPELINE.map((item, i) => (
                    <div key={item.name} style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      padding: '6px 0',
                      borderBottom: i < PIPELINE.length - 1 ? '1px solid rgba(255,255,255,.04)' : 'none',
                      animation: `ab-slide-up .4s ${item.delay} both`,
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ width: 6, height: 6, borderRadius: '50%', background: item.dot, flexShrink: 0, boxShadow: `0 0 7px ${item.dot}80`, animation: 'ab-blink 1.8s infinite' }} />
                        <span style={{ fontSize: 11, color: '#c4d0e8', fontWeight: 500 }}>{item.name}</span>
                      </div>
                      <span style={{ fontSize: 9.5, color: item.dot, fontWeight: 700, fontFamily: 'JetBrains Mono' }}>{item.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
