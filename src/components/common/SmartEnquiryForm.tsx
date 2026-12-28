import { useEffect, useRef, useState } from 'react';
import '../smart-enquiry/enquiry.js';
import type { FrostrekEnquiryElement } from '../smart-enquiry/enquiry.js';
import {
    normalizeSmartServiceId,
    servicesList,
    type SmartServiceId,
    type WebsiteBriefPrefill,
} from '../smart-enquiry/serviceMap';

export interface SmartEnquiryFormProps {
    initialService?: SmartServiceId;
    initialPrompt?: string;
    initialAuditReviewType?: 'Shopify store' | 'General website';
    initialWebsiteBrief?: WebsiteBriefPrefill;
    originPage?: string;
    originButton?: string;
}

const BRIEF_WEBSITE_TYPE_MAP: Record<string, string> = {
    'Business Website': 'Business website',
    'Shopify Store': 'Shopify store',
    'B2B Ordering Portal': 'B2B ordering',
    'Website Redesign': 'Redesign',
    'Custom Ecommerce': 'Other',
    'Not Sure Yet': 'Other',
};

export default function SmartEnquiryForm({
    initialService = 'website-development',
    initialPrompt,
    initialAuditReviewType,
    initialWebsiteBrief,
    originPage,
    originButton,
}: SmartEnquiryFormProps) {
    const canonicalService = normalizeSmartServiceId(initialService) || 'website-development';
    const elementRef = useRef<FrostrekEnquiryElement | null>(null);
    const appliedBriefRef = useRef<string>('');

    const [prevCanonical, setPrevCanonical] = useState<string>(canonicalService);
    const [activeServiceId, setActiveServiceId] = useState<string>(canonicalService);

    if (prevCanonical !== canonicalService) {
        setPrevCanonical(canonicalService);
        setActiveServiceId(canonicalService);
    }

    // Same-page service switching + origin provenance per Frostrek-Forms-26Dec README
    useEffect(() => {
        const el = elementRef.current;
        if (!el) return;

        let resolvedOriginPage = originPage || '';
        let resolvedOriginButton = originButton || '';
        if (!resolvedOriginPage && typeof window !== 'undefined') {
            try {
                const raw = sessionStorage.getItem('frostrek_last_cta_origin');
                if (raw) {
                    const parsed = JSON.parse(raw) as { page?: string; button?: string };
                    resolvedOriginPage = parsed.page || '';
                    resolvedOriginButton = parsed.button || '';
                }
            } catch {
                // ignore storage errors
            }
        }
        if (resolvedOriginPage && servicesList.some((s) => `/solutions/${s}` === resolvedOriginPage)) {
            el.originPage = resolvedOriginPage;
            el.originButton = resolvedOriginButton ? resolvedOriginButton.slice(0, 120) : '';
        }

        if (el.service?.id !== canonicalService && typeof el.switchTo === 'function') {
            el.switchTo(canonicalService, false);
        }

        if (canonicalService === 'ai-visibility' && initialAuditReviewType && typeof el.choose === 'function') {
            if (el.project?.review !== initialAuditReviewType) {
                el.choose('review', initialAuditReviewType);
            }
        }
    }, [canonicalService, initialAuditReviewType, originPage, originButton]);

    // Map Website Development brief state after mount without nesting forms
    useEffect(() => {
        const el = elementRef.current;
        if (!el || canonicalService !== 'website-development' || !initialWebsiteBrief) return;

        const briefSig = JSON.stringify(initialWebsiteBrief);
        if (appliedBriefRef.current === briefSig) return;
        appliedBriefRef.current = briefSig;

        const mappedFocus = initialWebsiteBrief.websiteType
            ? BRIEF_WEBSITE_TYPE_MAP[initialWebsiteBrief.websiteType]
            : undefined;
        if (mappedFocus && typeof el.choose === 'function') {
            el.choose('focus', mappedFocus);
        }

        const summaryParts = [
            initialWebsiteBrief.websiteType ? `Website type: ${initialWebsiteBrief.websiteType}` : '',
            initialWebsiteBrief.location ? `Business location: ${initialWebsiteBrief.location}` : '',
            initialWebsiteBrief.features && initialWebsiteBrief.features.length > 0
                ? `Required features: ${initialWebsiteBrief.features.join(', ')}`
                : '',
            initialWebsiteBrief.existingWebsite
                ? `Existing website: ${initialWebsiteBrief.existingWebsite}`
                : '',
        ].filter(Boolean);

        if (summaryParts.length > 0 && el.shadowRoot) {
            const detailsEl = el.shadowRoot.querySelector('#details') as HTMLTextAreaElement | null;
            if (detailsEl && !detailsEl.value.trim()) {
                detailsEl.value = summaryParts.join(' | ').slice(0, 1500);
                detailsEl.dispatchEvent(new Event('input', { bubbles: true }));
            }
        }
    }, [canonicalService, initialWebsiteBrief]);

    // Sync active service when user switches rail or mobile dropdown inside Shadow DOM
    useEffect(() => {
        const el = elementRef.current;
        const shadow = el?.shadowRoot;
        if (!el || !shadow) return;

        const syncActive = () => {
            if (el.service?.id) {
                setActiveServiceId(el.service.id);
            }
        };

        shadow.addEventListener('click', syncActive);
        shadow.addEventListener('change', syncActive);
        return () => {
            shadow.removeEventListener('click', syncActive);
            shadow.removeEventListener('change', syncActive);
        };
    }, []);

    const showHostBriefFields =
        activeServiceId === 'website-development' && Boolean(initialWebsiteBrief);
    const showHostPromptField =
        Boolean(initialPrompt?.trim()) && activeServiceId === canonicalService;

    return (
        <div className="space-y-4">
            {showHostPromptField && initialPrompt && (
                <div
                    aria-label="Selected topic prompt"
                    className="rounded-2xl border border-[#C8E6DA] bg-[#F4FAF7]/80 p-4 sm:p-5 text-xs sm:text-sm space-y-1"
                >
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#2D6A4F]">
                        Enquiry Focus (Optional Question)
                    </div>
                    <div className="font-medium text-gray-800">{initialPrompt}</div>
                </div>
            )}

            {showHostBriefFields && initialWebsiteBrief && (
                <div
                    aria-label="Website project brief details"
                    className="rounded-2xl border border-[#C8E6DA] bg-[#F4FAF7]/80 p-4 sm:p-5 text-xs sm:text-sm space-y-2"
                >
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#2D6A4F]">
                        Website Brief Carried Over (Optional Reference)
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-gray-700">
                        {initialWebsiteBrief.websiteType && (
                            <div>
                                <span className="font-semibold text-gray-900">Website Type:</span>{' '}
                                {initialWebsiteBrief.websiteType}
                            </div>
                        )}
                        {initialWebsiteBrief.existingWebsite && (
                            <div>
                                <span className="font-semibold text-gray-900">Existing Website:</span>{' '}
                                {initialWebsiteBrief.existingWebsite}
                            </div>
                        )}
                        {initialWebsiteBrief.location && (
                            <div>
                                <span className="font-semibold text-gray-900">Business Location:</span>{' '}
                                {initialWebsiteBrief.location}
                            </div>
                        )}
                        {initialWebsiteBrief.features && initialWebsiteBrief.features.length > 0 && (
                            <div className="sm:col-span-2">
                                <span className="font-semibold text-gray-900">Required Features:</span>{' '}
                                {initialWebsiteBrief.features.join(', ')}
                            </div>
                        )}
                    </div>
                </div>
            )}

            <frostrek-enquiry
                ref={(node: HTMLElement | null) => {
                    elementRef.current = node as FrostrekEnquiryElement | null;
                }}
                service={canonicalService}
                review={
                    canonicalService === 'ai-visibility' && initialAuditReviewType === 'Shopify store'
                        ? 'shopify'
                        : undefined
                }
            />
        </div>
    );
}
