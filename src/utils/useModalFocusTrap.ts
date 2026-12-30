import { type RefObject, useEffect, useRef } from 'react';

const FOCUSABLE_SELECTOR = [
    'a[href]',
    'area[href]',
    'button:not([disabled])',
    'input:not([disabled]):not([type="hidden"])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    'iframe',
    '[tabindex]:not([tabindex="-1"])',
].join(', ');

function getFocusableElements(container: HTMLElement): HTMLElement[] {
    return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
        (el) => el.getClientRects().length > 0 && window.getComputedStyle(el).visibility !== 'hidden'
    );
}

interface UseModalFocusTrapOptions {
    isOpen: boolean;
    dialogRef: RefObject<HTMLElement | null>;
    initialFocusRef: RefObject<HTMLElement | null>;
    restoreFocusRef: RefObject<HTMLElement | null>;
    onClose: () => void;
}

/**
 * Traps forward/reverse keyboard focus inside an open modal dialog, marks
 * background siblings inert, dismisses on Escape, locks body scroll, and
 * restores focus to the exact trigger element upon close.
 */
export function useModalFocusTrap({
    isOpen,
    dialogRef,
    initialFocusRef,
    restoreFocusRef,
    onClose,
}: UseModalFocusTrapOptions): void {
    const wasOpenRef = useRef(false);
    const onCloseRef = useRef(onClose);
    onCloseRef.current = onClose;

    useEffect(() => {
        if (typeof document === 'undefined') return undefined;

        if (!isOpen) {
            if (wasOpenRef.current) {
                wasOpenRef.current = false;
                const target = restoreFocusRef.current;
                if (target) {
                    target.focus({ preventScroll: true });
                    window.setTimeout(() => {
                        if (document.activeElement !== target) {
                            target.focus({ preventScroll: true });
                        }
                    }, 0);
                }
            }
            return undefined;
        }

        wasOpenRef.current = true;
        const dialog = dialogRef.current;
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        // Mark sibling body subtrees inert so background links, iframes, and widgets
        // (e.g., #frosty-widget-root) cannot be reached while the modal is open.
        const ignoredTags = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'LINK', 'META']);
        const savedSiblings: Array<{
            el: HTMLElement;
            prevInert: boolean;
            prevAriaHidden: string | null;
        }> = [];

        if (dialog) {
            for (const child of Array.from(document.body.children)) {
                if (
                    child instanceof HTMLElement &&
                    !ignoredTags.has(child.tagName) &&
                    child !== dialog &&
                    !child.contains(dialog)
                ) {
                    savedSiblings.push({
                        el: child,
                        prevInert: child.inert,
                        prevAriaHidden: child.getAttribute('aria-hidden'),
                    });
                    child.inert = true;
                    child.setAttribute('aria-hidden', 'true');
                }
            }
        }

        const focusInitial = () => {
            const firstTarget =
                initialFocusRef.current ||
                (dialog ? getFocusableElements(dialog)[0] : null) ||
                dialog;
            firstTarget?.focus();
        };
        focusInitial();

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                e.preventDefault();
                e.stopPropagation();
                onCloseRef.current();
                return;
            }

            if (e.key !== 'Tab' || !dialog) return;

            const focusables = getFocusableElements(dialog);
            if (focusables.length === 0) {
                e.preventDefault();
                dialog.focus();
                return;
            }

            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            const active = document.activeElement as HTMLElement | null;

            if (!active || !dialog.contains(active)) {
                e.preventDefault();
                (e.shiftKey ? last : first).focus();
                return;
            }

            if (e.shiftKey) {
                if (active === first || active === dialog) {
                    e.preventDefault();
                    last.focus();
                }
            } else if (active === last) {
                e.preventDefault();
                first.focus();
            }
        };

        const handleFocusIn = (e: FocusEvent) => {
            if (!dialog) return;
            const target = e.target;
            if (target instanceof Node && !dialog.contains(target)) {
                e.stopPropagation();
                focusInitial();
            }
        };

        window.addEventListener('keydown', handleKeyDown, true);
        document.addEventListener('focusin', handleFocusIn, true);

        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener('keydown', handleKeyDown, true);
            document.removeEventListener('focusin', handleFocusIn, true);
            for (const item of savedSiblings) {
                item.el.inert = item.prevInert;
                if (item.prevAriaHidden === null) {
                    item.el.removeAttribute('aria-hidden');
                } else {
                    item.el.setAttribute('aria-hidden', item.prevAriaHidden);
                }
            }
        };
    }, [isOpen, dialogRef, initialFocusRef, restoreFocusRef]);
}
