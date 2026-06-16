import { clientImages } from '../data';

const ROW1 = clientImages.slice(0, 5);
const ROW2 = clientImages.slice(3);

function LogoStrip({ images, reverse = false, speed = 28 }) {
  const doubled = [...images, ...images, ...images];
  return (
    <div style={{
      overflow: 'hidden',
      WebkitMaskImage: 'linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)',
      maskImage: 'linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)',
    }}>
      <div style={{
        display: 'flex',
        gap: 16,
        width: 'max-content',
        animation: `${reverse ? 'ab-marquee-reverse' : 'ab-marquee'} ${speed}s linear infinite`,
        alignItems: 'center',
      }}>
        {doubled.map((src, i) => (
          <div key={i} className="ab-logo-card">
            <img
              src={src}
              alt="client"
              style={{ height: 52, width: 'auto', objectFit: 'contain', display: 'block', maxWidth: 120 }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ClientsMarquee() {
  return (
    <section style={{
      padding: '60px 0',
      background: 'linear-gradient(180deg,#f6f9ff 0%,#ffffff 100%)',
      borderTop: '1px solid #eef1f8',
      borderBottom: '1px solid #eef1f8',
      overflow: 'hidden',
    }}>
      {/* Heading */}
      <div data-reveal style={{ '--reveal-delay': '0ms', textAlign: 'center', marginBottom: 36, padding: '0 28px' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 10,
          background: '#fff', border: '1.5px solid #e3e9f5',
          borderRadius: 999, padding: '8px 20px',
          boxShadow: '0 4px 14px rgba(11,27,59,.05)',
        }}>
          <span style={{
            display: 'inline-flex', gap: 4, alignItems: 'center',
          }}>
            {['#0f9d58', '#1d4ed8', '#f59e0b', '#e11d48'].map(c => (
              <span key={c} style={{ width: 7, height: 7, borderRadius: '50%', background: c }} />
            ))}
          </span>
          <span style={{
            fontFamily: 'JetBrains Mono', fontSize: 11.5, fontWeight: 700,
            letterSpacing: '.16em', color: '#64748b',
          }}>
            TRUSTED BY ENTERPRISES, GOVERNMENTS & STARTUPS
          </span>
        </div>
      </div>

      {/* Row 1 — scrolls left */}
      <LogoStrip images={ROW1} reverse={false} speed={30} />

      <div style={{ height: 14 }} />

      {/* Row 2 — scrolls right */}
      <LogoStrip images={ROW2} reverse={true} speed={24} />
    </section>
  );
}
