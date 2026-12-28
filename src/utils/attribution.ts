const ATTRIBUTION_STORAGE_KEY = 'frostrek_session_attribution_v1';

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid'] as const;

export interface SessionAttribution {
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
    utm_term?: string;
    utm_content?: string;
    gclid?: string;
    landing_path?: string;
    initial_referrer?: string;
}

/**
 * Captures campaign UTM parameters and initial external referrer for the browser session
 * so SPA route transitions (e.g. Landing -> /schedule-demo) retain attribution context without PII.
 */
export function captureSessionAttribution(search?: string, pathname?: string): SessionAttribution {
    if (typeof window === 'undefined') return {};

    let existing: SessionAttribution = {};
    try {
        const raw = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
        if (raw) {
            existing = JSON.parse(raw) as SessionAttribution;
        }
    } catch {
        existing = {};
    }

    const params = new URLSearchParams(search !== undefined ? search : window.location.search);
    const updated: SessionAttribution = { ...existing };

    if (!updated.landing_path) {
        updated.landing_path = (pathname || window.location.pathname || '/').slice(0, 180);
    }

    if (!updated.initial_referrer && typeof document !== 'undefined' && document.referrer) {
        try {
            const refUrl = new URL(document.referrer);
            if (refUrl.hostname && refUrl.hostname !== window.location.hostname) {
                updated.initial_referrer = refUrl.hostname.slice(0, 120);
            }
        } catch {
            // Ignore invalid referrer URLs
        }
    }

    let hasNewUtm = false;
    for (const key of UTM_KEYS) {
        const val = params.get(key)?.trim();
        if (val) {
            updated[key] = val.slice(0, 120);
            hasNewUtm = true;
        }
    }

    if (hasNewUtm || !existing.landing_path) {
        try {
            window.sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(updated));
        } catch {
            // Ignore sessionStorage restrictions
        }
    }

    return updated;
}

export function getSessionAttribution(): SessionAttribution {
    if (typeof window === 'undefined') return {};
    try {
        const raw = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
        if (raw) {
            return JSON.parse(raw) as SessionAttribution;
        }
    } catch {
        // Ignore storage errors
    }
    return captureSessionAttribution();
}
