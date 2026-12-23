/**
 * Scrolls smoothly/accurately to an element ID after lazy route mount and
 * disclosure expansion, offsetting the fixed navigation header (~96px).
 */
export function scrollToFragment(
    id: string,
    options: { offset?: number; focusInside?: boolean; maxAttempts?: number } = {},
    attempt = 0
): void {
    const { offset = 96, focusInside = true, maxAttempts = 25 } = options;
    const target = document.getElementById(id);
    if (!target) {
        if (attempt < maxAttempts) {
            window.setTimeout(() => scrollToFragment(id, options, attempt + 1), 60);
        }
        return;
    }

    const rect = target.getBoundingClientRect();
    const targetTop = Math.max(0, window.scrollY + rect.top - offset);
    window.scrollTo({ top: targetTop, behavior: 'auto' });

    // Re-check once after layout/Lenis/GSAP settles (covers tall lazy pages)
    window.setTimeout(() => {
        const el = document.getElementById(id);
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (Math.abs(r.top - offset) > 12) {
            const settledTop = Math.max(0, window.scrollY + r.top - offset);
            window.scrollTo({ top: settledTop, behavior: 'auto' });
        }
    }, 180);

    if (focusInside) {
        const focusable =
            target.tagName === 'TR'
                ? target.querySelector<HTMLElement>('h3, h4, button, a') || target
                : target;
        if (!focusable.hasAttribute('tabindex') && !['BUTTON', 'A', 'INPUT', 'SELECT', 'TEXTAREA'].includes(focusable.tagName)) {
            focusable.setAttribute('tabindex', '-1');
        }
        focusable.focus({ preventScroll: true });
    }
}
