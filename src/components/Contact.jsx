import { useState } from 'react';
import { contacts, socials } from '../data';
import { ContactIcon, SocialIcon, ArrowIcon } from '../icons';

const products = [
  'Mobile App Development', 'Website & Web App Development', 'AI & Chatbot Development',
  'Analytics', 'Automation', 'Cloud Integration', 'AI/ML', 'API & Plugin Development', 'Custom Solutions',
];

const PinIcon = () => (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const ExternalIcon = () => (
  <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15 3 21 3 21 9"/>
    <line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
);

export default function Contact() {
  const [submitLabel, setSubmitLabel] = useState('Schedule Appointment');
  const [form, setForm] = useState({ name: '', contact: '', email: '', product: products[0], message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitLabel('Message sent ✓');
    setTimeout(() => setSubmitLabel('Schedule Appointment'), 2600);
  };

  return (
    <section id="contact" style={{ padding: '96px 28px', background: 'linear-gradient(180deg,#f8faff 0%,#fff 60%)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* ── Centered heading ── */}
        <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 56px' }}>
          <span data-reveal style={{ '--reveal-delay': '0ms', display: 'block', fontFamily: 'JetBrains Mono', fontSize: 12.5, letterSpacing: '.16em', fontWeight: 700, background: 'linear-gradient(120deg,#1d4ed8,#7c3aed)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', marginBottom: 14 }}>
            GET IN TOUCH
          </span>
          <h2 data-reveal style={{ '--reveal-delay': '110ms', fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 'clamp(28px,3.4vw,42px)', letterSpacing: '-.025em', margin: '0 0 14px', lineHeight: 1.1, background: 'linear-gradient(120deg,#0f172a,#1d4ed8 55%,#7c3aed)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
            Schedule an appointment with us
          </h2>
          <p data-reveal style={{ '--reveal-delay': '200ms', fontSize: 16.5, color: '#64748b', lineHeight: 1.6 }}>
            Let's discuss your technology needs and how we can help you build smarter, faster.
          </p>
        </div>

        {/* ── Info | Form grid ── */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, marginBottom: 28, alignItems: 'start' }} className="ab-contact-grid">

          {/* Left: Info cards + socials */}
          <div>
            <div className="ab-cinfo-grid">
              {contacts.map((c, ci) => (
                <div key={c.label} data-reveal style={{ '--reveal-delay': `${ci * 75}ms` }} className="ab-cinfo-card">
                  <div className="ab-cinfo-icon">
                    <ContactIcon name={c.iconKey} />
                  </div>
                  <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 13.5, color: '#0b1b3b', marginBottom: 5 }}>{c.label}</div>
                  <div style={{ fontSize: 12.5, color: '#64748b', lineHeight: 1.55 }}>{c.value}</div>
                </div>
              ))}
            </div>

            {/* Social icons row */}
            <div data-reveal style={{ '--reveal-delay': '300ms', display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 11.5, fontWeight: 700, color: '#94a3b8', fontFamily: 'JetBrains Mono', letterSpacing: '.1em', flexShrink: 0 }}>FOLLOW US</span>
              <div style={{ height: 1, flex: 1, background: 'linear-gradient(90deg,#e3e9f5,transparent)' }} />
              {socials.map(so => (
                <a key={so.name} href={so.url} target="_blank" rel="noreferrer" className="ab-social-icon">
                  <SocialIcon name={so.name} />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div data-reveal style={{ '--reveal-delay': '120ms', background: '#fff', border: '1.5px solid #eaeef7', borderRadius: 22, padding: 32, boxShadow: '0 20px 50px rgba(11,27,59,.06)' }}>
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <label style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#334155' }}>Name</span>
                  <input className="ab-input" placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                </label>
                <label style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#334155' }}>Contact</span>
                  <input className="ab-input" placeholder="Phone number" value={form.contact} onChange={e => setForm({ ...form, contact: e.target.value })} />
                </label>
              </div>
              <label style={{ display: 'flex', flexDirection: 'column', gap: 7, marginTop: 16 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#334155' }}>Email</span>
                <input className="ab-input" type="email" placeholder="you@company.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: 7, marginTop: 16 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#334155' }}>Product interested in</span>
                <select className="ab-input" value={form.product} onChange={e => setForm({ ...form, product: e.target.value })} style={{ color: '#334155' }}>
                  {products.map(p => <option key={p}>{p}</option>)}
                </select>
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: 7, marginTop: 16 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#334155' }}>Message</span>
                <textarea className="ab-input" rows={4} placeholder="Tell us about your project" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} style={{ resize: 'vertical' }} />
              </label>
              <button type="submit" className="ab-submit-btn">
                {submitLabel} <ArrowIcon />
              </button>
            </form>
          </div>
        </div>

        {/* ── Google Map ── */}
        <div data-reveal style={{ '--reveal-delay': '160ms' }} className="ab-map-card">

          {/* Branded gradient top bar */}
          <div style={{ height: 3, background: 'linear-gradient(90deg,#1d4ed8,#7c3aed)', position: 'relative', zIndex: 3 }} />

          {/* Header strip */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px', background: '#fff', borderBottom: '1px solid #eaeef7', position: 'relative', zIndex: 2 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ display: 'grid', placeItems: 'center', width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg,#1d4ed8,#7c3aed)', color: '#fff', flexShrink: 0 }}>
                <PinIcon />
              </span>
              <div>
                <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 14, color: '#0b1b3b', lineHeight: 1.2 }}>Atmik Bharat IT Solutions — Head Office</div>
                <div style={{ fontSize: 12.5, color: '#64748b', marginTop: 2 }}>Block 86, Nehru Nagar East, Bhilai, Chhattisgarh 490020</div>
              </div>
            </div>
            <a
              href="https://maps.google.com/maps?q=Nehru+Nagar+East,+Bhilai,+Chhattisgarh+490020,+India"
              target="_blank"
              rel="noreferrer"
              className="ab-map-open-btn"
            >
              Open in Maps <ExternalIcon />
            </a>
          </div>

          {/* Map iframe */}
          <iframe
            className="ab-map-frame"
            src="https://maps.google.com/maps?q=Nehru+Nagar+East,+Bhilai,+Chhattisgarh+490020,+India&output=embed&z=15"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Atmik Bharat Office Location — Bhilai"
          />
        </div>

      </div>
    </section>
  );
}
