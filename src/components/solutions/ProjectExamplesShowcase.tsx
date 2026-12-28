import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { scrollToFragment } from '../../utils/scrollToFragment';

export type ProjectExampleId = 'tosmi-ai' | 'ai-shield' | 'synnect';

const PROJECT_IDS: ProjectExampleId[] = ['tosmi-ai', 'ai-shield', 'synnect'];

interface ProjectItem {
    id: ProjectExampleId;
    name: string;
    eyebrow: string;
    headline: string;
    summary: string;
    ctaLabel: string;
    ctaHref: string;
    domain: string;
    accentBg: string;
    badgeBg: string;
    panelBorder: string;
    imageSrc?: string;
    imageAlt?: string;
    details: {
        label: string;
        text: string;
    }[];
}

const PROJECTS: ProjectItem[] = [
    {
        id: 'tosmi-ai',
        name: 'TOSMI AI',
        eyebrow: 'TOSMI AI · Conversational AI',
        headline: 'A shared inbox, shown in action',
        summary:
            'Frostrek built the TOSMI AI website and refined its chat widget so buyers can see how a conversation moves from a question to a booking.',
        ctaLabel: 'Visit TOSMI AI',
        ctaHref: 'https://tosmi.ai/',
        domain: 'tosmi.ai',
        accentBg: 'bg-[#F5DFD3]',
        badgeBg: 'bg-[#FDF4EE] text-[#9A3412] border-[#F5D0BC]',
        panelBorder: 'border-[#F5D0BC]',
        details: [
            {
                label: 'The challenge',
                text: 'How can buyers see what happens after the first reply? A list of supported channels only tells part of the story.',
            },
            {
                label: 'What we built',
                text: 'We used layered visuals and motion to introduce the product. We refined message spacing, brand colours and keyboard navigation in the widget.',
            },
            {
                label: 'How it works',
                text: 'The demo brings four channels into one inbox. Visitors can follow a website booking or see how a WhatsApp order update works.',
            },
        ],
    },
    {
        id: 'ai-shield',
        name: 'AI Shield',
        eyebrow: 'AI Shield · Business advisory',
        headline: 'Two ways to explore AI readiness',
        summary:
            'Frostrek built the AI Shield website with a guided assessment for visitors exploring a business problem and a chatbot for those with a specific question.',
        ctaLabel: 'Visit AI Shield',
        ctaHref: 'https://www.aishieldos.com/',
        domain: 'aishieldos.com',
        accentBg: 'bg-[#DCE5FD]',
        badgeBg: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]',
        panelBorder: 'border-[#BFDBFE]',
        imageSrc: '/TB-shield-check.png',
        imageAlt:
            'AI Shield assessment asking the visitor to choose a business outcome, with a five-step workflow alongside it',
        details: [
            {
                label: 'The challenge',
                text: 'A visitor may know that work is slowing down without knowing which part of the process needs attention.',
            },
            {
                label: 'What we built',
                text: 'We organised the assessment around five topics, from the desired outcome and current workflow to bottlenecks, business impact and AI adoption.',
            },
            {
                label: 'How it works',
                text: 'A visitor can start by choosing a goal, such as reducing rework, then describe the process. They can also ask a question directly in chat.',
            },
        ],
    },
    {
        id: 'synnect',
        name: 'Synnect',
        eyebrow: 'Synnect Global Partners · Financial services',
        headline: 'From a supplier invoice to a discovery call',
        summary:
            'Frostrek designed and built a financial services website that helps business owners find the right service and book a conversation with Synnect.',
        ctaLabel: 'Visit Synnect',
        ctaHref: 'https://synnectglobal.com/',
        domain: 'synnectglobal.com',
        accentBg: 'bg-[#D6EFE2]',
        badgeBg: 'bg-[#E8F5EE] text-[#2D6A4F] border-[#C8E6DA]',
        panelBorder: 'border-[#C8E6DA]',
        imageSrc: '/TB-synnect-services.png',
        imageAlt: 'Synnect’s illustrated services menu with four choices for business owners',
        details: [
            {
                label: 'The challenge',
                text: 'A business owner with a supplier invoice to resolve needs a clear starting point, even if they don’t know the accounting terminology.',
            },
            {
                label: 'What we built',
                text: 'We paired hand-drawn illustrations with four service cards covering bookkeeping, payables and receivables, tax compliance and audit support.',
            },
            {
                label: 'How it works',
                text: 'The owner can open AP, AR & Spend Management from the homepage and select “Book a Discovery Call” to discuss the invoice.',
            },
        ],
    },
];

function parseHashToProjectId(hash: string): ProjectExampleId | null {
    const clean = hash.replace(/^#/, '');
    return PROJECT_IDS.includes(clean as ProjectExampleId) ? (clean as ProjectExampleId) : null;
}

export default function ProjectExamplesShowcase() {
    const location = useLocation();
    const navigate = useNavigate();

    const initialFromHash = parseHashToProjectId(
        location.hash || (typeof window !== 'undefined' ? window.location.hash : '')
    );
    const [activeId, setActiveId] = useState<ProjectExampleId>(initialFromHash || 'tosmi-ai');

    // Synchronize active project when URL hash changes via direct load, link click, or Back/Forward
    useEffect(() => {
        const syncFromLocation = () => {
            const matched = parseHashToProjectId(window.location.hash);
            if (!matched) return;
            setActiveId(matched);
            scrollToFragment(matched, { offset: 112, focusInside: true });
        };

        const matched = parseHashToProjectId(location.hash);
        if (matched) {
            setActiveId(matched);
            scrollToFragment(matched, { offset: 112, focusInside: true });
        }

        window.addEventListener('hashchange', syncFromLocation);
        window.addEventListener('popstate', syncFromLocation);
        return () => {
            window.removeEventListener('hashchange', syncFromLocation);
            window.removeEventListener('popstate', syncFromLocation);
        };
    }, [location.hash]);

    const handleSelectProject = (id: ProjectExampleId) => {
        setActiveId(id);
        if (location.hash !== `#${id}`) {
            navigate({ pathname: location.pathname, search: location.search, hash: `#${id}` }, { replace: false });
        }
        window.requestAnimationFrame(() => {
            scrollToFragment(id, { offset: 112, focusInside: true });
        });
    };

    const activeIndex = PROJECT_IDS.indexOf(activeId);
    const activeProject = PROJECTS[activeIndex >= 0 ? activeIndex : 0];
    const nextProject = PROJECTS[(activeIndex + 1) % PROJECTS.length];

    return (
        <div className="space-y-6">
            {/* Scoped Project Selector Pills */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p className="text-xs sm:text-sm font-medium text-gray-500">
                    Interactive project walkthroughs built for conversion, advisory triage and multi-channel support:
                </p>
                <div
                    role="tablist"
                    aria-label="Choose a project"
                    className="scroll-mt-32 inline-flex flex-wrap items-center gap-1 rounded-full border border-[#C8E6DA] bg-[#F4FAF7] p-1 self-start sm:self-auto"
                >
                    {PROJECTS.map((proj) => {
                        const selected = proj.id === activeProject.id;
                        return (
                            <button
                                key={proj.id}
                                type="button"
                                role="tab"
                                id={`tab-${proj.id}`}
                                aria-selected={selected}
                                aria-controls={proj.id}
                                onClick={() => handleSelectProject(proj.id)}
                                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] focus-visible:ring-offset-1 ${
                                    selected
                                        ? 'bg-[#2D6A4F] text-white shadow-xs'
                                        : 'text-[#1B4332] hover:bg-white/80'
                                }`}
                            >
                                {proj.name}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Active Project Panel */}
            <article
                id={activeProject.id}
                role="tabpanel"
                aria-labelledby={`tab-${activeProject.id}`}
                tabIndex={-1}
                className={`scroll-mt-28 rounded-3xl border ${activeProject.panelBorder} bg-white overflow-hidden shadow-[0_20px_50px_rgba(45,106,79,0.06)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]`}
            >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* Left Copy Column */}
                    <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-center text-left space-y-5">
                        <div
                            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-bold tracking-wide w-fit ${activeProject.badgeBg}`}
                        >
                            {activeProject.eyebrow}
                        </div>

                        <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#14372C] font-semibold leading-tight tracking-tight">
                            {activeProject.headline}
                        </h3>

                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                            {activeProject.summary}
                        </p>

                        <div className="pt-1">
                            <a
                                href={activeProject.ctaHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                id={`project-${activeProject.id}-external-site`}
                                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] focus-visible:ring-offset-2"
                            >
                                {activeProject.ctaLabel}
                                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                            </a>
                        </div>
                    </div>

                    {/* Right Visual Column */}
                    <div className={`lg:col-span-7 p-5 sm:p-8 ${activeProject.accentBg} flex items-center justify-center`}>
                        <div className="w-full rounded-2xl border border-black/10 bg-white shadow-md overflow-hidden">
                            {/* Mini Browser Chrome Bar */}
                            <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-100 bg-[#FAFCFB]">
                                <div className="flex items-center gap-1.5" aria-hidden="true">
                                    <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                                </div>
                                <span className="text-[11px] font-medium text-gray-500">{activeProject.domain}</span>
                                <span className="w-8" aria-hidden="true" />
                            </div>

                            {/* TOSMI AI HTML Illustrative Inbox OR Case Visual */}
                            {activeProject.id === 'tosmi-ai' ? (
                                <div className="p-5 sm:p-6 space-y-4 text-left bg-white">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <span className="font-serif text-lg sm:text-xl font-bold text-[#14372C]">
                                            tosmi<span className="text-[#E11D48]">.</span> Inbox
                                        </span>
                                        <span className="px-2.5 py-1 rounded-full bg-[#E8F5EE] border border-[#C8E6DA] text-[11px] font-semibold text-[#2D6A4F]">
                                            Illustrative demo
                                        </span>
                                    </div>

                                    <div className="flex flex-wrap gap-1.5 text-[11px] font-semibold text-gray-700">
                                        {['Website', 'WhatsApp', 'Instagram', 'Messenger'].map((channel) => (
                                            <span
                                                key={channel}
                                                className="px-2.5 py-1 rounded-lg bg-[#F8FAF9] border border-gray-200"
                                            >
                                                {channel}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="space-y-2.5 pt-1 text-xs sm:text-sm">
                                        <div className="max-w-[82%] rounded-2xl rounded-tl-sm bg-[#F5F3FF] border border-[#DDD6FE] px-3.5 py-2.5 text-gray-800">
                                            Can I book a demo this week?
                                        </div>
                                        <div className="ml-auto max-w-[82%] rounded-2xl rounded-tr-sm bg-[#E8F5EE] border border-[#C8E6DA] px-3.5 py-2.5 text-[#14372C]">
                                            Would Thursday at 2 pm work?
                                        </div>
                                        <div className="max-w-[82%] rounded-2xl rounded-tl-sm bg-[#F5F3FF] border border-[#DDD6FE] px-3.5 py-2.5 text-gray-800">
                                            Yes, please send an invite.
                                        </div>
                                        <div className="ml-auto max-w-[82%] rounded-2xl rounded-tr-sm bg-[#E8F5EE] border border-[#C8E6DA] px-3.5 py-2.5 text-[#14372C] font-medium">
                                            Your demo is booked for Thursday at 2 pm.
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <img
                                    src={activeProject.imageSrc}
                                    alt={activeProject.imageAlt}
                                    className="w-full h-auto block object-cover"
                                />
                            )}
                        </div>
                    </div>
                </div>

                {/* Bottom 3-Column Details */}
                <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-100 border-t border-gray-100 bg-[#FAFCFB]/60">
                    {activeProject.details.map((detail) => (
                        <div key={detail.label} className="p-5 sm:p-6 space-y-1.5 text-left">
                            <h4 className="font-serif text-sm sm:text-base font-bold text-[#2D6A4F]">
                                {detail.label}
                            </h4>
                            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                {detail.text}
                            </p>
                        </div>
                    ))}
                </div>
            </article>

            {/* Footer Counter & Next Project Control */}
            <div className="flex items-center justify-between text-xs sm:text-sm font-medium text-gray-600 px-1">
                <span>
                    0{(activeIndex >= 0 ? activeIndex : 0) + 1} / 0{PROJECTS.length}
                </span>
                <button
                    type="button"
                    onClick={() => handleSelectProject(nextProject.id)}
                    className="inline-flex items-center gap-1.5 text-[#2D6A4F] font-semibold hover:text-[#1B4332] underline underline-offset-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] rounded"
                >
                    Next project · {nextProject.name} <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
            </div>
        </div>
    );
}
