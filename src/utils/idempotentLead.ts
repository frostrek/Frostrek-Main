/**
 * Shared client-side helpers for GA4-02 timeout-retry idempotency.
 * Ensures a retried form submission after a network timeout reuses the same
 * requestId and emits at most one generate_lead analytics event.
 */

const TRACKED_REQUESTS_STORAGE_KEY = 'frostrek_tracked_lead_requests_v1';

export function createClientRequestId(): string {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
        return crypto.randomUUID();
    }
    return `req_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

export function hasLeadEventFired(requestId: string): boolean {
    if (!requestId || typeof window === 'undefined') return false;
    try {
        const raw = sessionStorage.getItem(TRACKED_REQUESTS_STORAGE_KEY);
        if (!raw) return false;
        const parsed = JSON.parse(raw) as unknown;
        return Array.isArray(parsed) && parsed.includes(requestId);
    } catch {
        return false;
    }
}

export function markLeadEventFired(requestId: string): void {
    if (!requestId || typeof window === 'undefined') return;
    try {
        const raw = sessionStorage.getItem(TRACKED_REQUESTS_STORAGE_KEY);
        const existing = raw ? (JSON.parse(raw) as unknown) : [];
        const list = Array.isArray(existing) ? existing.filter((x): x is string => typeof x === 'string') : [];
        if (!list.includes(requestId)) {
            const next = [...list.slice(-24), requestId];
            sessionStorage.setItem(TRACKED_REQUESTS_STORAGE_KEY, JSON.stringify(next));
        }
    } catch {
        // ignore storage errors in restricted environments
    }
}

export async function postJsonWithTimeout<TResponse>(
    url: string,
    payload: Record<string, unknown>,
    timeoutMs = 15000
): Promise<{ ok: boolean; status: number; data: TResponse }> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                ...(typeof payload.requestId === 'string' && payload.requestId
                    ? { 'X-Idempotency-Key': payload.requestId }
                    : {}),
            },
            body: JSON.stringify(payload),
            signal: controller.signal,
        });
        const data = (await response.json()) as TResponse;
        return { ok: response.ok, status: response.status, data };
    } finally {
        clearTimeout(timer);
    }
}
