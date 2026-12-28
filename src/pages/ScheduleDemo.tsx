import { useEffect, useState, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { CalendarIcon, Clock, MapPin, ArrowRight, Sparkles, RefreshCw, type LucideIcon } from 'lucide-react';
import { trackEvent } from '../utils/analytics';
import { getSessionAttribution } from '../utils/attribution';
import { getStoredConsent } from '../utils/consent';
import SEO from '../components/seo/SEO';
import SplitTextReveal from '../components/ui/SplitTextReveal';
import { EXTERNAL_LINKS } from '../utils/constants';

const CALENDLY_URL = EXTERNAL_LINKS.calendly;

/* ── Skeleton placeholder mimicking a light, beautiful calendar widget ── */
const CalendarSkeleton = () => {
    const base = 'bg-slate-100';
    const shimmer = 'before:bg-gradient-to-r before:from-transparent before:via-white/60 before:to-transparent';
    const pulse = `relative overflow-hidden before:absolute before:inset-0 before:animate-[shimmer_1.8s_infinite] ${shimmer}`;

    return (
        <div className="flex flex-col gap-5 p-6 sm:p-8 bg-white animate-pulse" aria-hidden="true">
            {/* Avatar + name */}
            <div className="flex flex-col items-center gap-3 mb-2">
                <div className={`w-16 h-16 rounded-full ${base} ${pulse}`} />
                <div className={`h-4 w-32 rounded ${base} ${pulse}`} />
                <div className={`h-6 w-48 rounded ${base} ${pulse}`} />
            </div>

            {/* Duration + location lines */}
            <div className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded ${base} ${pulse}`} />
                <div className={`h-4 w-20 rounded ${base} ${pulse}`} />
            </div>
            <div className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded ${base} ${pulse}`} />
                <div className={`h-4 w-56 rounded ${base} ${pulse}`} />
            </div>

            {/* Divider */}
            <div className={`h-px w-full ${base} my-1`} />

            {/* "Select a Day" heading */}
            <div className={`h-5 w-28 rounded mx-auto ${base} ${pulse}`} />

            {/* Month nav row */}
            <div className="flex items-center justify-center gap-4">
                <div className={`w-8 h-8 rounded-full ${base} ${pulse}`} />
                <div className={`h-5 w-24 rounded ${base} ${pulse}`} />
                <div className={`w-8 h-8 rounded-full ${base} ${pulse}`} />
            </div>

            {/* Weekday headers */}
            <div className="grid grid-cols-7 gap-2">
                {Array.from({ length: 7 }).map((_, i) => (
                    <div key={`wh-${i}`} className={`h-4 rounded ${base} ${pulse}`} />
                ))}
            </div>

            {/* Calendar grid (5 rows × 7 cols) */}
            {Array.from({ length: 5 }).map((_, row) => (
                <div key={`cr-${row}`} className="grid grid-cols-7 gap-2">
                    {Array.from({ length: 7 }).map((_, col) => (
                        <div
                            key={`cd-${row}-${col}`}
                            className={`h-9 rounded-lg ${base} ${pulse}`}
                        />
                    ))}
                </div>
            ))}
        </div>
    );
};

/* ── Info card component ── */
const InfoCard = ({
    icon: Icon,
    title,
    children,
    colorTheme = 'green'
}: {
    icon: LucideIcon;
    title: string;
    children: React.ReactNode;
    colorTheme?: 'blue' | 'green' | 'pink' | 'orange' | 'purple' | 'yellow';
}) => {
    const colorStyles = {
        blue: { bg: 'bg-sky-50/50', hoverBg: 'hover:bg-sky-50', border: 'border-sky-100', hoverBorder: 'hover:border-sky-200', iconBg: 'bg-sky-100', iconText: 'text-sky-600', iconHoverBg: 'group-hover:bg-sky-500' },
        green: { bg: 'bg-[#E8F5EE]/50', hoverBg: 'hover:bg-[#E8F5EE]', border: 'border-[#2D6A4F]/10', hoverBorder: 'hover:border-[#2D6A4F]/30', iconBg: 'bg-[#2D6A4F]/10', iconText: 'text-[#2D6A4F]', iconHoverBg: 'group-hover:bg-[#2D6A4F]' },
        pink: { bg: 'bg-rose-50/50', hoverBg: 'hover:bg-rose-50', border: 'border-rose-100', hoverBorder: 'hover:border-rose-200', iconBg: 'bg-rose-100', iconText: 'text-rose-600', iconHoverBg: 'group-hover:bg-rose-500' },
        orange: { bg: 'bg-orange-50/50', hoverBg: 'hover:bg-orange-50', border: 'border-orange-100', hoverBorder: 'hover:border-orange-200', iconBg: 'bg-orange-100', iconText: 'text-orange-600', iconHoverBg: 'group-hover:bg-orange-500' },
        yellow: { bg: 'bg-yellow-50/50', hoverBg: 'hover:bg-yellow-50', border: 'border-yellow-100', hoverBorder: 'hover:border-yellow-200', iconBg: 'bg-yellow-100', iconText: 'text-yellow-600', iconHoverBg: 'group-hover:bg-yellow-500' },
        purple: { bg: 'bg-purple-50/50', hoverBg: 'hover:bg-purple-50', border: 'border-purple-100', hoverBorder: 'hover:border-purple-200', iconBg: 'bg-purple-100', iconText: 'text-purple-600', iconHoverBg: 'group-hover:bg-purple-500' }
    }[colorTheme];

    return (
        <div className={`flex items-start gap-4 p-5 rounded-2xl transition-all duration-300 group hover:scale-[1.01] ${colorStyles.bg} ${colorStyles.hoverBg} border ${colorStyles.border} ${colorStyles.hoverBorder} shadow-sm hover:shadow-md`}>
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${colorStyles.iconBg} ${colorStyles.iconText} ${colorStyles.iconHoverBg} group-hover:text-white transition-all duration-300 shadow-sm`}>
                <Icon className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1">
                <h3 className="font-serif font-black text-sm text-gray-950 mb-1">{title}</h3>
                <div className="text-sm text-slate-500 leading-relaxed font-body">{children}</div>
            </div>
        </div>
    );
};

interface CalendlyWindow extends Window {
    Calendly?: {
        initInlineWidget: (options: {
            url: string;
            parentElement: HTMLElement;
            resize?: boolean;
        }) => void;
    };
}

const ScheduleDemo = () => {
    const [widgetReady, setWidgetReady] = useState(false);
    const [loadFailed, setLoadFailed] = useState(false);
    const [widgetHeight, setWidgetHeight] = useState(760);
    const [retrySeed, setRetrySeed] = useState(0);
    const containerRef = useRef<HTMLDivElement>(null);
    const messageListenerRef = useRef<((e: MessageEvent) => void) | null>(null);
    const fallbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const readyRef = useRef(false);

    const markReady = useCallback(() => {
        readyRef.current = true;
        setWidgetReady(true);
        setLoadFailed(false);
        if (fallbackTimerRef.current) {
            clearTimeout(fallbackTimerRef.current);
            fallbackTimerRef.current = null;
        }
    }, []);

    useEffect(() => {
        readyRef.current = false;

        // Clean up previous listeners
        if (messageListenerRef.current) {
            window.removeEventListener('message', messageListenerRef.current);
        }
        if (fallbackTimerRef.current) {
            clearTimeout(fallbackTimerRef.current);
        }

        // Add Calendly CSS (idempotent)
        if (!document.querySelector('link[href*="calendly.com"]')) {
            const linkEl = document.createElement('link');
            linkEl.href = 'https://assets.calendly.com/assets/external/widget.css';
            linkEl.rel = 'stylesheet';
            document.head.appendChild(linkEl);
        }

        let cancelled = false;
        let initialized = false;
        let pollTimer: ReturnType<typeof setInterval> | null = null;

        const onMessage = (e: MessageEvent) => {
            const eventName = e.data?.event;
            if (typeof eventName !== 'string' || !eventName.startsWith('calendly.')) return;

            if (eventName === 'calendly.page_height') {
                const parsedHeight = parseInt(String(e.data?.payload?.height ?? ''), 10);
                if (!Number.isNaN(parsedHeight) && parsedHeight >= 520) {
                    setWidgetHeight(Math.max(parsedHeight + 24, 720));
                }
                markReady();
            } else if (eventName === 'calendly.event_type_viewed') {
                markReady();
            }

            // Track successful demo scheduled conversion (preserve session attribution & consent state, no PII)
            if (eventName === 'calendly.event_scheduled') {
                trackEvent('demo_booking_confirmed', {
                    source: 'calendly_inline',
                    event_type: 'demo_call',
                    consent_state: getStoredConsent(),
                    ...getSessionAttribution(),
                });
            }
        };
        messageListenerRef.current = onMessage;
        window.addEventListener('message', onMessage);

        function initCalendly() {
            if (cancelled || initialized) return true;
            const container = containerRef.current || document.getElementById('calendly-inline-widget');
            const calendly = (window as CalendlyWindow).Calendly;
            if (!container || !calendly) return false;

            initialized = true;
            container.innerHTML = '';

            // ALWAYS use beautiful premium light style for Calendly Embed to align with white theme
            const bgColor = 'ffffff';
            const textColor = '1a1a1a';
            const primaryColor = '2d6a4f'; // Exact Forest Green BRAND tone
            const embedDomain = typeof window !== 'undefined' ? window.location.hostname : 'www.frostrek.ai';

            calendly.initInlineWidget({
                url: `${CALENDLY_URL}?hide_gdpr_banner=1&hide_landing_page_details=1&embed_domain=${encodeURIComponent(embedDomain)}&embed_type=Inline&background_color=${bgColor}&text_color=${textColor}&primary_color=${primaryColor}`,
                parentElement: container,
                resize: true,
            });
            return true;
        }

        // Ensure Calendly JS loads cleanly even across SPA route switches or slow connections
        let scriptEl = document.querySelector('script[src*="calendly.com"]') as HTMLScriptElement | null;
        if (!scriptEl) {
            scriptEl = document.createElement('script');
            scriptEl.src = 'https://assets.calendly.com/assets/external/widget.js';
            scriptEl.async = true;
            scriptEl.onerror = () => {
                if (!cancelled && !readyRef.current) {
                    setLoadFailed(true);
                }
            };
            document.body.appendChild(scriptEl);
        }

        if (!initCalendly()) {
            scriptEl.addEventListener('load', initCalendly, { once: true });
            pollTimer = setInterval(() => {
                if (initCalendly() && pollTimer) {
                    clearInterval(pollTimer);
                    pollTimer = null;
                }
            }, 150);
        }

        // Fallback if Calendly fails to respond (script blocked, offline, or iframe load issue)
        fallbackTimerRef.current = setTimeout(() => {
            if (cancelled || readyRef.current) return;
            const container = containerRef.current || document.getElementById('calendly-inline-widget');
            const iframe = container?.querySelector('iframe');
            if (iframe && (window as CalendlyWindow).Calendly) {
                setWidgetReady(true);
            } else {
                setLoadFailed(true);
            }
        }, 7000);

        return () => {
            cancelled = true;
            if (pollTimer) clearInterval(pollTimer);
            scriptEl?.removeEventListener('load', initCalendly);
            if (messageListenerRef.current) {
                window.removeEventListener('message', messageListenerRef.current);
            }
            if (fallbackTimerRef.current) {
                clearTimeout(fallbackTimerRef.current);
            }
        };
    }, [retrySeed, markReady]);

    return (
        <div className="min-h-screen pt-24 pb-16 bg-gradient-to-b from-white via-[#FAFCFB] to-white relative font-body overflow-hidden">
            <SEO
                title="Schedule a Demo | Frostrek AI"
                description="Meet with our team of 50+ specialists in Gurugram, India, to discover how Frostrek AI can transform your business with production-ready AI automation."
                path="/schedule-demo"
            />

            {/* Decorative Grid Background */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-1/4 left-[-10%] w-[500px] h-[500px] rounded-full blur-[120px] bg-[#E8F5EE]/40" />
                <div className="absolute bottom-1/4 right-[-10%] w-[500px] h-[500px] rounded-full blur-[120px] bg-[#E8F5EE]/40" />
                <div className="absolute inset-0 opacity-[0.015]"
                    style={{
                        backgroundImage: 'linear-gradient(#2d6a4f 1px, transparent 1px), linear-gradient(90deg, #2d6a4f 1px, transparent 1px)',
                        backgroundSize: '40px 40px'
                    }}
                />
            </div>

            {/* Hero section with high-contrast visible text */}
            <div className="relative z-10 text-center pt-8 md:pt-12 pb-10 px-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full mb-6 bg-[#E8F5EE] border border-[#2D6A4F]/20 text-[#2D6A4F] font-bold text-[11px] uppercase tracking-wider">
                    <Sparkles size={12} className="animate-pulse" />
                    <span>Book Your Demo</span>
                </div>
                <div className="flex flex-col items-center">
                    <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.1] tracking-[-0.01em]">
                        <SplitTextReveal as="span" className="text-black block" stagger={0.03} trigger="load" type="chars">
                            Let's Build Something
                        </SplitTextReveal>
                        <SplitTextReveal as="span" className="text-[#2D6A4F] block mb-4" delay={0.4} stagger={0.03} trigger="load" type="chars">
                            Amazing
                        </SplitTextReveal>
                    </h1>
                </div>
                <SplitTextReveal
                    as="p"
                    className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto mt-4"
                    type="words"
                    stagger={0.015}
                    once={false}
                    delay={0.6}
                >
                    Meet with our team to discover how Frostrek can transform your business with AI-powered enterprise systems and conversational agents.
                </SplitTextReveal>
            </div>

            {/* Main content */}
            <div className="container mx-auto px-4 lg:px-8 pb-12 sm:pb-20 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-7xl mx-auto items-start">

                    {/* Left Column - Company Info (2 cols) */}
                    <div className="lg:col-span-2 flex flex-col gap-6">
                        {/* Info cards with pristine light theme */}
                        <div className="rounded-3xl p-6 sm:p-8 bg-white border border-[#2D6A4F]/10 shadow-2xl shadow-[#2D6A4F]/5">
                            <div className="flex flex-col gap-4">
                                <InfoCard icon={Clock} title="Meeting Duration" colorTheme="blue">
                                    <p className="font-semibold text-slate-600">30 minutes</p>
                                </InfoCard>
                                <InfoCard icon={MapPin} title="Meeting Location" colorTheme="green">
                                    <p className="font-semibold text-slate-600">Microsoft Teams / Google Meet</p>
                                </InfoCard>
                                <InfoCard icon={CalendarIcon} title="What to Expect" colorTheme="orange">
                                    <ul className="space-y-1 font-semibold text-slate-600 mt-1">
                                        <li className="flex items-center gap-2">
                                            <ArrowRight className="w-3.5 h-3.5 text-orange-500 flex-shrink-0 animate-pulse" />
                                            <span>Product walkthrough</span>
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <ArrowRight className="w-3.5 h-3.5 text-orange-500 flex-shrink-0 animate-pulse" />
                                            <span>Q&A session</span>
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <ArrowRight className="w-3.5 h-3.5 text-orange-500 flex-shrink-0 animate-pulse" />
                                            <span>Custom solution discussion</span>
                                        </li>
                                    </ul>
                                </InfoCard>
                            </div>
                        </div>

                        {/* Trust badge with pristine light card styling */}
                        <div className="rounded-3xl p-7 text-center bg-white border border-[#2D6A4F]/10 shadow-xl">
                            <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#2D6A4F] mb-2 font-body">
                                Trusted by enterprises
                            </p>
                            <p className="text-sm font-semibold text-slate-500 font-body leading-relaxed">
                                Join 100+ global brands leveraging Frostrek for high-scale, secure conversational AI integrations.
                            </p>
                        </div>
                    </div>

                    {/* Right Column - Calendly Widget Container (3 cols) */}
                    <div className="lg:col-span-3 flex flex-col gap-4">
                        <div className="rounded-3xl relative bg-white border border-[#2D6A4F]/10 shadow-2xl shadow-[#2D6A4F]/5 p-3 sm:p-4 overflow-hidden">
                            {/* Skeleton loading state */}
                            {!widgetReady && !loadFailed && (
                                <div className="relative z-10 min-h-[680px]">
                                    <CalendarSkeleton />
                                </div>
                            )}

                            {/* Calendar load failure fallback */}
                            {loadFailed && !widgetReady && (
                                <div className="min-h-[420px] flex flex-col items-center justify-center text-center px-6 py-12 bg-[#FAFCFB] rounded-2xl border border-[#2D6A4F]/15">
                                    <div className="w-12 h-12 rounded-2xl bg-[#E8F5EE] text-[#2D6A4F] flex items-center justify-center mb-4">
                                        <CalendarIcon className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-xl font-bold text-[#1B4332] mb-2">
                                        Booking calendar could not load
                                    </h3>
                                    <p className="text-sm text-gray-600 max-w-md mb-6 leading-relaxed">
                                        Your browser, network, or privacy extension may be blocking the live scheduling calendar. Contact our team directly or retry loading the calendar.
                                    </p>
                                    <div className="flex flex-wrap items-center justify-center gap-3">
                                        <Link
                                            to="/contact"
                                            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#2D6A4F] text-white font-semibold text-sm hover:bg-[#1B4332] transition-colors shadow-sm"
                                        >
                                            Contact our team to arrange a demo
                                            <ArrowRight className="w-4 h-4" />
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setWidgetReady(false);
                                                setLoadFailed(false);
                                                setRetrySeed((s) => s + 1);
                                            }}
                                            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-[#2D6A4F]/25 bg-white text-[#2D6A4F] font-semibold text-sm hover:bg-[#F0FDF4] transition-colors cursor-pointer"
                                        >
                                            <RefreshCw className="w-4 h-4" />
                                            Retry calendar
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Calendly inline widget container */}
                            <div
                                ref={containerRef}
                                id="calendly-inline-widget"
                                className={`w-full transition-opacity duration-500 ${loadFailed && !widgetReady ? 'hidden' : 'block'}`}
                                style={{
                                    minHeight: `${widgetHeight}px`,
                                    opacity: widgetReady ? 1 : 0,
                                    position: widgetReady ? 'relative' : 'absolute',
                                    inset: widgetReady ? undefined : 0,
                                }}
                            />
                        </div>

                        {/* GA4-04 Fallback CTA Bar */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 rounded-2xl bg-[#F4FAF7] border border-[#2D6A4F]/15">
                            <p className="text-sm text-[#1B4332]/85">
                                Having trouble seeing available dates or preferred time slots on your device?
                            </p>
                            <Link
                                to="/contact"
                                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#2D6A4F]/25 text-[#2D6A4F] font-semibold text-sm hover:bg-[#2D6A4F] hover:text-white transition-colors shrink-0"
                            >
                                Contact our team to arrange a demo
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Shimmer keyframe + Calendly iframe sizing */}
            <style>{`
                @keyframes shimmer {
                    0% { transform: translateX(-100%); }
                    100% { transform: translateX(100%); }
                }
                #calendly-inline-widget iframe {
                    min-height: ${widgetHeight}px !important;
                    width: 100% !important;
                    border-radius: 18px;
                    border: none !important;
                }
            `}</style>
        </div>
    );
};

export default ScheduleDemo;