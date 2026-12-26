import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { trackEvent } from "../utils/analytics";

export default function ScrollToTop (){
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }

    if (pathname !== '/contact') {
      try {
        sessionStorage.removeItem('frostrek_last_cta_origin');
      } catch {
        // ignore storage errors
      }
    }
    
    // Push virtual pageview for GA4/GTM to track SPA route changes
    trackEvent('page_view', { page_path: pathname });
  }, [pathname, hash]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href*="/contact"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      if (window.location.pathname.startsWith('/solutions/')) {
        try {
          sessionStorage.setItem(
            'frostrek_last_cta_origin',
            JSON.stringify({
              page: window.location.pathname,
              button: (anchor.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 120),
            })
          );
        } catch {
          // ignore storage errors
        }
      }
    };
    document.addEventListener('click', handleClick, true);
    return () => document.removeEventListener('click', handleClick, true);
  }, []);

  return null;
};
