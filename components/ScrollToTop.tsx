import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Scroll restoration for SPA navigation.
 * - On pathname change: scroll to top
 * - If a hash is present: scroll to that element (on the next frame)
 */
export default function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    const { hash } = location;

    if (hash) {
      // Wait a tick so the target element can mount.
      requestAnimationFrame(() => {
        const id = hash.replace('#', '');
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [location.pathname, location.hash]);

  return null;
}


