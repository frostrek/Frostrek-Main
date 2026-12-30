import { useEffect, useRef, createContext, useContext } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);



// Create context to share Lenis instance
const LenisContext = createContext<Lenis | null>(null);

/**
 * SmoothScrollProvider with Lenis for premium smooth scrolling.
 * Integrates with GSAP ScrollTrigger for synchronized animations.
 */
const SmoothScrollProvider = () => {
    const lenisRef = useRef<Lenis | null>(null);
    const location = useLocation();

    useEffect(() => {
        // Skip custom RAF on mobile/touch screens for native performance and PageSpeed score
        const isMobileOrTouch = window.innerWidth < 768 || ('ontouchstart' in window && window.innerWidth < 1024);
        if (isMobileOrTouch) {
            return;
        }

        // Initialize Lenis with optimized settings
        const lenis = new Lenis({
            duration: 1.1,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
            wheelMultiplier: 1,
            touchMultiplier: 1.5,
            infinite: false,
        });

        lenisRef.current = lenis;

        // Sync Lenis with GSAP ScrollTrigger
        lenis.on('scroll', ScrollTrigger.update);

        // Store handler reference for proper cleanup
        const rafHandler = (time: number) => {
            lenis.raf(time * 1000);
        };

        //Use GSAP ticker for smooth animation loop
        gsap.ticker.add(rafHandler);
        gsap.ticker.lagSmoothing(0);

        return () => {
            gsap.ticker.remove(rafHandler);
            lenis.destroy();
            lenisRef.current = null;
        };
    }, []);

    // Refresh ScrollTrigger when DOM changes size (debounced to avoid mid-unmount conflicts)
    useEffect(() => {
        let resizeTimeout: ReturnType<typeof setTimeout>;
        const resizeObserver = new ResizeObserver(() => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                ScrollTrigger.refresh();
            }, 200);
        });
        
        resizeObserver.observe(document.body);
        
        return () => {
            clearTimeout(resizeTimeout);
            resizeObserver.disconnect();
        };
    }, []);

    // Scroll to top or hash fragment when route changes
    useEffect(() => {
        if (location.hash) {
            const targetId = decodeURIComponent(location.hash.replace(/^#/, ''));
            let attempts = 0;
            let timerId: number | undefined;
            const alignHash = () => {
                const targetEl = targetId ? document.getElementById(targetId) : null;
                if (targetEl) {
                    const top = Math.max(0, window.scrollY + targetEl.getBoundingClientRect().top - 96);
                    if (lenisRef.current) {
                        lenisRef.current.scrollTo(top, { immediate: true });
                    } else {
                        window.scrollTo({ top, behavior: 'auto' });
                    }
                    ScrollTrigger.refresh();
                }
                // Re-align once more after lazy disclosure expansion finishes (~240ms)
                if (attempts < 4) {
                    attempts += 1;
                    timerId = window.setTimeout(alignHash, 110);
                }
            };
            timerId = window.setTimeout(alignHash, 90);
            return () => {
                if (timerId !== undefined) window.clearTimeout(timerId);
            };
        }

        if (lenisRef.current) {
            lenisRef.current.scrollTo(0, { immediate: true });
        }
        
        // Force refresh GSAP after the new route paints
        const timeoutId = setTimeout(() => {
            ScrollTrigger.refresh();
        }, 150);
        
        return () => clearTimeout(timeoutId);
    }, [location.pathname, location.hash]);

    return null;
};

export default SmoothScrollProvider;

// Export hook to access Lenis instance
export const useLenis = () => {
    return useContext(LenisContext);
};
