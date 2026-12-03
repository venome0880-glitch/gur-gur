import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { DISCORD_ID, HERO_TITLE_OVERRIDE } from './config/portfolio';
import { useLanyard } from './hooks/useLanyard';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PresenceCard from './components/PresenceCard';
import ShowcaseMatrix from './components/ShowcaseMatrix';
import ContactSection from './components/ContactSection';

const PARTICLES = [
  { top: '18%', left: '14%', size: 4, color: '#ef4444', duration: '11s', delay: '0s' },
  { top: '34%', left: '84%', size: 3, color: '#a78bfa', duration: '14s', delay: '1.5s' },
  { top: '52%', left: '11%', size: 4, color: '#f59e0b', duration: '13s', delay: '0.8s' },
  { top: '68%', left: '91%', size: 4, color: '#6366f1', duration: '12s', delay: '2.2s' },
  { top: '81%', left: '22%', size: 3, color: '#22c55e', duration: '15s', delay: '1s' },
  { top: '26%', left: '72%', size: 3, color: '#38bdf8', duration: '16s', delay: '3s' },
];

export default function App() {
  const { data: lanyard, loading } = useLanyard(DISCORD_ID);
  const [activeSection, setActiveSection] = useState('home');
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const brandTitle = useMemo(() => {
    if (HERO_TITLE_OVERRIDE) return HERO_TITLE_OVERRIDE;
    if (lanyard?.kv?.title) return lanyard.kv.title;
    const user = lanyard?.discord_user;
    return (user?.global_name || user?.display_name || user?.username || 'VENOME03').toUpperCase();
  }, [lanyard]);

  // Keep document title synchronized with live Discord display name
  useEffect(() => {
    document.title = `${brandTitle} // Discord Portfolio`;
  }, [brandTitle]);

  // Track active section on scroll for navbar highlight
  useEffect(() => {
    const ids = ['home', 'presence', 'showcase', 'contact'];
    const handleScroll = () => {
      const marker = window.scrollY + window.innerHeight * 0.4;
      let current = 'home';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showToast = useCallback((message) => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  return (
    <>
      <div className="ambient-backdrop" aria-hidden="true" />
      <div className="ambient-beam" aria-hidden="true" />
      <div className="ambient-scanlines" aria-hidden="true" />
      <div className="ambient-particles" aria-hidden="true">
        {PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className="particle-dot"
            style={{
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              animationDuration: p.duration,
              animationDelay: p.delay,
              boxShadow: `0 0 10px ${p.color}`,
            }}
          />
        ))}
      </div>

      <Navbar lanyard={lanyard} activeSection={activeSection} brandTitle={brandTitle} />

      <main className="page-shell">
        <Hero brandTitle={brandTitle} />
        <PresenceCard lanyard={lanyard} loading={loading} onNotify={showToast} />
        <ShowcaseMatrix lanyard={lanyard} brandTitle={brandTitle} />
        <ContactSection
          lanyard={lanyard}
          onNotify={showToast}
        />
      </main>

      {toast && (
        <div className="toast-banner" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </>
  );
}
