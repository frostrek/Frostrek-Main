import { useEffect, useRef, useState, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { scrollToFragment } from '../utils/scrollToFragment';
import { motion, AnimatePresence } from 'framer-motion';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
    ArrowRight, 
    Plus, 
    Minus, 
    Globe, 
    MessageSquare, 
    Sparkles, 
    Layers, 
    CheckCircle2, 
    ShieldCheck, 
    ShieldAlert,
    Check,
    X,
    HelpCircle,
    Building2,
    Calendar,
    FileSpreadsheet,
    Compass,
    Search,
    SlidersHorizontal,
    Cpu
} from 'lucide-react';
import CuteBackground from '../components/ui/CuteBackground';
import SpotlightCard from '../components/ui/SpotlightCard';
import SplitTextReveal from '../components/ui/SplitTextReveal';
import SEO from '../components/seo/SEO';
import ServiceVisualCard from '../components/solutions/ServiceVisualCard';
import { MigrationAuditDemo } from '../components/solutions/Stage3BatchOneDemos';
import { CatalogueSeoExamplesDemo } from '../components/solutions/Stage5ResearchDemos';
import { CitationReviewDemo } from '../components/solutions/Stage4InternationalDemos';
import { 
    PILLARS_OVERVIEW, 
    ALL_36_SERVICES, 
    ALL_26_FAQS, 
    PROCESS_STAGES, 
    INDUSTRIES_SERVED
} from '../data/aiVisibilityData';

gsap.registerPlugin(ScrollTrigger);

/* ────────────────────────────────── SCHEMAS ────────────────────────────────── */

const graphSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'Organization',
            '@id': 'https://www.frostrek.com/#organization',
            name: 'Frostrek AI',
            url: 'https://www.frostrek.com/',
        },
        {
            '@type': 'Service',
            '@id': 'https://www.frostrek.com/solutions/ai-visibility#service',
            name: 'SEO, GEO, AEO and Advanced Search Visibility Services',
            serviceType: [
                'Technical SEO',
                'On-Page SEO',
                'SEO Content Creation',
                'Off-Page SEO',
                'Local SEO',
                'E-commerce SEO',
                'Generative Engine Optimization (GEO)',
                'Answer Engine Optimization (AEO)',
                'AI Search Visibility Audit',
                'AI Search Monitoring',
                'International SEO and GEO',
                'Search Analytics and CRO',
            ],
            provider: {
                '@id': 'https://www.frostrek.com/#organization',
            },
            areaServed: [
                'India',
                'United States',
                'United Kingdom',
                'United Arab Emirates',
                { '@type': 'City', name: 'Gurugram', alternateName: 'Gurgaon' },
            ],
            url: 'https://www.frostrek.com/solutions/ai-visibility',
            description: 'Audit, implementation and monthly management for technical SEO, content, local and e-commerce SEO, GEO, AEO, AI search monitoring, reporting and related advanced optimisation. Custom pricing based on scope.',
        },
        {
            '@type': 'WebPage',
            '@id': 'https://www.frostrek.com/solutions/ai-visibility#webpage',
            url: 'https://www.frostrek.com/solutions/ai-visibility',
            name: 'SEO, GEO & AEO Services for Google and AI Search',
            mainEntity: {
                '@id': 'https://www.frostrek.com/solutions/ai-visibility#service',
            },
        },
    ],
});

/* ────────────────────────────────── FAQ THEMES & CATEGORIES ────────────────────────────────── */

// 5 rotating color themes matching FAQPage.tsx styling (Blue, Green, Pink, Orange, Purple)
const FAQ_THEMES = [
    {
        // Blue Theme
        border: 'border-[#BAE6FD]',
        hoverBorder: 'hover:border-[#0EA5E9]/40',
        activeBorder: 'border-[#0EA5E9]/40',
        shadow: 'shadow-[0_10px_35px_rgba(14,165,233,0.06)]',
        badgeBg: 'bg-[#F0F9FF]',
        badgeBorder: 'border-[#BAE6FD]/50',
        badgeText: 'text-[#0284C7]',
        questionText: 'text-gray-900 group-hover:text-[#0284C7]',
        activeQuestionText: 'text-[#0284C7]',
        iconBgActive: 'bg-[#0284C7]',
        iconTextActive: 'text-white',
        iconBgInactive: 'bg-[#F0F9FF]',
        iconBorderInactive: 'border-[#BAE6FD]/50',
        iconTextInactive: 'text-[#0284C7]',
    },
    {
        // Green Theme
        border: 'border-[#BBF7D0]',
        hoverBorder: 'hover:border-[#2D6A4F]/40',
        activeBorder: 'border-[#2D6A4F]/40',
        shadow: 'shadow-[0_10px_35px_rgba(45,106,79,0.06)]',
        badgeBg: 'bg-[#F0FDF4]',
        badgeBorder: 'border-[#BBF7D0]/50',
        badgeText: 'text-[#047857]',
        questionText: 'text-gray-900 group-hover:text-[#047857]',
        activeQuestionText: 'text-[#047857]',
        iconBgActive: 'bg-[#047857]',
        iconTextActive: 'text-white',
        iconBgInactive: 'bg-[#F0FDF4]',
        iconBorderInactive: 'border-[#BBF7D0]/50',
        iconTextInactive: 'text-[#047857]',
    },
    {
        // Pink Theme
        border: 'border-[#FFE4E6]',
        hoverBorder: 'hover:border-[#BE123C]/40',
        activeBorder: 'border-[#BE123C]/40',
        shadow: 'shadow-[0_10px_35px_rgba(244,63,94,0.06)]',
        badgeBg: 'bg-[#FFF1F2]',
        badgeBorder: 'border-[#FFE4E6]/50',
        badgeText: 'text-[#BE123C]',
        questionText: 'text-gray-900 group-hover:text-[#BE123C]',
        activeQuestionText: 'text-[#BE123C]',
        iconBgActive: 'bg-[#BE123C]',
        iconTextActive: 'text-white',
        iconBgInactive: 'bg-[#FFF1F2]',
        iconBorderInactive: 'border-[#FFE4E6]/50',
        iconTextInactive: 'text-[#BE123C]',
    },
    {
        // Orange Theme
        border: 'border-[#FFEDD5]',
        hoverBorder: 'hover:border-[#C2410C]/40',
        activeBorder: 'border-[#C2410C]/40',
        shadow: 'shadow-[0_10px_35px_rgba(234,88,12,0.06)]',
        badgeBg: 'bg-[#FFF7ED]',
        badgeBorder: 'border-[#FFEDD5]/50',
        badgeText: 'text-[#C2410C]',
        questionText: 'text-gray-900 group-hover:text-[#C2410C]',
        activeQuestionText: 'text-[#C2410C]',
        iconBgActive: 'bg-[#C2410C]',
        iconTextActive: 'text-white',
        iconBgInactive: 'bg-[#FFF7ED]',
        iconBorderInactive: 'border-[#FFEDD5]/50',
        iconTextInactive: 'text-[#C2410C]',
    },
    {
        // Purple Theme
        border: 'border-[#DDD6FE]',
        hoverBorder: 'hover:border-[#6D28D9]/40',
        activeBorder: 'border-[#6D28D9]/40',
        shadow: 'shadow-[0_10px_35px_rgba(109,40,217,0.06)]',
        badgeBg: 'bg-[#F5F3FF]',
        badgeBorder: 'border-[#DDD6FE]/50',
        badgeText: 'text-[#6D28D9]',
        questionText: 'text-gray-900 group-hover:text-[#6D28D9]',
        activeQuestionText: 'text-[#6D28D9]',
        iconBgActive: 'bg-[#6D28D9]',
        iconTextActive: 'text-white',
        iconBgInactive: 'bg-[#F5F3FF]',
        iconBorderInactive: 'border-[#DDD6FE]/50',
        iconTextInactive: 'text-[#6D28D9]',
    }
];

const FAQ_CATEGORIES = [
    { id: 'all', label: 'All Questions', count: 30 },
    { id: 'seo', label: 'SEO & Technical', count: 9 },
    { id: 'geo', label: 'GEO & AI Citations', count: 8 },
    { id: 'aeo', label: 'AEO & Direct Answers', count: 5 },
    { id: 'governance', label: 'Pricing & Governance', count: 8 },
];

const FAQ_CATEGORY_MAP: Record<number, 'seo' | 'geo' | 'aeo' | 'governance'> = {
    1: 'aeo',
    2: 'aeo',
    3: 'seo',
    4: 'seo',
    5: 'seo',
    6: 'seo',
    7: 'seo',
    8: 'geo',
    9: 'geo',
    10: 'geo',
    11: 'geo',
    12: 'geo',
    13: 'geo',
    14: 'aeo',
    15: 'aeo',
    16: 'aeo',
    17: 'seo',
    18: 'seo',
    19: 'seo',
    20: 'governance',
    21: 'governance',
    22: 'governance',
    23: 'governance',
    24: 'governance',
    25: 'governance',
    26: 'governance',
    27: 'geo',
    28: 'seo',
    29: 'governance',
    30: 'geo',
};

const faqSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: ALL_26_FAQS.map(faq => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
        },
    })),
});

/* ────────────────────────────────── COMPONENT ────────────────────────────────── */

export default function AIVisibilityPage() {
    const { hash } = useLocation();
    const heroRef = useRef<HTMLDivElement>(null);
    const pillarsRef = useRef<HTMLDivElement>(null);
    const servicesRef = useRef<HTMLDivElement>(null);
    const processRef = useRef<HTMLDivElement>(null);
    const trustRef = useRef<HTMLDivElement>(null);
    const faqRef = useRef<HTMLDivElement>(null);

    // Interactive states
    const [selectedCategory, setSelectedCategory] = useState<'all' | 'seo' | 'geo' | 'aeo' | 'advanced'>('all');
    const [searchQuery, setSearchQuery] = useState('');

    // SVC-02 NCR 2A — Initial HTML vs Rendered Page synthetic demo state
    const [jsRenderView, setJsRenderView] = useState<'initial' | 'rendered'>('initial');
    const [highlightRenderDiff, setHighlightRenderDiff] = useState(true);
    const [openFaq, setOpenFaq] = useState<number | null>(null);
    const [faqCategory, setFaqCategory] = useState<string>('all');
    const [faqSearch, setFaqSearch] = useState<string>('');
    const [saasOpen, setSaasOpen] = useState<boolean>(false);

    // SVC-02 D20 1A — SMB AI visibility tools 5-check audit
    const [smbChecks, setSmbChecks] = useState<boolean[]>([false, false, false, false, false]);
    const smbFirstUnchecked = smbChecks.findIndex((checked) => !checked);
    const smbCheckedCount = smbChecks.filter(Boolean).length;
    const smbNextHint =
        smbFirstUnchecked >= 0
            ? [
                  'Check page access first.',
                  'Compare the inspected URL and Google-selected canonical.',
                  'Check that the answer appears in rendered text.',
                  'Verify claims before editing the copy.',
                  'Log a dated search sample and its sources.',
              ][smbFirstUnchecked]
            : 'Checks documented. Compare future results using the same question and location.';

    // SVC-02 D20 2A — What would you change before publishing? (#svc02-edit)
    const [svc02DraftView, setSvc02DraftView] = useState<'before' | 'after'>('before');

    // SVC-02 NCR buyer demo 4A — SaaS citation audit
    const [citationCaseIdx, setCitationCaseIdx] = useState<0 | 1 | 2>(0);
    const [citationSourceVisible, setCitationSourceVisible] = useState<boolean>(false);
    const SAAS_CITATION_CASES = [
        {
            tab: '01 · Mention only',
            question: 'Which NCR vendor offers a SaaS onboarding audit?',
            summary: 'Vendor A is mentioned with a link to its homepage.',
            sourceDetail: 'Homepage mentions software consulting only.',
            verdict: 'No supporting detail',
            action: 'Add the audit scope and a sample deliverable to the service page.',
        },
        {
            tab: '02 · Verified',
            question: 'Who compares AI search visibility for SaaS teams?',
            summary: 'Vendor B is cited for a three-platform comparison.',
            sourceDetail: 'The sample service page lists all three platforms and an example report.',
            verdict: 'Supported',
            action: 'Keep the dated example and rerun the question after the next update.',
        },
        {
            tab: '03 · Missing',
            question: 'Which SaaS agency publishes its audit process?',
            summary: 'The answer lists other providers. Vendor C is absent.',
            sourceDetail: 'No source is linked for Vendor C.',
            verdict: 'No mention',
            action: 'Publish a methodology and link it from the relevant service page.',
        },
    ] as const;
    const activeCitationCase = SAAS_CITATION_CASES[citationCaseIdx];

    // SVC-02 NCR evening buyer gap 2A — International Product SEO Audit
    const [intlMarket, setIntlMarket] = useState<'India' | 'UAE' | 'UK'>('India');

    // SVC-02 D20 GEO-02 — Which source carries the old address?
    const [oldAddressSource, setOldAddressSource] = useState<'company' | 'directory' | null>(null);
    const OLD_ADDRESS_RESULTS = {
        company: 'Verify the office record, then queue a correction to the contact page and visible address.',
        directory: 'Record the listing URL. Ask its owner for a correction after approval. Keep a dated comparison.',
    } as const;

    // SVC-02 NCR 5 Demos #2 — Noida Google Maps Geo-Grid
    const GEO_GRID_RANKS: Record<1 | 2, number[]> = {
        1: [2, 6, 8, 3, 4, 7, 9, 5, 1],
        2: [1, 4, 3, 2, 5, 6, 7, 3, 1],
    };
    const [geoGridMonth, setGeoGridMonth] = useState<1 | 2>(2);
    const [geoGridPointIdx, setGeoGridPointIdx] = useState<number>(4);
    const activeGridRanks = GEO_GRID_RANKS[geoGridMonth];
    const geoTopThreeCount = activeGridRanks.filter((r) => r <= 3).length;

    // SVC-02 NCR 7 Demos #2 — Filter Order Duplicate URL Comparison
    const [filterOrder, setFilterOrder] = useState<'Colour then size' | 'Size then colour'>('Colour then size');
    const [filterIntent, setFilterIntent] = useState<'Same products and intent' | 'Different products or intent'>('Same products and intent');
    const filterParamString = filterOrder.startsWith('Colour') ? '?colour=blue&size=m' : '?size=m&colour=blue';
    const isFilterSame = filterIntent.startsWith('Same');
    const resetFilterDemo = () => {
        setFilterOrder('Colour then size');
        setFilterIntent('Same products and intent');
    };
    const INTL_MARKET_RESULTS = {
        India: 'English · INR · Local delivery · Indexing',
        UAE: 'Arabic / English · AED · Regional availability · Hreflang',
        UK: 'English · GBP · Shipping and returns · Regional URLs',
    } as const;

    useEffect(() => {
        const currentHash = (hash || window.location.hash).replace(/^#/, '');
        if (!currentHash) {
            window.scrollTo(0, 0);
            return;
        }
        const timerId = window.setTimeout(() => {
            if (currentHash === 'saas-visibility') {
                setSaasOpen(true);
                scrollToFragment('saas-visibility');
            } else {
                scrollToFragment(currentHash);
            }
        }, 60);
        return () => window.clearTimeout(timerId);
    }, [hash]);

    useGSAP(() => {
        const ctx = gsap.context(() => {
            // Hero Animation
            if (heroRef.current) {
                gsap.fromTo(
                    '.hero-el',
                    { y: 25, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: 'power3.out', delay: 0.15 }
                );
            }

            // Pillar cards
            const pillarCards = pillarsRef.current?.querySelectorAll('.pillar-card');
            if (pillarCards) {
                gsap.fromTo(pillarCards, { y: 35, opacity: 0 }, {
                    y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out',
                    scrollTrigger: { trigger: pillarsRef.current, start: 'top 80%', toggleActions: 'play reverse play reverse' },
                });
            }

            // Process steps
            const procSteps = processRef.current?.querySelectorAll('.proc-step');
            if (procSteps) {
                gsap.fromTo(procSteps, { y: 30, opacity: 0 }, {
                    y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out',
                    scrollTrigger: { trigger: processRef.current, start: 'top 85%', toggleActions: 'play reverse play reverse' },
                });
            }

            // Trust section
            if (trustRef.current) {
                gsap.fromTo(
                    trustRef.current.querySelector('.trust-card'),
                    { scale: 0.96, opacity: 0 },
                    { scale: 1, opacity: 1, duration: 0.6, ease: 'power2.out',
                      scrollTrigger: { trigger: trustRef.current, start: 'top 85%' } }
                );
            }
        });
        return () => ctx.revert();
    }, []);

    // Filter services based on category tab & search
    const filteredServices = useMemo(() => {
        return ALL_36_SERVICES.filter((svc) => {
            const matchesCat = selectedCategory === 'all' || svc.category === selectedCategory;
            const matchesSearch = searchQuery === '' || 
                svc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                svc.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
                svc.activities.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCat && matchesSearch;
        });
    }, [selectedCategory, searchQuery]);

    // Filter FAQs based on category tab & search
    const filteredFaqs = useMemo(() => {
        return ALL_26_FAQS.filter((faq) => {
            const matchesCat = faqCategory === 'all' || FAQ_CATEGORY_MAP[faq.id] === faqCategory;
            const matchesSearch = faqSearch.trim() === '' || 
                faq.question.toLowerCase().includes(faqSearch.toLowerCase()) ||
                faq.answer.toLowerCase().includes(faqSearch.toLowerCase());
            return matchesCat && matchesSearch;
        });
    }, [faqCategory, faqSearch]);

    return (
        <article
            className="bg-brand-light-bg min-h-screen pt-24 font-body text-primary overflow-x-hidden"
            itemScope
            itemType="https://schema.org/Service"
        >
            <SEO
                title="AEO for Service Businesses in Gurgaon | SEO & GEO | Frostrek"
                description="Request a free initial audit from Frostrek AI. See how your service business appears in Google and AI answers and which website issues to fix first."
                path="/solutions/ai-visibility"
                keywords="SEO GEO AEO services, generative engine optimization services, answer engine optimization agency, AI visibility audit, technical SEO, React Next.js SEO"
                schema={[graphSchema, faqSchema]}
            />
            <CuteBackground />

            {/* Hidden semantic metadata for AI crawlers */}
            <meta itemProp="name" content="SEO, GEO & AEO Services for Google and AI Search | Frostrek AI" />
            <meta itemProp="serviceType" content="Search Engine, Generative Engine & Answer Engine Optimization" />
            <meta itemProp="url" content="https://www.frostrek.com/solutions/ai-visibility" />

            {/* ────────────────────── SECTION 1 ── HERO (Orders 1-5) ────────────────────── */}
            <section
                ref={heroRef}
                aria-label="SEO, GEO & AEO services hero"
                className="relative pt-6 sm:pt-8 pb-12 sm:pb-16 overflow-hidden flex flex-col items-center justify-center min-h-[calc(100vh-6rem)]"
            >
                {/* Ambient glow backdrops */}
                <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-badge-bg/40 rounded-full blur-[100px] opacity-60 pointer-events-none" aria-hidden="true" />
                <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-[#E8F5EE]/60 rounded-full blur-[120px] opacity-60 pointer-events-none" aria-hidden="true" />

                <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-[1200px]">
                    <div className="flex flex-col items-center max-w-4xl mx-auto">
                        
                        {/* Order 1: Eyebrow */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            className="hero-el inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-[#2D6A4F]/15 shadow-sm mb-4"
                        >
                            <div className="w-2 h-2 rounded-full bg-[#2D6A4F] animate-pulse" aria-hidden="true" />
                            <span className="text-xs sm:text-sm font-bold text-[#2D6A4F] tracking-wide uppercase">
                                SEO • GEO • AEO • AI SEARCH VISIBILITY
                            </span>
                        </motion.div>

                        {/* Eyebrow descriptor: Practical search optimisation */}
                        <p className="hero-el text-xs sm:text-sm font-medium text-gray-500 mb-3 tracking-wide">
                            Practical search optimisation for Google, AI answers and the questions real customers ask.
                        </p>

                        {/* Order 2: Only H1 on the page */}
                        <SplitTextReveal
                            as="h1"
                            className="hero-el font-serif text-3xl sm:text-5xl md:text-6xl text-[#2D6A4F] leading-[1.12] tracking-[-0.02em] mb-4 sm:mb-5"
                            type="chars" stagger={0.015} once={false} delay={0.15}
                        >
                            SEO, GEO & AEO Services for Google and AI Search
                        </SplitTextReveal>

                        {/* Order 3: Subhead */}
                        <div className="hero-el max-w-3xl mb-8">
                            <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-800 mb-2 font-serif">
                                From site audit to implementation and monthly improvement
                            </h2>
                            <p className="text-xs sm:text-sm md:text-base text-gray-600 leading-relaxed font-normal">
                                See which buyer questions bring up your business in Google and AI answers. Compare the pages being cited and decide where stronger evidence would help. Choose one buyer question. Record the answer, the sources it cites and the date. Check which claims your page can support, then decide what to clarify before the next review.
                            </p>
                        </div>

                        {/* Orders 4 & 5: Primary & Secondary CTAs */}
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.5 }}
                            className="hero-el flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto items-center justify-center"
                        >
                            {/* Order 4: Exact Approved Primary CTA */}
                            <a
                                href="/audit"
                                aria-label="Request an AI visibility audit"
                                className="group relative w-full sm:w-auto flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#2D6A4F] text-white rounded-full font-medium text-sm sm:text-base transition-all hover:bg-[#1B4332] shadow-[0_8px_25px_rgba(45,106,79,0.2)] hover:shadow-[0_10px_35px_rgba(45,106,79,0.3)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] focus-visible:ring-offset-2"
                            >
                                Request an AI visibility audit
                                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </a>

                            {/* Order 5: Exact Approved Secondary CTA */}
                            <Link
                                to="/contact?service=ai-visibility"
                                state={{ smartEnquiryService: 'seo-geo-aeo' }}
                                aria-label="Get a Custom Quote"
                                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-[#2D6A4F] rounded-full font-medium text-sm sm:text-base transition-all border border-[#2D6A4F]/20 hover:bg-[#F4FAF7] hover:-translate-y-0.5 shadow-sm"
                            >
                                Get a Custom Quote
                            </Link>
                        </motion.div>

                        <p className="hero-el text-[11px] sm:text-xs text-gray-500 mt-4 max-w-xl">
                            Preliminary review of discoverability and sampled AI prompts • Custom scope • Engagement terms agreed upfront
                        </p>

                        {/* SVC-02 — Stage 4 Manual AI Citation Review Demo */}
                        <CitationReviewDemo />
                    </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none bg-gradient-to-t from-white to-transparent" aria-hidden="true" />
            </section>

            {/* ────────────────────── SECTION 2 ── BUYER PROBLEM (Order 6) ────────────────────── */}
            <section
                aria-label="The search discoverability challenge"
                className="py-16 bg-white relative z-10 border-y border-gray-100"
            >
                <div className="container mx-auto px-4 md:px-6 max-w-5xl">
                    <div className="bg-gradient-to-br from-white via-[#F9FCFA] to-[#F0FDF4]/40 rounded-3xl p-8 sm:p-12 border border-[#2D6A4F]/15 shadow-sm">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-4">
                            <Compass className="w-3.5 h-3.5" />
                            The Real Discoverability Challenge
                        </div>
                        
                        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-gray-900 font-bold mb-4 leading-snug">
                            Being Online Is Not the Same as Being Found
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mt-6">
                            <div className="md:col-span-8 text-gray-600 text-sm sm:text-base leading-relaxed space-y-3">
                                <p>
                                    Your website might have useful services yet remain difficult for Google to crawl, thin on buyer-focused answers or inconsistently represented across business directories.
                                </p>
                                <p>
                                    AI-generated answers in <strong className="text-gray-900">ChatGPT, Perplexity, Gemini and Google AI Overviews</strong> add another layer where prospective buyers research providers. The practical response is to fix technical gaps, publish accurate information and measure what happens, rather than chase unproven hacks or manufactured rankings.
                                </p>
                            </div>
                            <div className="md:col-span-4 bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-3 text-xs">
                                <div className="font-bold text-gray-900 uppercase tracking-wider text-[11px] pb-2 border-b border-gray-100">
                                    Common Search Roadblocks
                                </div>
                                <div className="flex items-start gap-2 text-gray-600">
                                    <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                                    <span>Hidden JS rendering & broken crawl paths</span>
                                </div>
                                <div className="flex items-start gap-2 text-gray-600">
                                    <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                                    <span>Thin pages lacking direct buyer answers</span>
                                </div>
                                <div className="flex items-start gap-2 text-gray-600">
                                    <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                                    <span>Conflicting company facts across directories</span>
                                </div>
                                <div className="flex items-start gap-2 text-[#2D6A4F] font-medium pt-1">
                                    <Check className="w-4 h-4 text-[#2D6A4F] shrink-0 mt-0.5" />
                                    <span>Solved via unified technical & editorial rigor</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ────────────────────── SECTION 3 ── SERVICE OVERVIEW: 3 PILLARS (Orders 7-10) ────────────────────── */}
            <section
                ref={pillarsRef}
                aria-label="One connected strategy: SEO, GEO and AEO"
                className="py-20 relative z-10"
            >
                <div className="container mx-auto px-4 md:px-6 max-w-6xl">
                    <header className="flex flex-col items-center text-center mb-16 max-w-3xl mx-auto">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-4">
                            <Layers className="w-3.5 h-3.5" />
                            Unified Search Ecosystem
                        </div>
                        <SplitTextReveal
                            as="h2"
                            className="block w-full font-serif text-3xl md:text-4xl lg:text-5xl text-[#2D6A4F] leading-[1.15] tracking-[-0.01em]"
                            type="chars" stagger={0.015} once={false}
                        >
                            One Connected Strategy: SEO, GEO and AEO
                        </SplitTextReveal>
                        <div className="mt-4 max-w-3xl mx-auto">
                            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                SEO improves how people and search engines discover your pages. AEO improves how clearly your content answers buyer questions. GEO evaluates and strengthens the public information that AI-powered search experiences may use. The three overlap: accessible pages, original factual content, accurate brand information and responsible measurement form the common foundation.
                            </p>
                        </div>
                    </header>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {PILLARS_OVERVIEW.filter(p => p.id !== 'advanced').map((pillar) => {
                            const IconComp = pillar.iconName === 'Globe' ? Globe : pillar.iconName === 'Sparkles' ? Sparkles : MessageSquare;
                            return (
                                <SpotlightCard
                                    key={pillar.id}
                                    className={`pillar-card flex flex-col p-8 rounded-3xl border ${pillar.borderColor} ${pillar.bgColor} transition-all duration-300 relative overflow-hidden group shadow-sm hover:shadow-md`}
                                >
                                    <div className="relative z-10 flex flex-col h-full">
                                        <div className="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center mb-6 shadow-xs">
                                            <IconComp className="w-6 h-6" style={{ color: pillar.accentColor }} />
                                        </div>

                                        <h3 className="font-serif text-2xl font-bold mb-1 text-gray-900">
                                            {pillar.title}
                                        </h3>
                                        <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4">
                                            {pillar.subtitle}
                                        </p>
                                        <p className="text-sm leading-relaxed text-gray-600 mb-6">
                                            {pillar.description}
                                        </p>

                                        <div className="mt-auto pt-4 border-t border-gray-200/60">
                                            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500 block mb-1">
                                                Primary Ecosystem:
                                            </span>
                                            <p className="text-xs font-medium text-gray-700">
                                                {pillar.focus}
                                            </p>
                                        </div>
                                    </div>
                                </SpotlightCard>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ────────────────────── SECTION 4 ── COMPLETE 36 SERVICES CATALOGUE (Orders 11-43) ────────────────────── */}
            <section
                ref={servicesRef}
                id="services-catalogue"
                aria-label="Complete 36 SEO, GEO and AEO services"
                className="py-20 relative z-10"
            >
                <div className="container mx-auto px-4 md:px-6 max-w-6xl">
                    <header className="flex flex-col items-center text-center mb-12">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-3">
                            <SlidersHorizontal className="w-3.5 h-3.5" />
                            Approved Delivery Framework
                        </div>
                        <SplitTextReveal
                            as="h2"
                            className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#2D6A4F] leading-[1.15] tracking-[-0.01em]"
                            type="chars" stagger={0.015} once={false}
                        >
                            Complete 36-Service Delivery Catalogue
                        </SplitTextReveal>
                        <p className="max-w-3xl mx-auto text-sm sm:text-base text-gray-600 mt-4 leading-relaxed">
                            Our programme includes 36 practical workstreams across SEO, GEO, AEO and Advanced Engineering. Your plan prioritises the work that makes the biggest difference for your domain rather than treating every checklist item as a mandatory recurring charge.
                        </p>

                        {/* Interactive Category Tabs & Search Bar */}
                        <div className="mt-8 flex flex-col items-center gap-4 w-full max-w-4xl">
                            {/* Category Filter Pills */}
                            <div className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-1.5 bg-[#F4FAF7] p-1.5 rounded-2xl sm:rounded-full border border-gray-200/90 shadow-2xs max-w-full overflow-x-auto">
                                {[
                                    { id: 'all', label: 'All Services', count: 36 },
                                    { id: 'seo', label: 'SEO', count: 6 },
                                    { id: 'geo', label: 'GEO', count: 10 },
                                    { id: 'aeo', label: 'AEO', count: 10 },
                                    { id: 'advanced', label: 'Advanced', count: 10 },
                                ].map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setSelectedCategory(tab.id as 'all' | 'seo' | 'geo' | 'aeo' | 'advanced')}
                                        className={`inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                                            selectedCategory === tab.id
                                                ? 'bg-[#2D6A4F] text-white shadow-xs'
                                                : 'text-gray-600 hover:text-gray-900 hover:bg-white/80'
                                        }`}
                                    >
                                        <span>{tab.label}</span>
                                        <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                                            selectedCategory === tab.id
                                                ? 'bg-white/20 text-white'
                                                : 'bg-gray-200/70 text-gray-600'
                                        }`}>
                                            {tab.count}
                                        </span>
                                    </button>
                                ))}
                            </div>

                            {/* Centered Search Bar */}
                            <div className="relative w-full max-w-md">
                                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search 36 services by keyword, activity or deliverable..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-9 pr-8 py-2.5 text-xs rounded-full border border-gray-200 bg-white focus:outline-none focus:border-[#2D6A4F] focus:ring-2 focus:ring-[#2D6A4F]/10 transition-all text-gray-800 placeholder-gray-400 shadow-2xs"
                                />
                                {searchQuery && (
                                    <button
                                        onClick={() => setSearchQuery('')}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs w-4 h-4 rounded-full flex items-center justify-center"
                                        title="Clear search"
                                    >
                                        ✕
                                    </button>
                                )}
                            </div>
                        </div>
                    </header>

                    {/* Services Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <AnimatePresence>
                            {filteredServices.map((service) => {
                                const badgeColor = 
                                    service.category === 'seo' ? 'bg-[#F0F9FF] text-[#0284C7] border-[#BAE6FD]' :
                                    service.category === 'geo' ? 'bg-[#F0FDF4] text-[#166534] border-[#BBF7D0]' :
                                    service.category === 'aeo' ? 'bg-[#F5F3FF] text-[#6D28D9] border-[#DDD6FE]' :
                                    'bg-[#FFF7ED] text-[#C2410C] border-[#FFEDD5]';

                                return (
                                    <motion.div
                                        key={service.id}
                                        layout
                                        initial={{ opacity: 0, y: 15 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        transition={{ duration: 0.25 }}
                                        className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs hover:border-[#2D6A4F]/30 hover:shadow-md transition-all flex flex-col justify-between"
                                    >
                                        <div>
                                            <div className="flex items-center justify-between gap-2 mb-3">
                                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider border ${badgeColor}`}>
                                                    <span>{service.code}</span>
                                                    <span className="opacity-40">•</span>
                                                    <span className="uppercase">{service.category}</span>
                                                </span>
                                                <span className="text-[10px] font-medium text-gray-500 bg-gray-50 px-2 py-0.5 rounded-md border border-gray-100">
                                                    {service.stage}
                                                </span>
                                            </div>

                                            <h3 className="font-serif text-lg font-bold text-gray-900 mb-2 leading-snug">
                                                {service.name}
                                            </h3>

                                            <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                                                {service.shortDesc} <span className="text-gray-400 font-normal">Every project is scoped to your website, access and business goals.</span>
                                            </p>

                                            <div className="space-y-3 pt-3 border-t border-gray-100 text-xs">
                                                <div>
                                                    <span className="font-bold text-gray-800 block text-[11px] mb-1">
                                                        Core Activities:
                                                    </span>
                                                    <p className="text-gray-600 text-[11px] leading-relaxed">
                                                        {service.activities}
                                                    </p>
                                                </div>

                                                <div>
                                                    <span className="font-bold text-gray-800 block text-[11px] mb-1">
                                                        Client Deliverable:
                                                    </span>
                                                    <p className="text-gray-600 text-[11px] leading-relaxed">
                                                        {service.deliverable}
                                                    </p>
                                                </div>

                                                {service.name === 'React, Next.js & JavaScript SEO' && (
                                                    <div
                                                        aria-label="Can Google see the content your customers see?"
                                                        className="mt-3 rounded-xl border border-[#C8E6DA] bg-[#F4FAF7]/75 p-3.5 space-y-3"
                                                    >
                                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                                            <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[10px] font-semibold">
                                                                Illustrative example · Synthetic data
                                                            </span>
                                                            <button
                                                                type="button"
                                                                onClick={() => {
                                                                    setJsRenderView('initial');
                                                                    setHighlightRenderDiff(true);
                                                                }}
                                                                className="px-2.5 py-1 rounded-md border border-gray-300 bg-white text-[11px] font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                                            >
                                                                Reset
                                                            </button>
                                                        </div>

                                                        <div>
                                                            <h4 className="font-serif text-sm font-bold text-gray-900">
                                                                Can Google see the content your customers see?
                                                            </h4>
                                                            <p className="text-[11px] text-gray-600 leading-relaxed mt-1">
                                                                Compare the initial HTML with the rendered page to identify missing headings, product information, internal links and metadata that may affect search visibility.
                                                            </p>
                                                        </div>

                                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                                            <div role="group" aria-label="HTML rendering view" className="inline-flex rounded-lg border border-gray-200 bg-white p-0.5">
                                                                {(['initial', 'rendered'] as const).map((view) => {
                                                                    const active = jsRenderView === view;
                                                                    return (
                                                                        <button
                                                                            key={view}
                                                                            type="button"
                                                                            aria-pressed={active}
                                                                            onClick={() => setJsRenderView(view)}
                                                                            className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                                                                active
                                                                                    ? 'bg-[#2D6A4F] text-white'
                                                                                    : 'text-gray-700 hover:bg-gray-50'
                                                                            }`}
                                                                        >
                                                                            {view === 'initial' ? 'Initial HTML' : 'Rendered Page'}
                                                                        </button>
                                                                    );
                                                                })}
                                                            </div>
                                                            <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-gray-700 cursor-pointer select-none">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={highlightRenderDiff}
                                                                    onChange={(e) => setHighlightRenderDiff(e.target.checked)}
                                                                    className="rounded text-[#2D6A4F] focus:ring-[#2D6A4F] border-gray-300"
                                                                />
                                                                Highlight differences
                                                            </label>
                                                        </div>

                                                        <div className="grid grid-cols-1 gap-2">
                                                            <div
                                                                className={`rounded-lg border p-2.5 text-[11px] transition-colors ${
                                                                    jsRenderView === 'initial'
                                                                        ? 'bg-white border-[#2D6A4F] ring-1 ring-[#2D6A4F]/20'
                                                                        : 'bg-white/70 border-gray-200'
                                                                }`}
                                                            >
                                                                <div className="font-bold text-gray-800 mb-1">Initial HTML</div>
                                                                <p className="text-gray-700 leading-relaxed">
                                                                    Title: Shop.{' '}
                                                                    <span className={highlightRenderDiff ? 'bg-amber-100 text-amber-950 font-semibold px-1 rounded' : ''}>
                                                                        Heading: missing. Price: missing. Product link: missing.
                                                                    </span>
                                                                </p>
                                                            </div>
                                                            <div
                                                                className={`rounded-lg border p-2.5 text-[11px] transition-colors ${
                                                                    jsRenderView === 'rendered'
                                                                        ? 'bg-white border-[#2D6A4F] ring-1 ring-[#2D6A4F]/20'
                                                                        : 'bg-white/70 border-gray-200'
                                                                }`}
                                                            >
                                                                <div className="font-bold text-gray-800 mb-1">Rendered Page</div>
                                                                <p className="text-gray-700 leading-relaxed">
                                                                    Title: Cotton Shirt.{' '}
                                                                    <span className={highlightRenderDiff ? 'bg-emerald-100 text-[#1B4332] font-semibold px-1 rounded' : ''}>
                                                                        Heading: Cotton Shirt. Price: ₹950. Product link: View product.
                                                                    </span>
                                                                </p>
                                                            </div>
                                                        </div>

                                                        <p className="text-[11px] text-[#1B4332] font-medium bg-white rounded-lg border border-[#C8E6DA] px-2.5 py-2">
                                                            <strong>Finding:</strong> These elements appear after JavaScript runs. Inspect the rendered URL before drawing conclusions about indexing.
                                                        </p>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        <div className="mt-4 pt-3 border-t border-gray-100">
                                            <div className="text-[10px] text-gray-500 italic flex items-start gap-1.5">
                                                <ShieldCheck className="w-3.5 h-3.5 text-[#2D6A4F] shrink-0 mt-0.5" />
                                                <span>Guardrail: {service.guardrail}</span>
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </AnimatePresence>
                    </div>

                    {filteredServices.length === 0 && (
                        <div className="text-center py-12 text-gray-500 text-sm">
                            No services found matching "{searchQuery}". Try another keyword or switch category tabs.
                        </div>
                    )}

                    {/* SVC-02 D20 1A + GEO-02 2A — Which AI visibility tools should a small business use first? */}
                    <div
                        id="svc02-audit"
                        aria-label="Which AI visibility tools should a small business use first?"
                        className="mt-12 rounded-3xl border border-[#C8E6DA] bg-[#F4FAF7]/65 p-6 sm:p-10 shadow-xs space-y-6"
                    >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="space-y-2 max-w-3xl">
                                <span className="inline-flex px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                                    Illustrative checklist · Sample workflow
                                </span>
                                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2D6A4F]">
                                    Which AI visibility tools should a small business use first?
                                </h2>
                                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                    Start with one buyer question and one page. Use Google Search Console’s URL Inspection to check what Google indexed. Compare the rendered page with your offer, then record which sources an AI answer actually links to. A mention and a link are different outcomes.
                                </p>
                            </div>
                            <button
                                type="button"
                                id="svc02-reset"
                                onClick={() => setSmbChecks([false, false, false, false, false])}
                                className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                            >
                                Reset
                            </button>
                        </div>

                        <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 space-y-4">
                            <div className="space-y-1">
                                <h3 className="font-serif text-lg sm:text-xl font-bold text-gray-900">
                                    Check one public page
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-600">
                                    Tick only what you have verified. Unchecked items are unknown.
                                </p>
                            </div>

                            <div className="divide-y divide-gray-100 rounded-xl border border-gray-200 bg-[#FAFCFB] px-4">
                                {[
                                    'The intended page opens without a login or error.',
                                    'URL Inspection shows the intended public URL as indexed and canonical.',
                                    'The rendered page answers the buyer’s question in visible text.',
                                    'The claims match the evidence and business details on the page.',
                                    'I recorded the question, date, location and linked sources.',
                                ].map((item, idx) => (
                                    <label
                                        key={item}
                                        className="flex items-start gap-3 py-3 text-xs sm:text-sm font-medium text-gray-800 cursor-pointer select-none"
                                    >
                                        <input
                                            type="checkbox"
                                            checked={smbChecks[idx]}
                                            onChange={(e) => {
                                                const checked = e.target.checked;
                                                setSmbChecks((prev) => prev.map((val, cIdx) => (cIdx === idx ? checked : val)));
                                            }}
                                            className="mt-0.5 w-4 h-4 rounded border-gray-300 text-[#2D6A4F] focus:ring-[#2D6A4F] shrink-0"
                                        />
                                        <span>{item}</span>
                                    </label>
                                ))}
                            </div>

                            <aside
                                aria-live="polite"
                                className="rounded-xl bg-[#103F35] text-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                            >
                                <div>
                                    <output id="svc02-count" className="font-serif text-xl sm:text-2xl font-bold text-[#D8FD87] block">
                                        {smbCheckedCount} / 5 verified
                                    </output>
                                    <div id="svc02-next" className="text-xs sm:text-sm text-emerald-50/90 mt-1">
                                        {smbNextHint}
                                    </div>
                                </div>
                            </aside>

                            {/* GEO-02 Buyer example 2A — Below the five checks in the SMB audit, before its CTA */}
                            <div className="rounded-xl border border-[#C8E6DA] bg-[#F4FAF7] p-4 sm:p-5 space-y-1.5">
                                <h4 className="font-serif text-base sm:text-lg font-bold text-[#2D6A4F]">
                                    Did the answer name your business or link to it?
                                </h4>
                                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                                    Example: a Gurgaon buyer asks for a local supplier. The answer names your company but links only to a directory. Record one mention, one directory citation and zero direct links to your website.
                                </p>
                            </div>

                            <div>
                                <Link
                                    to="/audit"
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    Request a visibility audit <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>

                            {/* SVC-02 D20 GEO-02 — Old office address correction + AI Shield case study */}
                            <div className="rounded-2xl border border-gray-200 bg-[#FAFCFB] p-5 space-y-4">
                                <div className="flex flex-wrap items-start justify-between gap-2">
                                    <div className="space-y-1 max-w-3xl">
                                        <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                                            Illustrative example · Which source carries the old address?
                                        </span>
                                        <h4 className="font-serif text-lg sm:text-xl font-bold text-[#2D6A4F]">
                                            If an AI answer shows our old office address, how do you find the source and verify the correction?
                                        </h4>
                                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                            A Gurugram office move can leave old information in AI answers. Save the exact question, date and source. Correct the relevant record and check the same question again.
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setOldAddressSource(null)}
                                        className="px-3 py-1 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                    >
                                        Reset
                                    </button>
                                </div>

                                <div className="flex flex-wrap gap-2" role="group" aria-label="Old address source type">
                                    {([
                                        { id: 'company', label: 'Company page' },
                                        { id: 'directory', label: 'External directory' },
                                    ] as const).map((opt) => (
                                        <button
                                            key={opt.id}
                                            type="button"
                                            aria-pressed={oldAddressSource === opt.id}
                                            onClick={() => setOldAddressSource(opt.id)}
                                            className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                                oldAddressSource === opt.id
                                                    ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                    : 'bg-white text-gray-800 border-gray-200 hover:border-[#2D6A4F]/50'
                                            }`}
                                        >
                                            {opt.label}
                                        </button>
                                    ))}
                                </div>

                                {oldAddressSource && (
                                    <div aria-live="polite" className="rounded-xl border-l-4 border-[#2D6A4F] bg-white px-4 py-3 text-xs sm:text-sm font-medium text-[#1B4332]">
                                        {OLD_ADDRESS_RESULTS[oldAddressSource]}
                                    </div>
                                )}
                            </div>

                            {/* AI Shield Approved Case Study (SVC-02 D20) */}
                            <div className="rounded-2xl border border-[#C8E6DA] bg-white p-5 sm:p-6 space-y-4">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="inline-flex px-3 py-1 rounded-full bg-[#E8F5EE] text-[#1B4332] text-xs font-bold uppercase tracking-wider">
                                        AI Shield · Client-Reported Case Study
                                    </span>
                                    <a
                                        href="https://clutch.co/profile/frostrek-llp"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-xs font-semibold text-[#2D6A4F] underline underline-offset-4 hover:text-[#1B4332]"
                                    >
                                        Client review on Clutch ↗
                                    </a>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
                                    <div className="rounded-xl overflow-hidden border border-gray-200 bg-[#FAFCFB]">
                                        <img
                                            src="/ai-shield-screenshot.jpg"
                                            alt="AI Shield assessment screen and chatbot interface"
                                            className="w-full h-auto object-contain"
                                            loading="lazy"
                                        />
                                    </div>
                                    <div className="space-y-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
                                        <p>
                                            <strong>Client-reported October figures:</strong> Google impressions rose from <strong>522 to 901 (+72.6%)</strong>, clicks from <strong>6 to 17 (+183.3%)</strong>, with <strong>77 Microsoft Copilot citations</strong>. <strong>23</strong> organic sessions, <strong>60.87%</strong> engagement. <strong>Six workflow checks</strong> vs zero in September.
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            No claim of qualified enquiries, ROI or guaranteed results.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                <Link
                                    to="/audit"
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    Discuss a citation audit <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ────────────────────── SECTION 2.5 ── HOW CUSTOMERS FIND YOUR BUSINESS IN GURUGRAM (SVC-02) ────────────────────── */}
            <section
                aria-label="How Customers Find Your Business in Gurugram"
                className="py-12 bg-white relative z-10 border-t border-gray-100"
            >
                <div className="container mx-auto px-4 md:px-6 max-w-4xl">
                    <div className="rounded-3xl border border-[#C8E6DA] bg-[#F4FAF7]/60 p-7 sm:p-10 shadow-xs space-y-6">
                        <div className="space-y-4">
                            <div className="inline-block rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900">
                                Illustrative example — not a client result.
                            </div>
                            <h2 className="font-serif text-2xl sm:text-3xl text-[#2D6A4F] font-bold">
                                How Customers Find Your Business in Gurugram
                            </h2>
                            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                Imagine a manufacturer in Gurugram looking for a software development partner. The buyer might search Google for “custom software development company in Gurgaon”, explore nearby providers on Google Maps or ask ChatGPT to recommend suitable companies.
                            </p>
                            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                We check these discovery paths separately to identify where your business appears, which competitors are mentioned and which sources support their recommendations.
                            </p>
                        </div>

                        {/* SVC-02 1A — How Visible Is Your Business Across Gurgaon? */}
                        <div className="pt-6 border-t border-[#C8E6DA] space-y-4">
                            <h3 className="font-serif text-xl sm:text-2xl font-bold text-gray-900">
                                How Visible Is Your Business Across Gurgaon?
                            </h3>
                            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                Your business may appear prominently in one neighbourhood and be less visible to customers searching from another.
                            </p>
                            <p className="text-sm sm:text-base text-gray-700 font-medium">
                                A local visibility assessment can include:
                            </p>
                            <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-gray-600">
                                <li>Service-specific searches across selected neighbourhoods.</li>
                                <li>Google Maps and local search comparisons.</li>
                                <li>Competitor categories, reviews and business information.</li>
                                <li>Opportunities to improve relevant business profiles and location-specific website content.</li>
                            </ul>

                            <div className="rounded-2xl bg-white border border-gray-200 p-5 space-y-4">
                                <div className="text-base font-serif font-bold text-[#2D6A4F]">
                                    Illustrative Local Visibility Report
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left border-collapse text-sm">
                                        <thead>
                                            <tr className="bg-[#E8F5EE]/70 border-b border-gray-200">
                                                <th scope="col" className="px-4 py-3 font-semibold text-[#1B4332]">Search location</th>
                                                <th scope="col" className="px-4 py-3 font-semibold text-[#1B4332]">Example buyer search</th>
                                                <th scope="col" className="px-4 py-3 font-semibold text-[#1B4332]">What to check</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-200">
                                            <tr>
                                                <td className="px-4 py-3 font-medium text-gray-900">Golf Course Road</td>
                                                <td className="px-4 py-3 text-gray-600">Website development company</td>
                                                <td className="px-4 py-3 text-gray-600">Maps presence</td>
                                            </tr>
                                            <tr>
                                                <td className="px-4 py-3 font-medium text-gray-900">Cyber City</td>
                                                <td className="px-4 py-3 text-gray-600">AI consulting company</td>
                                                <td className="px-4 py-3 text-gray-600">Local competitors</td>
                                            </tr>
                                            <tr>
                                                <td className="px-4 py-3 font-medium text-gray-900">Sohna Road</td>
                                                <td className="px-4 py-3 text-gray-600">Software development company</td>
                                                <td className="px-4 py-3 text-gray-600">Service relevance</td>
                                            </tr>
                                            <tr>
                                                <td className="px-4 py-3 font-medium text-gray-900">Udyog Vihar</td>
                                                <td className="px-4 py-3 text-gray-600">Business automation services</td>
                                                <td className="px-4 py-3 text-gray-600">Website and enquiry journey</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                                <p className="text-xs text-gray-500">
                                    Illustrative assessment framework. Actual results depend on the search location, query and date.
                                </p>
                            </div>
                        </div>

                        {/* SVC-02 Staging Visual (Frostrek-SVC-01-07-Staging) */}
                        <ServiceVisualCard
                            src="/images/services/seo-geo-aeo-audit.png"
                            alt="Illustrative Gurugram search audit comparing a Maps listing, organic page and AI citation."
                            caption="Check which page each channel sends buyers to."
                            exampleText="For “Who builds B2B websites in Gurugram?”, check the office pin in Maps, the service page in organic results and the source cited in the AI answer. In this example, the AI answer cites only a directory."
                        />
                    </div>
                </div>
            </section>

            {/* ────────────────────── SECTION 5 ── INDUSTRIES SERVED (Order 44) ────────────────────── */}
            <section
                aria-label="Industries we work with"
                className="py-16 relative z-10"
            >
                <div className="container mx-auto px-4 md:px-6 max-w-6xl">
                    <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-4">
                            <Building2 className="w-3.5 h-3.5" />
                            Market Applicability
                        </div>
                        <h2 className="block w-full font-serif text-2xl sm:text-3xl md:text-4xl text-gray-900 font-bold mb-3">
                            Who We Work With
                        </h2>
                        <p className="text-xs sm:text-sm md:text-base text-gray-600 leading-relaxed">
                            Our approach can be scoped for SaaS and B2B technology, professional services, local businesses, education and study-abroad providers, healthcare and clinics, real estate, Shopify/WooCommerce stores and other D2C brands. Industry examples describe potential work, not client endorsements.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {INDUSTRIES_SERVED.map((ind, i) => (
                            <div
                                key={i}
                                id={ind.name === 'SaaS & B2B Technology' ? 'saas-visibility' : undefined}
                                className={`bg-white p-6 rounded-2xl border border-gray-200/80 shadow-xs scroll-mt-24 ${
                                    ind.name === 'SaaS & B2B Technology' && saasOpen ? 'sm:col-span-2 lg:col-span-3' : ''
                                }`}
                            >
                                <h3 className="font-serif font-bold text-base text-gray-900 mb-2">
                                    {ind.name}
                                </h3>
                                <p className="text-xs text-gray-600 leading-relaxed">
                                    {ind.desc}
                                </p>
                                {ind.name === 'SaaS & B2B Technology' && (
                                    <div className="mt-4 pt-3 border-t border-gray-100 space-y-4">
                                        <button
                                            type="button"
                                            aria-expanded={saasOpen}
                                            onClick={() => setSaasOpen((prev) => !prev)}
                                            className="text-xs font-bold text-[#2D6A4F] underline underline-offset-4 hover:text-[#1B4332] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] rounded"
                                        >
                                            {saasOpen ? 'Hide' : 'View'} SaaS Visibility Assessment Details
                                        </button>

                                        {saasOpen && (
                                            <div className="rounded-2xl border border-[#C8E6DA] bg-[#F4FAF7]/60 p-5 sm:p-6 space-y-4">
                                                <h4 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F]">
                                                    SEO and AI Search Visibility for SaaS Companies
                                                </h4>
                                                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                                    SaaS buyers often compare features, pricing, integrations and alternative products before requesting a demonstration.
                                                </p>
                                                <div className="text-xs sm:text-sm font-semibold text-gray-800">
                                                    A SaaS visibility assessment can include:
                                                </div>
                                                <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
                                                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                                                        <thead className="bg-[#E8F5EE]/70 text-[#1B4332]">
                                                            <tr>
                                                                <th scope="col" className="px-4 py-2.5 font-semibold border-b border-gray-200">Buyer Search</th>
                                                                <th scope="col" className="px-4 py-2.5 font-semibold border-b border-gray-200">Content Opportunity</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody className="divide-y divide-gray-100 text-gray-700">
                                                            <tr><td className="px-4 py-2 font-medium text-gray-900">Best CRM software for small businesses</td><td className="px-4 py-2">Product use-case pages</td></tr>
                                                            <tr><td className="px-4 py-2 font-medium text-gray-900">Alternatives to existing software</td><td className="px-4 py-2">Evidence-based comparison pages</td></tr>
                                                            <tr><td className="px-4 py-2 font-medium text-gray-900">Software pricing and implementation costs</td><td className="px-4 py-2">Transparent pricing explanations</td></tr>
                                                            <tr><td className="px-4 py-2 font-medium text-gray-900">CRM and accounting integrations</td><td className="px-4 py-2">Integration documentation</td></tr>
                                                            <tr><td className="px-4 py-2 font-medium text-gray-900">How to automate customer support</td><td className="px-4 py-2">Practical implementation guides</td></tr>
                                                        </tbody>
                                                    </table>
                                                </div>
                                                <p className="text-xs text-gray-600">
                                                    Visibility can be assessed across Google Search and selected AI platforms, with brand mentions, website citations, referral visits and demo enquiries reported separately.
                                                </p>
                                                <div>
                                                    <Link
                                                        to="/audit"
                                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors"
                                                    >
                                                        Request a SaaS Visibility Audit <ArrowRight className="w-3.5 h-3.5" />
                                                    </Link>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* SVC-02 NCR 7 Demos #2 — Filter Order Duplicate URL Comparison (Under Shopify & WooCommerce D2C) */}
                    <div
                        id="svc02-filter-url-demo"
                        className="mt-8 rounded-3xl border border-[#C8E6DA] bg-white p-6 sm:p-8 shadow-xs space-y-5"
                    >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="space-y-1.5 max-w-3xl">
                                <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                                    Illustrative example · Sample data only · Shopify &amp; WooCommerce D2C
                                </span>
                                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F]">
                                    Does changing the order of filters create duplicate pages?
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                    Compare “blue, size M” with “size M, blue”. If both show the same products, check that internal links and canonical tags point to the same preferred URL.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={resetFilterDemo}
                                className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                            >
                                Reset
                            </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <label className="block space-y-1 text-xs font-semibold text-gray-700">
                                <span>Filter order</span>
                                <select
                                    value={filterOrder}
                                    onChange={(e) => setFilterOrder(e.target.value as 'Colour then size' | 'Size then colour')}
                                    className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    <option value="Colour then size">Colour then size</option>
                                    <option value="Size then colour">Size then colour</option>
                                </select>
                            </label>
                            <label className="block space-y-1 text-xs font-semibold text-gray-700">
                                <span>Compared with the original page</span>
                                <select
                                    value={filterIntent}
                                    onChange={(e) => setFilterIntent(e.target.value as 'Same products and intent' | 'Different products or intent')}
                                    className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    <option value="Same products and intent">Same products and intent</option>
                                    <option value="Different products or intent">Different products or intent</option>
                                </select>
                            </label>
                        </div>

                        <output aria-live="polite" className="block rounded-xl bg-[#103F35] text-white p-4 space-y-1">
                            <strong className="block font-serif text-base sm:text-lg text-[#D8FD87]">
                                {isFilterSame ? 'One preferred URL' : 'Review separately'}
                            </strong>
                            <span className="text-xs sm:text-sm text-emerald-50/90">
                                Current {filterParamString}{' '}
                                {isFilterSame
                                    ? '• Link consistently to /shirts?colour=blue&size=m and check the canonical.'
                                    : '• Do not combine distinct results automatically.'}
                            </span>
                        </output>

                        <div>
                            <Link
                                to="/contact?service=ai-visibility"
                                state={{
                                    smartEnquiryService: 'ai-visibility',
                                    smartEnquiryPrompt: 'Does changing the order of filters create duplicate pages?',
                                }}
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                            >
                                Request a technical SEO review <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                        </div>
                    </div>

                    <CatalogueSeoExamplesDemo />
                </div>
            </section>

            {/* ────────────────────── SECTION 5.5 ── SHOPIFY SEO AUDIT (SVC-02) ────────────────────── */}
            <section
                id="shopify-seo-audit"
                aria-label="Shopify SEO Audit, Implementation and Verification"
                className="py-16 relative z-10"
            >
                <div className="container mx-auto px-4 md:px-6 max-w-6xl">
                    <div className="bg-white rounded-3xl p-8 sm:p-10 md:p-12 border border-[#2D6A4F]/15 shadow-sm">
                        <div className="max-w-3xl mb-8">
                            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#2D6A4F] font-bold mb-4">
                                Shopify SEO Audit, Implementation and Verification
                            </h2>
                            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                Frostrek AI helps Shopify merchants audit priority pages, implement agreed technical SEO fixes and verify those changes after release. We agree on the pages, store access and release responsibilities before work begins.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                            <div className="p-6 rounded-2xl bg-[#F9FCFA] border border-[#2D6A4F]/15">
                                <h3 className="font-serif text-lg font-bold text-gray-900 mb-2">Audit</h3>
                                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                    Start with one collection page and three product pages. Review indexability, canonical URLs, redirects, internal links and relevant product structured data.
                                </p>
                            </div>
                            <div className="p-6 rounded-2xl bg-[#F9FCFA] border border-[#2D6A4F]/15">
                                <h3 className="font-serif text-lg font-bold text-gray-900 mb-2">Implement</h3>
                                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                    Prioritise findings and apply the agreed fixes with approved store access.
                                </p>
                            </div>
                            <div className="p-6 rounded-2xl bg-[#F9FCFA] border border-[#2D6A4F]/15">
                                <h3 className="font-serif text-lg font-bold text-gray-900 mb-2">Verify</h3>
                                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                    Recheck the affected URLs after release and share what passed and what remains open.
                                </p>
                            </div>
                        </div>

                        <div className="mb-10">
                            <Link
                                to="/audit"
                                state={{ auditReviewType: 'Shopify store' }}
                                aria-label="Request a Preliminary Shopify SEO Review"
                                className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#2D6A4F] text-white rounded-full font-medium text-sm sm:text-base transition-all hover:bg-[#1B4332] shadow-[0_8px_25px_rgba(45,106,79,0.2)] hover:shadow-[0_10px_35px_rgba(45,106,79,0.3)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] focus-visible:ring-offset-2"
                            >
                                Request a Preliminary Shopify SEO Review
                                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 border-t border-gray-100">
                            <div className="p-6 rounded-2xl bg-[#FAFCFB] border border-gray-200/80">
                                <h3 className="font-serif text-base sm:text-lg font-bold text-gray-900 mb-2">
                                    Who implements the Shopify fixes?
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                    Frostrek can implement agreed fixes when the required store access is approved. If your team manages releases, we provide the fix list and agree who will deploy and verify each change.
                                </p>
                            </div>
                            <div className="p-6 rounded-2xl bg-[#FAFCFB] border border-gray-200/80">
                                <h3 className="font-serif text-base sm:text-lg font-bold text-gray-900 mb-2">
                                    What does the free review cover?
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                    It identifies initial opportunities and helps agree the next step. The selected-page audit, implementation and post-release checks are scoped separately.
                                </p>
                            </div>
                        </div>

                        <p className="mt-8 text-sm sm:text-base text-gray-700 leading-relaxed">
                            Use our{' '}
                            <a
                                href="/resources/blog/shopify-ai-search-visibility-india#scorecard"
                                className="font-semibold text-[#2D6A4F] underline underline-offset-4 hover:text-[#1B4332]"
                            >
                                Shopify AI search visibility scorecard
                            </a>{' '}
                            to check whether shoppers reach the right variant at the advertised price.
                        </p>
                    </div>
                </div>
            </section>

            {/* ────────────────────── SECTION 6 ── 3-STAGE DELIVERY PROCESS (Orders 45-48) ────────────────────── */}
            <section
                ref={processRef}
                aria-label="A clear delivery process"
                className="py-20 relative z-10"
            >
                <div className="container mx-auto px-4 md:px-6 max-w-6xl">
                    <header className="flex flex-col items-center text-center mb-16 max-w-3xl mx-auto">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-4">
                            <Calendar className="w-3.5 h-3.5" />
                            Structured Execution
                        </div>
                        <SplitTextReveal
                            as="h2"
                            className="block w-full font-serif text-3xl md:text-4xl lg:text-5xl text-[#2D6A4F] leading-[1.15] tracking-[-0.01em]"
                            type="chars" stagger={0.015} once={false}
                        >
                            A Clear Delivery Process
                        </SplitTextReveal>
                        <p className="text-sm sm:text-base text-gray-600 mt-4 leading-relaxed">
                            Every project starts by understanding your website, audience and permissions. We provide staged deliverables so your team can see what was found, what changed, and what evidence supports the next decision.
                        </p>
                    </header>

                    <div className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {PROCESS_STAGES.slice(0, 2).map((stg) => (
                                <div
                                    key={stg.step}
                                    className="proc-step bg-[#F9FCFA] rounded-3xl p-8 border border-[#2D6A4F]/15 flex flex-col justify-between shadow-xs hover:shadow-md transition-all"
                                >
                                    <div>
                                        <div className="w-12 h-12 rounded-2xl bg-[#E8F5EE] text-[#2D6A4F] font-serif font-bold text-lg flex items-center justify-center mb-6">
                                            {stg.step}
                                        </div>
                                        <h3 className="font-serif text-xl font-bold text-gray-900 mb-1">
                                            {stg.title}
                                        </h3>
                                        <p className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F] mb-4">
                                            {stg.subtitle}
                                        </p>
                                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6">
                                            {stg.description}
                                        </p>
                                    </div>

                                    <div className="pt-4 border-t border-gray-200">
                                        <span className="text-[11px] font-bold uppercase tracking-wider text-gray-700 block mb-2">
                                            Staged Deliverables:
                                        </span>
                                        <ul className="space-y-2">
                                            {stg.deliverables.map((item, idx) => (
                                                <li key={idx} className="flex items-start gap-2 text-xs text-gray-600 leading-snug">
                                                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2D6A4F] shrink-0 mt-0.5" />
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* SVC-02 K20 1A — Pre-Launch AI Search Visibility Review (between Stage 2 deliverables and Stage 3) */}
                        <div className="rounded-3xl border border-[#C8E6DA] bg-[#F4FAF7]/60 p-6 sm:p-10 shadow-xs space-y-5">
                            <div className="space-y-3">
                                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2D6A4F]">
                                    Can You Check AI Search Visibility Before Publishing?
                                </h3>
                                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                    Before a page goes live, Frostrek can review whether its content clearly answers buyer questions, supports factual claims and provides consistent information across headings, internal links and structured data.
                                </p>
                                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                    We can also identify technical issues that may affect search accessibility after release. Actual Google rankings, AI mentions and citations must be checked separately after publication.
                                </p>
                            </div>

                            <div className="hidden md:block overflow-x-auto rounded-2xl border border-gray-200 bg-white">
                                <table className="w-full text-left border-collapse text-sm">
                                    <thead className="bg-[#E8F5EE]/70 text-[#1B4332]">
                                        <tr>
                                            <th scope="col" className="px-5 py-3.5 font-serif font-bold border-b border-gray-200">Pre-Launch Review</th>
                                            <th scope="col" className="px-5 py-3.5 font-serif font-bold border-b border-gray-200">Finding</th>
                                            <th scope="col" className="px-5 py-3.5 font-serif font-bold border-b border-gray-200">Recommended Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100 text-gray-700">
                                        <tr><td className="px-5 py-3 font-semibold text-gray-900">Buyer question</td><td className="px-5 py-3">Service scope is unclear</td><td className="px-5 py-3">Add a direct answer</td></tr>
                                        <tr><td className="px-5 py-3 font-semibold text-gray-900">Business information</td><td className="px-5 py-3">Location details differ</td><td className="px-5 py-3">Confirm the correct address</td></tr>
                                        <tr><td className="px-5 py-3 font-semibold text-gray-900">Content evidence</td><td className="px-5 py-3">Performance claim lacks proof</td><td className="px-5 py-3">Verify or remove the claim</td></tr>
                                        <tr><td className="px-5 py-3 font-semibold text-gray-900">Structured data</td><td className="px-5 py-3">Markup differs from visible content</td><td className="px-5 py-3">Align both versions</td></tr>
                                        <tr><td className="px-5 py-3 font-semibold text-gray-900">Search accessibility</td><td className="px-5 py-3">Production indexing rules need review</td><td className="px-5 py-3">Verify release configuration</td></tr>
                                    </tbody>
                                </table>
                            </div>
                            <div className="grid grid-cols-1 gap-3 md:hidden">
                                {[
                                    { review: 'Buyer question', finding: 'Service scope is unclear', action: 'Add a direct answer' },
                                    { review: 'Business information', finding: 'Location details differ', action: 'Confirm the correct address' },
                                    { review: 'Content evidence', finding: 'Performance claim lacks proof', action: 'Verify or remove the claim' },
                                    { review: 'Structured data', finding: 'Markup differs from visible content', action: 'Align both versions' },
                                    { review: 'Search accessibility', finding: 'Production indexing rules need review', action: 'Verify release configuration' },
                                ].map((row) => (
                                    <div key={row.review} className="rounded-2xl border border-gray-200 bg-white p-4 space-y-1.5 text-sm">
                                        <div className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F]">{row.review}</div>
                                        <div><strong>Finding:</strong> {row.finding}</div>
                                        <div><strong>Recommended Action:</strong> {row.action}</div>
                                    </div>
                                ))}
                            </div>

                            <p className="text-xs sm:text-sm text-gray-500 italic">
                                Illustrative audit example. Actual findings depend on the website and agreed scope of review.
                            </p>

                            {/* SVC-02 D20 2A — What would you change before publishing? (#svc02-edit) */}
                            <div
                                id="svc02-edit"
                                aria-label="What would you change before publishing?"
                                className="pt-5 border-t border-[#C8E6DA] space-y-4"
                            >
                                <div className="space-y-1.5">
                                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F]">
                                        What would you change before publishing?
                                    </h3>
                                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                        Compare a draft with an edit for a Gurugram manufacturer. This is a managed review example. It cannot predict whether an AI engine will cite the page.
                                    </p>
                                    <p className="text-xs sm:text-sm text-gray-800">
                                        <strong>Buyer question</strong> · Can I request a quote for a custom part without uploading a drawing?
                                    </p>
                                </div>

                                <div className="flex flex-wrap gap-2" role="group" aria-label="Draft comparison view">
                                    <button
                                        type="button"
                                        id="svc02-before"
                                        aria-pressed={svc02DraftView === 'before'}
                                        onClick={() => setSvc02DraftView('before')}
                                        className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                            svc02DraftView === 'before'
                                                ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                : 'bg-white text-gray-800 border-gray-300 hover:bg-gray-50'
                                        }`}
                                    >
                                        Original draft
                                    </button>
                                    <button
                                        type="button"
                                        id="svc02-after"
                                        aria-pressed={svc02DraftView === 'after'}
                                        onClick={() => setSvc02DraftView('after')}
                                        className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                            svc02DraftView === 'after'
                                                ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                : 'bg-white text-gray-800 border-gray-300 hover:bg-gray-50'
                                        }`}
                                    >
                                        Suggested edit
                                    </button>
                                </div>

                                <article
                                    id="svc02-sample"
                                    aria-live="polite"
                                    className={`rounded-2xl border p-4 sm:p-5 text-sm leading-relaxed ${
                                        svc02DraftView === 'after'
                                            ? 'bg-[#F0FDF4] border-[#BBF7D0] text-[#14532D]'
                                            : 'bg-white border-gray-200 text-gray-800'
                                    }`}
                                >
                                    {svc02DraftView === 'after'
                                        ? 'Yes. Enter the part name, quantity and delivery city. You can send the drawing later if the sales team needs it to confirm a price.'
                                        : 'We offer end-to-end solutions for every manufacturing requirement. Contact our experts today.'}
                                </article>

                                <details className="rounded-xl border border-gray-200 bg-white p-4 text-xs sm:text-sm text-gray-700">
                                    <summary className="cursor-pointer font-bold text-[#1B4332] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] rounded">
                                        What still needs verification?
                                    </summary>
                                    <p className="mt-2 leading-relaxed text-gray-600">
                                        Confirm that the drawing field is optional and that the form accepts the details listed. Keep staging private. Check the public URL and citations separately after release.
                                    </p>
                                </details>

                                <div>
                                    <Link
                                        to="/contact?service=ai-visibility"
                                        state={{ smartEnquiryService: 'seo-geo-aeo' }}
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                    >
                                        Request a draft review <ArrowRight className="w-3.5 h-3.5" />
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* SVC-02 — Stage 3 Migration Audit Demo (end of Stage 2, before Stage 3) */}
                        <MigrationAuditDemo />

                        {PROCESS_STAGES.slice(2).map((stg) => (
                            <div
                                key={stg.step}
                                className="proc-step bg-[#F9FCFA] rounded-3xl p-8 border border-[#2D6A4F]/15 flex flex-col justify-between shadow-xs hover:shadow-md transition-all"
                            >
                                <div>
                                    <div className="w-12 h-12 rounded-2xl bg-[#E8F5EE] text-[#2D6A4F] font-serif font-bold text-lg flex items-center justify-center mb-6">
                                        {stg.step}
                                    </div>
                                    <h3 className="font-serif text-xl font-bold text-gray-900 mb-1">
                                        {stg.title}
                                    </h3>
                                    <p className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F] mb-4">
                                        {stg.subtitle}
                                    </p>
                                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6">
                                        {stg.description}
                                    </p>
                                </div>

                                <div className="pt-4 border-t border-gray-200">
                                    <span className="text-[11px] font-bold uppercase tracking-wider text-gray-700 block mb-2">
                                        Staged Deliverables:
                                    </span>
                                    <ul className="space-y-2">
                                        {stg.deliverables.map((item, idx) => (
                                            <li key={idx} className="flex items-start gap-2 text-xs text-gray-600 leading-snug">
                                                <CheckCircle2 className="w-3.5 h-3.5 text-[#2D6A4F] shrink-0 mt-0.5" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ────────────────────── SECTION 7 ── DELIVERABLES MATRIX (Order 49) ────────────────────── */}
            <section
                aria-label="What you receive"
                className="py-16 relative z-10"
            >
                <div className="container mx-auto px-4 md:px-6 max-w-5xl">
                    <div className="flex flex-col items-center text-center mb-10 max-w-3xl mx-auto">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-4">
                            <FileSpreadsheet className="w-3.5 h-3.5" />
                            Concrete Work Artifacts
                        </div>
                        <h2 className="block w-full font-serif text-2xl sm:text-3xl md:text-4xl text-gray-900 font-bold mb-3">
                            What You Receive
                        </h2>
                        <p className="text-xs sm:text-sm md:text-base text-gray-600 leading-relaxed">
                            Depending on the agreed engagement: an issue-ranked SEO audit; keyword-to-page map; page copy and FAQs; developer implementation tickets; accurate schema; off-page opportunity register; market-specific GEO prompt set; citation capture log; analytics dashboard; and a recurring review with named owners.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                        {[
                            'Issue-Ranked SEO Audit',
                            'Keyword-to-Page Map',
                            'Approved Copy & FAQs',
                            'Developer QA Tickets',
                            'Accurate Schema JSON-LD',
                            'Off-Page Register',
                            '50–200 GEO Prompt Set',
                            'Citation Capture Log',
                            'Custom Analytics Board',
                            'CRM Lead Event Map',
                            'Consent-Aware QA',
                            'Named Owner Cadence',
                        ].map((item, idx) => (
                            <div key={idx} className="bg-white p-4 rounded-xl border border-gray-200 text-center text-xs font-medium text-gray-700 shadow-xs flex items-center justify-center">
                                {item}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ────────────────────── SECTION 8 ── MARKETS & MEASUREMENT (Orders 50-51) ────────────────────── */}
            <section
                aria-label="Markets and measurement"
                className="py-16 relative z-10"
            >
                <div className="container mx-auto px-4 md:px-6 max-w-6xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Order 50: Markets */}
                        <div className="p-8 rounded-3xl bg-[#F9FCFA] border border-gray-200 space-y-5">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider">
                                <Globe className="w-3.5 h-3.5" />
                                Regional Realities
                            </div>
                            <h3 className="font-serif text-2xl font-bold text-gray-900">
                                Local Search and International Visibility
                            </h3>
                            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                We start with the market your buyers actually use. An Indian service provider may need local Maps and English/Hindi query research, while a US SaaS website or UAE clinic may require different terminology, locations and legal checks. We choose language and site structure based on distinct user needs without mass-generating near-identical country URLs.
                            </p>

                            {/* SVC-02 2A — Local SEO for Businesses with Multiple Locations */}
                            <div className="pt-4 border-t border-gray-200 space-y-3">
                                <h4 className="font-serif text-lg sm:text-xl font-bold text-[#2D6A4F]">
                                    Local SEO for Businesses with Multiple Locations
                                </h4>
                                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                    Managing several branches requires understanding how each location performs independently.
                                </p>

                                {/* SVC-02 NCR 5 Demos #2 — Where does your business appear on Google Maps in Noida? */}
                                <div className="rounded-2xl border border-[#C8E6DA] bg-white p-4 sm:p-5 space-y-4">
                                    <div className="flex flex-wrap items-start justify-between gap-2">
                                        <div className="space-y-1">
                                            <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                                                Illustrative example · Sample data · No Google data is collected
                                            </span>
                                            <h3 className="font-serif text-lg sm:text-xl font-bold text-[#2D6A4F]">
                                                Where does your business appear on Google Maps in Noida?
                                            </h3>
                                            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                                A single search can hide gaps between neighbourhoods. For a geo-grid audit, compare the same service query at nine fixed points, using the same device settings and language. Count top-three results and track calls separately.
                                            </p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setGeoGridMonth(2);
                                                setGeoGridPointIdx(4);
                                            }}
                                            className="px-3 py-1 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                        >
                                            Reset
                                        </button>
                                    </div>

                                    <div className="flex flex-wrap gap-2" role="group" aria-label="Sample audit period">
                                        {([1, 2] as const).map((m) => (
                                            <button
                                                key={m}
                                                type="button"
                                                aria-pressed={geoGridMonth === m}
                                                onClick={() => setGeoGridMonth(m)}
                                                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                                    geoGridMonth === m
                                                        ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                        : 'bg-[#FAFCFB] text-gray-800 border-gray-200 hover:border-[#2D6A4F]/50'
                                                }`}
                                            >
                                                Month {m}
                                            </button>
                                        ))}
                                    </div>

                                    <p className="text-xs text-gray-500">
                                        Illustrative positions · Noida · Light green = top three · Select any point
                                    </p>

                                    <div className="grid grid-cols-3 gap-2" role="group" aria-label="Noida nine-point grid">
                                        {activeGridRanks.map((rank, idx) => {
                                            const letter = String.fromCharCode(65 + idx);
                                            const selected = geoGridPointIdx === idx;
                                            const isTop3 = rank <= 3;
                                            return (
                                                <button
                                                    key={letter}
                                                    type="button"
                                                    aria-pressed={selected}
                                                    onClick={() => setGeoGridPointIdx(idx)}
                                                    className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                                        isTop3
                                                            ? 'bg-[#D8F89C] text-[#103F35] border-[#8ABB51]'
                                                            : 'bg-[#103F35] text-white border-[#23483C]'
                                                    } ${selected ? 'ring-2 ring-offset-1 ring-[#2D6A4F]' : ''}`}
                                                >
                                                    {letter} · #{rank}
                                                </button>
                                            );
                                        })}
                                    </div>

                                    <div aria-live="polite" className="rounded-xl bg-[#103F35] text-white p-4 space-y-1">
                                        <div className="font-serif text-base sm:text-lg font-bold text-[#D8FD87]">
                                            {geoTopThreeCount} of 9 in the top three
                                        </div>
                                        <div className="text-xs sm:text-sm text-emerald-50/90">
                                            Month {geoGridMonth} · Point {String.fromCharCode(65 + geoGridPointIdx)} moved from #{GEO_GRID_RANKS[1][geoGridPointIdx]} to #{GEO_GRID_RANKS[2][geoGridPointIdx]}.
                                        </div>
                                    </div>

                                    <div>
                                        <Link
                                            to="/contact?service=ai-visibility"
                                            state={{ smartEnquiryService: 'seo-geo-aeo' }}
                                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                        >
                                            Discuss my local visibility <ArrowRight className="w-3.5 h-3.5" />
                                        </Link>
                                    </div>
                                </div>
                                <p className="text-xs sm:text-sm font-medium text-gray-800">
                                    A multi-location SEO review can include:
                                </p>
                                <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-gray-600">
                                    <li>Checking eligible Google Business Profiles for each branch.</li>
                                    <li>Reviewing business names, addresses, phone numbers and opening hours.</li>
                                    <li>Identifying duplicate listings and inconsistent information.</li>
                                    <li>Reviewing individual location pages and relevant customer searches.</li>
                                    <li>Comparing website visits, calls and enquiries by location where reliable data is available.</li>
                                </ul>
                                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                    Each location is assessed against its actual services, customer needs and available evidence.
                                </p>
                                <div className="pt-1">
                                    <Link
                                        to="/contact?service=ai-visibility"
                                        state={{ smartEnquiryService: 'seo-geo-aeo' }}
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors"
                                    >
                                        Discuss Your Local SEO Requirements <ArrowRight className="w-3.5 h-3.5" />
                                    </Link>
                                </div>
                            </div>

                            {/* SVC-02 NCR evening buyer gap 2A — Multilingual Ecommerce SEO for International Markets */}
                            <div className="pt-4 border-t border-gray-200 space-y-3">
                                <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                                    Synthetic example · Sample data only
                                </span>
                                <h2 className="font-serif text-lg sm:text-xl font-bold text-[#2D6A4F]">
                                    Multilingual Ecommerce SEO for International Markets
                                </h2>
                                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                    For ecommerce businesses in Gurgaon expanding internationally, search visibility depends on how customers discover products in each market. An international SEO review can identify language-specific search terms, incorrect regional URLs, duplicate product pages and gaps in localised product information.
                                </p>
                                <details open className="rounded-xl border border-[#C8E6DA] bg-white p-4 space-y-3">
                                    <summary className="cursor-pointer font-serif text-sm sm:text-base font-bold text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] rounded">
                                        International Product SEO Audit
                                    </summary>
                                    <div className="pt-2 space-y-3">
                                        <label className="block space-y-1 text-xs font-semibold text-gray-700">
                                            <span>Market</span>
                                            <select
                                                value={intlMarket}
                                                onChange={(e) => setIntlMarket(e.target.value as 'India' | 'UAE' | 'UK')}
                                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                            >
                                                <option value="India">India</option>
                                                <option value="UAE">UAE</option>
                                                <option value="UK">UK</option>
                                            </select>
                                        </label>
                                        <output
                                            aria-live="polite"
                                            className="block rounded-xl border-l-4 border-[#2D6A4F] bg-[#F4FAF7] px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#1B4332]"
                                        >
                                            {INTL_MARKET_RESULTS[intlMarket]}
                                        </output>
                                    </div>
                                </details>
                                <div>
                                    <Link
                                        to="/contact?service=ai-visibility"
                                        state={{
                                            smartEnquiryService: 'seo-geo-aeo',
                                            smartEnquiryPrompt: 'International Product SEO Audit',
                                        }}
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                    >
                                        Request an International SEO Audit <ArrowRight className="w-3.5 h-3.5" />
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Order 51: Measurement */}
                        <div className="p-8 rounded-3xl bg-[#F9FCFA] border border-gray-200">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-4">
                                <Cpu className="w-3.5 h-3.5" />
                                Data-Backed Baselines
                            </div>
                            <h3 className="font-serif text-2xl font-bold text-gray-900 mb-3">
                                Measure Search Visibility and Business Outcomes
                            </h3>
                            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed space-y-2">
                                We establish a baseline before making performance claims. Typical SEO metrics include impressions, organic clicks, query coverage, index status, Core Web Vitals and qualified enquiries. GEO reports use a dated, defined prompt sample: observed brand mentions, cited URLs and competitor presence. AEO reports focus on question-led content and related search/answer observations.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ────────────────────── SECTION 8B ── SAMPLE AI SEARCH VISIBILITY REPORT (SVC-02 4A) ────────────────────── */}
            <section
                aria-label="What Does an AI Search Visibility Report Look Like?"
                className="py-16 lg:py-20 bg-white border-t border-gray-100 relative z-10"
            >
                <div className="container mx-auto px-4 md:px-6 max-w-5xl">
                    <div className="max-w-3xl mx-auto text-center mb-10">
                        <h2 className="font-serif text-3xl sm:text-4xl text-gray-900 font-bold mb-4">
                            What Does an AI Search Visibility Report Look Like?
                        </h2>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4">
                            See how brand mentions, source citations and buyer discovery can be measured across selected AI search platforms.
                        </p>
                        <div className="inline-block rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs sm:text-sm text-amber-900 font-medium">
                            Illustrative report — All figures below are fictional and provided solely to demonstrate the reporting format. They are not Frostrek or client performance results.
                        </div>
                    </div>

                    {/* AI Search Visibility Snapshot */}
                    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8 mb-8">
                        <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F] mb-4">
                            AI Search Visibility Snapshot
                        </h3>

                        <div className="overflow-x-auto mb-5">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-[#E8F5EE]/70 border-b border-gray-200">
                                        <th scope="col" className="px-4 py-3 font-semibold text-[#1B4332]">Platform</th>
                                        <th scope="col" className="px-4 py-3 font-semibold text-[#1B4332]">Buyer questions tested</th>
                                        <th scope="col" className="px-4 py-3 font-semibold text-[#1B4332]">Brand mentions</th>
                                        <th scope="col" className="px-4 py-3 font-semibold text-[#1B4332]">Website citations</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-gray-900">ChatGPT Search</td>
                                        <td className="px-4 py-3 text-gray-600">10</td>
                                        <td className="px-4 py-3 text-gray-600">4</td>
                                        <td className="px-4 py-3 text-gray-600">2</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-gray-900">Gemini</td>
                                        <td className="px-4 py-3 text-gray-600">10</td>
                                        <td className="px-4 py-3 text-gray-600">3</td>
                                        <td className="px-4 py-3 text-gray-600">1</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-gray-900">Perplexity</td>
                                        <td className="px-4 py-3 text-gray-600">10</td>
                                        <td className="px-4 py-3 text-gray-600">5</td>
                                        <td className="px-4 py-3 text-gray-600">3</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-gray-900">Google AI Mode</td>
                                        <td className="px-4 py-3 text-gray-600">10</td>
                                        <td className="px-4 py-3 text-gray-600">2</td>
                                        <td className="px-4 py-3 text-gray-600">1</td>
                                    </tr>
                                    <tr className="bg-gray-50 font-semibold">
                                        <td className="px-4 py-3 text-gray-900">Total</td>
                                        <td className="px-4 py-3 text-gray-900">40</td>
                                        <td className="px-4 py-3 text-gray-900">14</td>
                                        <td className="px-4 py-3 text-gray-900">7</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                            <div className="rounded-xl bg-[#F4FAF7] border border-[#2D6A4F]/15 px-4 py-3 text-sm font-semibold text-[#1B4332]">
                                Sample brand mention rate — 35%
                            </div>
                            <div className="rounded-xl bg-[#F4FAF7] border border-[#2D6A4F]/15 px-4 py-3 text-sm font-semibold text-[#1B4332]">
                                Sample website citation rate — 17.5%
                            </div>
                        </div>

                        <p className="text-xs text-gray-500">
                            Each observation counts once per metric. These percentages describe only the fictional sample.
                        </p>
                    </div>

                    {/* What We Analyse */}
                    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8 mb-8">
                        <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F] mb-4">
                            What We Analyse
                        </h3>
                        <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base text-gray-600">
                            <li>Whether AI platforms mention your business.</li>
                            <li>Whether they link directly to your website.</li>
                            <li>Which competitors appear in relevant buyer searches.</li>
                            <li>Whether your services are described accurately.</li>
                            <li>Which content and evidence gaps require attention.</li>
                        </ul>
                    </div>

                    {/* SVC-02 3A — Why Are AI Platforms Recommending Your Competitors? */}
                    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8 mb-8 space-y-5">
                        <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F]">
                            Why Are AI Platforms Recommending Your Competitors?
                        </h3>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                            An AI citation gap audit examines which businesses appear in selected AI-generated answers, which sources are cited and what information those sources provide.
                        </p>
                        <div className="text-base font-serif font-bold text-gray-900">
                            Illustrative Competitor Citation Gap Analysis
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-[#E8F5EE]/70 border-b border-gray-200">
                                        <th scope="col" className="px-4 py-3 font-semibold text-[#1B4332]">Observation</th>
                                        <th scope="col" className="px-4 py-3 font-semibold text-[#1B4332]">Evidence to review</th>
                                        <th scope="col" className="px-4 py-3 font-semibold text-[#1B4332]">Recommended action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-gray-900">A competitor is cited for implementation expertise.</td>
                                        <td className="px-4 py-3 text-gray-600">Published case studies and delivery examples.</td>
                                        <td className="px-4 py-3 text-gray-600">Add verified implementation evidence.</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-gray-900">A competitor appears in industry directories.</td>
                                        <td className="px-4 py-3 text-gray-600">Relevant independent business profiles.</td>
                                        <td className="px-4 py-3 text-gray-600">Review eligibility and profile accuracy.</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-gray-900">Your brand is mentioned without a link.</td>
                                        <td className="px-4 py-3 text-gray-600">Sources supporting the AI-generated answer.</td>
                                        <td className="px-4 py-3 text-gray-600">Improve relevant source pages and supporting evidence.</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-gray-900">Your services are described incorrectly.</td>
                                        <td className="px-4 py-3 text-gray-600">Website content and third-party information.</td>
                                        <td className="px-4 py-3 text-gray-600">Correct inconsistent business information.</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <p className="text-xs sm:text-sm text-gray-500">
                            This example illustrates the audit process. It does not establish why an AI platform selected a particular source or guarantee future citations.
                        </p>

                        {/* SVC-02 22 Dec 1A — What would you check again after a fix? */}
                        <div className="rounded-xl border border-[#C8E6DA] bg-[#F4FAF7]/80 p-5 space-y-2.5">
                            <h4 className="font-serif text-lg sm:text-xl font-bold text-[#2D6A4F]">
                                What would you check again after a fix?
                            </h4>
                            <p className="text-xs font-semibold text-[#1B4332]">
                                Illustrative example · A buyer asks “Who builds Shopify stores in Noida?” An AI answer mentions the business but links only to a directory.
                            </p>
                            <p className="text-sm text-gray-700 leading-relaxed">
                                Record the date, question, platform, search location and cited URL. The content owner checks whether the store development page shows a relevant project approved for public use.
                            </p>
                            <p className="text-sm text-gray-700 leading-relaxed">
                                After the updated page is indexed, repeat the question under the same conditions. Record the brand mention, directory link and direct service-page link separately.
                            </p>
                        </div>

                        <div>
                            <Link
                                to="/audit"
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2D6A4F] text-white text-sm font-semibold hover:bg-[#1B4332] transition-colors"
                            >
                                Request an AI Citation Gap Audit <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>

                    {/* SVC-02 NCR buyer demo 4A — Which sources do AI answers cite when buyers compare SaaS vendors? */}
                    <div className="bg-white rounded-2xl border border-[#C8E6DA] shadow-sm p-6 sm:p-8 mb-8 space-y-5">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="space-y-2 max-w-3xl">
                                <span className="inline-flex px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                                    Method verified · Sample data
                                </span>
                                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F]">
                                    Which sources do AI answers cite when buyers compare SaaS vendors?
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                    Open a sample Delhi NCR citation audit. See which vendor was named, where the evidence came from and which page a buyer would need to verify the answer.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => {
                                    setCitationCaseIdx(0);
                                    setCitationSourceVisible(false);
                                }}
                                className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                            >
                                Reset
                            </button>
                        </div>

                        <div className="rounded-2xl border border-gray-200 bg-[#FAFCFB] p-4 sm:p-6 space-y-4">
                            <div className="font-serif text-base sm:text-lg font-bold text-gray-900">
                                Sample audit · Three buyer questions
                            </div>

                            <div className="flex flex-wrap gap-2" role="group" aria-label="Sample buyer questions">
                                {SAAS_CITATION_CASES.map((item, idx) => {
                                    const active = citationCaseIdx === idx;
                                    return (
                                        <button
                                            key={item.tab}
                                            type="button"
                                            aria-pressed={active}
                                            onClick={() => {
                                                setCitationCaseIdx(idx as 0 | 1 | 2);
                                                setCitationSourceVisible(false);
                                            }}
                                            className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                                active
                                                    ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                    : 'bg-white text-gray-800 border-gray-200 hover:border-[#2D6A4F]/50'
                                            }`}
                                        >
                                            {item.tab}
                                        </button>
                                    );
                                })}
                            </div>

                            <div aria-live="polite" className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5 space-y-3">
                                <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                                    Buyer question
                                </div>
                                <div className="font-serif text-lg sm:text-xl font-bold text-gray-900">
                                    {activeCitationCase.question}
                                </div>
                                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                    {activeCitationCase.summary}
                                </p>
                                <button
                                    type="button"
                                    onClick={() => setCitationSourceVisible(true)}
                                    className="px-4 py-2 rounded-xl border border-[#2D6A4F]/30 bg-[#F4FAF7] text-xs font-semibold text-[#1B4332] hover:bg-[#E8F5EE] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    Inspect source evidence
                                </button>
                                {citationSourceVisible && (
                                    <div className="rounded-xl border-l-4 border-[#2D6A4F] bg-[#F4FAF7] px-4 py-3 text-xs sm:text-sm text-gray-800 space-y-1">
                                        <div>{activeCitationCase.sourceDetail}</div>
                                        <div>
                                            <strong className="text-[#1B4332]">{activeCitationCase.verdict}</strong> · {activeCitationCase.action}
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white px-4 text-xs sm:text-sm">
                                <div className="py-2.5 flex justify-between gap-2">
                                    <span className="text-gray-600">Questions naming the target vendor</span>
                                    <strong className="text-gray-900">2 / 3</strong>
                                </div>
                                <div className="py-2.5 flex justify-between gap-2">
                                    <span className="text-gray-600">Questions with supporting evidence</span>
                                    <strong className="text-gray-900">1 / 3</strong>
                                </div>
                            </div>

                            <p className="text-xs text-gray-500">
                                Illustrative answers only. A mention alone cannot establish a citation, a click or a qualified lead.
                            </p>

                            <div>
                                <Link
                                    to="/audit"
                                    state={{
                                        smartEnquiryService: 'seo-geo-aeo',
                                        smartEnquiryPrompt: 'Which buying questions and competing vendors should we compare?',
                                    }}
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    Request a citation audit <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* From Findings to Implementation */}
                    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8 mb-8">
                        <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F] mb-4">
                            From Findings to Implementation
                        </h3>
                        <div className="overflow-x-auto mb-5">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-[#E8F5EE]/70 border-b border-gray-200">
                                        <th scope="col" className="px-4 py-3 font-semibold text-[#1B4332]">Finding</th>
                                        <th scope="col" className="px-4 py-3 font-semibold text-[#1B4332]">Recommended action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-gray-900">Competitors appear in buyer searches</td>
                                        <td className="px-4 py-3 text-gray-600">Compare their cited pages and identify missing information.</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-gray-900">Brand mentioned without a website citation</td>
                                        <td className="px-4 py-3 text-gray-600">Review source coverage and supporting evidence.</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-gray-900">Incorrect service description</td>
                                        <td className="px-4 py-3 text-gray-600">Correct inconsistent business information.</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-gray-900">Limited non-branded discovery</td>
                                        <td className="px-4 py-3 text-gray-600">Improve relevant service pages around verified buyer questions.</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <p className="text-xs sm:text-sm text-gray-600 mb-6">
                            Google Search performance, AI visibility observations, referral traffic and qualified enquiries are reported separately where data is available.
                        </p>
                        <div className="text-center">
                            <a
                                href="/audit"
                                className="inline-flex items-center justify-center px-8 py-3.5 bg-[#2D6A4F] text-white rounded-full font-medium text-sm sm:text-base hover:bg-[#1B4332] transition-all shadow-md shadow-[#2D6A4F]/20"
                            >
                                Request Your SEO &amp; AI Visibility Audit
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ────────────────────── SECTION 9 ── CUSTOM PRICING (Order 52) ────────────────────── */}
            <section
                id="pricing"
                aria-label="Custom pricing and clear deliverables"
                className="py-20 relative z-10"
            >
                <div className="container mx-auto px-4 md:px-6 max-w-5xl">
                    <div className="bg-gradient-to-b from-white to-[#F4FAF7] rounded-[2.5rem] p-8 sm:p-12 border border-[#2D6A4F]/20 shadow-lg relative overflow-hidden">
                        <div className="flex flex-col items-center max-w-3xl mx-auto text-center mb-8">
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-4">
                                <SlidersHorizontal className="w-3.5 h-3.5" />
                                Transparent Engagements
                            </div>
                            <h2 className="block w-full font-serif text-3xl sm:text-4xl text-gray-900 font-bold mb-4">
                                Custom Pricing, Clear Deliverables
                            </h2>
                            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                Pricing depends on the number of websites and priority URLs, market and language scope, technical condition, content and integration requirements, authority work and the monthly review cadence. We provide a written proposal with the deliverables, exclusions, timeline and approval points rather than a one-size-fits-all package.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8 text-center">
                            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-2xs">
                                <div className="text-sm font-bold text-gray-900 mb-1">Tailored Scope</div>
                                <div className="text-xs text-gray-500">Pay only for modules relevant to your domain footprint.</div>
                            </div>
                            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-2xs">
                                <div className="text-sm font-bold text-gray-900 mb-1">Defined Milestones</div>
                                <div className="text-xs text-gray-500">Each engagement includes agreed milestones and reviewable deliverables, which may include audit findings, content briefs, technical recommendations or implementation evidence.</div>
                            </div>
                            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-2xs">
                                <div className="text-sm font-bold text-gray-900 mb-1">Flexible Engagement Options</div>
                                <div className="text-xs text-gray-500">Project scope, reporting frequency, engagement duration and cancellation terms are defined in the written proposal.</div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link
                                to="/audit"
                                className="w-full sm:w-auto px-8 py-3.5 bg-[#2D6A4F] text-white rounded-full font-medium text-sm sm:text-base hover:bg-[#1B4332] transition-all text-center shadow-md shadow-[#2D6A4F]/20"
                            >
                                Request a Free SEO & AI Visibility Audit
                            </Link>
                            <Link
                                to="/contact?service=ai-visibility"
                                state={{ smartEnquiryService: 'seo-geo-aeo' }}
                                className="w-full sm:w-auto px-8 py-3.5 bg-white text-[#2D6A4F] rounded-full font-medium text-sm sm:text-base border border-[#2D6A4F]/30 hover:bg-gray-50 transition-all text-center"
                            >
                                Get a Custom Quote
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ────────────────────── SECTION 10 ── TRUST & GUARDRAILS (Order 53: Replaces AI Shield) ────────────────────── */}
            <section
                ref={trustRef}
                aria-label="What we do not promise"
                className="py-16 relative z-10"
            >
                <div className="container mx-auto px-4 md:px-6 max-w-5xl">
                    <div className="trust-card bg-[#FBFDFB] rounded-3xl p-8 sm:p-12 border border-[#2D6A4F]/20 relative overflow-hidden">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-700 text-xs font-bold uppercase tracking-wider mb-4 border border-red-200">
                            <ShieldAlert className="w-3.5 h-3.5" />
                            Honest Agency Commitments
                        </div>
                        
                        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-gray-900 font-bold mb-4">
                            What We Do Not Promise
                        </h2>

                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-6">
                            Search engines and AI platforms decide what they crawl, rank, cite and recommend. We do not guarantee a top Google position, a ChatGPT mention, a featured snippet or revenue growth. We do not present unverified case studies or publish paid spam links. Instead, we document responsible implementation and observable progress.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-gray-100">
                                <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                                <div className="text-xs text-gray-600">
                                    <strong className="text-gray-900 block mb-0.5">No Guaranteed AI Placements</strong>
                                    External LLMs choose citations independently based on dynamic model versions and user prompts.
                                </div>
                            </div>
                            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-gray-100">
                                <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                                <div className="text-xs text-gray-600">
                                    <strong className="text-gray-900 block mb-0.5">Evidence-Based Reporting</strong>
                                    We distinguish Google Search Console performance, website analytics, sampled AI responses and CRM outcomes. Each reported metric is identified by its source, measurement period and available evidence.
                                </div>
                            </div>
                            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-gray-100">
                                <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                                <div className="text-xs text-gray-600">
                                    <strong className="text-gray-900 block mb-0.5">No Paid Link Farms or PBNs</strong>
                                    We exclusively support ethical, publisher-first outreach and genuine brand mentions.
                                </div>
                            </div>
                            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-gray-100">
                                <Check className="w-4 h-4 text-[#2D6A4F] shrink-0 mt-0.5" />
                                <div className="text-xs text-gray-600">
                                    <strong className="text-gray-900 block mb-0.5">Documented Implementation</strong>
                                    Clear developer tickets, validated schema markup, and auditable prompt observation histories.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ────────────────────── SECTION 10.5 ── AEO FOR SERVICE BUSINESSES (SVC-02 Zero-click review 1A) ────────────────────── */}
            <section aria-label="How Can AEO Help a Service Business Get Found in AI Search?" className="py-16 relative z-10 bg-white border-t border-gray-100">
                <div className="container mx-auto px-4 md:px-6 max-w-5xl space-y-6">
                    <div className="max-w-3xl space-y-3">
                        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#2D6A4F] font-bold">
                            How Can AEO Help a Service Business Get Found in AI Search?
                        </h2>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                            Whether you run a real estate agency, a consulting firm or a software company, potential customers often ask specific questions before contacting a provider.
                        </p>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                            Frostrek helps service businesses identify these questions, improve their existing service pages and structure clear answers supported by verified business information.
                        </p>
                    </div>

                    <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-xs">
                        <table className="w-full text-left border-collapse text-xs sm:text-sm">
                            <thead>
                                <tr className="bg-[#F4FAF7] border-b border-gray-200">
                                    <th scope="col" className="px-4 py-3 font-bold text-[#2D6A4F] w-[45%]">Example buyer question</th>
                                    <th scope="col" className="px-4 py-3 font-bold text-[#2D6A4F]">What we would improve</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 text-gray-700">
                                <tr>
                                    <td className="px-4 py-3 font-medium text-gray-900">Which company develops custom software in Gurgaon?</td>
                                    <td className="px-4 py-3">Service expertise, location details and relevant project examples.</td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 font-medium text-gray-900">How much does a business website cost?</td>
                                    <td className="px-4 py-3">Pricing factors, project scope and enquiry options.</td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 font-medium text-gray-900">Which AI agent provider integrates with my CRM?</td>
                                    <td className="px-4 py-3">Supported integrations, workflow examples and implementation requirements.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <p className="text-xs sm:text-sm text-gray-500 italic">
                        We review whether these improvements help your business appear in relevant search results and AI-generated answers. Rankings and citations cannot be guaranteed.
                    </p>

                    <div>
                        <Link
                            to="/audit"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2D6A4F] text-white text-sm font-medium hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] focus-visible:ring-offset-2"
                        >
                            Request an AI Visibility Audit <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ────────────────────── SECTION 11 ── INTERACTIVE 26 FAQS (Tab 5) ────────────────────── */}
            <section
                ref={faqRef}
                id="ai-visibility-faq"
                aria-label="Frequently asked questions about SEO, GEO and AEO"
                className="py-20 relative z-10"
            >
                <div className="container mx-auto px-4 md:px-6 max-w-4xl">
                    <header className="flex flex-col items-center text-center mb-12 max-w-3xl mx-auto">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-4">
                            <HelpCircle className="w-3.5 h-3.5" />
                            Direct Answers
                        </div>
                        <SplitTextReveal
                            as="h2"
                            className="block w-full font-serif text-3xl md:text-4xl lg:text-5xl text-[#2D6A4F] leading-[1.15] tracking-[-0.01em]"
                            type="chars" stagger={0.015} once={false}
                        >
                            29 Common Questions & Honest Answers
                        </SplitTextReveal>
                        <p className="max-w-2xl mx-auto text-sm sm:text-base text-gray-500 mt-4 leading-relaxed">
                            Practical, human-useful answers regarding search engines, generative AI citations, and our implementation process.
                        </p>

                        {/* Category Filter Tabs */}
                        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto">
                            {FAQ_CATEGORIES.map((cat) => (
                                <button
                                    key={cat.id}
                                    onClick={() => {
                                        setFaqCategory(cat.id);
                                        setOpenFaq(null);
                                    }}
                                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                                        faqCategory === cat.id
                                            ? 'bg-[#2D6A4F] text-white shadow-xs'
                                            : 'bg-white text-gray-600 border border-gray-200/90 hover:border-[#2D6A4F]/40 hover:text-gray-900'
                                    }`}
                                >
                                    {cat.label} <span className="opacity-75 ml-1">({cat.count})</span>
                                </button>
                            ))}
                        </div>

                        {/* Search Bar matching FAQPage.tsx */}
                        <div className="relative w-full max-w-md mx-auto mt-4">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search questions..."
                                value={faqSearch}
                                onChange={(e) => setFaqSearch(e.target.value)}
                                className="w-full pl-11 pr-10 py-2.5 rounded-full border border-gray-200 bg-white text-gray-800 text-xs sm:text-sm placeholder:text-gray-400 focus:outline-none focus:border-[#2D6A4F]/40 focus:ring-2 focus:ring-[#2D6A4F]/10 transition-all shadow-2xs"
                            />
                            {faqSearch && (
                                <button
                                    onClick={() => setFaqSearch('')}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-600 font-medium"
                                >
                                    Clear
                                </button>
                            )}
                        </div>
                    </header>

                    {filteredFaqs.length === 0 ? (
                        <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
                            <p className="text-gray-500 text-sm">No questions match "{faqSearch}". Try different keywords or switch categories.</p>
                        </div>
                    ) : (
                        <div className="space-y-4" itemScope itemType="https://schema.org/FAQPage">
                            {filteredFaqs.map((faq, index) => {
                                const isActive = openFaq === faq.id;
                                const theme = FAQ_THEMES[(faq.id - 1) % FAQ_THEMES.length];

                                return (
                                    <motion.div
                                        key={faq.id}
                                        initial={{ opacity: 0, y: 15 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.35, delay: (index % 6) * 0.04 }}
                                        className={`rounded-2xl border transition-all duration-500 bg-white group ${theme.border} ${theme.hoverBorder} ${
                                            isActive ? `${theme.activeBorder} ${theme.shadow}` : 'hover:shadow-lg'
                                        }`}
                                        itemScope
                                        itemProp="mainEntity"
                                        itemType="https://schema.org/Question"
                                    >
                                        <button
                                            id={`faq-ai-visibility-${faq.id}`}
                                            onClick={() => setOpenFaq(isActive ? null : faq.id)}
                                            className="w-full px-6 py-5 md:py-6 flex items-center justify-between gap-4 text-left focus:outline-none"
                                            aria-expanded={isActive}
                                            aria-controls={`faq-answer-${faq.id}`}
                                        >
                                            <div className="flex items-center gap-4 md:gap-6">
                                                <span className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold border transition-colors duration-300 ${theme.badgeBg} ${theme.badgeText} ${theme.badgeBorder}`}>
                                                    {String(faq.id).padStart(2, '0')}
                                                </span>
                                                <span
                                                    className={`font-serif text-[18px] sm:text-[20px] font-medium transition-colors duration-300 ${
                                                        isActive ? theme.activeQuestionText : theme.questionText
                                                    }`}
                                                    itemProp="name"
                                                >
                                                    {faq.question}
                                                </span>
                                            </div>
                                            <div
                                                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 border ${
                                                    isActive
                                                        ? `${theme.iconBgActive} ${theme.iconTextActive} border-transparent rotate-180 shadow-md`
                                                        : `${theme.iconBgInactive} ${theme.iconTextInactive} ${theme.iconBorderInactive}`
                                                }`}
                                                aria-hidden="true"
                                            >
                                                {isActive ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                                            </div>
                                        </button>

                                        <motion.div
                                            id={`faq-answer-${faq.id}`}
                                            initial={false}
                                            animate={{
                                                height: isActive ? 'auto' : 0,
                                                opacity: isActive ? 1 : 0
                                            }}
                                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                                            className="overflow-hidden"
                                            aria-hidden={!isActive}
                                            itemScope
                                            itemProp="acceptedAnswer"
                                            itemType="https://schema.org/Answer"
                                            role="region"
                                            aria-labelledby={`faq-ai-visibility-${faq.id}`}
                                        >
                                            <div className="px-6 pb-6 pt-2 md:pl-[5.5rem] leading-relaxed text-[15px] text-gray-500 max-w-prose">
                                                <p itemProp="text">{faq.answer}</p>
                                            </div>
                                        </motion.div>
                                        {!isActive && (
                                            <div className="sr-only" itemProp="acceptedAnswer" itemScope itemType="https://schema.org/Answer">
                                                <p itemProp="text">{faq.answer}</p>
                                            </div>
                                        )}
                                    </motion.div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </section>

            {/* ────────────────────── SECTION 12 ── FINAL CONVERSION CTA (Orders 54-55) ────────────────────── */}
            <section
                aria-label="Request a Free SEO and AI Visibility Audit"
                className="py-16 md:py-24 relative overflow-hidden"
            >
                <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-[1240px]">
                    <div
                        className="relative rounded-[32px] p-8 sm:p-12 md:p-16 lg:p-20 overflow-hidden text-left text-white shadow-xl shadow-[#2D6A4F]/15"
                        style={{ background: "linear-gradient(150deg, #2D6A4F 0%, #1B4332 100%)" }}
                    >
                        {/* Radial ambient glow */}
                        <div
                            className="absolute -right-24 -top-24 w-96 h-96 rounded-full pointer-events-none"
                            style={{
                                background: "radial-gradient(circle, rgba(255, 255, 255, 0.16), transparent 70%)",
                            }}
                            aria-hidden="true"
                        />

                        {/* Snowflake background watermark */}
                        <img
                            src="/optimized/logonew.webp"
                            alt=""
                            className="absolute -left-16 -bottom-16 w-64 sm:w-72 h-64 sm:h-72 pointer-events-none select-none -rotate-12 opacity-[0.08] filter brightness-0 invert"
                            aria-hidden="true"
                        />

                        <div className="relative z-10 max-w-3xl">
                            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-xs text-white text-xs font-bold uppercase tracking-wider mb-4">
                                <Sparkles className="w-3.5 h-3.5" />
                                Initial Opportunity Snapshot
                            </div>

                            <SplitTextReveal
                                as="h2"
                                className="font-serif text-3xl sm:text-4xl md:text-5xl text-white leading-[1.15] tracking-tight mb-4 sm:mb-5 font-normal"
                                type="chars" stagger={0.015} once={false}
                            >
                                Request a Free SEO & AI Visibility Audit
                            </SplitTextReveal>

                            <p className="text-[#C9E0D3] text-sm sm:text-base md:text-lg leading-relaxed mb-8 max-w-2xl font-normal">
                                Share your website, business category, target countries and priority issue. We will assess the request, explain the preliminary review scope and recommend whether a full audit or ongoing management engagement would be useful.
                            </p>

                            <div className="flex flex-wrap items-center gap-4 relative z-10">
                                {/* Order 55: Primary CTA Button */}
                                <Link
                                    to="/audit"
                                    aria-label="Request a Free SEO & AI Visibility Audit"
                                    className="group relative inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-white text-[#2D6A4F] rounded-full font-bold text-sm sm:text-base transition-all hover:bg-[#F0FDF4] hover:-translate-y-0.5 shadow-md"
                                >
                                    Request a Free SEO & AI Visibility Audit
                                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                                </Link>

                                {/* Order 55: Secondary CTA Button */}
                                <Link
                                    to="/contact?service=ai-visibility"
                                    state={{ smartEnquiryService: 'seo-geo-aeo' }}
                                    aria-label="Get a Custom Quote"
                                    className="group relative inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full font-semibold text-sm sm:text-base transition-all text-white border border-white/30 hover:bg-white/10 hover:-translate-y-0.5"
                                >
                                    Get a Custom Quote
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </article>
    );
}
