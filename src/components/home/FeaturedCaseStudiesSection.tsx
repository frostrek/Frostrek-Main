import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import SplitTextReveal from '../ui/SplitTextReveal';
import SpotlightCard from '../ui/SpotlightCard';

interface CaseCardItem {
    id: 'tosmi-ai' | 'ai-shield' | 'synnect';
    project: string;
    category: string;
    headline: string;
    to: string;
    ariaLabel: string;
    borderClass: string;
    shadowClass: string;
    badgeClass: string;
    accentBgClass: string;
    titleClass: string;
    spotlight: string;
    imageSrc?: string;
    imageAlt?: string;
}

const HOMEPAGE_CASE_CARDS: CaseCardItem[] = [
    {
        id: 'tosmi-ai',
        project: 'TOSMI AI',
        category: 'Conversational AI',
        headline: 'A shared inbox, shown in action',
        to: '/solutions/website-development#tosmi-ai',
        ariaLabel: 'Explore Our Work — TOSMI AI: A shared inbox, shown in action',
        borderClass: 'border-[#F5D0BC]',
        shadowClass: 'hover:shadow-[0_18px_45px_rgba(234,88,12,0.10)]',
        badgeClass: 'bg-[#FDF4EE] text-[#9A3412] border-[#F5D0BC]',
        accentBgClass: 'bg-[#F5DFD3]/70',
        titleClass: 'text-[#14372C]',
        spotlight: 'rgba(234, 88, 12, 0.10)',
    },
    {
        id: 'ai-shield',
        project: 'AI Shield',
        category: 'Business advisory',
        headline: 'Two ways to explore AI readiness',
        to: '/solutions/website-development#ai-shield',
        ariaLabel: 'Explore Our Work — AI Shield: Two ways to explore AI readiness',
        borderClass: 'border-[#BFDBFE]',
        shadowClass: 'hover:shadow-[0_18px_45px_rgba(37,99,235,0.10)]',
        badgeClass: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]',
        accentBgClass: 'bg-[#DCE5FD]/70',
        titleClass: 'text-[#1E3A8A]',
        spotlight: 'rgba(37, 99, 235, 0.10)',
        imageSrc: '/TB-shield-check.png',
        imageAlt: 'AI Shield assessment asking the visitor to choose a business outcome, with a five-step workflow alongside it',
    },
    {
        id: 'synnect',
        project: 'Synnect',
        category: 'Financial services',
        headline: 'From a supplier invoice to a discovery call',
        to: '/solutions/website-development#synnect',
        ariaLabel: 'Explore Our Work — Synnect: From a supplier invoice to a discovery call',
        borderClass: 'border-[#BBF7D0]',
        shadowClass: 'hover:shadow-[0_18px_45px_rgba(45,106,79,0.12)]',
        badgeClass: 'bg-[#F0FDF4] text-[#2D6A4F] border-[#BBF7D0]',
        accentBgClass: 'bg-[#D6EFE2]/70',
        titleClass: 'text-[#2D6A4F]',
        spotlight: 'rgba(45, 106, 79, 0.12)',
        imageSrc: '/TB-synnect-services.png',
        imageAlt: 'Synnect’s illustrated services menu with four choices for business owners',
    },
];

export default function FeaturedCaseStudiesSection() {
    return (
        <section
            aria-label="Real Projects. Real Business Challenges."
            className="py-14 md:py-20 bg-white relative z-10 border-t border-gray-100"
        >
            <div className="max-w-7xl mx-auto px-4 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8F5EE] border border-[#2D6A4F]/15 text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-4">
                        <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Selected Client Work</span>
                    </div>

                    <SplitTextReveal
                        as="h2"
                        className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#2D6A4F] leading-[1.14] tracking-[-0.02em] mb-3"
                        type="chars"
                        stagger={0.015}
                        once={false}
                    >
                        Real Projects. Real Business Challenges.
                    </SplitTextReveal>

                    <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
                        Explore how Frostrek helps businesses build digital experiences, simplify workflows and bring AI into everyday operations.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
                    {HOMEPAGE_CASE_CARDS.map((card) => (
                        <SpotlightCard
                            key={card.id}
                            spotlightColor={card.spotlight}
                            className={`group rounded-2xl md:rounded-[2rem] border ${card.borderClass} bg-white p-5 md:p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-xs ${card.shadowClass}`}
                        >
                            <div className="space-y-4">
                                {/* Visual Preview */}
                                <div className={`rounded-xl md:rounded-2xl border ${card.borderClass} ${card.accentBgClass} p-3 overflow-hidden`}>
                                    {card.id === 'tosmi-ai' ? (
                                        <div className="rounded-xl bg-white border border-black/10 p-3.5 text-left space-y-2 shadow-2xs aspect-[16/10] flex flex-col justify-between">
                                            <div className="flex items-center justify-between gap-2">
                                                <span className="font-serif text-xs sm:text-sm font-bold text-[#14372C]">
                                                    tosmi<span className="text-[#E11D48]">.</span> Inbox
                                                </span>
                                                <span className="px-2 py-0.5 rounded-full bg-[#E8F5EE] border border-[#C8E6DA] text-[10px] font-semibold text-[#2D6A4F]">
                                                    Illustrative demo
                                                </span>
                                            </div>
                                            <div className="flex flex-wrap gap-1 text-[10px] font-semibold text-gray-600">
                                                {['Website', 'WhatsApp', 'Instagram', 'Messenger'].map((ch) => (
                                                    <span key={ch} className="px-1.5 py-0.5 rounded bg-[#F8FAF9] border border-gray-200">
                                                        {ch}
                                                    </span>
                                                ))}
                                            </div>
                                            <div className="space-y-1.5 text-[11px] leading-snug">
                                                <div className="w-fit max-w-[85%] rounded-xl bg-[#F5F3FF] border border-[#DDD6FE] px-2.5 py-1 text-gray-800">
                                                    Can I book a demo this week?
                                                </div>
                                                <div className="ml-auto w-fit max-w-[88%] rounded-xl bg-[#E8F5EE] border border-[#C8E6DA] px-2.5 py-1 text-[#14372C] font-medium">
                                                    Your demo is booked for Thursday at 2 pm.
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="rounded-xl bg-white border border-black/10 overflow-hidden shadow-2xs aspect-[16/10]">
                                            <img
                                                src={card.imageSrc}
                                                alt={card.imageAlt}
                                                className="w-full h-full object-cover object-top"
                                            />
                                        </div>
                                    )}
                                </div>

                                <div className="space-y-2 text-left">
                                    <span
                                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full border text-[11px] font-bold tracking-wide ${card.badgeClass}`}
                                    >
                                        {card.project} · {card.category}
                                    </span>

                                    <h3 className={`font-serif text-lg md:text-xl font-bold leading-snug ${card.titleClass}`}>
                                        {card.project} — {card.headline}
                                    </h3>
                                </div>
                            </div>

                            <div className="pt-5 mt-5 border-t border-gray-100">
                                <Link
                                    to={card.to}
                                    aria-label={card.ariaLabel}
                                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#2D6A4F] hover:text-[#1B4332] transition-colors underline underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] focus-visible:ring-offset-2 rounded"
                                >
                                    Explore Our Work
                                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                                </Link>
                            </div>
                        </SpotlightCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
