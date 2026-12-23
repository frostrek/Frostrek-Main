import { useLocation, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Clock,
    FileText,
    Target,
    Layers,
    BarChart3,
    Search,
    ShieldCheck
} from 'lucide-react';
import SEO from '../components/seo/SEO';
import SplitTextReveal from '../components/ui/SplitTextReveal';
import CuteBackground from '../components/ui/CuteBackground';
import SmartEnquiryForm from '../components/common/SmartEnquiryForm';

const AUDIT_DELIVERABLES = [
    {
        title: 'Multi-Engine AI Citation Benchmark',
        desc: 'We test your brand across Google (AI Overviews), ChatGPT, Perplexity, Claude, and Gemini against high-intent buyer prompts in your niche.',
        timeline: 'Initial Snapshot',
        icon: Search,
        accent: '#0284C7',
        bg: 'bg-[#F0F9FF]',
        border: 'border-[#BAE6FD]'
    },
    {
        title: 'Entity Architecture & Knowledge Graph Audit',
        desc: 'Diagnostic review of your JSON-LD schemas, official profile alignments, Google Knowledge Panel entity anchors, and topical clusters.',
        timeline: 'Core Review',
        icon: Layers,
        accent: '#6D28D9',
        bg: 'bg-[#F5F3FF]',
        border: 'border-[#DDD6FE]'
    },
    {
        title: 'AI Crawler & Machine-Readability Diagnostic',
        desc: 'Verification of server-side HTML rendering, robots.txt bot rules, crawlability, and search crawler accessibility.',
        timeline: 'Technical QA',
        icon: FileText,
        accent: '#166534',
        bg: 'bg-[#F0FDF4]',
        border: 'border-[#BBF7D0]'
    },
    {
        title: 'Competitor AI Share-of-Voice Analysis',
        desc: 'Direct head-to-head comparison against relevant competitors to examine citation frequency and recommendation presence.',
        timeline: 'Benchmarking',
        icon: BarChart3,
        accent: '#C2410C',
        bg: 'bg-[#FFF7ED]',
        border: 'border-[#FFEDD5]'
    },
    {
        title: 'Prioritized Search & AI Action Roadmap',
        desc: 'A prioritized overview of high-impact technical fixes, structured data improvements, and content opportunities.',
        timeline: 'Roadmap',
        icon: Target,
        accent: '#2D6A4F',
        bg: 'bg-[#E8F5EE]',
        border: 'border-[#2D6A4F]/20'
    }
];

const auditWebPageSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': 'https://www.frostrek.com/audit#webpage',
    name: 'Free SEO & AI Visibility Audit | Frostrek AI',
    description: "Get an initial review of your website's discoverability and a sample of relevant AI-search questions.",
    url: 'https://www.frostrek.com/audit',
    inLanguage: 'en',
    isPartOf: {
        '@type': 'WebSite',
        '@id': 'https://www.frostrek.com/#website',
        name: 'Frostrek AI',
        url: 'https://www.frostrek.com',
    },
    about: {
        '@type': 'Organization',
        '@id': 'https://www.frostrek.com/#organization',
    },
    mainEntity: {
        '@type': 'Service',
        '@id': 'https://www.frostrek.com/audit#service',
    },
});

const auditServiceSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://www.frostrek.com/audit#service',
    name: 'Free SEO & AI Visibility Audit',
    description: "A preliminary assessment reviewing your website's discoverability, technical search health, and relevant AI-search prompt opportunities.",
    provider: {
        '@type': 'Organization',
        '@id': 'https://www.frostrek.com/#organization',
        name: 'Frostrek AI',
        url: 'https://www.frostrek.com',
    },
    serviceType: 'SEO, GEO & AEO Preliminary Audit',
    areaServed: ['India', 'United States', 'United Kingdom', 'United Arab Emirates', 'Worldwide'],
});

interface AuditLocationState {
    auditReviewType?: 'Shopify store' | 'General website';
}

export default function AuditPage() {
    const location = useLocation();
    const [searchParams] = useSearchParams();
    const locationState = location.state as AuditLocationState | null;
    const initialAuditReviewType =
        searchParams.get('review') === 'shopify'
            ? 'Shopify store'
            : locationState?.auditReviewType;

    return (
        <article className="min-h-screen bg-brand-light-bg pt-28 pb-20 relative overflow-hidden font-body text-primary">
            <SEO
                title="Free SEO & AI Visibility Audit | Frostrek AI"
                description="Request a preliminary review of your website's discoverability and a sample of relevant AI-search questions."
                path="/audit"
                schema={[auditWebPageSchema, auditServiceSchema]}
            />
            <CuteBackground />

            <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-7xl">
                {/* Header */}
                <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E8F5EE] border border-[#2D6A4F]/20 text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-6"
                    >
                        <Clock className="w-3.5 h-3.5" />
                        Preliminary Discoverability Review • Zero Cost
                    </motion.div>

                    <SplitTextReveal
                        as="h1"
                        className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#2D6A4F] leading-[1.1] mb-6 tracking-tight"
                        type="chars"
                        stagger={0.015}
                    >
                        Request a Free SEO & AI Visibility Audit
                    </SplitTextReveal>

                    <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
                        Get an initial review of your website’s discoverability and a sample of relevant AI-search questions. We will outline visible opportunities and explain the next steps for a deeper paid engagement.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                    {/* Left: What You Get */}
                    <div className="lg:col-span-4 space-y-6">
                        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm">
                            <h2 className="font-serif text-2xl text-[#2D6A4F] font-bold mb-3">
                                What You Get in Your Preliminary Review
                            </h2>
                            <p className="text-sm text-gray-500 mb-8">
                                Every audit begins with understanding what prevents people and search systems from discovering your pages, prioritising what matters for buyers.
                            </p>

                            <div className="space-y-4">
                                {AUDIT_DELIVERABLES.map((item) => (
                                    <div
                                        key={item.title}
                                        className={`p-4 sm:p-5 rounded-2xl border ${item.border} ${item.bg} transition-all hover:translate-x-1`}
                                    >
                                        <div className="flex items-start gap-4">
                                            <div
                                                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-white border border-gray-100 shadow-sm"
                                                style={{ color: item.accent }}
                                            >
                                                <item.icon className="w-5 h-5" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center justify-between gap-2 mb-1.5">
                                                    <h3 className="font-bold text-gray-900 text-sm sm:text-base">
                                                        {item.title}
                                                    </h3>
                                                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-white/80 border border-gray-200 text-gray-600 shrink-0">
                                                        {item.timeline}
                                                    </span>
                                                </div>
                                                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                                    {item.desc}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Guarantee / Trust note */}
                        <div className="p-6 rounded-2xl bg-[#E8F5EE]/60 border border-[#2D6A4F]/20 flex items-start gap-4">
                            <ShieldCheck className="w-6 h-6 text-[#2D6A4F] shrink-0 mt-0.5" />
                            <div>
                                <h3 className="text-sm font-bold text-gray-900 mb-1">
                                    Transparent Scope & Responsible Execution
                                </h3>
                                <p className="text-xs text-gray-600 leading-relaxed">
                                    The free preliminary review provides a high-level opportunity snapshot. A large-scale technical crawl, 50–200 prompt panel benchmark, or extensive engineering implementation is scoped separately with defined deliverables.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right: Shared Smart Enquiry Form (SEO, GEO & AEO preselected) */}
                    <div className="lg:col-span-8">
                        <div className="lg:sticky lg:top-28">
                            <SmartEnquiryForm
                                initialService="ai-visibility"
                                initialAuditReviewType={initialAuditReviewType}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </article>
    );
}