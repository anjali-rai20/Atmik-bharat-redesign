import { LogoIcon } from '../icons';

export default function Footer() {
  return (
    <footer style={{ background: '#0b1b3b', color: '#cdd9f4', padding: '64px 28px 30px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1.6fr 1fr 1fr 1fr', gap: 40 }} className="ab-footer-grid">
        <div data-reveal style={{ '--reveal-delay': '0ms' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 16 }}>
            <span style={{ display: 'grid', placeItems: 'center', width: 38, height: 38, borderRadius: 11, background: 'linear-gradient(135deg,#2563eb,#1d4ed8)' }}>
              <LogoIcon />
            </span>
            <span style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 17, color: '#fff' }}>Atmik Bharat</span>
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.65, color: '#9db0d8', maxWidth: 320 }}>
            Your partner in building innovative, reliable, and scalable technology for startups, enterprises, and government.
          </p>
        </div>

        <div data-reveal style={{ '--reveal-delay': '80ms' }}>
          <h4 style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 14, color: '#fff', marginBottom: 16 }}>Company</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 11, fontSize: 13.5 }}>
            {[['Home', '#top'], ['About us', '#expertise'], ['Services', '#expertise'], ['Contact', '#contact']].map(([label, href]) => (
              <a key={label} href={href} className="ab-footer-link">{label}</a>
            ))}
          </div>
        </div>

        <div data-reveal style={{ '--reveal-delay': '160ms' }}>
          <h4 style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 14, color: '#fff', marginBottom: 16 }}>Services</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 11, fontSize: 13.5 }}>
            {['Web Development', 'AI & Chatbots', 'Automation', 'Cloud Integration'].map(s => (
              <a key={s} href="#expertise" className="ab-footer-link">{s}</a>
            ))}
          </div>
        </div>

        <div data-reveal style={{ '--reveal-delay': '240ms' }}>
          <h4 style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 14, color: '#fff', marginBottom: 16 }}>Contact</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 11, fontSize: 13.5, color: '#9db0d8', lineHeight: 1.5 }}>
            <span>Block 86, Nehru Nagar East,<br />Bhilai, Chhattisgarh 490020</span>
            <span>+91-7218077740</span>
            <span>info@atmikbharat.com</span>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: '44px auto 0', paddingTop: 24, borderTop: '1px solid rgba(255,255,255,.1)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, fontSize: 13, color: '#7e93c4' }}>
        <span>© 2026 Atmik Bharat Industries Pvt. Ltd. All rights reserved.</span>
        <span>Bhilai · Vasai · Pan-India delivery</span>
      </div>
    </footer>
  );
}
