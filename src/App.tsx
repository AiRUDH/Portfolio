import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { BackToTop } from './components/BackToTop';
import { CustomCursor } from './components/CustomCursor';
import { Loader } from './components/Loader';
import { MobileTabBar } from './components/MobileTabBar';
import { Navbar } from './components/Navbar';
import { QuickConnectDrawer } from './components/QuickConnectDrawer';
import { ScrollProgress } from './components/ScrollProgress';
import { useScrollEngine } from './hooks/useScrollState';
import HomePage from './pages/HomePage';

// Code-split secondary routes for minimal initial JS bundle
const AboutPage = lazy(() => import('./pages/AboutPage'));
const WorkPage = lazy(() => import('./pages/WorkPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

function useMagneticHover(routeKey: string) {
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse), (hover: none)').matches) return;

    const cleanups: (() => void)[] = [];
    const els = document.querySelectorAll<HTMLElement>('.mag');

    els.forEach((el) => {
      let rect: DOMRect | null = null;

      const onEnter = () => {
        rect = el.getBoundingClientRect();
      };
      const onMove = (e: MouseEvent) => {
        if (!rect) rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.2;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.2;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      };
      const onLeave = () => {
        rect = null;
        el.style.transform = '';
      };

      el.addEventListener('mouseenter', onEnter, { passive: true });
      el.addEventListener('mousemove', onMove, { passive: true });
      el.addEventListener('mouseleave', onLeave, { passive: true });

      cleanups.push(() => {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mousemove', onMove);
        el.removeEventListener('mouseleave', onLeave);
      });
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [routeKey]);
}

function ScrollToTopOnRoute() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export function App() {
  const [loaderDone, setLoaderDone] = useState(false);
  const [quickConnectOpen, setQuickConnectOpen] = useState(false);
  const { pathname } = useLocation();

  const handleLoaderDone = useCallback(() => {
    setLoaderDone(true);
  }, []);

  const openQuickConnect = useCallback(() => setQuickConnectOpen(true), []);
  const closeQuickConnect = useCallback(() => setQuickConnectOpen(false), []);

  useScrollEngine(pathname);
  useMagneticHover(pathname);

  return (
    <>
      <Loader onDone={handleLoaderDone} />
      <ScrollProgress />
      <CustomCursor />
      <Navbar onOpenQuickConnect={openQuickConnect} />
      <ScrollToTopOnRoute />

      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<HomePage loaderDone={loaderDone} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Clean client-side fallbacks for legacy .html URLs */}
          <Route path="/index.html" element={<Navigate to="/" replace />} />
          <Route path="/about.html" element={<Navigate to="/about" replace />} />
          <Route path="/work.html" element={<Navigate to="/work" replace />} />
          <Route path="/contact.html" element={<Navigate to="/contact" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>

      <BackToTop />
      <MobileTabBar />
      <QuickConnectDrawer open={quickConnectOpen} onClose={closeQuickConnect} />
    </>
  );
}

export default App;
