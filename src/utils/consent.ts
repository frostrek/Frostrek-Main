export type ConsentChoice = 'granted' | 'denied';
export type ConsentState = ConsentChoice | 'unset';

export const CONSENT_STORAGE_KEY = 'frostrek_cookie_consent_v1';
export const OPEN_CONSENT_EVENT = 'frostrek:open-consent';

declare global {
    interface Window {
        dataLayer: any[];
        gtag?: (...args: any[]) => void;
        __frostrekLoadClarity?: () => void;
    }
}

export function getStoredConsent(): ConsentState {
    if (typeof window === 'undefined') return 'unset';
    try {
        const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
        if (value === 'granted' || value === 'denied') {
            return value;
        }
    } catch {
        // Ignore storage restrictions
    }
    return 'unset';
}

export function applyConsentChoice(choice: ConsentChoice): void {
    if (typeof window === 'undefined') return;

    try {
        window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
        // Ignore storage restrictions
    }

    window.dataLayer = window.dataLayer || [];
    const gtagFn =
        typeof window.gtag === 'function'
            ? window.gtag
            : function (...args: any[]) {
                  window.dataLayer.push(args);
              };

    const analyticsState = choice === 'granted' ? 'granted' : 'denied';
    gtagFn('consent', 'update', {
        analytics_storage: analyticsState,
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        functionality_storage: 'granted',
        security_storage: 'granted',
    });

    window.dataLayer.push({
        event: 'consent_choice_updated',
        consent_state: choice,
        analytics_storage: analyticsState,
    });

    if (choice === 'granted' && typeof window.__frostrekLoadClarity === 'function') {
        window.__frostrekLoadClarity();
    }
}

export function openConsentPreferences(): void {
    if (typeof window === 'undefined') return;
    window.dispatchEvent(new CustomEvent(OPEN_CONSENT_EVENT));
}
