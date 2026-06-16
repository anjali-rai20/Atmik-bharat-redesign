import { ArrowIcon, LogoIcon } from '../icons';

export default function Nav({ scrolled }) {
  const navStyle = {
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
    transition: 'all .3s',
    ...(scrolled
      ? { background: 'rgba(255,255,255,.85)', backdropFilter: 'saturate(180%) blur(14px)', borderBottom: '1px solid #eaeef7', boxShadow: '0 4px 24px rgba(11,27,59,.05)' }
      : { background: 'rgba(255,255,255,.4)', backdropFilter: 'saturate(160%) blur(8px)', borderBottom: '1px solid transparent' })
  };

  return (
    <header style={navStyle}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 28px', height: 72, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <a href="#top" style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
          <span style={{ display: 'grid', placeItems: 'center', width: 38, height: 38, borderRadius: 11, background: 'linear-gradient(135deg,#2563eb,#1d4ed8)', boxShadow: '0 6px 18px rgba(29,78,216,.32)' }}>
            <LogoIcon />
          </span>
          <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
            <span style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 17, letterSpacing: '-.02em' }}>Atmik Bharat</span>
            <span style={{ fontFamily: 'JetBrains Mono', fontSize: 9.5, letterSpacing: '.22em', color: '#64748b', marginTop: 3 }}>IT SOLUTIONS</span>
          </span>
        </a>
        <nav style={{ display: 'flex', alignItems: 'center', gap: 34 }} className="ab-desktop-nav">
          {['Expertise', 'Sectors', 'Impact', 'Team'].map(label => (
            <a key={label} href={`#${label.toLowerCase()}`} className="ab-nav-link">{label}</a>
          ))}
          <a href="#contact" className="ab-nav-cta">
            Get in touch <ArrowIcon size={14} />
          </a>
        </nav>
      </div>
    </header>
  );
}
