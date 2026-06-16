import { useState, useEffect } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import ClientsMarquee from './components/ClientsMarquee';
import Expertise from './components/Expertise';
import Sectors from './components/Sectors';
import Impact from './components/Impact';
import Testimonials from './components/Testimonials';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const vH = window.innerHeight;
    const els = document.querySelectorAll('[data-reveal]');
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) { target.classList.add('is-revealed'); obs.unobserve(target); }
      }),
      { threshold: 0.08, rootMargin: '0px 0px -44px 0px' }
    );
    els.forEach(el => {
      const { top, bottom } = el.getBoundingClientRect();
      if (top < vH && bottom > 0) {
        requestAnimationFrame(() => el.classList.add('is-revealed'));
      } else {
        obs.observe(el);
      }
    });
    return () => obs.disconnect();
  }, []);

  return (
    <div style={{ overflowX: 'hidden', maxWidth: '100vw' }}>
      <Nav scrolled={scrolled} />
      <Hero />
      <ClientsMarquee />
      <Expertise />
      <Sectors />
      <Impact />
      <Testimonials />
      <Team />
      <Contact />
      <Footer />
    </div>
  );
}
