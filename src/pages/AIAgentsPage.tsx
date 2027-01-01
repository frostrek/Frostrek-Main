import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Plus, Minus, HelpCircle } from 'lucide-react';
import CuteBackground from '../components/ui/CuteBackground';
import SpotlightCard from '../components/ui/SpotlightCard';
import SplitTextReveal from '../components/ui/SplitTextReveal';
import SEO from '../components/seo/SEO';
import ServiceVisualCard from '../components/solutions/ServiceVisualCard';
import { DeliveryDisputeDemo } from '../components/solutions/Stage3BatchOneDemos';
import { ResolveCrmMatchDemo } from '../components/solutions/Stage4InternationalDemos';
import { ChatbotIntegrationChecklistDemo } from '../components/solutions/Stage5ResearchDemos';

gsap.registerPlugin(ScrollTrigger);

/* ──────────────────── DATA ──────────────────── */

const WHAT_WE_BUILD = [
    {
        title: 'AI Calling Agents',
        description: 'We build AI voice agents for inbound and outbound calls, lead qualification and customer support. Depending on the agreed workflow, agents can also assist with appointment scheduling, surveys and payment reminders. Call capacity, operating hours, telephony integrations and escalation rules are defined according to your business requirements.',
        icon: '/icons/phone-call.png',
        bgColor: 'bg-[#F0F9FF]',
        border: 'border-[#BAE6FD]',
        hoverShadow: 'hover:shadow-[0_15px_40px_rgba(14,165,233,0.07)]',
        headingColor: 'text-[#0284C7]',
        iconBorder: 'border-[#BAE6FD]/60',
        spotlight: 'rgba(14, 165, 233, 0.025)',
    },
    {
        title: 'Conversational Chat Agents',
        description: 'Intelligent chat agents deployed on your website, app, or WhatsApp. They handle customer queries, guide users through complex flows, capture leads, and resolve support tickets — with full memory of the conversation and access to your knowledge base.',
        icon: '/icons/chat.png',
        bgColor: 'bg-[#FFF7ED]',
        border: 'border-[#FFEDD5]',
        hoverShadow: 'hover:shadow-[0_15px_40px_rgba(249,115,22,0.07)]',
        headingColor: 'text-[#C2410C]',
        iconBorder: 'border-[#FFEDD5]/60',
        spotlight: 'rgba(249, 115, 22, 0.025)',
    },
    {
        title: 'Workflow Automation Agents',
        description: 'We build AI workflow automation agents that connect with your CRM, ERP, calendar, email and internal tools through approved integrations. Agents can retrieve information, update records and complete predefined tasks within agreed permissions. Actions requiring human approval or additional verification can be routed to your team.',
        icon: '/icons/gaps.png',
        bgColor: 'bg-[#F0FDF4]',
        border: 'border-[#BBF7D0]',
        hoverShadow: 'hover:shadow-[0_15px_40px_rgba(34,197,94,0.07)]',
        headingColor: 'text-[#166534]',
        iconBorder: 'border-[#BBF7D0]/60',
        spotlight: 'rgba(34, 197, 94, 0.025)',
    },
    {
        title: 'Domain-Specific Cognitive Assistants',
        description: 'Deeply specialised agents fine-tuned for a specific domain — a sports intelligence assistant, a financial advisory bot, an HR onboarding agent. Built on your proprietary data, trained on your processes, and designed to sound like an expert in your field.',
        icon: '/icons/ai-agents.png',
        bgColor: 'bg-[#FFF1F2]',
        border: 'border-[#FECDD3]',
        hoverShadow: 'hover:shadow-[0_15px_40px_rgba(225,29,72,0.07)]',
        headingColor: 'text-[#E11D48]',
        iconBorder: 'border-[#FECDD3]/60',
        spotlight: 'rgba(225, 29, 72, 0.025)',
    },
];

const WORKFLOW_FIT_STEPS = [
    {
        stage: 'Trigger & Context',
        title: 'Enters at a Clear Workflow Touchpoint',
        desc: 'Starts from a ticket, inbound call, chat message, lead form, or scheduled event with defined permissions and approved data sources.',
        bgColor: 'bg-[#F0F9FF]',
        border: 'border-[#BAE6FD]',
        headingColor: 'text-[#0284C7]',
    },
    {
        stage: 'Tool Execution',
        title: 'Updates Systems Within Set Boundaries',
        desc: 'Looks up records, drafts replies, logs notes, or triggers approved APIs/webhooks while keeping sensitive actions gated.',
        bgColor: 'bg-[#F0FDF4]',
        border: 'border-[#BBF7D0]',
        headingColor: 'text-[#166534]',
    },
    {
        stage: 'Handoff & Oversight',
        title: 'Escalates Cleanly With Full Context',
        desc: 'Hands off exceptions, edge cases, or policy-restricted requests to your team along with conversation history and next steps.',
        bgColor: 'bg-[#FFF7ED]',
        border: 'border-[#FFEDD5]',
        headingColor: 'text-[#C2410C]',
    },
];

const KEY_CAPABILITIES = [
    {
        title: 'Large Language Model Backbone',
        description: 'Our agents are built on leading LLMs — GPT-4, Claude, Gemini, or open-source models like LLaMA — selected and configured based on your latency, cost, and compliance requirements.',
        icon: '/icons/innovation.png',
        bgColor: 'bg-[#F0F9FF]',
        border: 'border-[#BAE6FD]',
        hoverShadow: 'hover:shadow-[0_15px_40px_rgba(14,165,233,0.07)]',
        headingColor: 'text-[#0284C7]',
        iconBorder: 'border-[#BAE6FD]/60',
        spotlight: 'rgba(14, 165, 233, 0.025)',
    },
    {
        title: 'Retrieval-Augmented Generation (RAG)',
        description: 'AI agents can retrieve relevant information from approved documents, knowledge bases and connected business systems to support their responses. Retrieval can improve grounding, but answers still require testing, monitoring and appropriate safeguards.',
        icon: '/icons/data-analytics.png',
        bgColor: 'bg-[#F5F3FF]',
        border: 'border-[#DDD6FE]',
        hoverShadow: 'hover:shadow-[0_15px_40px_rgba(124,58,237,0.07)]',
        headingColor: 'text-[#6D28D9]',
        iconBorder: 'border-[#DDD6FE]/60',
        spotlight: 'rgba(124, 58, 237, 0.025)',
    },
    {
        title: 'Voice & Speech Integration',
        description: 'Production-grade voice pipelines with real-time speech-to-text, natural language understanding, and text-to-speech. Indistinguishable from a trained human caller in most scenarios.',
        icon: '/icons/Voice-ai.png',
        bgColor: 'bg-[#F0FDF4]',
        border: 'border-[#BBF7D0]',
        hoverShadow: 'hover:shadow-[0_15px_40px_rgba(34,197,94,0.07)]',
        headingColor: 'text-[#166534]',
        iconBorder: 'border-[#BBF7D0]/60',
        spotlight: 'rgba(34, 197, 94, 0.025)',
    },
    {
        title: 'Tool Use & System Integration',
        description: 'Agents use tools — they can query APIs, read from databases, write to CRMs, send emails, create calendar entries, and trigger webhooks — all mid-conversation, without breaking flow.',
        icon: '/optimized/custom-dev.webp',
        bgColor: 'bg-[#FFF7ED]',
        border: 'border-[#FFEDD5]',
        hoverShadow: 'hover:shadow-[0_15px_40px_rgba(249,115,22,0.07)]',
        headingColor: 'text-[#C2410C]',
        iconBorder: 'border-[#FFEDD5]/60',
        spotlight: 'rgba(249, 115, 22, 0.025)',
    },
    {
        title: 'Memory & Context Management',
        description: 'Short-term conversation memory and long-term user memory. Agents remember what was said, what was agreed, and what the user prefers — across sessions, across channels.',
        icon: '/icons/dashboard.png',
        bgColor: 'bg-[#FFFBEB]',
        border: 'border-[#FEF3C7]',
        hoverShadow: 'hover:shadow-[0_15px_40px_rgba(245,158,11,0.07)]',
        headingColor: 'text-[#B45309]',
        iconBorder: 'border-[#FEF3C7]/60',
        spotlight: 'rgba(245, 158, 11, 0.025)',
    },
    {
        title: 'Human-in-the-Loop Escalation',
        description: 'When the agent reaches its boundary, it escalates gracefully — handing off to a human with full conversation context, no repetition required. Configurable escalation triggers per use case.',
        icon: '/icons/collaboration.png',
        bgColor: 'bg-[#FFF1F2]',
        border: 'border-[#FECDD3]',
        hoverShadow: 'hover:shadow-[0_15px_40px_rgba(225,29,72,0.07)]',
        headingColor: 'text-[#E11D48]',
        iconBorder: 'border-[#FECDD3]/60',
        spotlight: 'rgba(225, 29, 72, 0.025)',
    },
];

const USE_CASES = [
    {
        title: 'Sales',
        description: 'Inbound lead qualification, outbound prospecting calls, demo scheduling, follow-up sequences, CRM enrichment — all automated. Your sales team focuses on closing, not chasing.',
        icon: '/icons/innovation.png',
        bgColor: 'bg-[#F0F9FF]',
        border: 'border-[#BAE6FD]',
        hoverShadow: 'hover:shadow-[0_15px_40px_rgba(14,165,233,0.07)]',
        headingColor: 'text-[#0284C7]',
        iconBorder: 'border-[#BAE6FD]/60',
        spotlight: 'rgba(14, 165, 233, 0.025)',
    },
    {
        title: 'Customer Support',
        description: 'AI customer support agents can handle common enquiries across chat, voice and WhatsApp, retrieve information from approved knowledge sources and assist with routine support requests. Complex or sensitive cases can be transferred to a human agent with relevant conversation context. Performance can be assessed using response time, resolution rate, escalation rate and cost per ticket against an agreed baseline.',
        icon: '/icons/chat.png',
        bgColor: 'bg-[#FFF7ED]',
        border: 'border-[#FFEDD5]',
        hoverShadow: 'hover:shadow-[0_15px_40px_rgba(249,115,22,0.07)]',
        headingColor: 'text-[#C2410C]',
        iconBorder: 'border-[#FFEDD5]/60',
        spotlight: 'rgba(249, 115, 22, 0.025)',
    },
    {
        title: 'HR & Recruitment',
        description: 'Candidate screening calls, interview scheduling, onboarding Q&A, policy queries, and employee helpdesk — handled autonomously by agents that know your HR policies and systems.',
        icon: '/icons/collaboration.png',
        bgColor: 'bg-[#F0FDF4]',
        border: 'border-[#BBF7D0]',
        hoverShadow: 'hover:shadow-[0_15px_40px_rgba(34,197,94,0.07)]',
        headingColor: 'text-[#166534]',
        iconBorder: 'border-[#BBF7D0]/60',
        spotlight: 'rgba(34, 197, 94, 0.025)',
    },
    {
        title: 'Operations',
        description: 'Internal workflow agents that handle approval routing, status updates, data entry, report generation, and cross-system coordination — without involving a human for every step.',
        icon: '/optimized/custom-dev.webp',
        bgColor: 'bg-[#FFF1F2]',
        border: 'border-[#FECDD3]',
        hoverShadow: 'hover:shadow-[0_15px_40px_rgba(225,29,72,0.07)]',
        headingColor: 'text-[#E11D48]',
        iconBorder: 'border-[#FECDD3]/60',
        spotlight: 'rgba(225, 29, 72, 0.025)',
    },
    {
        title: 'Finance',
        description: 'Payment follow-up calls, invoice query resolution, expense pre-approval, financial report Q&A, and compliance check automation — agents that speak the language of your finance team.',
        icon: '/icons/data-analytics.png',
        bgColor: 'bg-[#F5F3FF]',
        border: 'border-[#DDD6FE]',
        hoverShadow: 'hover:shadow-[0_15px_40px_rgba(124,58,237,0.07)]',
        headingColor: 'text-[#6D28D9]',
        iconBorder: 'border-[#DDD6FE]/60',
        spotlight: 'rgba(124, 58, 237, 0.025)',
    },
    {
        title: 'E-Commerce & Retail',
        description: 'Order tracking, return initiation, product recommendations, abandoned cart recovery, and post-purchase support — agents that convert and retain customers at scale.',
        icon: '/icons/shopping-bag.png',
        bgColor: 'bg-[#FFFBEB]',
        border: 'border-[#FEF3C7]',
        hoverShadow: 'hover:shadow-[0_15px_40px_rgba(245,158,11,0.07)]',
        headingColor: 'text-[#B45309]',
        iconBorder: 'border-[#FEF3C7]/60',
        spotlight: 'rgba(245, 158, 11, 0.025)',
    },
];

const INDUSTRIES = [
    {
        title: 'Financial Services',
        description: 'Lead qualification, loan query handling, KYC pre-screening, investment advisory bots, and customer support automation for banks, lenders, and fintechs.',
        icon: '/icons/bank.png',
        bgColor: 'bg-[#F0F9FF]',
        border: 'border-[#BAE6FD]',
        hoverShadow: 'hover:shadow-[0_15px_40px_rgba(14,165,233,0.07)]',
        headingColor: 'text-[#0284C7]',
        iconBorder: 'border-[#BAE6FD]/60',
        spotlight: 'rgba(14, 165, 233, 0.025)',
    },
    {
        title: 'Healthcare',
        description: 'Appointment booking, symptom triage, prescription follow-up, patient onboarding, and insurance query resolution — HIPAA-aware agent architectures.',
        icon: '/icons/health-care.png',
        bgColor: 'bg-[#FFF7ED]',
        border: 'border-[#FFEDD5]',
        hoverShadow: 'hover:shadow-[0_15px_40px_rgba(249,115,22,0.07)]',
        headingColor: 'text-[#C2410C]',
        iconBorder: 'border-[#FFEDD5]/60',
        spotlight: 'rgba(249, 115, 22, 0.025)',
    },
    {
        title: 'E-Commerce & Retail',
        description: 'Order management, returns, product discovery, loyalty programme queries, and post-purchase engagement across chat and voice channels.',
        icon: '/icons/shopping-bag.png',
        bgColor: 'bg-[#F0FDF4]',
        border: 'border-[#BBF7D0]',
        hoverShadow: 'hover:shadow-[0_15px_40px_rgba(34,197,94,0.07)]',
        headingColor: 'text-[#166534]',
        iconBorder: 'border-[#BBF7D0]/60',
        spotlight: 'rgba(34, 197, 94, 0.025)',
    },
    {
        title: 'Real Estate',
        description: 'Property enquiry handling, viewing scheduling, lead qualification, buyer follow-up, and rental management agents — working across WhatsApp, web, and phone.',
        icon: '/icons/architecture.png',
        bgColor: 'bg-[#FFF1F2]',
        border: 'border-[#FECDD3]',
        hoverShadow: 'hover:shadow-[0_15px_40px_rgba(225,29,72,0.07)]',
        headingColor: 'text-[#E11D48]',
        iconBorder: 'border-[#FECDD3]/60',
        spotlight: 'rgba(225, 29, 72, 0.025)',
    },
    {
        title: 'EdTech & Training',
        description: 'Student onboarding, course guidance, doubt resolution agents, progress tracking, and tutor scheduling — personalised at scale.',
        icon: '/icons/graduation.png',
        bgColor: 'bg-[#F5F3FF]',
        border: 'border-[#DDD6FE]',
        hoverShadow: 'hover:shadow-[0_15px_40px_rgba(124,58,237,0.07)]',
        headingColor: 'text-[#6D28D9]',
        iconBorder: 'border-[#DDD6FE]/60',
        spotlight: 'rgba(124, 58, 237, 0.025)',
    },
    {
        title: 'Manufacturing & Enterprise',
        description: 'Internal workflow agents, operational Q&A, compliance assistants, shift coordination bots, and supplier communication automation for large organisations.',
        icon: '/icons/manufacturing.png',
        bgColor: 'bg-[#FFFBEB]',
        border: 'border-[#FEF3C7]',
        hoverShadow: 'hover:shadow-[0_15px_40px_rgba(245,158,11,0.07)]',
        headingColor: 'text-[#B45309]',
        iconBorder: 'border-[#FEF3C7]/60',
        spotlight: 'rgba(245, 158, 11, 0.025)',
    },
];

const HOW_WE_BUILD = [
    {
        step: '1',
        title: 'Discovery & Agent Design',
        description: 'We map your use case, define the agent\'s scope, personality, escalation rules, and success metrics. We identify which systems it needs to connect to and what data it needs to be accurate.',
        icon: '/icons/innovation.png',
        iconBg: 'bg-[#F0F9FF]',
        iconBorder: 'border-[#BAE6FD]',
        headingColor: 'text-[#0284C7]',
    },
    {
        step: '2',
        title: 'Data & Knowledge Base Setup',
        description: 'We ingest your documents, FAQs, product data, policies, and system records. We build and test the RAG pipeline to ensure the agent retrieves the right information reliably.',
        icon: '/icons/data-analytics.png',
        iconBg: 'bg-[#F0FDF4]',
        iconBorder: 'border-[#BBF7D0]',
        headingColor: 'text-[#166534]',
    },
    {
        step: '3',
        title: 'Build, Integrate & Test',
        description: 'We build the agent, integrate it with your CRM, telephony, chat platform, or internal tools. We run adversarial testing — pushing edge cases, off-topic queries, and error scenarios — before a single real user touches it.',
        icon: '/optimized/custom-dev.webp',
        iconBg: 'bg-[#FFF7ED]',
        iconBorder: 'border-[#FFEDD5]',
        headingColor: 'text-[#C2410C]',
    },
    {
        step: '4',
        title: 'Deploy, Monitor & Improve',
        description: 'We deploy the agent and agree on monitoring, evaluation and improvement activities based on the project scope and applicable data permissions.',
        icon: '/icons/collaboration.png',
        iconBg: 'bg-[#FFF1F2]',
        iconBorder: 'border-[#FECDD3]',
        headingColor: 'text-[#E11D48]',
    },
];

const TECH_STACK_MARQUEE = [
    { category: 'LLM Providers', name: 'Meta LLaMA', image: '/techstack/Meta.svg' },
    { category: 'Voice & Telephony', name: 'Twilio', image: '/techstack/Twilio.png' },
    { category: 'Voice & Telephony', name: 'ElevenLabs', image: '/icons/Voice-ai.png' },
    { category: 'RAG & Vector Search', name: 'Pinecone', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
    { category: 'Integrations', name: 'HubSpot', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/salesforce/salesforce-original.svg' },
    { category: 'Backend', name: 'Python', image: '/techstack/Python.svg' },
    { category: 'Backend', name: 'FastAPI', image: '/techstack/FastAPI.svg' },
    { category: 'Backend', name: 'Node.js', image: '/techstack/Node.js.svg' },
    { category: 'Backend', name: 'PostgreSQL', image: '/techstack/PostgresSQL.svg' },
    { category: 'Frontend', name: 'React', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
    { category: 'Frontend', name: 'Tailwind CSS', image: '/techstack/Tailwind CSS.svg' },
    { category: 'Infrastructure', name: 'AWS', image: '/techstack/AWS.svg' },
    { category: 'Infrastructure', name: 'Docker', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
    { category: 'Infrastructure', name: 'Kubernetes', image: '/techstack/Kubernetes.svg' },
];

interface ChatMessage {
    speaker: string;
    text: string;
}

interface ChatScenario {
    id: string;
    label: string;
    messages: ChatMessage[];
}

interface InteractiveChatTranscriptProps {
    title: string;
    subtitle?: string;
    badge: string;
    scenarios: ChatScenario[];
    defaultScenarioId: string;
    caveat: string;
    ctaLabel: string;
    extraNote?: React.ReactNode;
}

function InteractiveChatTranscript({
    title,
    subtitle,
    badge,
    scenarios,
    defaultScenarioId,
    caveat,
    ctaLabel,
    extraNote,
}: InteractiveChatTranscriptProps) {
    const [scenarioId, setScenarioId] = useState(defaultScenarioId);
    const activeScenario = scenarios.find((s) => s.id === scenarioId) ?? scenarios[0];
    const [visibleCount, setVisibleCount] = useState(1);

    const handleScenarioChange = (id: string) => {
        setScenarioId(id);
        setVisibleCount(1); // Clear stale replies on scenario change
    };

    const messages = activeScenario.messages;

    return (
        <div className="rounded-3xl border border-[#C8E6DA] bg-[#F4FAF7]/60 p-6 sm:p-8 space-y-5 text-left">
            <div className="space-y-2.5">
                <span className="inline-flex px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                    {badge}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F]">
                    {title}
                </h3>
                {subtitle && <p className="text-sm text-gray-600 leading-relaxed">{subtitle}</p>}
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 space-y-4">
                {scenarios.length > 1 && (
                    <div className="flex flex-wrap gap-2 pb-3 border-b border-gray-100" role="group" aria-label="Conversation scenario">
                        {scenarios.map((sc) => (
                            <button
                                key={sc.id}
                                type="button"
                                aria-pressed={sc.id === activeScenario.id}
                                onClick={() => handleScenarioChange(sc.id)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                                    sc.id === activeScenario.id
                                        ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                        : 'bg-[#FAFCFB] text-gray-700 border-gray-200 hover:border-[#2D6A4F]/50'
                                }`}
                            >
                                {sc.label}
                            </button>
                        ))}
                    </div>
                )}

                <div className="flex items-center justify-between gap-2 pb-2 border-b border-gray-100">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F]">
                        {activeScenario.label}
                    </span>
                    <span aria-live="polite" className="text-xs font-semibold text-gray-600">
                        Message {visibleCount} of {messages.length}
                    </span>
                </div>

                <div className="space-y-3">
                    {messages.slice(0, visibleCount).map((bubble, idx) => {
                        const isAgent = bubble.speaker === 'AI Agent';
                        return (
                            <div
                                key={`${activeScenario.id}-${idx}`}
                                className={`flex ${isAgent ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs sm:text-sm ${
                                        isAgent
                                            ? 'bg-[#E8F5EE] border border-[#C8E6DA] text-[#1B4332]'
                                            : 'bg-gray-100 border border-gray-200 text-gray-800'
                                    }`}
                                >
                                    <div className="text-[11px] font-bold uppercase tracking-wider opacity-75 mb-1">
                                        {bubble.speaker}
                                    </div>
                                    <p>{bubble.text}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-gray-100">
                    <div className="flex gap-2">
                        <button
                            type="button"
                            onClick={() => setVisibleCount((prev) => Math.max(1, prev - 1))}
                            disabled={visibleCount === 1}
                            className="px-3.5 py-2 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-800 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50"
                        >
                            Previous
                        </button>
                        <button
                            type="button"
                            onClick={() => setVisibleCount((prev) => Math.min(messages.length, prev + 1))}
                            disabled={visibleCount === messages.length}
                            className="px-3.5 py-2 rounded-lg bg-[#2D6A4F] text-white text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#1B4332]"
                        >
                            Next
                        </button>
                    </div>
                    <button
                        type="button"
                        onClick={() => setVisibleCount(1)}
                        className="px-3.5 py-2 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50"
                    >
                        Restart
                    </button>
                </div>

                <details className="rounded-xl border border-gray-200 bg-[#FAFCFB] p-3.5">
                    <summary className="text-xs font-semibold text-[#2D6A4F] cursor-pointer">
                        Full transcript fallback ({activeScenario.label})
                    </summary>
                    <div className="mt-2.5 space-y-1.5 text-xs text-gray-700">
                        {messages.map((b, i) => (
                            <p key={i}><strong>{b.speaker}:</strong> {b.text}</p>
                        ))}
                    </div>
                </details>
            </div>

            <p className="text-xs sm:text-sm text-gray-600 italic">{caveat}</p>

            {extraNote}

            <div>
                <Link
                    to="/contact?service=ai-agents"
                    state={{ smartEnquiryService: 'ai-agents' }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2D6A4F] text-white text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-sm"
                >
                    {ctaLabel} <ArrowRight className="w-4 h-4" />
                </Link>
            </div>
        </div>
    );
}

const REAL_ESTATE_SCENARIOS: ChatScenario[] = [
    {
        id: 'property',
        label: 'Illustrative WhatsApp Conversation',
        messages: [
            { speaker: 'Property Buyer', text: 'I am looking for a 3BHK in Gurgaon.' },
            { speaker: 'AI Agent', text: 'Which locations are you considering, and what is your preferred budget?' },
            { speaker: 'Property Buyer', text: 'Golf Course Extension Road, around ₹2 crore.' },
            { speaker: 'AI Agent', text: 'Are you looking for a ready-to-move property or an upcoming project?' },
            { speaker: 'Property Buyer', text: 'Ready-to-move. Can I visit on Saturday?' },
            { speaker: 'AI Agent', text: 'What time would you prefer? The sales team can confirm availability and arrange your visit.' },
        ],
    },
];

const LOGISTICS_SCENARIOS: ChatScenario[] = [
    {
        id: 'delayed',
        label: 'Delayed',
        messages: [
            { speaker: 'Customer', text: 'Where is my shipment?' },
            { speaker: 'AI Agent', text: 'Could you provide your shipment reference number?' },
            { speaker: 'Customer', text: 'SHP-1045' },
            { speaker: 'AI Agent', text: 'After verification, I can check the latest available shipment update.' },
            { speaker: 'Customer', text: 'Will it arrive today?' },
            { speaker: 'AI Agent', text: 'The shipment is currently marked as delayed. A revised delivery time has not been confirmed. Would you like me to request a follow-up?' },
        ],
    },
    {
        id: 'in-transit',
        label: 'In Transit',
        messages: [
            { speaker: 'Customer', text: 'Where is my shipment?' },
            { speaker: 'AI Agent', text: 'Could you provide your shipment reference number?' },
            { speaker: 'Customer', text: 'SHP-1045' },
            { speaker: 'AI Agent', text: 'After verification, I can check the latest available shipment update.' },
            { speaker: 'Customer', text: 'Will it arrive today?' },
            { speaker: 'AI Agent', text: 'The shipment is in transit. I don’t have a confirmed delivery time yet.' },
        ],
    },
    {
        id: 'delivered',
        label: 'Delivered',
        messages: [
            { speaker: 'Customer', text: 'Where is my shipment?' },
            { speaker: 'AI Agent', text: 'Could you provide your shipment reference number?' },
            { speaker: 'Customer', text: 'SHP-1045' },
            { speaker: 'AI Agent', text: 'After verification, I can check the latest available shipment update.' },
            { speaker: 'Customer', text: 'Will it arrive today?' },
            { speaker: 'AI Agent', text: 'The shipment is marked as delivered. If you haven’t received it, would you like to request a delivery check?' },
        ],
    },
];

const IT_SAAS_SCENARIOS: ChatScenario[] = [
    {
        id: 'access',
        label: 'Access request',
        messages: [
            { speaker: 'Employee', text: 'I cannot access my company dashboard.' },
            { speaker: 'AI Agent', text: 'Are you unable to sign in, or is a specific feature unavailable?' },
            { speaker: 'Employee', text: 'I can sign in, but I cannot access the reports.' },
            { speaker: 'AI Agent', text: 'This may be related to your assigned permissions. Would you like to request an access review?' },
            { speaker: 'Employee', text: 'Yes, please.' },
            { speaker: 'AI Agent', text: 'I can prepare a request for your IT administrator. Access will remain unchanged until authorised approval.' },
        ],
    },
    {
        id: 'software',
        label: 'Software issue',
        messages: [
            { speaker: 'Employee', text: 'The app closes when I open a report.' },
            { speaker: 'AI Agent', text: 'Does this happen with every report or only one?' },
            { speaker: 'Employee', text: 'Only one.' },
            { speaker: 'AI Agent', text: 'I can prepare a support ticket with those details. Please leave out confidential information.' },
        ],
    },
    {
        id: 'ticket',
        label: 'Support ticket status',
        messages: [
            { speaker: 'Employee', text: 'Has ticket DEMO-104 been resolved?' },
            { speaker: 'AI Agent', text: 'In this example, the ticket is still under review. No resolution time has been confirmed.' },
        ],
    },
];

const WHATSAPP_QUOTATION_SCENARIOS = [
    {
        id: 'annual-50',
        label: 'Annual estimate · 50 now',
        buyerReply: '500 is our annual estimate. We need 50 now.',
        firstDelivery: '50 units',
        annualDemand: '500 units',
        agentAck: 'I’ll record 50 for the first delivery and 500 as the annual estimate.',
        nextStep: 'Review the request for 50 units. Keep the forecast separate.',
    },
    {
        id: 'first-500',
        label: 'First delivery · 500 now',
        buyerReply: 'We need all 500 in the first delivery.',
        firstDelivery: '500 units',
        annualDemand: 'Not provided',
        agentAck: 'I’ll record 500 for the first delivery and leave annual demand open.',
        nextStep: 'Review the request for 500 units. No annual forecast was provided.',
    },
    {
        id: 'annual-unknown-first',
        label: 'Annual estimate · first lot unknown',
        buyerReply: '500 is our annual estimate. We haven’t decided the first quantity.',
        firstDelivery: 'Unconfirmed',
        annualDemand: '500 units',
        agentAck: 'I’ll keep 500 as the forecast only. Please confirm the first quantity before pricing.',
        nextStep: 'Hold the quote. Ask for the first delivery quantity.',
    },
] as const;

function getWhatsappQuotationBubbles(scenarioIdx: number) {
    const s = WHATSAPP_QUOTATION_SCENARIOS[scenarioIdx] || WHATSAPP_QUOTATION_SCENARIOS[0];
    return [
        { speaker: 'Buyer', text: 'I need a quotation for 500 steel brackets.' },
        {
            speaker: 'AI Agent',
            text: 'Are the 500 brackets for the first delivery or the full year? If that’s your annual estimate, how many do you need in the first delivery? Please also share the size, material grade and delivery location.',
        },
        {
            speaker: 'Buyer',
            text: `${s.buyerReply} 50 mm, grade 304 stainless steel, for delivery to Faridabad.`,
        },
        {
            speaker: 'AI Agent',
            text: `${s.agentAck} Do you have a drawing or specification sheet for the brackets?`,
        },
        { speaker: 'Buyer', text: 'Yes, I can share the drawing.' },
        {
            speaker: 'AI Agent',
            text: 'Please share it through the approved channel. Our sales team will review the specifications and confirm pricing.',
        },
    ];
}

const CRM_WORKFLOW_STEPS = [
    { step: '01', title: 'Capture Enquiry', activity: 'Collect the customer\'s business requirement.' },
    { step: '02', title: 'Understand Requirements', activity: 'Ask relevant questions about scope, timeline and budget.' },
    { step: '03', title: 'Check Existing Records', activity: 'Look for matching customer records through authorised CRM access.' },
    { step: '04', title: 'Apply Qualification Rules', activity: 'Assess the enquiry against agreed business criteria.' },
    { step: '05', title: 'Assign Follow-Up', activity: 'Route the enquiry to the appropriate sales representative.' },
    { step: '06', title: 'Record the Outcome', activity: 'Update permitted CRM fields after successful confirmation.' },
];

const LOCAL_FAQS = [
    {
        q: 'How much does AI agent development cost in Gurgaon?',
        a: 'AI agent development costs depend on the number of workflows, communication channels, expected conversation volume, CRM or ERP integrations, language requirements and human escalation rules. Hosting, model usage and ongoing support may also affect operating costs. We assess these requirements before recommending a project scope.',
    },
    {
        q: 'Can you integrate an AI agent with our existing customer support system?',
        a: 'Yes, where the required APIs and permissions are available. An AI agent can retrieve approved customer information, record interactions, create support tickets and transfer complex requests to your team.',
    },
    {
        q: 'What happens if an AI agent cannot access your business system?',
        a: 'An AI agent should only confirm an action when the connected system provides a reliable confirmation. For example, if an order management system is temporarily unavailable, the agent could respond: “I’m unable to confirm your order status right now. Would you like me to connect you with our support team?” Depending on the configured workflow, the agent can offer a retry, request human assistance or record the issue for follow-up. It should avoid confirming an order change or support ticket that has not been successfully recorded.',
    },
    {
        q: 'What happens if an AI agent finds conflicting or outdated information?',
        a: 'An AI agent can be configured to prioritise approved sources, check available document versions and flag conflicting information. If the correct answer cannot be established, the agent should explain the limitation and request clarification or human assistance instead of making an unsupported commitment.',
    },
];

export default function AIAgentsPage() {
    const [openFaq, setOpenFaq] = useState<number | null>(null);
    const [waScenarioIdx, setWaScenarioIdx] = useState<number>(0);
    const [waStep, setWaStep] = useState<number>(4);
    const [waTranscriptOpen, setWaTranscriptOpen] = useState<boolean>(false);
    const activeWaScenario = WHATSAPP_QUOTATION_SCENARIOS[waScenarioIdx] || WHATSAPP_QUOTATION_SCENARIOS[0];
    const activeWaBubbles = getWhatsappQuotationBubbles(waScenarioIdx);
    const [crmStepIdx, setCrmStepIdx] = useState<number>(0);
    const [crmMatchMode, setCrmMatchMode] = useState<'clear' | 'uncertain'>('clear');
    const [openRealEstateDemo, setOpenRealEstateDemo] = useState<boolean>(false);
    const [handoffCardOpen, setHandoffCardOpen] = useState<boolean>(false);
    const [openLogisticsDemo, setOpenLogisticsDemo] = useState<boolean>(false);
    const [openItSaasDemo, setOpenItSaasDemo] = useState<boolean>(false);

    // SVC-06 NCR 6A — How Should AI Work With Your Existing Helpdesk?
    const [helpdeskMatchMode, setHelpdeskMatchMode] = useState<'match' | 'unverified'>('match');
    const [helpdeskStep, setHelpdeskStep] = useState<'message' | 'check' | 'dispute' | 'update' | 'handoff'>('message');

    // SVC-06 NCR 5 Demo #5 — Who gets the next WhatsApp enquiry in Gurugram?
    const ROUTING_REPS = ['Asha', 'Dev', 'Ira'] as const;
    type RoutingRep = (typeof ROUTING_REPS)[number];
    const [repAvailability, setRepAvailability] = useState<Record<RoutingRep, boolean>>({
        Asha: true,
        Dev: true,
        Ira: true,
    });
    const [nextRepIndex, setNextRepIndex] = useState<number>(0);
    const [routingSamplesCount, setRoutingSamplesCount] = useState<number>(0);
    const [routingResult, setRoutingResult] = useState<string>('Choose New enquiry or Returning buyer to test assignment.');

    const handleSimulateNewEnquiry = () => {
        setRoutingSamplesCount((c) => c + 1);
        for (let offset = 0; offset < ROUTING_REPS.length; offset += 1) {
            const candidateIdx = (nextRepIndex + offset) % ROUTING_REPS.length;
            const rep = ROUTING_REPS[candidateIdx];
            if (repAvailability[rep]) {
                setNextRepIndex((candidateIdx + 1) % ROUTING_REPS.length);
                setRoutingResult(`Assigned to ${rep} (round-robin).`);
                return;
            }
        }
        setRoutingResult('Queued for manager (all reps offline).');
    };

    const handleSimulateReturningBuyer = () => {
        setRoutingSamplesCount((c) => c + 1);
        if (repAvailability.Asha) {
            setRoutingResult('Assigned to Asha (returning buyer owner).');
            return;
        }
        setRoutingResult('Queued for manager (Asha is offline).');
    };

    const handleResetRoutingDemo = () => {
        setRepAvailability({ Asha: true, Dev: true, Ira: true });
        setNextRepIndex(0);
        setRoutingSamplesCount(0);
        setRoutingResult('Choose New enquiry or Returning buyer to test assignment.');
    };

    const handleHelpdeskModeChange = (mode: 'match' | 'unverified') => {
        setHelpdeskMatchMode(mode);
        if (mode === 'unverified' && helpdeskStep === 'update') {
            setHelpdeskStep('check');
        }
    };

    // SVC-06 NCR buyer demo 1A — Can a voice agent book a test drive without promising a slot too soon?
    const [voiceLang, setVoiceLang] = useState<'en' | 'hi'>('en');
    const [voiceSlot, setVoiceSlot] = useState<'11:00 AM' | '4:00 PM'>('11:00 AM');
    const [voiceResult, setVoiceResult] = useState<'accepted' | 'taken' | 'offline'>('accepted');
    const [voiceChecked, setVoiceChecked] = useState(false);
    const [voiceHandoffRequested, setVoiceHandoffRequested] = useState(false);
    const [voiceSpeechNote, setVoiceSpeechNote] = useState('Uses a local device voice if available.');

    const handleVoiceSlotOrResultChange = (next: { slot?: '11:00 AM' | '4:00 PM'; result?: 'accepted' | 'taken' | 'offline' }) => {
        if (next.slot) setVoiceSlot(next.slot);
        if (next.result) setVoiceResult(next.result);
        setVoiceChecked(false);
        setVoiceHandoffRequested(false);
    };

    const resetVoiceBookingDemo = () => {
        setVoiceLang('en');
        setVoiceSlot('11:00 AM');
        setVoiceResult('accepted');
        setVoiceChecked(false);
        setVoiceHandoffRequested(false);
        setVoiceSpeechNote('Uses a local device voice if available.');
    };

    const voiceAgentReply = !voiceChecked
        ? voiceLang === 'hi'
            ? 'मैं पहले कैलेंडर चेक करूँगी।'
            : 'Let me check the calendar first.'
        : voiceLang === 'hi'
            ? {
                  accepted: `आपकी टेस्ट ड्राइव मंगलवार को ${voiceSlot} पर बुक हो गई है।`,
                  taken: 'यह समय अब उपलब्ध नहीं है। क्या आप दूसरा समय चुनना चाहेंगे?',
                  offline: 'कैलेंडर से जवाब नहीं मिला। बुकिंग की पुष्टि नहीं हुई है। हमारी टीम इसे चेक कर सकती है।',
              }[voiceResult]
            : {
                  accepted: `Your test drive is booked for Tuesday at ${voiceSlot}.`,
                  taken: 'That slot was just taken. Would another time work?',
                  offline: 'The calendar did not respond. Your booking is still unconfirmed. I can ask the showroom to call you.',
              }[voiceResult];

    const playVoiceReply = () => {
        if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
            setVoiceSpeechNote('No matching local voice. Read the transcript above.');
            return;
        }
        const voices = window.speechSynthesis.getVoices();
        const match = voices.find((v) => v.localService && v.lang.toLowerCase().startsWith(voiceLang === 'hi' ? 'hi' : 'en'));
        if (!match) {
            setVoiceSpeechNote('No matching local voice. Read the transcript above.');
            return;
        }
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(voiceAgentReply);
        utterance.voice = match;
        utterance.lang = match.lang;
        setVoiceSpeechNote('Playing the local voice…');
        utterance.onend = () => setVoiceSpeechNote('Playback complete.');
        utterance.onerror = () => setVoiceSpeechNote('Use the transcript on this device.');
        window.speechSynthesis.speak(utterance);
    };

    const handleResetHelpdesk = () => {
        setHelpdeskMatchMode('match');
        setHelpdeskStep('message');
    };

    const handleResetCrm = () => {
        setCrmStepIdx(0);
        setCrmMatchMode('clear');
        setSelectedAgreementId('delhi');
        setProposedAgreementDate('12 Jan, 11:00 AM IST');
        setAgreementDates({
            delhi: DEFAULT_AGREEMENTS.delhi.date,
            gurugram: DEFAULT_AGREEMENTS.gurugram.date,
        });
        setAgreementPreviewState('idle');
    };

    const crmRecordMatchStatus =
        crmStepIdx < 2
            ? 'Pending record lookup (Step 03)'
            : crmMatchMode === 'clear'
                ? 'Clear match verified (1 existing record)'
                : 'Uncertain / duplicate match flagged — Human review required';

    const crmAssignedTeam =
        crmStepIdx >= 4
            ? crmMatchMode === 'uncertain'
                ? 'Human review queue (automated routing held)'
                : 'Enterprise Sales Desk (North India)'
            : 'Pending assignment';

    const crmUpdateStatus =
        crmMatchMode === 'uncertain' && crmStepIdx >= 2
            ? 'Automated CRM write blocked — routed for human review'
            : crmStepIdx === 5
                ? 'Permitted CRM fields updated after simulated confirmation'
                : 'No write action performed yet';

    // SVC-06 NCR evening buyer gap 6A — Invoice Verification Agent
    const [invoiceScenario, setInvoiceScenario] = useState<
        'Amount mismatch' | 'Matching invoice' | 'Duplicate invoice' | 'Missing purchase order'
    >('Amount mismatch');

    // SVC-06 D24 GEO-02 — WhatsApp opt-out queue suppression
    const [waOptOutChoice, setWaOptOutChoice] = useState<'optout' | 'unknown' | null>(null);
    const WA_OPTOUT_RESULTS = {
        optout: 'Cancel the reminder, update the CRM preference and log the cancellation. No message sent.',
        unknown: 'Pause the queue until the preference is verified. No message sent.',
    } as const;

    // SVC-06 NCR 7 Demos #6 — WhatsApp Cart Reminder Logic
    const [cartOrderState, setCartOrderState] = useState<'Unpaid' | 'Paid' | 'Unknown'>('Unpaid');
    const [cartConsentState, setCartConsentState] = useState<'Active' | 'Withdrawn' | 'Unknown'>('Active');
    const resetCartDemo = () => {
        setCartOrderState('Unpaid');
        setCartConsentState('Active');
    };
    const cartHeadline =
        cartOrderState === 'Paid' || cartConsentState === 'Withdrawn'
            ? 'Cancel reminder'
            : cartOrderState === 'Unknown' || cartConsentState === 'Unknown'
                ? 'Pause and verify'
                : 'Eligible for review';

    // SVC-06 CRM Demo 3 Fixes — Clarify duplicate match, confirmation preview & cancel preserving dates
    const DEFAULT_AGREEMENTS = {
        delhi: { id: 'delhi' as const, label: 'Agreement A · Delhi Operations', date: '10 Jan, 10:00 AM IST' },
        gurugram: { id: 'gurugram' as const, label: 'Agreement B · Gurugram HQ', date: '15 Jan, 03:00 PM IST' },
    };
    const [selectedAgreementId, setSelectedAgreementId] = useState<'delhi' | 'gurugram' | null>('delhi');
    const [proposedAgreementDate, setProposedAgreementDate] = useState('12 Jan, 11:00 AM IST');
    const [agreementDates, setAgreementDates] = useState({
        delhi: DEFAULT_AGREEMENTS.delhi.date,
        gurugram: DEFAULT_AGREEMENTS.gurugram.date,
    });
    const [agreementPreviewState, setAgreementPreviewState] = useState<'idle' | 'previewing' | 'confirmed' | 'cancelled'>('idle');

    const handleSelectCrmMode = (mode: 'clear' | 'uncertain') => {
        setCrmMatchMode(mode);
        setAgreementPreviewState('idle');
        if (mode === 'uncertain') {
            setSelectedAgreementId(null);
        } else {
            setSelectedAgreementId('delhi');
        }
    };

    const handlePreviewAgreement = () => {
        if (!selectedAgreementId) return;
        setAgreementPreviewState('previewing');
    };

    const handleConfirmAgreement = () => {
        if (!selectedAgreementId) return;
        setAgreementDates((prev) => ({
            ...prev,
            [selectedAgreementId]: proposedAgreementDate,
        }));
        setAgreementPreviewState('confirmed');
    };

    const handleCancelAgreement = () => {
        setAgreementDates({
            delhi: DEFAULT_AGREEMENTS.delhi.date,
            gurugram: DEFAULT_AGREEMENTS.gurugram.date,
        });
        setAgreementPreviewState('cancelled');
    };
    const INVOICE_SCENARIO_RESULTS = {
        'Amount mismatch': 'INV-1024 · PO ₹50,000 · Invoice ₹55,000 · Difference ₹5,000 · Hold for human review',
        'Matching invoice': 'INV-1024 · PO ₹50,000 · Invoice ₹50,000 · Difference ₹0 · Send for finance approval',
        'Duplicate invoice': 'INV-1024 · PO ₹50,000 · Invoice ₹50,000 · Difference ₹0 · Duplicate ID found. Hold for review.',
        'Missing purchase order': 'INV-1024 · PO unavailable · Invoice ₹55,000 · Difference unknown · Request the purchase order.',
    } as const;

    const serviceSchema = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'AI Agent Development for Businesses in Gurgaon and Delhi NCR',
        serviceType: 'AI Agent Development',
        url: 'https://www.frostrek.com/solutions/ai-agents',
        provider: {
            '@id': 'https://www.frostrek.com/#organization',
        },
        areaServed: [
            { '@type': 'City', name: 'Gurugram', alternateName: 'Gurgaon' },
            { '@type': 'Place', name: 'Delhi NCR' },
            { '@type': 'City', name: 'Noida' },
            { '@type': 'City', name: 'Faridabad' },
            'IN',
            'US',
            'GB',
            'Global',
        ],
    });

    const faqSchema = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: LOCAL_FAQS.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
                '@type': 'Answer',
                text: item.a,
            },
        })),
    });
    const heroRef = useRef<HTMLDivElement>(null);
    const buildRef = useRef<HTMLDivElement>(null);
    const capabilitiesRef = useRef<HTMLDivElement>(null);
    const howWorkRef = useRef<HTMLDivElement>(null);
    const useCasesRef = useRef<HTMLDivElement>(null);
    const industriesRef = useRef<HTMLDivElement>(null);
    const processRef = useRef<HTMLDivElement>(null);
    const techRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    useGSAP(() => {
        const ctx = gsap.context(() => {
            if (heroRef.current) {
                gsap.fromTo(
                    '.hero-el',
                    { y: 30, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out', delay: 0.2 }
                );
            }

            const buildCards = buildRef.current?.querySelectorAll('.build-card');
            if (buildCards) {
                gsap.fromTo(buildCards, { y: 40, opacity: 0 }, {
                    y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out',
                    scrollTrigger: { trigger: buildRef.current, start: 'top 80%', toggleActions: 'play reverse play reverse' },
                });
            }

            const capCards = capabilitiesRef.current?.querySelectorAll('.cap-card');
            if (capCards) {
                gsap.fromTo(capCards, { y: 40, opacity: 0 }, {
                    y: 0, opacity: 1, duration: 0.6, stagger: 0.05, ease: 'power2.out',
                    scrollTrigger: { trigger: capabilitiesRef.current, start: 'top 85%', toggleActions: 'play reverse play reverse' },
                });
            }

            const flowItems = howWorkRef.current?.querySelectorAll('.flow-item');
            if (flowItems) {
                gsap.fromTo(flowItems, { x: -30, opacity: 0 }, {
                    x: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out',
                    scrollTrigger: { trigger: howWorkRef.current, start: 'top 85%', toggleActions: 'play reverse play reverse' },
                });
            }

            const caseCards = useCasesRef.current?.querySelectorAll('.case-card');
            if (caseCards) {
                gsap.fromTo(caseCards, { y: 30, opacity: 0 }, {
                    y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'power2.out',
                    scrollTrigger: { trigger: useCasesRef.current, start: 'top 85%', toggleActions: 'play reverse play reverse' },
                });
            }

            const indCards = industriesRef.current?.querySelectorAll('.ind-card');
            if (indCards) {
                gsap.fromTo(indCards, { y: 30, opacity: 0 }, {
                    y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'power2.out',
                    scrollTrigger: { trigger: industriesRef.current, start: 'top 85%', toggleActions: 'play reverse play reverse' },
                });
            }

            const processSteps = processRef.current?.querySelectorAll('.process-step');
            if (processSteps) {
                gsap.fromTo(processSteps, { y: 30, opacity: 0 }, {
                    y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out',
                    scrollTrigger: { trigger: processRef.current, start: 'top 85%', toggleActions: 'play reverse play reverse' },
                });
            }
        });
        return () => ctx.revert();
    }, []);

    return (
        <div className="bg-brand-light-bg min-h-screen pt-24 font-body text-primary overflow-x-hidden">
            <SEO
                title="AI Agent Development Company in Gurgaon | Frostrek AI"
                description="Build AI agents for customer support, lead qualification, appointment booking and CRM automation. Work with Frostrek AI in Gurugram, India."
                path="/solutions/ai-agents"
                schema={[serviceSchema, faqSchema]}
            />
            <Helmet>
                <link
                    rel="preload"
                    href="/fonts/lexend-agent-hero-400.woff2"
                    as="font"
                    type="font/woff2"
                    crossOrigin="anonymous"
                />
            </Helmet>
            <CuteBackground />

            {/* ═══════ SECTION 1 — HERO ═══════ */}
            <section ref={heroRef} className="relative pt-24 md:pt-32 pb-16 md:pb-20 overflow-hidden flex items-center justify-center min-h-[85vh]">
                <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-badge-bg/40 rounded-full blur-[100px] opacity-60 animate-pulse pointer-events-none" />
                <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-[#E8F5EE]/60 rounded-full blur-[120px] opacity-60 pointer-events-none" />

                <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-[1200px]">
                    <div className="flex flex-col items-center max-w-4xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            className="hero-el inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-[#2D6A4F]/10 shadow-sm mb-8"
                        >
                            <div className="w-2 h-2 rounded-full bg-[#2D6A4F] animate-pulse" />
                            <span className="text-sm font-bold text-[#2D6A4F] tracking-wide uppercase">Our Solutions</span>
                        </motion.div>

                        <SplitTextReveal
                            as="h1"
                            className="hero-el ai-agents-hero-title text-4xl md:text-6xl lg:text-7xl text-[#2D6A4F] leading-[1.1] tracking-[-0.02em] mb-8" type="chars" stagger={0.02} once={false} delay={0.2}
                        >
                            AI Agents — Intelligent, Autonomous, Built for Your Business
                        </SplitTextReveal>

                        <p
                            className="text-base md:text-lg text-gray-600 leading-relaxed mb-10 max-w-3xl font-medium"
                            itemProp="description"
                        >
                            We build AI agents for customer support, sales and business operations. Our agents can answer routine enquiries, qualify leads, retrieve approved information and complete defined tasks across connected business systems. Sensitive requests and exceptions can be routed to your team for human review.
                        </p>

                        <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-10 max-w-3xl">
                            Frostrek AI is headquartered in Gurugram, India. We build AI agents for customer support with CRM integration. With agreed access, an agent can look up customer records, log support interactions and hand requests to your team when human review is needed.
                        </p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8, duration: 0.6 }}
                            className="hero-el w-full sm:w-auto"
                        >
                            <Link
                                to="/contact?service=ai-agents"
                                state={{ smartEnquiryService: 'ai-agents' }}
                                className="group relative w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-[#2D6A4F] text-white rounded-full font-medium text-lg transition-all hover:bg-[#1B4332] shadow-[0_10px_30px_rgba(45,106,79,0.2)] hover:shadow-[0_10px_40px_rgba(45,106,79,0.3)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] focus-visible:ring-offset-2"
                            >
                                Review my CRM workflow
                                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                            </Link>
                        </motion.div>
                    </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none bg-gradient-to-t from-white to-transparent" />
            </section>

            {/* ═══════ SECTION 3 — WHAT WE BUILD ═══════ */}
            <section ref={buildRef} className="py-16 lg:py-24 bg-brand-light-bg relative z-10 overflow-hidden border-t border-[#2D6A4F]/5">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    <div className="text-center mb-16">
                        <SplitTextReveal
                            as="h2"
                            className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#2D6A4F] leading-[1.15] tracking-[-0.01em]"
                            type="chars" stagger={0.02} once={false}
                        >
                            What We Build
                        </SplitTextReveal>
                        <div className="mt-4">
                            <SplitTextReveal
                                as="p"
                                className="max-w-2xl mx-auto text-lg text-gray-500"
                                type="words" stagger={0.02} once={false} delay={0.3}
                            >
                                Four categories of AI agents — each solving a different class of business problem.
                            </SplitTextReveal>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6">
                        {WHAT_WE_BUILD.map((agent) => (
                            <SpotlightCard
                                key={agent.title}
                                className={`build-card group relative overflow-hidden rounded-[1.25rem] md:rounded-[1.5rem] border p-4 md:p-8 transition-all duration-300 ${agent.bgColor} ${agent.border} ${agent.hoverShadow} hover:-translate-y-1`}
                                spotlightColor={agent.spotlight}
                            >
                                <div className="relative z-10 flex gap-3 md:gap-5 items-start">
                                    <div className={`w-9 h-9 md:w-14 md:h-14 rounded-lg md:rounded-2xl border flex items-center justify-center flex-shrink-0 bg-white/40 ${agent.iconBorder} transition-transform duration-300 group-hover:scale-110 shadow-sm`}>
                                        <img src={agent.icon} alt={agent.title} className="w-4 h-4 md:w-6 md:h-6 object-contain" loading="lazy" width={512} height={512} />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className={`font-serif text-[14px] md:text-xl font-bold mb-1 md:mb-3 ${agent.headingColor}`}>{agent.title}</h3>
                                        <p className="text-gray-600 text-[11px] md:text-sm leading-snug md:leading-relaxed">{agent.description}</p>
                                        {agent.title === 'Workflow Automation Agents' && (
                                            <div className="mt-2.5">
                                                <a
                                                    href="#invoice-processing"
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        document.getElementById('invoice-processing')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                                    }}
                                                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#166534] underline underline-offset-4 hover:text-[#2D6A4F]"
                                                >
                                                    Invoice processing and approval <ArrowRight className="w-3 h-3" />
                                                </a>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </SpotlightCard>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════ SECTION 3.25 — AUTOMATION VS AI AGENT (SVC-06 Zero-click review 2A) ═══════ */}
            <section aria-label="Does Your Business Need Automation or an AI Agent?" className="py-16 lg:py-20 bg-white relative z-10 border-t border-gray-100">
                <div className="container mx-auto px-4 md:px-6 max-w-5xl space-y-6">
                    <div className="max-w-3xl space-y-3">
                        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#2D6A4F] font-bold">
                            Does Your Business Need Automation or an AI Agent?
                        </h2>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                            Some business processes follow fixed rules. Others require understanding customer requests, checking information and deciding what to do next. The right approach depends on your workflow.
                        </p>
                    </div>

                    <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-xs">
                        <table className="w-full text-left border-collapse text-xs sm:text-sm">
                            <thead>
                                <tr className="bg-[#F4FAF7] border-b border-gray-200">
                                    <th scope="col" className="px-4 py-3 font-bold text-[#2D6A4F] w-[58%]">Business requirement</th>
                                    <th scope="col" className="px-4 py-3 font-bold text-[#2D6A4F]">Recommended approach</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 text-gray-700">
                                <tr>
                                    <td className="px-4 py-3 font-medium text-gray-900">Send an invoice reminder on a fixed date</td>
                                    <td className="px-4 py-3">Rule-based automation</td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 font-medium text-gray-900">Transfer website enquiries into a CRM</td>
                                    <td className="px-4 py-3">Workflow automation</td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 font-medium text-gray-900">Understand customer questions and retrieve order information</td>
                                    <td className="px-4 py-3">AI agent</td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 font-medium text-gray-900">Qualify sales leads through a WhatsApp conversation</td>
                                    <td className="px-4 py-3">AI agent with CRM integration</td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 font-medium text-gray-900">Process refund requests requiring approval</td>
                                    <td className="px-4 py-3">AI agent with human approval</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <p className="text-xs sm:text-sm text-gray-600">
                        Frostrek reviews your existing process, business rules, systems and approval requirements before recommending an approach.
                    </p>

                    {/* SVC-06 (31 Dec ZIP) — Chatbot Integration Checklist below table, before existing CRM CTA */}
                    <ChatbotIntegrationChecklistDemo />

                    <div>
                        <Link
                            to="/contact?service=ai-agents"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2D6A4F] text-white text-sm font-medium hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] focus-visible:ring-offset-2"
                        >
                            Discuss Your Automation Requirements <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ═══════ SECTION 3.5 — HOW AN AI AGENT FITS YOUR WORKFLOW ═══════ */}
            <section className="py-16 lg:py-24 bg-white relative z-10 overflow-hidden border-t border-gray-100">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    <div className="text-center mb-14">
                        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#2D6A4F] leading-[1.15] tracking-[-0.01em]">
                            How an AI Agent Fits Your Workflow
                        </h2>
                        <p className="max-w-2xl mx-auto text-base md:text-lg text-gray-500 mt-4">
                            We agree what requests the agent can handle, which information it can use and when it should hand a request to a person. Before launch, we test representative requests, handoffs and integration failures against the agreed rules.
                        </p>
                    </div>

                    <div className="max-w-3xl mx-auto mb-10 rounded-2xl border border-[#C8E6DA] bg-[#F4FAF7]/75 p-5 sm:p-6 shadow-xs text-left space-y-2">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[#2D6A4F]">
                            CRM Workflow Example
                        </div>
                        <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                            An AI agent can help qualify enquiries while leaving uncertain record changes to your account team. What happens if an incoming enquiry matches an existing customer but the company name differs? Show the possible match, hold the update and ask the account owner to confirm the right record.
                        </p>
                    </div>

                    {/* SVC-06 — Stage 4 Interactive CRM Match Demo (before step 01) */}
                    <ResolveCrmMatchDemo />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                        {WORKFLOW_FIT_STEPS.map((step, idx) => (
                            <div
                                key={step.stage}
                                className={`rounded-[1.25rem] md:rounded-[1.5rem] border p-5 md:p-7 ${step.bgColor} ${step.border}`}
                            >
                                <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500 block mb-1.5">
                                    0{idx + 1} · {step.stage}
                                </span>
                                <h3 className={`font-serif text-base md:text-xl font-bold mb-2 ${step.headingColor}`}>
                                    {step.title}
                                </h3>
                                <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                                    {step.desc}
                                </p>
                            </div>
                        ))}
                    </div>

                    <p className="text-sm sm:text-base text-gray-600 text-center mt-8 max-w-3xl mx-auto leading-relaxed">
                        Before deploying an AI agent, understand what can go wrong with CRM updates, customer requests, approvals and human handoffs. Read{' '}
                        <a
                            href="/resources/blog/why-ai-agents-fail-in-real-businesses"
                            className="text-[#2D6A4F] font-semibold underline hover:text-[#1B4332]"
                        >
                            Why AI Agents Fail in Real Businesses and How to Fix Them
                        </a>.
                    </p>
                </div>
            </section>

            {/* ═══════ SECTION 3.75 — ILLUSTRATIVE AI AGENT WORKFLOW (SVC-06 4A) ═══════ */}
            <section
                aria-label="See How an AI Agent Handles a Customer Request"
                className="py-16 lg:py-20 bg-white relative z-10 border-t border-gray-100"
            >
                <div className="container mx-auto px-4 md:px-6 max-w-4xl">
                    <div className="text-center max-w-2xl mx-auto mb-8">
                        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#2D6A4F] mb-3">
                            See How an AI Agent Handles a Customer Request
                        </h2>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4">
                            Explore how an AI customer support agent can connect with business systems, follow predefined rules and involve a human when required.
                        </p>
                        <div className="inline-block rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-1.5 text-xs text-amber-900 font-medium">
                            Illustrative workflow · Fictional customer and order data
                        </div>
                    </div>

                    <div className="flex flex-col items-center gap-3">
                        {/* 01 */}
                        <div className="w-full max-w-xl rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
                            <div className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F] mb-1">01 — Customer Enquiry</div>
                            <p className="text-sm text-gray-700">“Where is my order #ORD-1042, and can I change my delivery address?”</p>
                        </div>
                        <span className="text-[#2D6A4F] font-bold" aria-hidden="true">↓</span>

                        {/* 02 */}
                        <div className="w-full max-w-xl rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
                            <div className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F] mb-1">02 — Identity Verification</div>
                            <p className="text-sm text-gray-600">The agent follows the configured customer verification process before accessing order information.</p>
                        </div>
                        <span className="text-[#2D6A4F] font-bold" aria-hidden="true">↓</span>

                        {/* 03 */}
                        <div className="w-full max-w-xl rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
                            <div className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F] mb-1">03 — CRM &amp; Order Lookup</div>
                            <p className="text-sm text-gray-600">The agent retrieves the relevant customer record and checks the current shipment status through authorised integrations.</p>
                        </div>
                        <span className="text-[#2D6A4F] font-bold" aria-hidden="true">↓</span>

                        {/* 04 */}
                        <div className="w-full max-w-xl rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
                            <div className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F] mb-1">04 — Business Rules Check</div>
                            <p className="text-sm text-gray-600">The order has already been dispatched. Under this example policy, address changes require human approval.</p>
                        </div>
                        <span className="text-[#2D6A4F] font-bold" aria-hidden="true">↓</span>

                        {/* Branching */}
                        <div className="w-full max-w-2xl grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="rounded-2xl border border-[#BBF7D0] bg-[#F0FDF4] p-4">
                                <div className="text-xs font-bold uppercase tracking-wider text-[#166534] mb-1">Allowed Action</div>
                                <div className="text-sm font-semibold text-gray-900">Share Order Status</div>
                            </div>
                            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
                                <div className="text-xs font-bold uppercase tracking-wider text-amber-800 mb-1">Approval Required</div>
                                <div className="text-sm font-semibold text-gray-900">Request Address Change</div>
                            </div>
                        </div>
                        <span className="text-[#2D6A4F] font-bold" aria-hidden="true">↓</span>

                        {/* 05 */}
                        <div className="w-full max-w-xl rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F]">05 — Response &amp; Human Handoff</div>
                                <button
                                    type="button"
                                    aria-expanded={handoffCardOpen}
                                    onClick={() => setHandoffCardOpen((prev) => !prev)}
                                    className="px-3.5 py-1.5 rounded-lg bg-[#2D6A4F] text-white text-xs font-semibold hover:bg-[#1B4332] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    {handoffCardOpen ? 'Close Human Handoff' : 'Transfer to Human'}
                                </button>
                            </div>
                            <p className="text-sm text-gray-700">“Your order has been dispatched. Changing the delivery address requires approval from our support team. I’ve forwarded your request for review.”</p>

                            {/* SVC-06 Delhi & Noida 5A — Dismissible In-Page Human Handoff Card (DEMO-1042) */}
                            {handoffCardOpen && (
                                <div
                                    role="region"
                                    aria-label="What Happens When an AI Agent Cannot Resolve a Customer Request?"
                                    className="mt-3 rounded-xl border border-[#C8E6DA] bg-[#F4FAF7]/80 p-4 sm:p-5 space-y-3"
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <h3 className="font-serif text-base sm:text-lg font-bold text-[#2D6A4F]">
                                            What Happens When an AI Agent Cannot Resolve a Customer Request?
                                        </h3>
                                        <button
                                            type="button"
                                            onClick={() => setHandoffCardOpen(false)}
                                            aria-label="Close human handoff details"
                                            className="shrink-0 px-2.5 py-1 rounded-md border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50"
                                        >
                                            Close
                                        </button>
                                    </div>
                                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                                        An AI agent can transfer an unresolved conversation to a human team member with relevant context, subject to the configured workflow and permissions.
                                    </p>
                                    <div className="text-xs font-serif font-bold text-[#1B4332]">
                                        Illustrative Human Handoff
                                    </div>
                                    <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
                                        <table className="w-full text-left border-collapse text-xs sm:text-sm">
                                            <thead className="bg-[#E8F5EE]/70 text-[#1B4332]">
                                                <tr>
                                                    <th scope="col" className="px-3.5 py-2 font-semibold border-b border-gray-200">Information</th>
                                                    <th scope="col" className="px-3.5 py-2 font-semibold border-b border-gray-200">Example</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-100 text-gray-700">
                                                <tr><td className="px-3.5 py-2 font-medium text-gray-900">Customer request</td><td className="px-3.5 py-2">Change delivery address</td></tr>
                                                <tr><td className="px-3.5 py-2 font-medium text-gray-900">Order reference</td><td className="px-3.5 py-2 font-mono text-xs sm:text-sm font-semibold text-[#1B4332]">DEMO-1042</td></tr>
                                                <tr><td className="px-3.5 py-2 font-medium text-gray-900">Order status</td><td className="px-3.5 py-2">Already dispatched</td></tr>
                                                <tr><td className="px-3.5 py-2 font-medium text-gray-900">AI action</td><td className="px-3.5 py-2">Checked available order information</td></tr>
                                                <tr><td className="px-3.5 py-2 font-medium text-gray-900">Reason for escalation</td><td className="px-3.5 py-2">Address change requires manual approval</td></tr>
                                                <tr><td className="px-3.5 py-2 font-medium text-gray-900">Assigned team</td><td className="px-3.5 py-2">Customer Support</td></tr>
                                                <tr><td className="px-3.5 py-2 font-medium text-gray-900">Next step</td><td className="px-3.5 py-2">Confirm available delivery options</td></tr>
                                            </tbody>
                                        </table>
                                    </div>
                                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                                        The human reviewer can use this information to continue the conversation without asking the customer to repeat information already available.
                                    </p>
                                    <p className="text-[11px] font-medium text-gray-500 italic">
                                        Illustrative workflow using fictional customer data.
                                    </p>
                                </div>
                            )}
                        </div>
                        <span className="text-[#2D6A4F] font-bold" aria-hidden="true">↓</span>

                        {/* 06 */}
                        <div className="w-full max-w-xl rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
                            <div className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F] mb-1">06 — CRM Update</div>
                            <p className="text-sm text-gray-600">The agent records the interaction, creates a support request and assigns it to the appropriate team.</p>
                        </div>
                    </div>

                    {/* Workflow outcome */}
                    <div className="max-w-xl mx-auto mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs">
                        <h3 className="font-serif text-lg font-bold text-gray-900 mb-3">Workflow outcome</h3>
                        <ul className="list-disc pl-5 space-y-1.5 text-sm text-gray-600 mb-4">
                            <li>Order status retrieved.</li>
                            <li>Customer informed.</li>
                            <li>Address change held for approval.</li>
                            <li>Support request recorded.</li>
                        </ul>
                        <p className="text-xs text-gray-500 leading-relaxed mb-3">
                            This example illustrates a possible implementation. Actual integrations, permissions and escalation rules depend on the agreed business requirements.
                        </p>
                        <p className="text-xs sm:text-sm text-gray-700">
                            Follow a multi-channel support enquiry from greeting to booking:{' '}
                            <Link
                                to="/solutions/website-development#tosmi-ai"
                                className="font-semibold text-[#2D6A4F] underline underline-offset-4 hover:text-[#1B4332] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] rounded"
                            >
                                See conversational AI in action
                            </Link>
                            .
                        </p>
                    </div>

                    <div className="text-center mt-8">
                        <Link
                            to="/contact?service=ai-agents"
                            state={{ smartEnquiryService: 'ai-agents' }}
                            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#2D6A4F] hover:bg-[#1B4332] text-white font-semibold text-sm sm:text-base transition-colors shadow-sm"
                        >
                            Discuss Your AI Agent Workflow
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ═══════ SECTION 4 — KEY CAPABILITIES ═══════ */}
            <section ref={capabilitiesRef} className="py-16 lg:py-24 bg-white relative z-10 overflow-hidden">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    <div className="text-center mb-16">
                        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#2D6A4F] leading-[1.15] tracking-[-0.01em]">
                            Key Capabilities
                        </h2>
                        <p className="max-w-2xl mx-auto text-base md:text-lg text-gray-500 mt-4">
                            The technical building blocks that make our agents genuinely intelligent — not just responsive.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
                        {KEY_CAPABILITIES.map((cap) => (
                            <SpotlightCard
                                key={cap.title}
                                className={`cap-card group relative overflow-hidden rounded-[1.25rem] md:rounded-[1.5rem] border p-4 md:p-8 transition-all duration-300 ${cap.bgColor} ${cap.border} ${cap.hoverShadow} hover:-translate-y-1`}
                                spotlightColor={cap.spotlight}
                            >
                                <div className="relative z-10">
                                    <div className={`w-8 h-8 md:w-12 md:h-12 rounded-lg md:rounded-xl border flex items-center justify-center mb-2 md:mb-5 bg-white/40 ${cap.iconBorder} transition-transform duration-300 group-hover:scale-110 shadow-sm`}>
                                        <img src={cap.icon} alt={cap.title} className="w-3.5 h-3.5 md:w-5 md:h-5 object-contain" loading="lazy" width={512} height={512} />
                                    </div>
                                    <h3 className={`font-serif text-[13px] md:text-lg font-bold mb-1 md:mb-2 ${cap.headingColor}`}>{cap.title}</h3>
                                    <p className="text-gray-600 text-[10px] md:text-xs leading-snug md:leading-relaxed">{cap.description}</p>
                                </div>
                            </SpotlightCard>
                        ))}
                    </div>

                    {/* SVC-06 NCR buyer demo 1A — Can a voice agent book a test drive without promising a slot too soon? */}
                    <div className="mt-14 rounded-3xl border border-[#C8E6DA] bg-[#F4FAF7]/65 p-6 sm:p-10 shadow-xs space-y-6">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="space-y-2 max-w-3xl">
                                <span className="inline-flex px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                                    Booking flow sample · Sample data
                                </span>
                                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2D6A4F]">
                                    Can a voice agent book a test drive without promising a slot too soon?
                                </h3>
                                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                    Try a booking for a Noida showroom. Choose a language and a time. See what the assistant says if the calendar accepts the request, the slot is taken or the connection fails.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={resetVoiceBookingDemo}
                                className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                            >
                                Reset
                            </button>
                        </div>

                        <div className="rounded-2xl bg-white border border-gray-200 p-5 sm:p-6 space-y-5">
                            <div className="flex flex-wrap gap-2" role="group" aria-label="Voice assistant language">
                                {([
                                    { id: 'en', label: 'English' },
                                    { id: 'hi', label: 'हिन्दी' },
                                ] as const).map((langOpt) => (
                                    <button
                                        key={langOpt.id}
                                        type="button"
                                        aria-pressed={voiceLang === langOpt.id}
                                        onClick={() => setVoiceLang(langOpt.id)}
                                        className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                            voiceLang === langOpt.id
                                                ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                : 'bg-[#FAFCFB] text-gray-800 border-gray-200 hover:border-[#2D6A4F]/50'
                                        }`}
                                    >
                                        {langOpt.label}
                                    </button>
                                ))}
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                                <div className="space-y-4">
                                    <div>
                                        <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2">
                                            Tuesday · Noida showroom
                                        </div>
                                        <div className="flex flex-wrap gap-2" role="group" aria-label="Test drive time slot">
                                            {(['11:00 AM', '4:00 PM'] as const).map((slotOpt) => (
                                                <button
                                                    key={slotOpt}
                                                    type="button"
                                                    aria-pressed={voiceSlot === slotOpt}
                                                    onClick={() => handleVoiceSlotOrResultChange({ slot: slotOpt })}
                                                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                                        voiceSlot === slotOpt
                                                            ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                            : 'bg-[#FAFCFB] text-gray-800 border-gray-200 hover:border-[#2D6A4F]/50'
                                                    }`}
                                                >
                                                    {slotOpt}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2">
                                            Simulate the calendar response
                                        </div>
                                        <div className="flex flex-wrap gap-2" role="group" aria-label="Simulated calendar response">
                                            {([
                                                { id: 'accepted', label: 'Accepted' },
                                                { id: 'taken', label: 'Slot taken' },
                                                { id: 'offline', label: 'Offline' },
                                            ] as const).map((resOpt) => (
                                                <button
                                                    key={resOpt.id}
                                                    type="button"
                                                    aria-pressed={voiceResult === resOpt.id}
                                                    onClick={() => handleVoiceSlotOrResultChange({ result: resOpt.id })}
                                                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                                        voiceResult === resOpt.id
                                                            ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                            : 'bg-[#FAFCFB] text-gray-800 border-gray-200 hover:border-[#2D6A4F]/50'
                                                    }`}
                                                >
                                                    {resOpt.label}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => setVoiceChecked(true)}
                                        className="px-5 py-2.5 rounded-xl bg-[#103F35] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                    >
                                        Check booking →
                                    </button>
                                </div>

                                <div className="rounded-2xl border border-gray-200 bg-[#FAFCFB] p-4 space-y-3">
                                    <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                                        Call transcript
                                    </div>
                                    <div className="ml-auto max-w-[90%] rounded-2xl rounded-br-xs bg-[#DCFCE7] text-[#14532D] px-4 py-2.5 text-xs sm:text-sm">
                                        {voiceLang === 'hi'
                                            ? `मंगलवार को ${voiceSlot} की टेस्ट ड्राइव चाहिए।`
                                            : `Can I book a test drive for Tuesday at ${voiceSlot}?`}
                                    </div>
                                    <div aria-live="polite" className="max-w-[90%] rounded-2xl rounded-bl-xs bg-white border border-gray-200 text-gray-800 px-4 py-2.5 text-xs sm:text-sm shadow-2xs">
                                        {voiceAgentReply}
                                    </div>
                                    <div className="flex flex-wrap items-center gap-3 pt-1">
                                        <button
                                            type="button"
                                            onClick={playVoiceReply}
                                            className="px-3.5 py-2 rounded-xl border border-gray-300 bg-white text-xs font-semibold text-gray-800 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                        >
                                            ▷ Hear reply
                                        </button>
                                        <span className="text-xs text-gray-500">{voiceSpeechNote}</span>
                                    </div>
                                </div>
                            </div>

                            <div aria-live="polite" className="rounded-2xl bg-[#103F35] text-white p-5 sm:p-6 space-y-2.5 shadow-sm">
                                <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-200/90">
                                    Booking status
                                </div>
                                <div className="font-serif text-xl sm:text-2xl font-bold text-[#D8FD87]">
                                    {!voiceChecked
                                        ? 'Awaiting check'
                                        : voiceResult === 'accepted'
                                            ? 'Confirmed'
                                            : voiceResult === 'taken'
                                                ? 'Choose another slot'
                                                : 'Human review'}
                                </div>
                                {!voiceChecked ? (
                                    <p className="text-xs sm:text-sm text-emerald-50/90">No calendar entry yet.</p>
                                ) : voiceResult === 'accepted' ? (
                                    <p className="text-xs sm:text-sm text-emerald-50/90">
                                        WhatsApp preview · Test drive confirmed for Tuesday, {voiceSlot} IST. Reference DEMO-42.
                                    </p>
                                ) : voiceResult === 'taken' ? (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setVoiceSlot((prev) => (prev === '11:00 AM' ? '4:00 PM' : '11:00 AM'));
                                            setVoiceResult('accepted');
                                            setVoiceChecked(false);
                                        }}
                                        className="px-4 py-2 rounded-xl bg-white text-[#103F35] text-xs font-semibold hover:bg-emerald-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                                    >
                                        Try the other time
                                    </button>
                                ) : voiceHandoffRequested ? (
                                    <p className="text-xs sm:text-sm text-emerald-50/90">
                                        Callback request added to the sample queue.
                                    </p>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => setVoiceHandoffRequested(true)}
                                        className="px-4 py-2 rounded-xl bg-white text-[#103F35] text-xs font-semibold hover:bg-emerald-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                                    >
                                        Request a callback
                                    </button>
                                )}
                            </div>

                            <p className="text-xs text-gray-500">
                                No phone call, reservation or message leaves this preview.
                            </p>

                            <div>
                                <Link
                                    to="/contact?service=ai-agents"
                                    state={{
                                        smartEnquiryService: 'ai-agents',
                                        smartEnquiryPrompt: 'Which calendar, opening hours and handoff rules should the pilot use?',
                                    }}
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    Plan a voice booking pilot <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════ SECTION 5 — HOW OUR AGENTS WORK ═══════ */}
            <section ref={howWorkRef} className="py-16 lg:py-24 bg-brand-light-bg relative z-10 overflow-hidden border-t border-b border-[#2D6A4F]/5">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    <div className="text-center mb-16">
                        <SplitTextReveal
                            as="h2"
                            className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#2D6A4F] leading-[1.15] tracking-[-0.01em]"
                            type="chars" stagger={0.02} once={false}
                        >
                            How Our Agents Work
                        </SplitTextReveal>
                        <div className="mt-4">
                            <SplitTextReveal
                                as="p"
                                className="max-w-2xl mx-auto text-lg text-gray-500"
                                type="words" stagger={0.02} once={false} delay={0.3}
                            >
                                Under the hood — a purpose-built architecture for reliable, production-grade AI.
                            </SplitTextReveal>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                        <div className="space-y-4 md:space-y-6 bg-white border border-[#2D6A4F]/10 rounded-[1.5rem] md:rounded-[2rem] p-5 md:p-10 shadow-sm">
                            <ul className="space-y-4 md:space-y-6">
                                <li className="flow-item flex items-start gap-3 md:gap-4">
                                    <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 text-xs md:text-sm font-bold flex-shrink-0 mt-0.5">1</div>
                                    <div>
                                        <h3 className="font-bold text-[14px] md:text-base text-gray-800 mb-0.5 md:mb-1">Understand</h3>
                                        <p className="text-gray-600 text-[12px] md:text-sm leading-snug md:leading-relaxed">Every input — voice or text — passes through natural language understanding. The agent identifies intent, extracts entities, and determines what the user actually needs.</p>
                                    </div>
                                </li>
                                <li className="flow-item flex items-start gap-3 md:gap-4">
                                    <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-sky-100 flex items-center justify-center text-sky-700 text-xs md:text-sm font-bold flex-shrink-0 mt-0.5">2</div>
                                    <div>
                                        <h3 className="font-bold text-[14px] md:text-base text-gray-800 mb-0.5 md:mb-1">Retrieve</h3>
                                        <p className="text-gray-600 text-[12px] md:text-sm leading-snug md:leading-relaxed">The agent queries your knowledge base, documents, and connected systems in real time using RAG. It retrieves only what's relevant — grounding every response in your actual data.</p>
                                    </div>
                                </li>
                                <li className="flow-item flex items-start gap-3 md:gap-4">
                                    <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 text-xs md:text-sm font-bold flex-shrink-0 mt-0.5">3</div>
                                    <div>
                                        <h3 className="font-bold text-[14px] md:text-base text-gray-800 mb-0.5 md:mb-1">Reason</h3>
                                        <p className="text-gray-600 text-[12px] md:text-sm leading-snug md:leading-relaxed">The LLM backbone reasons through the task — deciding what to do, what tools to use, what to say next. Complex multi-step decisions handled in milliseconds.</p>
                                    </div>
                                </li>
                                <li className="flow-item flex items-start gap-3 md:gap-4">
                                    <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-rose-100 flex items-center justify-center text-rose-700 text-xs md:text-sm font-bold flex-shrink-0 mt-0.5">4</div>
                                    <div>
                                        <h3 className="font-bold text-[14px] md:text-base text-gray-800 mb-0.5 md:mb-1">Act</h3>
                                        <p className="text-gray-600 text-[12px] md:text-sm leading-snug md:leading-relaxed">The agent calls the right tools — CRM lookup, calendar booking, database query, API call, email trigger — and completes the task autonomously or presents options to the user.</p>
                                    </div>
                                </li>
                                <li className="flow-item flex items-start gap-3 md:gap-4">
                                    <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 text-xs md:text-sm font-bold flex-shrink-0 mt-0.5">5</div>
                                    <div>
                                        <h3 className="font-bold text-[14px] md:text-base text-gray-800 mb-0.5 md:mb-1">Learn</h3>
                                        <p className="text-gray-600 text-[12px] md:text-sm leading-snug md:leading-relaxed">Every interaction is logged, evaluated, and used to improve the agent over time. We run continuous evaluation loops to catch errors, refine responses, and expand capability.</p>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        <div className="flex justify-center items-center relative min-h-[300px] md:min-h-[400px] mt-8 lg:mt-0">
                            <div className="absolute w-[400px] h-[400px] bg-[#E8F5EE] rounded-full blur-[100px] opacity-80 -z-10" />
                            <div className="relative w-full max-w-[450px] bg-white rounded-3xl md:rounded-[2rem] border border-[#2D6A4F]/10 shadow-xl overflow-hidden p-6 md:p-8 hover:-translate-y-2 transition-transform duration-500">
                                <div className="flex flex-col items-center gap-4 md:gap-6">
                                    <div className="w-full flex justify-center">
                                        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold text-sm px-6 py-3 rounded-full shadow-sm text-center w-48">
                                            1. Understand Input
                                        </div>
                                    </div>
                                    <div className="w-px h-6 bg-gray-300"></div>
                                    <div className="w-full flex justify-center gap-8 relative">
                                        <div className="absolute top-1/2 left-[25%] right-[25%] h-px bg-gray-300 -z-10 border-t border-dashed"></div>
                                        <div className="bg-sky-50 border border-sky-200 text-sky-800 font-bold text-sm px-4 py-3 rounded-xl shadow-sm text-center w-32">
                                            2. Retrieve Data
                                        </div>
                                        <div className="bg-indigo-50 border border-indigo-200 text-indigo-800 font-bold text-sm px-4 py-3 rounded-xl shadow-sm text-center w-32">
                                            3. Reason Logic
                                        </div>
                                    </div>
                                    <div className="w-px h-6 bg-gray-300"></div>
                                    <div className="w-full flex justify-center">
                                        <div className="bg-rose-50 border border-rose-200 text-rose-800 font-bold text-sm px-6 py-3 rounded-full shadow-sm text-center w-48">
                                            4. Execute Action
                                        </div>
                                    </div>
                                    <div className="w-px h-6 bg-gray-300"></div>
                                    <div className="w-full flex justify-center">
                                        <div className="bg-amber-50 border border-amber-200 text-amber-800 font-bold text-sm px-6 py-3 rounded-full shadow-sm text-center w-48 border-dashed">
                                            5. Learn & Refine
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════ SECTION 6 — USE CASES BY FUNCTION ═══════ */}
            <section ref={useCasesRef} className="py-16 lg:py-24 bg-white relative z-10 overflow-hidden">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    <div className="text-center mb-16">
                        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#2D6A4F] leading-[1.15] tracking-[-0.01em]">
                            Use Cases by Function
                        </h2>
                        <p className="max-w-2xl mx-auto text-base md:text-lg text-gray-500 mt-4">
                            AI agents aren't one-size-fits-all. Here's how different teams deploy them.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
                        {USE_CASES.map((useCase) => (
                            <SpotlightCard
                                key={useCase.title}
                                className={`case-card group relative overflow-hidden rounded-[1.25rem] md:rounded-[1.5rem] border p-4 md:p-8 transition-all duration-300 ${useCase.bgColor} ${useCase.border} ${useCase.hoverShadow} hover:-translate-y-1`}
                                spotlightColor={useCase.spotlight}
                            >
                                <div className="relative z-10">
                                    <div className={`w-8 h-8 md:w-12 md:h-12 rounded-lg md:rounded-xl border flex items-center justify-center mb-2 md:mb-5 bg-white/40 ${useCase.iconBorder} transition-transform duration-300 group-hover:scale-110 shadow-sm`}>
                                        <img src={useCase.icon} alt={useCase.title} className="w-3.5 h-3.5 md:w-5 md:h-5 object-contain" loading="lazy" width={512} height={512} />
                                    </div>
                                    <h3 className={`font-serif text-[13px] md:text-xl font-bold mb-1 md:mb-3 ${useCase.headingColor}`}>{useCase.title}</h3>
                                    <p className="text-gray-600 text-[10px] md:text-sm leading-snug md:leading-relaxed">{useCase.description}</p>
                                </div>
                            </SpotlightCard>
                        ))}
                    </div>

                    {/* SVC-06 NCR evening buyer gap 6A — Finance: AI Agents for Invoice Processing and Approval */}
                    <div
                        id="invoice-processing"
                        aria-label="AI Agents for Invoice Processing and Approval"
                        className="mt-10 scroll-mt-24 rounded-3xl border border-[#DDD6FE] bg-[#F5F3FF]/50 p-6 sm:p-8 shadow-xs space-y-5"
                    >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="space-y-2 max-w-3xl">
                                <span className="inline-flex px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                                    Synthetic example. Sample data only. No live customer data or transactions.
                                </span>
                                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F]">
                                    AI Agents for Invoice Processing and Approval
                                </h2>
                                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                    Businesses in Faridabad and Delhi NCR can explore AI-assisted invoice processing to extract supplier details, compare invoice values with purchase orders and flag duplicate or mismatched records. Finance teams retain control over exceptions and final payment approvals.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setInvoiceScenario('Amount mismatch')}
                                className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                            >
                                Reset
                            </button>
                        </div>

                        <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 space-y-4">
                            <h3 className="font-serif text-lg sm:text-xl font-bold text-gray-900">
                                Invoice Verification Agent
                            </h3>

                            <label className="block space-y-1.5 text-xs font-semibold text-gray-700">
                                <span>Invoice scenario</span>
                                <select
                                    value={invoiceScenario}
                                    onChange={(e) =>
                                        setInvoiceScenario(
                                            e.target.value as
                                                | 'Amount mismatch'
                                                | 'Matching invoice'
                                                | 'Duplicate invoice'
                                                | 'Missing purchase order'
                                        )
                                    }
                                    className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    <option value="Amount mismatch">Amount mismatch</option>
                                    <option value="Matching invoice">Matching invoice</option>
                                    <option value="Duplicate invoice">Duplicate invoice</option>
                                    <option value="Missing purchase order">Missing purchase order</option>
                                </select>
                            </label>

                            <output
                                aria-live="polite"
                                className={`block rounded-xl border-l-4 px-4 py-3 text-xs sm:text-sm font-semibold ${
                                    invoiceScenario === 'Matching invoice'
                                        ? 'border-[#2D6A4F] bg-[#F4FAF7] text-[#1B4332]'
                                        : 'border-amber-600 bg-amber-50 text-amber-950'
                                }`}
                            >
                                {INVOICE_SCENARIO_RESULTS[invoiceScenario]}
                            </output>

                            <div>
                                <Link
                                    to="/contact?service=ai-agents"
                                    state={{
                                        smartEnquiryService: 'ai-agents',
                                        smartEnquiryPrompt: 'Invoice Verification Agent',
                                    }}
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    Explore Invoice Automation <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* SVC-06 NCR 6A — How Should AI Work With Your Existing Helpdesk? */}
                    <div
                        aria-label="How Should AI Work With Your Existing Helpdesk?"
                        className="mt-10 rounded-3xl border border-[#FFEDD5] bg-[#FFF7ED]/50 p-6 sm:p-8 shadow-xs space-y-5"
                    >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="space-y-2 max-w-3xl">
                                <span className="inline-flex px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                                    Illustrative example · Synthetic data
                                </span>
                                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F]">
                                    How Should AI Work With Your Existing Helpdesk?
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                    An AI agent can be designed to identify existing support tickets, collect missing information, update the relevant record and transfer unresolved requests to a human agent without creating duplicate tickets.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={handleResetHelpdesk}
                                className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                            >
                                Reset
                            </button>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div role="group" aria-label="Ticket verification mode" className="flex flex-wrap gap-2">
                                <button
                                    type="button"
                                    aria-pressed={helpdeskMatchMode === 'match'}
                                    onClick={() => handleHelpdeskModeChange('match')}
                                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                        helpdeskMatchMode === 'match'
                                            ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                            : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                                    }`}
                                >
                                    Match found
                                </button>
                                <button
                                    type="button"
                                    aria-pressed={helpdeskMatchMode === 'unverified'}
                                    onClick={() => handleHelpdeskModeChange('unverified')}
                                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                        helpdeskMatchMode === 'unverified'
                                            ? 'bg-amber-700 text-white border-amber-700'
                                            : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                                    }`}
                                >
                                    No confirmed match
                                </button>
                            </div>
                        </div>

                        <div role="group" aria-label="Helpdesk workflow steps" className="flex flex-wrap gap-2">
                            {(
                                [
                                    { id: 'message', label: 'Customer Message' },
                                    { id: 'check', label: 'Existing Ticket Check' },
                                    { id: 'dispute', label: 'Delivery Dispute' },
                                    { id: 'update', label: 'Update' },
                                    { id: 'handoff', label: 'Human Handoff' },
                                ] as const
                            ).map((st, sIdx) => {
                                const isDisabled = st.id === 'update' && helpdeskMatchMode === 'unverified';
                                const active = helpdeskStep === st.id;
                                return (
                                    <button
                                        key={st.id}
                                        type="button"
                                        disabled={isDisabled}
                                        aria-pressed={active}
                                        onClick={() => setHelpdeskStep(st.id)}
                                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                            isDisabled
                                                ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed opacity-60'
                                                : active
                                                ? 'bg-[#2D6A4F] text-white border-[#2D6A4F] cursor-pointer'
                                                : 'bg-white text-gray-800 border-gray-200 hover:border-[#2D6A4F]/50 cursor-pointer'
                                        }`}
                                    >
                                        {sIdx + 1}. {st.label}
                                    </button>
                                );
                            })}
                        </div>

                        {helpdeskStep === 'dispute' ? (
                            <DeliveryDisputeDemo />
                        ) : (
                            <div aria-live="polite" className="rounded-2xl bg-white border border-gray-200 p-4 sm:p-5 space-y-1.5">
                                <div className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F]">
                                    {helpdeskStep === 'message' && 'Customer Message'}
                                    {helpdeskStep === 'check' &&
                                        (helpdeskMatchMode === 'match' ? 'Existing Ticket Check' : 'No confirmed match')}
                                    {helpdeskStep === 'update' && 'Update'}
                                    {helpdeskStep === 'handoff' && 'Human Handoff'}
                                </div>
                                <p className="text-sm text-gray-800 leading-relaxed">
                                    {helpdeskStep === 'message' && 'Any update on my replacement?'}
                                    {helpdeskStep === 'check' &&
                                        (helpdeskMatchMode === 'match'
                                            ? 'After identity verification, one open ticket matches order DEMO-17.'
                                            : 'Ask for verification before linking or updating a record.')}
                                    {helpdeskStep === 'update' && 'Append the request to ticket T-042. No new ticket needed.'}
                                    {helpdeskStep === 'handoff' &&
                                        'Delivery date unavailable. Send the ticket history to a support specialist.'}
                                </p>
                            </div>
                        )}
                    </div>

                    {/* SVC-06 22 Dec 2A — How Can AI Agents Qualify Leads and Update Your CRM? */}
                    <div className="mt-14 rounded-3xl border border-[#C8E6DA] bg-[#F4FAF7]/60 p-6 sm:p-10 space-y-6">
                        <div className="space-y-3">
                            <span className="inline-flex px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                                Illustrative lead qualification workflow
                            </span>
                            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2D6A4F]">
                                How Can AI Agents Qualify Leads and Update Your CRM?
                            </h3>
                            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                An AI agent can help organise incoming enquiries and prepare relevant information for your sales team.
                            </p>
                        </div>

                        <div className="rounded-2xl bg-white border border-gray-200 p-5 sm:p-6 space-y-5">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <div className="text-xs font-bold uppercase tracking-wider text-gray-500">
                                        Synthetic enquiry card
                                    </div>
                                    <div className="font-serif text-base sm:text-lg font-bold text-gray-900">
                                        Enquiry #SYN-204 · Support Automation Scope
                                    </div>
                                </div>
                                <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Record match scenario">
                                    <button
                                        type="button"
                                        aria-pressed={crmMatchMode === 'clear'}
                                        onClick={() => handleSelectCrmMode('clear')}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                                            crmMatchMode === 'clear'
                                                ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                                        }`}
                                    >
                                        Clear match path
                                    </button>
                                    <button
                                        type="button"
                                        aria-pressed={crmMatchMode === 'uncertain'}
                                        onClick={() => handleSelectCrmMode('uncertain')}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                                            crmMatchMode === 'uncertain'
                                                ? 'bg-amber-700 text-white border-amber-700'
                                                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                                        }`}
                                    >
                                        Uncertain / duplicate match
                                    </button>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2" role="tablist" aria-label="CRM qualification workflow steps">
                                {CRM_WORKFLOW_STEPS.map((item, idx) => (
                                    <button
                                        key={item.step}
                                        type="button"
                                        role="tab"
                                        aria-selected={crmStepIdx === idx}
                                        onClick={() => setCrmStepIdx(idx)}
                                        className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                            crmStepIdx === idx
                                                ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                : 'bg-[#FAFCFB] text-gray-700 border-gray-200 hover:border-[#2D6A4F]/50'
                                        }`}
                                    >
                                        {item.step}. {item.title}
                                    </button>
                                ))}
                            </div>

                            <div aria-live="polite" className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                                <div className="rounded-xl bg-[#FAFCFB] border border-gray-200 p-3.5">
                                    <div className="font-bold text-gray-500 uppercase text-[11px] mb-1">Active Stage</div>
                                    <div className="font-semibold text-gray-900">
                                        {CRM_WORKFLOW_STEPS[crmStepIdx].step}. {CRM_WORKFLOW_STEPS[crmStepIdx].title}
                                    </div>
                                    <p className="text-gray-600 mt-1">{CRM_WORKFLOW_STEPS[crmStepIdx].activity}</p>
                                </div>
                                <div className="rounded-xl bg-[#FAFCFB] border border-gray-200 p-3.5 space-y-1.5">
                                    <div>
                                        <span className="font-bold text-gray-500 uppercase text-[11px] block">Record-match status</span>
                                        <span className="font-medium text-gray-900">{crmRecordMatchStatus}</span>
                                    </div>
                                    <div>
                                        <span className="font-bold text-gray-500 uppercase text-[11px] block">Assigned team</span>
                                        <span className="font-medium text-gray-900">{crmAssignedTeam}</span>
                                    </div>
                                    <div>
                                        <span className="font-bold text-gray-500 uppercase text-[11px] block">Update status</span>
                                        <span className="font-medium text-[#2D6A4F]">{crmUpdateStatus}</span>
                                    </div>
                                </div>
                            </div>

                            {/* SVC-06 CRM Demo 3 Fixes — Clarify duplicate match, confirmation preview & cancel */}
                            <div
                                id="svc06-crm-agreement-panel"
                                className="rounded-xl border border-[#C8E6DA] bg-[#F4FAF7]/65 p-4 sm:p-5 space-y-4"
                            >
                                {crmMatchMode === 'uncertain' ? (
                                    <div className="space-y-2">
                                        <div className="text-xs font-bold uppercase tracking-wider text-amber-800">
                                            Clarification required · Duplicate match
                                        </div>
                                        <p className="text-xs sm:text-sm font-medium text-gray-900">
                                            Two matching agreements share this contact. Which agreement and date would you like to update before saving?
                                        </p>
                                    </div>
                                ) : (
                                    <div className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F]">
                                        Agreement schedule preview · Select record before confirming
                                    </div>
                                )}

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="group" aria-label="Choose matching agreement">
                                    {([
                                        { id: 'delhi' as const, label: DEFAULT_AGREEMENTS.delhi.label, currentDate: agreementDates.delhi },
                                        { id: 'gurugram' as const, label: DEFAULT_AGREEMENTS.gurugram.label, currentDate: agreementDates.gurugram },
                                    ]).map((rec) => {
                                        const isSelected = selectedAgreementId === rec.id;
                                        return (
                                            <button
                                                key={rec.id}
                                                type="button"
                                                aria-pressed={isSelected}
                                                onClick={() => {
                                                    setSelectedAgreementId(rec.id);
                                                    setAgreementPreviewState('idle');
                                                }}
                                                className={`text-left rounded-xl border p-3.5 transition-colors cursor-pointer ${
                                                    isSelected
                                                        ? 'border-[#2D6A4F] bg-white ring-2 ring-[#2D6A4F]/20'
                                                        : 'border-gray-200 bg-white/70 hover:border-[#2D6A4F]/50'
                                                }`}
                                            >
                                                <div className="text-xs sm:text-sm font-bold text-gray-900">{rec.label}</div>
                                                <div className="text-xs text-gray-600 mt-0.5">
                                                    Current date: <strong>{rec.currentDate}</strong>
                                                </div>
                                                {agreementPreviewState === 'previewing' && selectedAgreementId && (
                                                    <div className="text-[11px] font-semibold mt-1 text-[#2D6A4F]">
                                                        {isSelected ? `Preview new date → ${proposedAgreementDate}` : 'Unchanged — keeps original date'}
                                                    </div>
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>

                                <div className="flex flex-wrap items-end gap-3">
                                    <label className="block space-y-1 text-xs font-semibold text-gray-700 min-w-[210px]">
                                        <span>New agreement slot</span>
                                        <select
                                            value={proposedAgreementDate}
                                            onChange={(e) => {
                                                setProposedAgreementDate(e.target.value);
                                                if (agreementPreviewState === 'confirmed') setAgreementPreviewState('idle');
                                            }}
                                            className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-xs sm:text-sm text-gray-900"
                                        >
                                            <option value="12 Jan, 11:00 AM IST">12 Jan, 11:00 AM IST</option>
                                            <option value="14 Jan, 04:00 PM IST">14 Jan, 04:00 PM IST</option>
                                        </select>
                                    </label>

                                    <button
                                        type="button"
                                        disabled={!selectedAgreementId}
                                        onClick={handlePreviewAgreement}
                                        className="px-4 py-2 rounded-xl border border-[#2D6A4F] bg-white text-xs sm:text-sm font-semibold text-[#2D6A4F] hover:bg-[#E8F5EE] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                                    >
                                        Preview agreement update
                                    </button>
                                    <button
                                        type="button"
                                        disabled={agreementPreviewState !== 'previewing' || !selectedAgreementId}
                                        onClick={handleConfirmAgreement}
                                        className="px-4 py-2 rounded-xl bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                                    >
                                        Confirm update
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleCancelAgreement}
                                        className="px-4 py-2 rounded-xl border border-gray-300 bg-white text-xs sm:text-sm font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer"
                                    >
                                        Cancel
                                    </button>
                                </div>

                                <div
                                    aria-live="polite"
                                    data-testid="svc06-crm-agreement-status"
                                    className="rounded-xl bg-white border border-gray-200 px-4 py-3 text-xs sm:text-sm text-gray-800 space-y-1"
                                >
                                    {agreementPreviewState === 'previewing' && selectedAgreementId && (
                                        <div>
                                            <strong>Confirmation preview:</strong> Update{' '}
                                            <strong>
                                                {selectedAgreementId === 'delhi' ? DEFAULT_AGREEMENTS.delhi.label : DEFAULT_AGREEMENTS.gurugram.label}
                                            </strong>{' '}
                                            to <strong>{proposedAgreementDate}</strong> only.{' '}
                                            {selectedAgreementId === 'delhi' ? 'Gurugram HQ stays unchanged' : 'Delhi Operations stays unchanged'} (
                                            {selectedAgreementId === 'delhi' ? agreementDates.gurugram : agreementDates.delhi}).
                                        </div>
                                    )}
                                    {agreementPreviewState === 'confirmed' && selectedAgreementId && (
                                        <div className="text-[#166534] font-semibold">
                                            Updated {selectedAgreementId === 'delhi' ? 'Delhi Operations' : 'Gurugram HQ'} to{' '}
                                            {agreementDates[selectedAgreementId]} (simulated). Other record unchanged: Delhi {agreementDates.delhi} · Gurugram {agreementDates.gurugram}.
                                        </div>
                                    )}
                                    {agreementPreviewState === 'cancelled' && (
                                        <div className="font-semibold text-gray-800">
                                            Update cancelled — original dates preserved (Delhi: {agreementDates.delhi} · Gurugram: {agreementDates.gurugram}).
                                        </div>
                                    )}
                                    {agreementPreviewState === 'idle' && (
                                        <div>
                                            {selectedAgreementId
                                                ? `Selected: ${selectedAgreementId === 'delhi' ? DEFAULT_AGREEMENTS.delhi.label : DEFAULT_AGREEMENTS.gurugram.label}. Click Preview agreement update to review changes before confirming.`
                                                : 'Clarification needed: choose Delhi Operations or Gurugram HQ before previewing an update.'}
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setCrmStepIdx((prev) => Math.max(0, prev - 1))}
                                        disabled={crmStepIdx === 0}
                                        className="px-3.5 py-2 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-800 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50"
                                    >
                                        Previous
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setCrmStepIdx((prev) => Math.min(CRM_WORKFLOW_STEPS.length - 1, prev + 1))}
                                        disabled={crmStepIdx === CRM_WORKFLOW_STEPS.length - 1}
                                        className="px-3.5 py-2 rounded-lg bg-[#2D6A4F] text-white text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#1B4332]"
                                    >
                                        Next
                                    </button>
                                </div>
                                <button
                                    type="button"
                                    onClick={handleResetCrm}
                                    className="px-3.5 py-2 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50"
                                >
                                    Reset
                                </button>
                            </div>
                        </div>

                        <p className="text-xs sm:text-sm text-gray-600 italic">
                            Duplicate records, uncertain matches and exceptions can be routed for human review.
                        </p>

                        {/* SVC-06 Visual — CRM Handoff with Case Context */}
                        <ServiceVisualCard
                            src="/images/services/ai-agents-crm-handoff.png"
                            alt="A support agent routes a repeat charge query to billing with the order reference and case history."
                            caption="An AI agent prepares the case. A person decides the outcome."
                            exampleText="A customer reports two charges for order 4831. The AI agent sends the order number and chat history to billing. A person reviews the charge before deciding on a refund."
                        />
                    </div>
                </div>
            </section>

            {/* ═══════ SECTION 7 — INDUSTRIES WE SERVE ═══════ */}
            <section ref={industriesRef} className="py-16 lg:py-24 bg-brand-light-bg relative z-10 overflow-hidden border-t border-[#2D6A4F]/5">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    <div className="text-center mb-16">
                        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#2D6A4F] leading-[1.15] tracking-[-0.01em]">
                            Industries We Serve
                        </h2>
                        <p className="max-w-2xl mx-auto text-base md:text-lg text-gray-500 mt-4">
                            Deployed across industries where speed, accuracy, and scale of communication matter.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
                        {INDUSTRIES.map((ind) => (
                            <SpotlightCard
                                key={ind.title}
                                className={`ind-card group relative overflow-hidden rounded-[1.25rem] md:rounded-[1.5rem] border p-4 md:p-8 transition-all duration-300 ${ind.bgColor} ${ind.border} ${ind.hoverShadow} hover:-translate-y-1`}
                                spotlightColor={ind.spotlight}
                            >
                                <div className="relative z-10">
                                    <div className={`w-8 h-8 md:w-12 md:h-12 rounded-lg md:rounded-xl border flex items-center justify-center mb-2 md:mb-5 bg-white/40 ${ind.iconBorder} transition-transform duration-300 group-hover:scale-110 shadow-sm`}>
                                        <img src={ind.icon} alt={ind.title} className="w-3.5 h-3.5 md:w-5 md:h-5 object-contain" loading="lazy" width={512} height={512} />
                                    </div>
                                    <h3 className={`font-serif text-[13px] md:text-lg font-bold mb-1 md:mb-2 ${ind.headingColor}`}>{ind.title}</h3>
                                    <p className="text-gray-600 text-[10px] md:text-xs leading-snug md:leading-relaxed">{ind.description}</p>
                                </div>
                            </SpotlightCard>
                        ))}
                    </div>

                    {/* SVC-06 NCR 7 Demos #6 — What if a buyer pays before a WhatsApp reminder goes out? */}
                    <div
                        id="svc06-cart-reminders-demo"
                        className="mt-8 rounded-3xl border border-[#C8E6DA] bg-white p-6 sm:p-8 shadow-xs space-y-5"
                    >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="space-y-1.5 max-w-2xl">
                                <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                                    Illustrative example · Sample data only
                                </span>
                                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F]">
                                    What if a buyer pays before a WhatsApp reminder goes out?
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                    Recheck the order and messaging consent just before sending. Cancel the reminder if payment is complete or consent has been withdrawn. Pause if the order status is unclear.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={resetCartDemo}
                                className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                            >
                                Reset
                            </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <label className="block space-y-1 text-xs font-semibold text-gray-700">
                                <span>Order state</span>
                                <select
                                    value={cartOrderState}
                                    onChange={(e) => setCartOrderState(e.target.value as 'Unpaid' | 'Paid' | 'Unknown')}
                                    className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    <option value="Unpaid">Unpaid</option>
                                    <option value="Paid">Paid</option>
                                    <option value="Unknown">Unknown</option>
                                </select>
                            </label>
                            <label className="block space-y-1 text-xs font-semibold text-gray-700">
                                <span>Messaging consent</span>
                                <select
                                    value={cartConsentState}
                                    onChange={(e) => setCartConsentState(e.target.value as 'Active' | 'Withdrawn' | 'Unknown')}
                                    className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    <option value="Active">Active</option>
                                    <option value="Withdrawn">Withdrawn</option>
                                    <option value="Unknown">Unknown</option>
                                </select>
                            </label>
                        </div>

                        <output aria-live="polite" className="block rounded-xl bg-[#103F35] text-white p-4 space-y-1">
                            <strong className="block font-serif text-base sm:text-lg text-[#D8FD87]">
                                {cartHeadline}
                            </strong>
                            <span className="text-xs sm:text-sm text-emerald-50/90">
                                {cartOrderState} order · Consent {cartConsentState.toLowerCase()}. No WhatsApp message sent.
                            </span>
                        </output>

                        <div>
                            <Link
                                to="/contact?service=ai-agents"
                                state={{
                                    smartEnquiryService: 'ai-agents',
                                    smartEnquiryPrompt: 'What if a buyer pays before a WhatsApp reminder goes out?',
                                }}
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                            >
                                Review my WhatsApp workflow <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                        </div>
                    </div>

                    {/* Expandable Real Estate, Logistics & IT/SaaS Examples after all 6 industry cards */}
                    <div className="mt-8 space-y-5">
                        <div className="rounded-3xl border border-[#FECDD3] bg-white p-5 sm:p-6 space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <span className="font-serif text-base sm:text-lg font-bold text-gray-900">
                                    AI Agents for Real Estate Businesses in Gurgaon and Noida
                                </span>
                                <button
                                    type="button"
                                    aria-expanded={openRealEstateDemo}
                                    onClick={() => setOpenRealEstateDemo((prev) => !prev)}
                                    className="px-4 py-2 rounded-xl border border-[#2D6A4F]/30 bg-[#F4FAF7] text-xs font-bold text-[#2D6A4F] hover:bg-[#E8F5EE]"
                                >
                                    {openRealEstateDemo ? 'Hide' : 'Open'} Real Estate WhatsApp Demo
                                </button>
                            </div>
                            {openRealEstateDemo && (
                                <InteractiveChatTranscript
                                    title="AI Agents for Real Estate Businesses in Gurgaon and Noida"
                                    subtitle="Real estate teams often receive enquiries about property locations, budgets, configurations and site visits across multiple communication channels. An AI agent can help collect buyer preferences, identify missing information and prepare a structured enquiry for the sales team."
                                    badge="Illustrative WhatsApp Conversation — synthetic example"
                                    scenarios={REAL_ESTATE_SCENARIOS}
                                    defaultScenarioId="property"
                                    caveat="Property availability, pricing and appointments must be confirmed through authorised sources."
                                    ctaLabel="Discuss Real Estate Automation"
                                    extraNote={
                                        <p className="text-sm text-gray-700 leading-relaxed">
                                            Connect property enquiries, buyer preferences and site visit requests with a{' '}
                                            <Link
                                                to="/solutions/custom-software-ai-integration#real-estate-crm"
                                                className="font-semibold text-[#2D6A4F] underline underline-offset-4 hover:text-[#1B4332]"
                                            >
                                                custom real estate CRM dashboard
                                            </Link>
                                            .
                                        </p>
                                    }
                                />
                            )}
                        </div>
                        <div className="rounded-3xl border border-[#C8E6DA] bg-white p-5 sm:p-6 space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <span className="font-serif text-base sm:text-lg font-bold text-gray-900">
                                    AI Agents for Logistics and Delivery Support
                                </span>
                                <button
                                    type="button"
                                    aria-expanded={openLogisticsDemo}
                                    onClick={() => setOpenLogisticsDemo((prev) => !prev)}
                                    className="px-4 py-2 rounded-xl border border-[#2D6A4F]/30 bg-[#F4FAF7] text-xs font-bold text-[#2D6A4F] hover:bg-[#E8F5EE]"
                                >
                                    {openLogisticsDemo ? 'Hide' : 'Open'} Logistics Shipment Demo
                                </button>
                            </div>
                            {openLogisticsDemo && (
                                <InteractiveChatTranscript
                                    title="AI Agents for Logistics and Delivery Support"
                                    subtitle="AI agents can help logistics teams respond to shipment enquiries, identify delivery exceptions and prepare follow-up requests."
                                    badge="Illustrative Customer Conversation — synthetic example"
                                    scenarios={LOGISTICS_SCENARIOS}
                                    defaultScenarioId="delayed"
                                    caveat="Delivery commitments should only be communicated when confirmed by an authorised system or team member."
                                    ctaLabel="Discuss Logistics Automation"
                                />
                            )}
                        </div>

                        <div className="rounded-3xl border border-[#BAE6FD] bg-white p-5 sm:p-6 space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <span className="font-serif text-base sm:text-lg font-bold text-gray-900">
                                    Illustrative IT Support Conversation (IT &amp; SaaS)
                                </span>
                                <button
                                    type="button"
                                    aria-expanded={openItSaasDemo}
                                    onClick={() => setOpenItSaasDemo((prev) => !prev)}
                                    className="px-4 py-2 rounded-xl border border-[#2D6A4F]/30 bg-[#F4FAF7] text-xs font-bold text-[#2D6A4F] hover:bg-[#E8F5EE]"
                                >
                                    {openItSaasDemo ? 'Hide' : 'Open'} IT Helpdesk Demo
                                </button>
                            </div>
                            {openItSaasDemo && (
                                <InteractiveChatTranscript
                                    title="Illustrative IT Support Conversation"
                                    subtitle="See how an internal AI helpdesk agent routes access requests, software issue tickets and ticket status checks."
                                    badge="Illustrative demo — synthetic data"
                                    scenarios={IT_SAAS_SCENARIOS}
                                    defaultScenarioId="access"
                                    caveat="Sensitive actions, permission changes and account recovery must follow the organisation's approved security procedures."
                                    ctaLabel="Discuss IT Support Automation"
                                />
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════ SECTION 7.5 — AI AGENT DEVELOPMENT FOR GURGAON & DELHI NCR (SVC-06) ═══════ */}
            <section aria-label="AI Agent Development for Businesses in Gurgaon and Delhi NCR" className="py-16 bg-white relative z-10 border-t border-gray-100">
                <div className="container mx-auto px-4 md:px-6 max-w-5xl space-y-6">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-3">
                            Gurgaon &amp; Delhi NCR
                        </div>
                        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#2D6A4F] font-bold mb-4">
                            AI Agent Development for Businesses in Gurgaon and Delhi NCR
                        </h2>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                            Whether you manage an ecommerce store, a real estate sales team or a manufacturing business, the right AI agent depends on the workflow you want to improve. Frostrek AI helps businesses identify suitable tasks, confirm system access and define when human intervention is required.
                        </p>
                    </div>

                    <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-2xs">
                        <table className="w-full text-left border-collapse text-sm">
                            <thead className="bg-[#F4FAF7] text-[#2D6A4F]">
                                <tr>
                                    <th scope="col" className="px-5 py-3.5 font-serif font-bold border-b border-gray-200">Business</th>
                                    <th scope="col" className="px-5 py-3.5 font-serif font-bold border-b border-gray-200">Illustrative AI agent application</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 text-gray-700">
                                <tr><td className="px-5 py-3 font-semibold text-gray-900">Ecommerce</td><td className="px-5 py-3">Order enquiries and support ticket routing</td></tr>
                                <tr><td className="px-5 py-3 font-semibold text-gray-900">Real Estate</td><td className="px-5 py-3">Lead qualification and appointment scheduling</td></tr>
                                <tr><td className="px-5 py-3 font-semibold text-gray-900">Manufacturing</td><td className="px-5 py-3">Dealer enquiries and order status assistance</td></tr>
                                <tr><td className="px-5 py-3 font-semibold text-gray-900">Professional Services</td><td className="px-5 py-3">Enquiry handling and meeting coordination</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <p className="text-xs sm:text-sm text-gray-500 italic">
                        These are illustrative applications. Actual capabilities depend on approved integrations, data access and business rules.
                    </p>

                    {/* SVC-06 22 Dec 1A + 30 Dec Annual vs First Delivery Update — Can an AI Agent Handle WhatsApp Quotation Requests? */}
                    <div id="svc06-whatsapp-quotation" className="mt-10 rounded-3xl border border-[#C8E6DA] bg-[#F4FAF7]/60 p-6 sm:p-10 space-y-6">
                        <div className="space-y-3">
                            <span className="inline-flex px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                                Illustrative conversation · No messages, uploads or CRM updates
                            </span>
                            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2D6A4F]">
                                Can an AI Agent Handle WhatsApp Quotation Requests?
                            </h3>
                            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                An AI agent can ask whether a quantity is for the first delivery or the full year, then pass both figures to sales for review.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                            <div className="lg:col-span-7 rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 space-y-4 min-w-0">
                                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-100">
                                    <span className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F]">
                                        WhatsApp Quotation Transcript
                                    </span>
                                    <span aria-live="polite" className="text-xs font-semibold text-gray-600">
                                        Message {waStep} of {activeWaBubbles.length}
                                    </span>
                                </div>

                                <label className="block space-y-1 text-xs font-semibold text-gray-700">
                                    <span>What does the buyer mean by 500?</span>
                                    <select
                                        value={waScenarioIdx}
                                        onChange={(e) => {
                                            setWaScenarioIdx(Number(e.target.value));
                                            setWaStep((prev) => Math.max(4, prev));
                                        }}
                                        className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                    >
                                        {WHATSAPP_QUOTATION_SCENARIOS.map((sc, idx) => (
                                            <option key={sc.id} value={idx}>
                                                {sc.label}
                                            </option>
                                        ))}
                                    </select>
                                </label>

                                <div className="space-y-3" aria-live="polite">
                                    {activeWaBubbles.slice(0, waStep).map((bubble, idx) => {
                                        const isAgent = bubble.speaker === 'AI Agent';
                                        return (
                                            <div
                                                key={idx}
                                                className={`flex ${isAgent ? 'justify-end' : 'justify-start'}`}
                                            >
                                                <div
                                                    className={`max-w-[90%] rounded-2xl px-4 py-3 text-xs sm:text-sm ${
                                                        isAgent
                                                            ? 'bg-[#E8F5EE] border border-[#C8E6DA] text-[#1B4332]'
                                                            : 'bg-gray-100 border border-gray-200 text-gray-800'
                                                    }`}
                                                >
                                                    <div className="text-[11px] font-bold uppercase tracking-wider opacity-75 mb-1">
                                                        {bubble.speaker}
                                                    </div>
                                                    <p>{bubble.text}</p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-gray-100">
                                    <div className="flex gap-2">
                                        <button
                                            type="button"
                                            onClick={() => setWaStep((prev) => Math.max(1, prev - 1))}
                                            disabled={waStep === 1}
                                            className="px-3.5 py-2 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-800 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 cursor-pointer"
                                        >
                                            Previous
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setWaStep((prev) => Math.min(activeWaBubbles.length, prev + 1))}
                                            disabled={waStep === activeWaBubbles.length}
                                            className="px-3.5 py-2 rounded-lg bg-[#2D6A4F] text-white text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#1B4332] cursor-pointer"
                                        >
                                            Next
                                        </button>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setWaScenarioIdx(0);
                                            setWaStep(1);
                                            setWaTranscriptOpen(false);
                                        }}
                                        className="px-3.5 py-2 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer"
                                    >
                                        Restart
                                    </button>
                                </div>

                                <details
                                    open={waTranscriptOpen}
                                    onToggle={(e) => setWaTranscriptOpen(e.currentTarget.open)}
                                    className="rounded-xl border border-gray-200 bg-[#FAFCFB] p-3.5"
                                >
                                    <summary className="text-xs font-semibold text-[#2D6A4F] cursor-pointer">
                                        Full transcript · 3 exchanges
                                    </summary>
                                    <div className="mt-2.5 space-y-1.5 text-xs text-gray-700">
                                        {activeWaBubbles.map((b, i) => (
                                            <p key={i}><strong>{b.speaker}:</strong> {b.text}</p>
                                        ))}
                                    </div>
                                </details>
                            </div>

                            <aside
                                aria-live="polite"
                                className="lg:col-span-5 rounded-2xl bg-[#103F35] text-white p-5 sm:p-6 space-y-4 min-w-0 flex flex-col justify-between shadow-sm"
                            >
                                <div className="space-y-3">
                                    <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-200/90">
                                        SALES REVIEW · SAMPLE ONLY
                                    </div>
                                    <div className="font-serif text-lg sm:text-xl font-bold text-[#D8FD87]">
                                        Steel brackets · Faridabad
                                    </div>
                                    <dl className="divide-y divide-white/15 text-xs sm:text-sm">
                                        <div className="py-2 flex justify-between gap-2">
                                            <dt className="text-emerald-100/85">First delivery</dt>
                                            <dd className="font-semibold text-white">{activeWaScenario.firstDelivery}</dd>
                                        </div>
                                        <div className="py-2 flex justify-between gap-2">
                                            <dt className="text-emerald-100/85">Estimated annual demand</dt>
                                            <dd className="font-semibold text-white">{activeWaScenario.annualDemand}</dd>
                                        </div>
                                        <div className="py-2 flex justify-between gap-2">
                                            <dt className="text-emerald-100/85">Specification</dt>
                                            <dd className="font-semibold text-white">50 mm · Stainless steel 304</dd>
                                        </div>
                                        <div className="py-2 flex justify-between gap-2">
                                            <dt className="text-emerald-100/85">Price</dt>
                                            <dd className="font-semibold text-white">Awaiting sales review</dd>
                                        </div>
                                    </dl>
                                </div>
                                <p className="text-xs sm:text-sm text-emerald-50/90 leading-relaxed border-t border-white/15 pt-3">
                                    {activeWaScenario.nextStep}
                                </p>
                            </aside>
                        </div>

                        <p className="text-xs sm:text-sm text-gray-600 italic">
                            Final pricing, stock availability, delivery commitments and discounts remain subject to authorised business rules and approvals.
                        </p>

                        {/* GEO-02 Buyer example 6A — After WhatsApp demo hands an enquiry to CRM */}
                        <div className="rounded-xl border border-[#C8E6DA] bg-white p-4 sm:p-5 space-y-1.5">
                            <h4 className="font-serif text-base sm:text-lg font-bold text-[#2D6A4F]">
                                What if the same buyer messages twice?
                            </h4>
                            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                                Example: a buyer asks for a quote on Monday and sends the quantity on Tuesday. Match the open enquiry before creating a new lead. If two accounts share a number, ask a person to confirm the match.
                            </p>
                        </div>

                        {/* SVC-06 D24 GEO-02 — WhatsApp opt-out CRM suppression */}
                        <div className="rounded-2xl border border-[#C8E6DA] bg-white p-5 space-y-4">
                            <div className="flex flex-wrap items-start justify-between gap-2">
                                <div className="space-y-1 max-w-3xl">
                                    <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                                        Illustrative example · A marketing reminder is queued
                                    </span>
                                    <h4 className="font-serif text-base sm:text-lg font-bold text-[#2D6A4F]">
                                        If a buyer opts out on WhatsApp, how do we stop the next scheduled follow-up in the CRM?
                                    </h4>
                                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                        A Gurgaon buyer opts out after a follow-up enters the queue. Check the latest preference before sending, cancel the queued marketing message and record the reason.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setWaOptOutChoice(null)}
                                    className="px-3 py-1 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    Reset
                                </button>
                            </div>

                            <div className="flex flex-wrap gap-2" role="group" aria-label="WhatsApp consent status">
                                {([
                                    { id: 'optout', label: 'Buyer opts out' },
                                    { id: 'unknown', label: 'Consent status unknown' },
                                ] as const).map((opt) => (
                                    <button
                                        key={opt.id}
                                        type="button"
                                        aria-pressed={waOptOutChoice === opt.id}
                                        onClick={() => setWaOptOutChoice(opt.id)}
                                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                            waOptOutChoice === opt.id
                                                ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                : 'bg-[#FAFCFB] text-gray-800 border-gray-200 hover:border-[#2D6A4F]/50'
                                        }`}
                                    >
                                        {opt.label}
                                    </button>
                                ))}
                            </div>

                            {waOptOutChoice && (
                                <div aria-live="polite" className="rounded-xl border-l-4 border-[#2D6A4F] bg-[#F4FAF7] px-4 py-3 text-xs sm:text-sm font-medium text-[#1B4332]">
                                    {WA_OPTOUT_RESULTS[waOptOutChoice]}
                                </div>
                            )}

                            <div>
                                <Link
                                    to="/contact?service=ai-agents"
                                    state={{ smartEnquiryService: 'ai-agents' }}
                                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#2D6A4F] underline underline-offset-4 hover:text-[#1B4332]"
                                >
                                    Discuss CRM follow-ups <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        </div>

                        <div>
                            <Link
                                to="/contact?service=ai-agents"
                                state={{ smartEnquiryService: 'ai-agents' }}
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2D6A4F] text-white text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-sm"
                            >
                                Discuss WhatsApp Automation <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>

                        {/* SVC-06 NCR 5 Demo #5 — Who gets the next WhatsApp enquiry in Gurugram? */}
                        <div
                            id="svc06-lead-routing-demo"
                            className="rounded-2xl border border-[#C8E6DA] bg-white p-5 sm:p-7 space-y-5 shadow-2xs"
                        >
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div className="space-y-1">
                                    <div className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F]">
                                        Illustrative example · WhatsApp lead routing
                                    </div>
                                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F]">
                                        Who gets the next WhatsApp enquiry in Gurugram?
                                    </h3>
                                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                        Simulate round-robin assignment for new buyers, priority routing for returning buyers and manager fallback when reps go offline.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={handleResetRoutingDemo}
                                    className="px-4 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer"
                                >
                                    Reset
                                </button>
                            </div>

                            <div className="space-y-2">
                                <div className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                                    Sales rep availability
                                </div>
                                <div className="flex flex-wrap gap-3">
                                    {ROUTING_REPS.map((rep) => (
                                        <label
                                            key={rep}
                                            className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-semibold cursor-pointer transition-colors ${
                                                repAvailability[rep]
                                                    ? 'border-[#2D6A4F] bg-[#F4FAF7] text-[#1B4332]'
                                                    : 'border-gray-200 bg-gray-50 text-gray-500'
                                            }`}
                                        >
                                            <input
                                                type="checkbox"
                                                checked={repAvailability[rep]}
                                                onChange={(e) =>
                                                    setRepAvailability((prev) => ({ ...prev, [rep]: e.target.checked }))
                                                }
                                                className="rounded border-gray-300 text-[#2D6A4F] focus:ring-[#2D6A4F]"
                                            />
                                            <span>{rep}: {repAvailability[rep] ? 'On' : 'Off'}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-2.5">
                                <button
                                    type="button"
                                    onClick={handleSimulateNewEnquiry}
                                    className="px-4 py-2.5 rounded-xl bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] cursor-pointer transition-colors"
                                >
                                    New enquiry
                                </button>
                                <button
                                    type="button"
                                    onClick={handleSimulateReturningBuyer}
                                    className="px-4 py-2.5 rounded-xl border border-[#2D6A4F] bg-white text-[#2D6A4F] text-xs sm:text-sm font-semibold hover:bg-[#F4FAF7] cursor-pointer transition-colors"
                                >
                                    Returning buyer
                                </button>
                                <span
                                    data-testid="svc06-routing-samples"
                                    className="ml-auto text-xs font-semibold text-gray-600"
                                >
                                    Simulated enquiries: {routingSamplesCount}
                                </span>
                            </div>

                            <div
                                aria-live="polite"
                                data-testid="svc06-routing-outcome"
                                className="rounded-xl border-l-4 border-[#2D6A4F] bg-[#F4FAF7] px-4 py-3 text-sm font-semibold text-[#1B4332]"
                            >
                                {routingResult}
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <p className="text-xs text-gray-500">
                                    Illustrative routing logic. Ownership rules, SLA timers and CRM sync match your team setup.
                                </p>
                                <Link
                                    to="/contact?service=ai-agents"
                                    state={{
                                        smartEnquiryService: 'ai-agents',
                                        smartEnquiryPrompt: 'Who gets the next WhatsApp enquiry in Gurugram?',
                                    }}
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors"
                                >
                                    Discuss my lead routing <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════ SECTION 8 — HOW WE BUILD IT ═══════ */}
            <section className="py-16 lg:py-24 bg-white relative z-10 overflow-hidden">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    <div className="text-center mb-20">
                        <SplitTextReveal
                            as="h2"
                            className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#2D6A4F] leading-[1.15] tracking-[-0.01em]"
                            type="chars" stagger={0.02} once={false}
                        >
                            How We Build It
                        </SplitTextReveal>
                        <div className="mt-4">
                            <SplitTextReveal
                                as="p"
                                className="max-w-2xl mx-auto text-lg text-gray-500"
                                type="words" stagger={0.02} once={false} delay={0.3}
                            >
                                From brief to deployed agent — a structured process that gets it right the first time.
                            </SplitTextReveal>
                        </div>
                    </div>

                    <div ref={processRef} className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 relative">
                        <div className="hidden md:block absolute top-12 left-[12.5%] right-[12.5%] h-[1px] -z-10 border-t border-dashed border-[#2D6A4F]/30" />

                        {HOW_WE_BUILD.map((step) => (
                            <div key={step.step} className="process-step flex flex-col items-center text-center relative group">
                                <div className={`w-16 h-16 md:w-24 md:h-24 rounded-full ${step.iconBg} border ${step.iconBorder} flex items-center justify-center mb-4 md:mb-6 shadow-sm transition-transform duration-500 group-hover:-translate-y-2 group-hover:shadow-md relative z-10`}>
                                    <img src={step.icon} alt={step.title} className="w-8 h-8 md:w-10 md:h-10 object-contain opacity-80" loading="lazy" width={512} height={512} />
                                </div>
                                <h3 className={`font-serif text-[15px] sm:text-lg md:text-xl font-bold mb-2 md:mb-3 ${step.headingColor}`}>{step.title}</h3>
                                <p className="text-[13px] sm:text-sm leading-relaxed text-gray-500 px-1 sm:px-2 mb-4 md:mb-6 min-h-[5rem] md:min-h-[80px]">{step.description}</p>
                                {step.title === 'Build, Integrate & Test' && (
                                    <p className="text-xs text-gray-600 px-2 mb-4 leading-relaxed">
                                        Before deployment, assess response accuracy, tool usage and escalation behaviour through{' '}
                                        <Link
                                            to="/solutions/llm-evaluation-rlhf"
                                            className="font-semibold text-[#2D6A4F] underline underline-offset-4 hover:text-[#1B4332]"
                                        >
                                            AI agent evaluation and human review
                                        </Link>
                                        .
                                    </p>
                                )}

                                <div className="mt-auto flex flex-col items-center gap-3 w-full">
                                    <div className="w-7 h-7 md:w-8 md:h-8 rounded-full border border-[#2D6A4F]/30 flex items-center justify-center text-[#2D6A4F] text-xs md:text-sm font-bold bg-[#2D6A4F]/5 shadow-sm">
                                        {step.step}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════ SECTION 8.5 — WHAT HAPPENS AFTER YOUR AI AGENT GOES LIVE? (SVC-06 1A) ═══════ */}
            <section
                aria-label="What Happens After Your AI Agent Goes Live?"
                className="py-16 lg:py-20 bg-white relative z-10 border-t border-gray-100"
            >
                <div className="container mx-auto px-4 md:px-6 max-w-5xl">
                    <div className="rounded-3xl border border-[#C8E6DA] bg-white p-7 sm:p-10 shadow-xs space-y-6">
                        <div className="space-y-2">
                            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#2D6A4F]">
                                What Happens After Your AI Agent Goes Live?
                            </h2>
                            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                An AI agent needs ongoing evaluation as customer questions, business policies and connected systems change. Post-launch support can be scoped around the following activities.
                            </p>
                        </div>

                        <ul className="space-y-3 text-sm sm:text-base text-gray-700 leading-relaxed">
                            <li className="rounded-xl border border-gray-100 bg-[#FAFCFB] p-4">
                                <strong className="text-[#1B4332]">Conversation Quality Review</strong> — Review selected interactions for accuracy, relevance and appropriate escalation.
                            </li>
                            <li className="rounded-xl border border-gray-100 bg-[#FAFCFB] p-4">
                                <strong className="text-[#1B4332]">Knowledge Base Updates</strong> — Keep product information, business policies and approved responses up to date.
                            </li>
                            <li className="rounded-xl border border-gray-100 bg-[#FAFCFB] p-4">
                                <strong className="text-[#1B4332]">Integration Monitoring</strong> — Identify failed CRM updates, disconnected systems and workflow exceptions.
                            </li>
                            <li className="rounded-xl border border-gray-100 bg-[#FAFCFB] p-4">
                                <strong className="text-[#1B4332]">Performance Evaluation</strong> — Track response quality, task completion and human handoffs against agreed criteria.
                            </li>
                            <li className="rounded-xl border border-gray-100 bg-[#FAFCFB] p-4">
                                <strong className="text-[#1B4332]">Controlled Improvements</strong> — Test proposed changes before introducing them into production.
                            </li>
                        </ul>

                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                            Monitoring frequency, support responsibilities and response times are agreed separately for each engagement.
                        </p>

                        <div>
                            <Link
                                to="/contact?service=ai-agents"
                                state={{ smartEnquiryService: 'ai-agents' }}
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2D6A4F] text-white text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-sm"
                            >
                                Discuss AI Agent Support <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════ SECTION 9 — TECH STACK ═══════ */}
            <section className="py-16 lg:py-24 bg-brand-light-bg relative z-10 overflow-hidden border-t border-[#2D6A4F]/5">
                <div className="container mx-auto px-4 md:px-6 max-w-4xl">
                    <div className="text-center mb-16">
                        <SplitTextReveal
                            as="h2"
                            className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#2D6A4F] leading-[1.15] tracking-[-0.01em]"
                            type="chars" stagger={0.02} once={false}
                        >
                            Tech Stack
                        </SplitTextReveal>
                        <div className="mt-4">
                            <SplitTextReveal
                                as="p"
                                className="max-w-2xl mx-auto text-lg text-gray-500"
                                type="words" stagger={0.02} once={false} delay={0.3}
                            >
                                Best-in-class tools across every layer of the agent stack.
                            </SplitTextReveal>
                        </div>
                    </div>
                </div>

                <div ref={techRef} className="relative w-full overflow-hidden py-8 group">
                    <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-brand-light-bg to-transparent z-10 pointer-events-none" />
                    <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-brand-light-bg to-transparent z-10 pointer-events-none" />

                    <div className="flex animate-[marquee_40s_linear_infinite] w-max group-hover:[animation-play-state:paused]">
                        {[...TECH_STACK_MARQUEE, ...TECH_STACK_MARQUEE].map((tech, i) => (
                            <div key={i} className="flex flex-col items-center justify-center w-24 md:w-48 gap-3 md:gap-6 mx-3 md:mx-8">
                                <div className="h-10 md:h-16 w-full flex items-center justify-center px-2 md:px-4">
                                    <img src={tech.image}
                                        alt={tech.name}
                                        className="max-h-full max-w-full object-contain transition-all duration-300 drop-shadow-sm hover:scale-105"
                                        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} loading="lazy" width={512} height={512} />
                                </div>
                                <div className="flex flex-col items-center text-center">
                                    <span className="text-[9px] md:text-[11px] font-bold uppercase tracking-widest text-black/60 mb-1">{tech.category}</span>
                                    <span className="text-[10px] md:text-xs font-medium text-gray-700">{tech.name}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════ SECTION 9.5 — FREQUENTLY ASKED QUESTIONS (SVC-06) ═══════ */}
            <section aria-label="Frequently Asked Questions" className="py-16 lg:py-20 bg-white relative z-10 border-t border-gray-100">
                <div className="container mx-auto px-4 md:px-6 max-w-4xl">
                    <div className="text-center mb-10">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-3">
                            <HelpCircle className="w-3.5 h-3.5" />
                            Got Questions?
                        </div>
                        <h2 className="font-serif text-3xl md:text-4xl text-[#2D6A4F] font-bold">
                            Frequently Asked Questions
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {LOCAL_FAQS.map((faq, idx) => {
                            const isOpen = openFaq === idx;
                            return (
                                <div key={faq.q} className="rounded-2xl border border-[#C8E6DA] bg-white shadow-2xs overflow-hidden">
                                    <button
                                        type="button"
                                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                                        aria-expanded={isOpen}
                                        className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left focus:outline-none"
                                    >
                                        <span className="font-serif text-base sm:text-lg font-bold text-gray-900">
                                            {faq.q}
                                        </span>
                                        <span className="w-8 h-8 rounded-full border border-[#C8E6DA] bg-[#F4FAF7] text-[#2D6A4F] flex items-center justify-center flex-shrink-0">
                                            {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                                        </span>
                                    </button>
                                    {isOpen && (
                                        <div className="px-6 pb-6 text-sm sm:text-base text-gray-600 leading-relaxed">
                                            {faq.a}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ═══════ SECTION 10 — CLOSING CTA ═══════ */}
            <section className="py-16 lg:py-24 relative overflow-hidden bg-white font-sans">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-brand-badge-bg/80 rounded-full blur-[120px]" />
                    <div className="absolute bottom-0 right-0 w-[400px] h-[300px] bg-[#E8F5EE]/60 rounded-full blur-[100px]" />
                </div>
                <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-[1400px]">
                    <div className="max-w-4xl mx-auto bg-white p-8 sm:p-10 md:p-16 rounded-[2rem] md:rounded-[3rem] border border-[#E6EFE6] shadow-[0_20px_60px_rgba(45,106,79,0.04)]">
                        <div className="flex flex-col items-center">
                            <SplitTextReveal
                                as="h2"
                                className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#2D6A4F] leading-[1.15] tracking-[-0.01em]"
                                type="chars" stagger={0.02} once={false}
                            >
                                Ready to Deploy Your
                            </SplitTextReveal>
                            <SplitTextReveal
                                as="h2"
                                className="font-serif text-3xl md:text-4xl lg:text-5xl mb-6 text-[#2D6A4F] leading-[1.15] tracking-[-0.01em]"
                                type="chars" stagger={0.02} once={false} delay={0.2}
                            >
                                First AI Agent?
                            </SplitTextReveal>

                            <SplitTextReveal
                                as="p"
                                className="text-base md:text-lg text-gray-500 mb-10 max-w-2xl"
                                type="words" stagger={0.015} once={false} delay={0.4}
                            >
                                Tell us your use case — sales, support, operations, or something entirely custom. We'll design and build the agent that works for your business.
                            </SplitTextReveal>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.8, duration: 0.6 }}
                            >
                                <Link
                                    to="/contact?service=ai-agents"
                                    state={{ smartEnquiryService: 'ai-agents' }}
                                    className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#2D6A4F] text-white rounded-full font-medium text-lg transition-all hover:bg-[#1B4332] shadow-[0_10px_30px_rgba(45,106,79,0.2)] hover:shadow-[0_10px_40px_rgba(45,106,79,0.3)] hover:-translate-y-0.5"
                                >
                                    Build Your Agent
                                    <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                                </Link>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}