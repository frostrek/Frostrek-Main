import { useEffect, useRef, useState, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { scrollToFragment } from '../utils/scrollToFragment';
import { motion } from 'framer-motion';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
    ArrowRight,
    Compass,
    CheckCircle2,
    Search,
    Plus,
    Minus,
    HelpCircle,
    Layers,
    Cpu,
    Shield,
    Workflow,
    BarChart3,
    FileCheck,
    Database,
    Bot,
    ExternalLink,
    LineChart
} from 'lucide-react';
import CuteBackground from '../components/ui/CuteBackground';
import SpotlightCard from '../components/ui/SpotlightCard';
import SplitTextReveal from '../components/ui/SplitTextReveal';
import SEO from '../components/seo/SEO';
import ServiceVisualCard from '../components/solutions/ServiceVisualCard';
import { PilotReviewDemo } from '../components/solutions/Stage3BatchOneDemos';
import { ShadowAiAssessmentDemo, PilotAccessAssessmentDemo } from '../components/solutions/Stage5ResearchDemos';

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
            '@id': 'https://www.frostrek.com/solutions/ai-consulting#service',
            name: 'AI Consulting & Implementation Roadmap for Businesses',
            serviceType: [
                'AI Strategy & Feasibility Assessment',
                'Business Workflow Discovery',
                'AI Architecture & Implementation Roadmap',
                'CRM & ERP AI Integration Advisory',
                'Pilot Planning & Technical Delivery'
            ],
            provider: {
                '@type': 'Organization',
                '@id': 'https://www.frostrek.com/#organization',
                name: 'Frostrek AI',
            },
            areaServed: [
                'IN',
                'US',
                'GB',
                'Global',
                { '@type': 'City', name: 'Gurugram', alternateName: 'Gurgaon' },
                { '@type': 'Place', name: 'Delhi NCR' },
            ],
            description: 'Move from AI readiness checks and workflow discovery to a practical pilot decision, architecture roadmap, and custom delivery with Frostrek AI.',
            url: 'https://www.frostrek.com/solutions/ai-consulting'
        }
    ]
});

/* ────────────────────────────────── DATA ────────────────────────────────── */

const CORE_QUESTIONS = [
    {
        title: 'Repetitive & Expensive Tasks',
        desc: 'Which tasks are repetitive, slow, expensive to review, or prone to avoidable errors?',
        icon: Workflow,
        color: 'text-[#0284C7]',
        bg: 'bg-[#F0F9FF]',
        border: 'border-[#BAE6FD]'
    },
    {
        title: 'Human Judgement vs Automation',
        desc: 'Which decisions require human judgement, and which steps can be reliably supported by automation?',
        icon: Shield,
        color: 'text-[#166534]',
        bg: 'bg-[#F0FDF4]',
        border: 'border-[#BBF7D0]'
    },
    {
        title: 'Information Storage & Access',
        desc: 'Where is the required information stored—in documents, CRM records, spreadsheets or internal tools?',
        icon: Database,
        color: 'text-[#C2410C]',
        bg: 'bg-[#FFF7ED]',
        border: 'border-[#FFEDD5]'
    },
    {
        title: 'Governance & Quality Checks',
        desc: 'What permissions, privacy rules, exception-handling steps and quality checks apply?',
        icon: FileCheck,
        color: 'text-[#6D28D9]',
        bg: 'bg-[#F5F3FF]',
        border: 'border-[#DDD6FE]'
    },
    {
        title: 'Pilot Measurement Framework',
        desc: 'How will the business measure whether a pilot is useful enough to expand?',
        icon: BarChart3,
        color: 'text-[#B45309]',
        bg: 'bg-[#FFFBEB]',
        border: 'border-[#FEF3C7]'
    }
];

const READINESS_TO_PILOT_STEPS = [
    {
        step: 'Readiness Check',
        title: 'Verify Data, Access & Guardrails',
        desc: 'Confirm whether source documents, APIs, permissions, and human review points are actually ready before spending engineering cycles.'
    },
    {
        step: 'Pilot Scope',
        title: 'Define a Bounded Trial & Metrics',
        desc: 'Pick one high-friction workflow with clear inputs, fallback rules, and measurable success criteria before broader rollout.'
    },
    {
        step: 'Pilot Decision',
        title: 'Decide to Scale, Refine, or Stop',
        desc: 'Evaluate real pilot outcomes against agreed criteria so leadership makes an evidence-backed decision rather than guessing.'
    }
];

const CONSULTING_PROCESS = [
    {
        step: '01',
        title: 'Business workflow discovery',
        desc: 'We review selected operational workflows with the people who run them. The aim is to understand the current process, recurring friction, systems involved, handoffs, volumes where available, and who owns the final decision. This establishes a concrete problem statement rather than a list of fashionable AI tools.',
        tag: 'Phase 1 • Problem Definition'
    },
    {
        step: '02',
        title: 'AI opportunity and feasibility assessment',
        desc: 'Potential use cases are assessed against likely business value, implementation complexity, data availability, integration constraints, risk and operational ownership. Some opportunities may be better addressed with conventional automation, search, or simpler software changes. The priority is a feasible, bounded starting point.',
        tag: 'Phase 2 • Value & Feasibility'
    },
    {
        step: '03',
        title: 'Data, integration and security readiness',
        desc: 'We examine what information a proposed solution would need and whether approved access is available. This may include document quality, API availability, identity and permission boundaries, human approval steps, logging, retention rules, and third-party dependencies. Sensitive use cases require additional privacy and security review before implementation.',
        tag: 'Phase 3 • Technical Readiness'
    },
    {
        step: '04',
        title: 'Solution architecture and implementation roadmap',
        desc: 'After the use case is defined, we can evaluate options such as workflow automation, knowledge assistants, retrieval-augmented generation (RAG), custom AI agents, or integration with existing business applications. A roadmap describes the proposed solution, assumptions, dependencies, staged milestones, responsibilities, testing gates and decisions that must be made before scale-up.',
        tag: 'Phase 4 • Staged Milestones'
    },
    {
        step: '05',
        title: 'Pilot planning and technical delivery',
        desc: 'Frostrek AI can take a selected use case from consulting and roadmap into custom solution development, controlled pilot deployment, testing and post-launch support. Requirements, CRM or ERP interfaces where relevant, acceptance criteria, fallback paths and human oversight are defined in the project scope. Pilot results inform the decision to improve, scale or stop.',
        tag: 'Phase 5 • Controlled Rollout'
    }
];

const ROADMAP_DELIVERABLES = [
    {
        title: 'Workflow & Friction Map',
        desc: 'A map of the selected business workflow and its current bottlenecks.'
    },
    {
        title: 'Prioritized Use-Case Matrix',
        desc: 'A prioritized set of AI/automation use cases with assumptions and feasibility considerations.'
    },
    {
        title: 'Data & Systems Checklist',
        desc: 'A data and integration readiness checklist for the systems involved.'
    },
    {
        title: 'Architecture & Oversight Model',
        desc: 'Architecture options, required controls and a human-oversight model.'
    },
    {
        title: 'Phased Implementation Plan',
        desc: 'A phased implementation plan with dependencies, decision owners and acceptance criteria.'
    },
    {
        title: 'Pilot Measurement Framework',
        desc: 'A measurement framework for pilot quality, effort, turnaround time or other agreed operational outcomes.'
    }
];

const SCENARIOS = [
    {
        title: 'Customer Enquiry & Service Workflows',
        desc: 'Connect approved knowledge, incoming questions and human escalation paths so that teams can respond consistently and retain context. Where appropriate, compare a custom system with an existing product workflow before building from scratch.',
        icon: '/icons/phone-call.png',
        bg: 'bg-[#F0F9FF]',
        border: 'border-[#BAE6FD]',
        titleColor: 'text-[#0284C7]'
    },
    {
        title: 'Internal Knowledge & Document Workflows',
        desc: 'Evaluate a searchable assistant that answers approved internal questions from policies, product documents or operating procedures, with source references and access permissions.',
        icon: '/icons/data-analytics.png',
        bg: 'bg-[#F5F3FF]',
        border: 'border-[#DDD6FE]',
        titleColor: 'text-[#6D28D9]'
    },
    {
        title: 'CRM & ERP Integration with Business Workflows',
        desc: 'Assess opportunities to connect AI with existing CRM or ERP systems, such as enquiry triage, customer follow-ups, record updates or operational data workflows. Specific integration scope depends on the platform, available APIs, customer permissions, data quality and appropriate testing. No universal compatibility is implied.',
        icon: '/icons/gaps.png',
        bg: 'bg-[#F0FDF4]',
        border: 'border-[#BBF7D0]',
        titleColor: 'text-[#166534]'
    },
    {
        title: 'AI Evaluation & Quality Operations',
        desc: 'For AI product teams, define evaluation rubrics, human review checkpoints, coding or STEM subject-matter requirements, and measurable QA processes before a larger managed workstream.',
        icon: '/icons/shield.png',
        bg: 'bg-[#FFF1F2]',
        border: 'border-[#FECDD3]',
        titleColor: 'text-[#E11D48]'
    }
];

interface ConsultingFaqItem {
    q: string;
    a: string;
    bullets?: string[];
    outro?: string;
    tableRows?: { engagement: string; scope: string }[];
}

const BUY_VS_BUILD_ROWS = [
    {
        buy: 'Standard business requirements',
        build: 'Business-specific workflows',
    },
    {
        buy: 'Available features meet most needs',
        build: 'Specialised functionality is required',
    },
    {
        buy: 'Existing integrations are sufficient',
        build: 'Custom CRM or ERP integrations are needed',
    },
    {
        buy: 'Subscription-based pricing',
        build: 'Development and ongoing operating costs',
    },
];

const FAQS: ConsultingFaqItem[] = [
    {
        q: 'What is included in AI consulting?',
        a: 'AI consulting can include workflow discovery, opportunity assessment, data and system readiness, risk review, architecture options and a prioritized implementation roadmap. The exact deliverables are set in the project scope.'
    },
    {
        q: 'Do we need a clear AI use case before contacting Frostrek?',
        a: 'No. A discovery discussion can begin with a business process or recurring operational problem. The first objective is to determine whether AI, conventional automation or a software change is appropriate.'
    },
    {
        q: 'What Should You Prepare for an AI Consulting Session?',
        a: 'You can start with one business problem that takes too much time, creates repeated manual work or affects customer experience. Useful information includes: A brief description of your current workflow; The software and business systems you already use; Approximate monthly task or enquiry volumes; Common errors, delays or repetitive activities; The business outcome you want to achieve. You can begin with anonymised examples or a process description. Confidential customer data is not required for an initial discussion.',
        bullets: [
            'A brief description of your current workflow',
            'The software and business systems you already use',
            'Approximate monthly task or enquiry volumes',
            'Common errors, delays or repetitive activities',
            'The business outcome you want to achieve',
        ],
        outro: 'You can begin with anonymised examples or a process description. Confidential customer data is not required for an initial discussion.',
    },
    {
        q: 'How do you select the first use case?',
        a: 'We look for a bounded workflow with an accountable owner, usable information, measurable pain points and a practical way to test performance and exceptions.'
    },
    {
        q: 'Can Frostrek integrate AI with our existing CRM or ERP?',
        a: 'Yes. Frostrek offers CRM and ERP integration as services, subject to platform capabilities, authorized API access, data permissions, security requirements, integration feasibility and an agreed project scope.'
    },
    {
        q: 'Does every business need a custom LLM or AI agent?',
        a: 'No. Depending on the workflow, retrieval-based search, business rules, standard integrations or existing software may be simpler and more reliable.'
    },
    {
        q: 'Can you deliver the implementation as well as the roadmap?',
        a: 'Yes. Frostrek provides end-to-end AI consulting, solution development, deployment, testing and support. Deliverables, timelines and integrations are defined for each engagement. Clients may also use a standalone roadmap with their internal engineering team.'
    },
    {
        q: 'What is the expected project timeline?',
        a: 'Timelines depend on how many workflows and systems are included, data availability, decision-maker access and technical complexity. A schedule should be agreed after discovery rather than promised universally.'
    },
    {
        q: 'How much does AI consulting cost?',
        a: 'AI consulting costs depend on the number of business processes, systems, stakeholders and technical requirements involved. AI Readiness Assessment: Review workflows, data availability and implementation barriers. AI Strategy & Roadmap: Prioritise opportunities and define implementation phases. AI Pilot Planning: Define a use case, technical requirements and success criteria. Implementation Support: Provide technical guidance, testing and rollout planning. Consulting fees, software development, third-party subscriptions and ongoing infrastructure costs should be identified separately in the proposal.',
        tableRows: [
            { engagement: 'AI Readiness Assessment', scope: 'Review workflows, data availability and implementation barriers.' },
            { engagement: 'AI Strategy & Roadmap', scope: 'Prioritise opportunities and define implementation phases.' },
            { engagement: 'AI Pilot Planning', scope: 'Define a use case, technical requirements and success criteria.' },
            { engagement: 'Implementation Support', scope: 'Provide technical guidance, testing and rollout planning.' },
        ],
        outro: 'Consulting fees, software development, third-party subscriptions and ongoing infrastructure costs should be identified separately in the proposal.',
    },
    {
        q: 'How do you address AI risks and human oversight?',
        a: 'We identify decision boundaries, access controls, approval needs, exception paths and evaluation criteria during scoping. High-impact decisions should not be automated without suitable review and controls.'
    },
    {
        q: 'Do you provide AI consulting services in Gurgaon?',
        a: 'Yes. Frostrek AI is based in Sector 62, Gurugram (Gurgaon). We help businesses assess AI readiness, identify suitable automation opportunities and plan implementation. Depending on the agreed scope, we can also support pilot development and integration with existing business systems.'
    }
];

const FAQ_THEMES = [
    {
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

const STAGE_THEMES = [
    {
        border: 'border-[#BAE6FD]',
        hoverBorder: 'hover:border-[#0EA5E9]/60',
        shadow: 'hover:shadow-[0_12px_35px_rgba(14,165,233,0.12)]',
        badgeBg: 'bg-[#F0F9FF]',
        badgeText: 'text-[#0284C7]',
        badgeBorder: 'border-[#BAE6FD]/80',
        tagBg: 'bg-[#E0F2FE]',
        tagText: 'text-[#0284C7]',
        tagBorder: 'border-[#BAE6FD]/60',
        titleHover: 'group-hover:text-[#0284C7]',
        spotlight: 'rgba(14, 165, 233, 0.05)',
    },
    {
        border: 'border-[#BBF7D0]',
        hoverBorder: 'hover:border-[#047857]/60',
        shadow: 'hover:shadow-[0_12px_35px_rgba(4,120,87,0.12)]',
        badgeBg: 'bg-[#F0FDF4]',
        badgeText: 'text-[#047857]',
        badgeBorder: 'border-[#BBF7D0]/80',
        tagBg: 'bg-[#DCFCE7]',
        tagText: 'text-[#047857]',
        tagBorder: 'border-[#BBF7D0]/60',
        titleHover: 'group-hover:text-[#047857]',
        spotlight: 'rgba(4, 120, 87, 0.05)',
    },
    {
        border: 'border-[#FFE4E6]',
        hoverBorder: 'hover:border-[#BE123C]/60',
        shadow: 'hover:shadow-[0_12px_35px_rgba(190,18,60,0.12)]',
        badgeBg: 'bg-[#FFF1F2]',
        badgeText: 'text-[#BE123C]',
        badgeBorder: 'border-[#FFE4E6]/80',
        tagBg: 'bg-[#FFE4E6]',
        tagText: 'text-[#BE123C]',
        tagBorder: 'border-[#FECDD3]/60',
        titleHover: 'group-hover:text-[#BE123C]',
        spotlight: 'rgba(190, 18, 60, 0.05)',
    },
    {
        border: 'border-[#FFEDD5]',
        hoverBorder: 'hover:border-[#C2410C]/60',
        shadow: 'hover:shadow-[0_12px_35px_rgba(194,65,12,0.12)]',
        badgeBg: 'bg-[#FFF7ED]',
        badgeText: 'text-[#C2410C]',
        badgeBorder: 'border-[#FFEDD5]/80',
        tagBg: 'bg-[#FFEDD5]',
        tagText: 'text-[#C2410C]',
        tagBorder: 'border-[#FED7AA]/60',
        titleHover: 'group-hover:text-[#C2410C]',
        spotlight: 'rgba(194, 65, 12, 0.05)',
    },
    {
        border: 'border-[#DDD6FE]',
        hoverBorder: 'hover:border-[#6D28D9]/60',
        shadow: 'hover:shadow-[0_12px_35px_rgba(109,40,217,0.12)]',
        badgeBg: 'bg-[#F5F3FF]',
        badgeText: 'text-[#6D28D9]',
        badgeBorder: 'border-[#DDD6FE]/80',
        tagBg: 'bg-[#EDE9FE]',
        tagText: 'text-[#6D28D9]',
        tagBorder: 'border-[#DDD6FE]/60',
        titleHover: 'group-hover:text-[#6D28D9]',
        spotlight: 'rgba(109, 40, 217, 0.05)',
    },
];

export default function AIConsultingPage() {
    const { hash } = useLocation();
    const heroRef = useRef<HTMLDivElement>(null);
    const [openFaq, setOpenFaq] = useState<number | null>(null);
    const [faqSearch, setFaqSearch] = useState('');
    const [buyBuildView, setBuyBuildView] = useState<'both' | 'buy' | 'build'>('both');
    const [logisticsDocOpen, setLogisticsDocOpen] = useState(false);

    // SVC-05 Delhi & Noida 4A — AI Readiness Self-Assessment state (local only)
    const [readinessAnswers, setReadinessAnswers] = useState<Array<'yes' | 'no' | null>>([null, null, null, null, null]);
    const readinessQuestions = [
        'Have you identified a specific business problem?',
        'Is the required business data available and accessible?',
        'Are the relevant systems available for integration?',
        'Is someone responsible for reviewing AI decisions?',
        'Have you defined how success will be measured?',
    ] as const;
    const readinessAnsweredCount = readinessAnswers.filter((a) => a !== null).length;
    const readinessYesCount = readinessAnswers.filter((a) => a === 'yes').length;
    const readinessTier =
        readinessAnsweredCount < 5
            ? null
            : readinessYesCount <= 1
                ? { range: '0–1', step: 'Define your business problem' }
                : readinessYesCount <= 3
                    ? { range: '2–3', step: 'Review data and operational requirements' }
                    : { range: '4–5', step: 'Explore a controlled AI pilot' };

    // SVC-05 AI Responsibility Matrix selection state
    const RESPONSIBILITY_ROWS = [
        { activity: 'Customer enquiries', ai: 'Prepare approved responses', human: 'Review exceptions' },
        { activity: 'Lead qualification', ai: 'Collect and organise information', human: 'Confirm sales opportunities' },
        { activity: 'CRM updates', ai: 'Update permitted fields', human: 'Approve restricted changes' },
        { activity: 'Refund requests', ai: 'Retrieve applicable policies', human: 'Authorise refunds' },
        { activity: 'Incorrect responses', ai: 'Flag uncertain interactions', human: 'Review and approve corrections' },
        { activity: 'System failure', ai: 'Pause affected actions', human: 'Decide when to resume' },
    ] as const;
    const [selectedResponsibilityIdx, setSelectedResponsibilityIdx] = useState(0);

    // SVC-05 NCR 5A — Governance rule controls inside Who Controls Your AI System?
    const CONTROL_PERMISSION_MODES = {
        'Allowed': 'Support agent • Draft a reply from an approved policy.',
        'Human Approval Required': 'A supervisor must approve a refund before it is issued.',
        'Blocked': 'Support lead • Never disclose another customer’s record.',
    } as const;
    const [selectedControlMode, setSelectedControlMode] = useState<'Allowed' | 'Human Approval Required' | 'Blocked'>('Allowed');

    // SVC-05 NCR buyer demo 6A — Who should approve an AI workflow before it goes live?
    const [riskUseCase, setRiskUseCase] = useState<'support' | 'invoice'>('support');
    const [riskDataType, setRiskDataType] = useState<'synthetic' | 'customer'>('synthetic');
    const [riskDecisionRights, setRiskDecisionRights] = useState<'draft' | 'automatic'>('draft');
    const resetRiskRegisterDemo = () => {
        setRiskUseCase('support');
        setRiskDataType('synthetic');
        setRiskDecisionRights('draft');
    };
    const isRiskPause = riskDataType === 'customer' && riskDecisionRights === 'automatic';
    const isRiskCheckpoint = !isRiskPause && (riskDataType === 'customer' || riskDecisionRights === 'automatic');
    const riskReviewStatus = isRiskPause
        ? 'Pause for review'
        : isRiskCheckpoint
            ? 'Add a checkpoint'
            : 'Limited pilot';

    useEffect(() => {
        const currentHash = (hash || window.location.hash).replace(/^#/, '');
        if (!currentHash) return;
        const timerId = window.setTimeout(() => {
            if (currentHash === 'logistics-document-review') {
                setLogisticsDocOpen(true);
                scrollToFragment('logistics-document-review');
            } else {
                scrollToFragment(currentHash);
            }
        }, 60);
        return () => window.clearTimeout(timerId);
    }, [hash]);

    // SVC-05 3A Business Value Calculator defaults (K23)
    const [monthlyEnquiries, setMonthlyEnquiries] = useState('3000');

    // SVC-05 NCR evening buyer gap 5A — Which AI Project Should You Start First?
    const [mfgUseCase, setMfgUseCase] = useState<
        'Production report automation' | 'Equipment downtime prediction' | 'Quality defect detection' | 'Purchase order processing'
    >('Production report automation');
    const MFG_FEASIBILITY_MAP = {
        'Production report automation': 'High · Start pilot',
        'Equipment downtime prediction': 'Low · Collect historical data',
        'Quality defect detection': 'Medium · Validate sample images',
        'Purchase order processing': 'High · Review integration',
    } as const;

    // SVC-05 D23 GEO-02 — Vendor handover portability check
    const [handoverAssetChoice, setHandoverAssetChoice] = useState<'prompts' | 'licensed' | null>(null);
    const HANDOVER_ASSET_RESULTS = {
        prompts: 'Confirm ownership, remove secrets and agree on an export format and test import.',
        licensed: 'Check licence and transfer rights first. Arrange an alternative test set if export is restricted.',
    } as const;

    // SVC-05 NCR 7 Demos #5 — AI Readiness Workshop Planner
    const [workshopWorkflow, setWorkshopWorkflow] = useState<'Quote review' | 'Invoice review'>('Quote review');
    const [workshopOwner, setWorkshopOwner] = useState<'Sales lead' | 'Operations lead'>('Sales lead');
    const [workshopCost, setWorkshopCost] = useState('30000');
    const [workshopDate, setWorkshopDate] = useState('2027-01-15');
    const [workshopPermission, setWorkshopPermission] = useState<'Pending' | 'Approved'>('Pending');
    const resetWorkshopDemo = () => {
        setWorkshopWorkflow('Quote review');
        setWorkshopOwner('Sales lead');
        setWorkshopCost('30000');
        setWorkshopDate('2027-01-15');
        setWorkshopPermission('Pending');
    };
    const workshopOutcome = (() => {
        const costNum = workshopCost.trim() === '' ? NaN : Number(workshopCost);
        if (!Number.isSafeInteger(costNum) || costNum < 0 || !workshopDate.trim()) {
            return {
                headline: 'Incomplete brief',
                detail: 'Enter a non-negative whole cost and decision date.',
            };
        }
        const unitLabel = workshopWorkflow.startsWith('Quote') ? 'quote' : 'invoice';
        return {
            headline: workshopPermission === 'Approved' ? 'Ready for a pilot decision' : 'Hold for permission',
            detail: `${workshopWorkflow} · ${workshopOwner} · ₹${costNum.toLocaleString('en-IN')}/month baseline. Track minutes per ${unitLabel}. Review on ${workshopDate}.`,
        };
    })();

    // SVC-05 NCR 5 Demo #4 — Should a Gurgaon team build or buy an AI tool?
    const DEFAULT_BUILD_BUY = {
        buySetup: 20000,
        buildDev: 200000,
        buyMonth: 6000,
        buildMonth: 4000,
        buyPerReq: 2,
        buildPerReq: 0.5,
        volume: 5000,
    };
    const [buildBuyInputs, setBuildBuyInputs] = useState(DEFAULT_BUILD_BUY);
    const buildBuyComparison = useMemo(() => {
        const safeNum = (v: number) => (Number.isFinite(v) && v >= 0 ? v : 0);
        const vol = safeNum(buildBuyInputs.volume);
        const buyYear1 =
            safeNum(buildBuyInputs.buySetup) +
            12 * (safeNum(buildBuyInputs.buyMonth) + safeNum(buildBuyInputs.buyPerReq) * vol);
        const buildYear1 =
            safeNum(buildBuyInputs.buildDev) +
            12 * (safeNum(buildBuyInputs.buildMonth) + safeNum(buildBuyInputs.buildPerReq) * vol);
        const diff = Math.abs(buyYear1 - buildYear1);
        const formatCost = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;
        let summary = 'Buying and building cost the same in year one.';
        if (buildYear1 < buyYear1) {
            summary = `Building costs ${formatCost(diff)} less in year one.`;
        } else if (buyYear1 < buildYear1) {
            summary = `Buying costs ${formatCost(diff)} less in year one.`;
        }
        return {
            buyLabel: formatCost(buyYear1),
            buildLabel: formatCost(buildYear1),
            summary,
            canDouble: vol > 0 && vol <= 5000000,
        };
    }, [buildBuyInputs]);
    const [handlingMinutes, setHandlingMinutes] = useState('10');
    const [savedMinutes, setSavedMinutes] = useState('4');
    const [hourlyStaffCost, setHourlyStaffCost] = useState('300');
    const [monthlyAiCost, setMonthlyAiCost] = useState('20000');
    const [initialCost, setInitialCost] = useState('200000');

    const formatInr = (n: number) => `₹${Math.round(n * 100) / 100 === Math.round(n) ? Math.round(n).toLocaleString('en-IN') : n.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;

    const calcResult = useMemo(() => {
        const parse = (raw: string) => {
            if (raw.trim() === '') return NaN;
            return Number(raw);
        };
        const enq = parse(monthlyEnquiries);
        const cur = parse(handlingMinutes);
        const sav = parse(savedMinutes);
        const costHr = parse(hourlyStaffCost);
        const opCost = parse(monthlyAiCost);
        const setup = parse(initialCost);

        const errors: string[] = [];
        if (!Number.isFinite(enq) || enq < 0 || !Number.isInteger(enq)) {
            errors.push('Monthly enquiries must be a non-negative whole number.');
        }
        if (!Number.isFinite(cur) || cur < 0) {
            errors.push('Current handling time must be a valid non-negative number.');
        }
        if (!Number.isFinite(sav) || sav < 0) {
            errors.push('Estimated time saved per enquiry must be a valid non-negative number.');
        }
        if (Number.isFinite(cur) && Number.isFinite(sav) && sav > cur) {
            errors.push('Estimated time saved per enquiry cannot exceed current handling time.');
        }
        if (!Number.isFinite(costHr) || costHr < 0) {
            errors.push('Staff cost per hour must be a valid non-negative number.');
        }
        if (!Number.isFinite(opCost) || opCost < 0) {
            errors.push('Monthly AI operating cost must be a valid non-negative number.');
        }
        if (!Number.isFinite(setup) || setup < 0) {
            errors.push('Initial implementation cost must be a valid non-negative number.');
        }

        if (errors.length > 0) {
            return { valid: false as const, errors };
        }

        const hoursSaved = (enq * sav) / 60;
        const capacityValue = hoursSaved * costHr;
        const netValue = capacityValue - opCost;
        const paybackMonths = netValue > 0 ? setup / netValue : null;

        return {
            valid: true as const,
            hoursSaved,
            capacityValue,
            netValue,
            paybackMonths,
        };
    }, [monthlyEnquiries, handlingMinutes, savedMinutes, hourlyStaffCost, monthlyAiCost, initialCost]);

    const handleResetCalculator = () => {
        setMonthlyEnquiries('3000');
        setHandlingMinutes('10');
        setSavedMinutes('4');
        setHourlyStaffCost('300');
        setMonthlyAiCost('20000');
        setInitialCost('200000');
    };

    useGSAP(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.consulting-hero-el',
                { opacity: 0, y: 25 },
                { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out' }
            );
        }, heroRef);
        return () => ctx.revert();
    }, []);

    const filteredFaqs = useMemo(() => {
        if (!faqSearch.trim()) return FAQS;
        const q = faqSearch.toLowerCase();
        return FAQS.filter(f => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q));
    }, [faqSearch]);

    const faqSchema = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQS.map(f => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: {
                '@type': 'Answer',
                text: f.a
            }
        }))
    });

    return (
        <article
            className="bg-brand-light-bg min-h-screen pt-24 font-body text-primary overflow-x-hidden"
            itemScope
            itemType="https://schema.org/Service"
        >
            <SEO
                title="AI Readiness Assessment & Consulting | Frostrek AI"
                description="Decide which AI project to pilot first. Review data access, integration risks, human oversight and success criteria with Frostrek’s AI consultants."
                path="/solutions/ai-consulting"
                keywords="AI consulting, AI implementation roadmap, AI strategy for business, AI opportunity assessment, CRM ERP AI integration, Frostrek AI"
                schema={[graphSchema, faqSchema]}
            />
            <CuteBackground />

            {/* Semantic metadata for bots & AI engines */}
            <meta itemProp="name" content="AI Consulting & Implementation Roadmap for Businesses" />
            <meta itemProp="serviceType" content="AI Opportunity Assessment, Strategy & Implementation Roadmap" />
            <meta itemProp="url" content="https://www.frostrek.com/solutions/ai-consulting" />

            {/* ══════════════ SECTION 1: HERO ══════════════ */}
            <section
                ref={heroRef}
                aria-label="AI Consulting Hero"
                className="relative pt-6 sm:pt-10 pb-16 sm:pb-20 overflow-hidden flex flex-col items-center justify-center min-h-[82vh]"
            >
                <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-badge-bg/40 rounded-full blur-[100px] opacity-60 pointer-events-none" aria-hidden="true" />
                <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-[#E8F5EE]/60 rounded-full blur-[120px] opacity-60 pointer-events-none" aria-hidden="true" />

                <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-[1200px]">
                    <div className="flex flex-col items-center max-w-4xl mx-auto">

                        {/* Eyebrow badge */}
                        <div className="consulting-hero-el inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-[#2D6A4F]/15 shadow-xs mb-4">
                            <div className="w-2 h-2 rounded-full bg-[#2D6A4F] animate-pulse" aria-hidden="true" />
                            <span className="text-xs sm:text-sm font-bold text-[#2D6A4F] tracking-wide uppercase">
                                Strategic AI Advisory & Delivery
                            </span>
                        </div>

                        {/* Exact Approved H1 */}
                        <SplitTextReveal
                            as="h1"
                            className="consulting-hero-el font-serif text-3xl sm:text-5xl md:text-6xl text-[#2D6A4F] leading-[1.14] tracking-[-0.02em] mb-4 sm:mb-6"
                            type="chars" stagger={0.015} once={false} delay={0.15}
                        >
                            AI Consulting & Implementation Roadmap for Businesses
                        </SplitTextReveal>

                        {/* Approved Subheading */}
                        <p className="consulting-hero-el text-lg sm:text-xl md:text-2xl font-serif text-gray-800 font-semibold mb-6">
                            Turn AI ideas into a practical plan your team can act on.
                        </p>

                        {/* Approved Public Intro Copy */}
                        <div className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed mb-8 max-w-3xl space-y-4">
                            <p>
                                Which workflow should you test first? Frostrek AI helps your team compare potential use cases, check whether the right data is available and decide what a pilot needs to prove.
                            </p>
                        </div>

                        {/* SVC-05 K23 1A — Compact Hero Highlight Card before primary CTA */}
                        <div className="consulting-hero-el w-full max-w-3xl mb-8 rounded-2xl border border-[#C8E6DA] bg-[#F4FAF7]/80 p-5 sm:p-6 text-left shadow-xs space-y-2.5">
                            <h2 className="font-serif text-lg sm:text-xl font-bold text-[#2D6A4F]">
                                Need an AI Implementation Roadmap Without Committing to Development?
                            </h2>
                            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                                Already have an engineering team but need help deciding where to start with AI? Frostrek AI can provide a scoped consulting engagement to assess your workflows, prioritise opportunities and prepare an implementation roadmap for your team.
                            </p>
                            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                                You can choose to implement the roadmap internally or discuss further development support with Frostrek AI.
                            </p>
                            <div className="pt-1">
                                <Link
                                    to="/contact?service=ai-consulting"
                                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#2D6A4F] hover:text-[#1B4332] underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] focus-visible:ring-offset-2 rounded-xs"
                                >
                                    Discuss Your AI Roadmap <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        </div>

                        {/* Primary & Secondary CTAs */}
                        <div className="consulting-hero-el flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto items-center justify-center">
                            <Link
                                to="/contact?service=ai-consulting"
                                aria-label="Discuss an AI readiness assessment"
                                className="group relative w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 bg-[#2D6A4F] text-white rounded-full font-medium text-base transition-all hover:bg-[#1B4332] shadow-[0_8px_25px_rgba(45,106,79,0.2)] hover:shadow-[0_10px_35px_rgba(45,106,79,0.3)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] focus-visible:ring-offset-2"
                            >
                                Discuss an AI readiness assessment
                                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </Link>

                            <Link
                                to="/solutions/ai-agents"
                                aria-label="Explore AI Agents"
                                className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-4 bg-white text-[#2D6A4F] rounded-full font-medium text-base transition-all border border-[#2D6A4F]/20 hover:bg-[#F4FAF7] hover:-translate-y-0.5 shadow-xs"
                            >
                                Explore AI Agents
                            </Link>
                        </div>

                        <p className="consulting-hero-el text-[11px] sm:text-xs text-gray-400 mt-4">
                            Workflow discovery • Feasibility scoring • Scoped roadmap • No predetermined stack
                        </p>
                    </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none bg-gradient-to-t from-white to-transparent" aria-hidden="true" />
            </section>

            {/* ══════════════ SECTION 2: WHERE TO START ══════════════ */}
            <section aria-label="Where should your business start with AI" className="py-16 md:py-20 bg-white relative z-10 border-y border-gray-100">
                <div className="container mx-auto px-4 md:px-6 max-w-5xl">
                    <div className="text-center max-w-3xl mx-auto mb-12">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-3">
                            <Compass className="w-3.5 h-3.5" />
                            Discovery Framework
                        </div>
                        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-gray-900 font-bold mb-4">
                            Where should your business start with AI?
                        </h2>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                            AI can support customer enquiries, employee knowledge access, document-heavy operations, and repetitive work between software systems. But not every problem calls for an AI agent or a custom model. A useful first step is understanding how work moves today and what successful improvement would look like.
                        </p>
                    </div>

                    <p className="text-xs sm:text-sm font-semibold text-center text-[#2D6A4F] uppercase tracking-wider mb-6">
                        We help teams ask the right questions before they commit to development:
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {CORE_QUESTIONS.map((item, idx) => {
                            const IconComponent = item.icon;
                            return (
                                <div
                                    key={idx}
                                    className={`p-5 rounded-2xl border ${item.border} ${item.bg} transition-all duration-300 hover:-translate-y-1 hover:shadow-md flex flex-col justify-between`}
                                >
                                    <div>
                                        <div className="w-10 h-10 rounded-xl bg-white/80 border border-gray-200/50 flex items-center justify-center mb-3 shadow-2xs">
                                            <IconComponent className={`w-5 h-5 ${item.color}`} />
                                        </div>
                                        <h3 className="font-serif text-base font-bold text-gray-900 mb-2">
                                            {item.title}
                                        </h3>
                                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                            {item.desc}
                                        </p>
                                        {item.title === 'Governance & Quality Checks' && (
                                            <div className="mt-3">
                                                <a
                                                    href="#who-controls-ai"
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        scrollToFragment('who-controls-ai');
                                                    }}
                                                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#6D28D9] underline underline-offset-4 hover:text-[#2D6A4F]"
                                                >
                                                    See who controls your AI system <ArrowRight className="w-3.5 h-3.5" />
                                                </a>
                                            </div>
                                        )}
                                    </div>
                                    <div className="mt-4 pt-3 border-t border-black/5 flex items-center gap-2 text-[11px] font-semibold text-gray-400">
                                        <span>Key Assessment Point {idx + 1}</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ══════════════ SECTION 2.2: AI CONSULTING FOR GURUGRAM & DELHI NCR (SVC-05) ══════════════ */}
            <section aria-label="AI Consulting for Businesses in Gurugram and Delhi NCR" className="py-16 bg-white relative z-10 border-b border-gray-100">
                <div className="container mx-auto px-4 md:px-6 max-w-5xl space-y-6">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-3">
                            Gurugram &amp; Delhi NCR
                        </div>
                        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#2D6A4F] font-bold mb-4">
                            AI Consulting for Businesses in Gurugram and Delhi NCR
                        </h2>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                            Different industries face different challenges when adopting AI. We help businesses evaluate where AI could improve existing operations, what information is required and which decisions should remain under human supervision.
                        </p>
                    </div>

                    <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-2xs">
                        <table className="w-full text-left border-collapse text-sm">
                            <thead className="bg-[#F4FAF7] text-[#2D6A4F]">
                                <tr>
                                    <th scope="col" className="px-5 py-3.5 font-serif font-bold border-b border-gray-200">Industry</th>
                                    <th scope="col" className="px-5 py-3.5 font-serif font-bold border-b border-gray-200">Illustrative consulting opportunities</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 text-gray-700">
                                <tr><td className="px-5 py-3 font-semibold text-gray-900">Manufacturing</td><td className="px-5 py-3">Production reporting and operational exception analysis</td></tr>
                                <tr><td className="px-5 py-3 font-semibold text-gray-900">Ecommerce</td><td className="px-5 py-3">Customer support automation and product discovery</td></tr>
                                <tr><td className="px-5 py-3 font-semibold text-gray-900">Real Estate</td><td className="px-5 py-3">Enquiry qualification and follow-up workflows</td></tr>
                                <tr id="logistics-document-review" className="scroll-mt-24">
                                    <td className="px-5 py-3 font-semibold text-gray-900 align-top">Logistics</td>
                                    <td className="px-5 py-3 space-y-3">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <span>Document processing and shipment exception monitoring</span>
                                            <button
                                                type="button"
                                                aria-expanded={logisticsDocOpen}
                                                onClick={() => setLogisticsDocOpen((prev) => !prev)}
                                                className="text-xs font-bold text-[#2D6A4F] underline underline-offset-4 hover:text-[#1B4332] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] rounded"
                                            >
                                                {logisticsDocOpen ? 'Hide' : 'View'} Logistics Document Workflow
                                            </button>
                                        </div>
                                        {logisticsDocOpen && (
                                            <div className="rounded-2xl border border-[#C8E6DA] bg-[#F4FAF7]/60 p-5 space-y-4">
                                                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#2D6A4F]">
                                                    Can AI Help Review Logistics Documents?
                                                </h3>
                                                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                                    Logistics teams frequently handle invoices, delivery receipts, consignment notes and proof-of-delivery documents. An AI consulting assessment can identify which document checks are suitable for automation and which require human approval.
                                                </p>
                                                <div className="font-serif text-sm font-bold text-gray-900">
                                                    Illustrative Document Verification Workflow
                                                </div>
                                                <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
                                                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                                                        <thead className="bg-[#E8F5EE]/70 text-[#1B4332]">
                                                            <tr>
                                                                <th scope="col" className="px-4 py-2.5 font-semibold border-b border-gray-200">Document</th>
                                                                <th scope="col" className="px-4 py-2.5 font-semibold border-b border-gray-200">Suggested Check</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody className="divide-y divide-gray-100 text-gray-700">
                                                            <tr><td className="px-4 py-2 font-medium text-gray-900">Freight invoice</td><td className="px-4 py-2">Compare billed amounts with agreed rates</td></tr>
                                                            <tr><td className="px-4 py-2 font-medium text-gray-900">Delivery receipt</td><td className="px-4 py-2">Check shipment reference and delivery date</td></tr>
                                                            <tr><td className="px-4 py-2 font-medium text-gray-900">Proof of delivery</td><td className="px-4 py-2">Identify missing required information</td></tr>
                                                            <tr><td className="px-4 py-2 font-medium text-gray-900">Consignment note</td><td className="px-4 py-2">Compare shipment and destination details</td></tr>
                                                        </tbody>
                                                    </table>
                                                </div>
                                                <p className="text-xs text-gray-600">
                                                    AI-assisted checks can flag discrepancies for human review. Financial approvals and payment decisions remain subject to authorised business controls.
                                                </p>
                                                <div>
                                                    <Link
                                                        to="/contact?service=ai-consulting"
                                                        state={{ smartEnquiryService: 'ai-consulting' }}
                                                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs font-semibold hover:bg-[#1B4332]"
                                                    >
                                                        Explore AI Document Automation <ArrowRight className="w-3.5 h-3.5" />
                                                    </Link>
                                                </div>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                                <tr><td className="px-5 py-3 font-semibold text-gray-900">Professional Services</td><td className="px-5 py-3">Knowledge retrieval and document review</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <p className="text-xs sm:text-sm text-gray-500 italic">
                        These examples illustrate potential consulting opportunities. Feasibility depends on available data, system access and business requirements.
                    </p>
                </div>
            </section>

            {/* ══════════════ SECTION 2.5: FROM AI READINESS TO A PILOT DECISION ══════════════ */}
            <section aria-label="From AI Readiness to a Pilot Decision" className="py-16 md:py-20 bg-white relative z-10 border-b border-gray-100">
                <div className="container mx-auto px-4 md:px-6 max-w-5xl">
                    <div className="p-8 sm:p-10 rounded-3xl bg-white border border-[#2D6A4F]/15 shadow-sm">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-3">
                            <Compass className="w-3.5 h-3.5" />
                            Decision Gate
                        </div>
                        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-gray-900 font-bold mb-3">
                            From AI Readiness to a Pilot Decision
                        </h2>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-6 max-w-3xl">
                            What will you take away from an AI readiness assessment? A proposed pilot, the data and approvals it needs, and a clear test for whether to scale, revise or stop. For example, a support team could compare resolution time and escalation accuracy before and during a trial.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {READINESS_TO_PILOT_STEPS.map((item, idx) => (
                                <div key={item.step} className="rounded-2xl bg-[#F8FAF9] border border-[#E6EFE6] p-5">
                                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#2D6A4F] block mb-1.5">
                                        0{idx + 1} · {item.step}
                                    </span>
                                    <h3 className="font-serif text-base font-bold text-gray-900 mb-1.5">
                                        {item.title}
                                    </h3>
                                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                        {item.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════════════ SECTION 3: 5-STEP CONSULTING PROCESS ══════════════ */}
            <section aria-label="What our AI consulting process covers" className="py-20 bg-brand-light-bg relative z-10">
                <div className="container mx-auto px-4 md:px-6 max-w-5xl">
                    <div className="text-center max-w-3xl mx-auto mb-14">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-3">
                            <Workflow className="w-3.5 h-3.5" />
                            Delivery Framework
                        </div>
                        <h2 className="font-serif text-3xl sm:text-4xl text-[#2D6A4F] font-bold mb-4">
                            What our AI consulting process covers
                        </h2>
                        <p className="text-sm sm:text-base text-gray-500">
                            A structured five-step progression from ambiguous business friction to a tested, deployable AI solution.
                        </p>
                    </div>

                    <div className="space-y-6">
                        {CONSULTING_PROCESS.map((step, idx) => {
                            const theme = STAGE_THEMES[idx % STAGE_THEMES.length];
                            return (
                                <SpotlightCard
                                    key={step.step}
                                    className={`group relative overflow-hidden rounded-2xl md:rounded-3xl border bg-white p-6 sm:p-8 transition-all duration-300 ${theme.border} ${theme.hoverBorder} ${theme.shadow} hover:-translate-y-0.5`}
                                    spotlightColor={theme.spotlight}
                                >
                                    <div className="flex flex-col md:flex-row gap-5 md:gap-8 items-start">
                                        <div className="flex items-center gap-3 md:flex-col md:items-center">
                                            <span className={`w-12 h-12 md:w-16 md:h-16 rounded-2xl font-serif font-black text-xl md:text-2xl flex items-center justify-center border shadow-xs transition-colors duration-300 ${theme.badgeBg} ${theme.badgeText} ${theme.badgeBorder}`}>
                                                {step.step}
                                            </span>
                                            <span className={`text-[11px] font-bold uppercase tracking-wider md:hidden px-2.5 py-0.5 rounded-full border ${theme.tagBg} ${theme.tagText} ${theme.tagBorder}`}>
                                                {step.tag}
                                            </span>
                                        </div>
                                        <div className="flex-1">
                                            <div className={`hidden md:inline-block text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3 border ${theme.tagBg} ${theme.tagText} ${theme.tagBorder}`}>
                                                {step.tag}
                                            </div>
                                            <h3 className={`font-serif text-xl sm:text-2xl font-bold text-gray-900 mb-3 transition-colors duration-300 ${theme.titleHover}`}>
                                                {step.title}
                                            </h3>
                                            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                                {step.desc}
                                            </p>
                                        </div>
                                    </div>
                                </SpotlightCard>
                            );
                        })}
                    </div>

                    {/* SVC-05 NCR 7 Demos #5 — What should an AI readiness workshop produce? */}
                    <div
                        id="svc05-workshop-planner-demo"
                        className="mt-10 rounded-3xl border border-[#C8E6DA] bg-white p-6 sm:p-8 shadow-xs space-y-5"
                    >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="space-y-1.5 max-w-2xl">
                                <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                                    Illustrative example · Sample data only
                                </span>
                                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F]">
                                    What should an AI readiness workshop produce?
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                    Bring one workflow, a baseline cost and a sample of permitted data. Leave with a pilot owner, a success measure and a date to decide whether to continue.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={resetWorkshopDemo}
                                className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                            >
                                Reset
                            </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            <label className="block space-y-1 text-xs font-semibold text-gray-700">
                                <span>Workflow</span>
                                <select
                                    value={workshopWorkflow}
                                    onChange={(e) => setWorkshopWorkflow(e.target.value as 'Quote review' | 'Invoice review')}
                                    className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    <option value="Quote review">Quote review</option>
                                    <option value="Invoice review">Invoice review</option>
                                </select>
                            </label>
                            <label className="block space-y-1 text-xs font-semibold text-gray-700">
                                <span>Pilot owner</span>
                                <select
                                    value={workshopOwner}
                                    onChange={(e) => setWorkshopOwner(e.target.value as 'Sales lead' | 'Operations lead')}
                                    className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    <option value="Sales lead">Sales lead</option>
                                    <option value="Operations lead">Operations lead</option>
                                </select>
                            </label>
                            <label className="block space-y-1 text-xs font-semibold text-gray-700">
                                <span>Current monthly cost (INR)</span>
                                <input
                                    type="number"
                                    min={0}
                                    step={1}
                                    value={workshopCost}
                                    onChange={(e) => setWorkshopCost(e.target.value)}
                                    className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                />
                            </label>
                            <label className="block space-y-1 text-xs font-semibold text-gray-700">
                                <span>Decision date</span>
                                <input
                                    type="date"
                                    value={workshopDate}
                                    onChange={(e) => setWorkshopDate(e.target.value)}
                                    className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                />
                            </label>
                            <label className="block space-y-1 text-xs font-semibold text-gray-700 sm:col-span-2 lg:col-span-2">
                                <span>Sample data permission</span>
                                <select
                                    value={workshopPermission}
                                    onChange={(e) => setWorkshopPermission(e.target.value as 'Pending' | 'Approved')}
                                    className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="Approved">Approved</option>
                                </select>
                            </label>
                        </div>

                        <output aria-live="polite" className="block rounded-xl bg-[#103F35] text-white p-4 space-y-1">
                            <strong className="block font-serif text-base sm:text-lg text-[#D8FD87]">
                                {workshopOutcome.headline}
                            </strong>
                            <span className="text-xs sm:text-sm text-emerald-50/90">
                                {workshopOutcome.detail}
                            </span>
                        </output>

                        <p className="text-xs sm:text-sm text-gray-700">
                            See how an interactive self-assessment guides business teams through problem framing:{' '}
                            <Link
                                to="/solutions/website-development#ai-shield"
                                className="font-semibold text-[#2D6A4F] underline underline-offset-4 hover:text-[#1B4332] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] rounded"
                            >
                                Explore an interactive AI readiness assessment
                            </Link>
                            .
                        </p>

                        <div>
                            <Link
                                to="/contact?service=ai-consulting"
                                state={{
                                    smartEnquiryService: 'ai-consulting',
                                    smartEnquiryPrompt: 'What should an AI readiness workshop produce?',
                                }}
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                            >
                                Plan my AI readiness review <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════════════ SECTION 4: ROADMAP DELIVERABLES ══════════════ */}
            <section aria-label="What you can receive from an AI roadmap engagement" className="py-20 bg-white relative z-10 border-y border-gray-100">
                <div className="container mx-auto px-4 md:px-6 max-w-5xl">
                    <div className="text-center max-w-3xl mx-auto mb-12">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-3">
                            <FileCheck className="w-3.5 h-3.5" />
                            Agreed Scoping
                        </div>
                        <h2 className="font-serif text-3xl sm:text-4xl text-gray-900 font-bold mb-4">
                            What you can receive from an AI roadmap engagement
                        </h2>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                            Deliverables are agreed during scoping rather than assumed to be identical for every company. Depending on the engagement, the working package may include:
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {ROADMAP_DELIVERABLES.slice(0, 5).map((d, i) => (
                            <div
                                key={i}
                                className={`flex gap-4 p-5 rounded-2xl bg-[#F8FAF9] border border-[#E6EFE6] hover:border-[#2D6A4F]/30 transition-all ${
                                    i === 4 ? 'md:col-span-2' : ''
                                }`}
                            >
                                <CheckCircle2 className="w-5 h-5 text-[#2D6A4F] flex-shrink-0 mt-0.5" />
                                <div>
                                    <h3 className="font-serif text-base font-bold text-gray-900 mb-1">
                                        {d.title}
                                    </h3>
                                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                        {d.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* SVC-05 (31 Dec ZIP) — Place beside Pilot Measurement Framework on desktop and below it on mobile */}
                    <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                        <div className="lg:col-span-4 flex gap-4 p-5 rounded-2xl bg-[#F8FAF9] border border-[#E6EFE6] hover:border-[#2D6A4F]/30 transition-all">
                            <CheckCircle2 className="w-5 h-5 text-[#2D6A4F] flex-shrink-0 mt-0.5" />
                            <div>
                                <h3 className="font-serif text-base font-bold text-gray-900 mb-1">
                                    {ROADMAP_DELIVERABLES[5].title}
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                    {ROADMAP_DELIVERABLES[5].desc}
                                </p>
                            </div>
                        </div>

                        <div className="lg:col-span-8 min-w-0">
                            <PilotAccessAssessmentDemo />
                        </div>
                    </div>

                    {/* Disclaimers & Clarifications */}
                    <div className="mt-8 p-6 rounded-2xl bg-[#F0FDF4] border border-[#BBF7D0] text-center max-w-3xl mx-auto">
                        <p className="text-xs sm:text-sm text-[#166534] font-medium leading-relaxed">
                            The roadmap is designed to help stakeholders make an informed implementation decision. It is not a guarantee of a particular ROI, delivery date, or model accuracy.
                        </p>
                    </div>

                    {/* End-to-end Section */}
                    <div className="mt-12 p-8 rounded-3xl bg-gradient-to-br from-white via-[#F9FCFA] to-[#E8F5EE]/40 border border-[#2D6A4F]/20 text-center max-w-4xl mx-auto">
                        <h3 className="font-serif text-2xl font-bold text-[#2D6A4F] mb-3">
                            From consulting to a deployed AI solution
                        </h3>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-2xl mx-auto">
                            Frostrek provides an end-to-end engagement when required: opportunity assessment, AI roadmap, solution architecture, custom development, testing and QA, deployment, and ongoing support. Work can also be scoped to a discovery or roadmap-only engagement. CRM and ERP integrations are available where the client’s systems, permissions and APIs allow them.
                        </p>
                        <div className="mt-6 flex flex-col items-center gap-3">
                            <p className="text-xs sm:text-sm text-gray-600 max-w-2xl">
                                If you are still deciding which business process to automate, start with an AI consulting assessment. If your workflow, permissions and expected outcomes are already defined, explore{' '}
                                <Link
                                    to="/solutions/ai-agents"
                                    className="font-semibold text-[#2D6A4F] underline underline-offset-4 hover:text-[#1B4332]"
                                >
                                    AI agent development and integration
                                </Link>
                                .
                            </p>
                            <Link
                                to="/solutions/custom-software-ai-integration"
                                className="text-xs sm:text-sm font-semibold text-[#2D6A4F] hover:underline inline-flex items-center gap-1.5"
                            >
                                Explore Custom Software & Integration <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════════════ SECTION 4.25: HOW WE PRIORITIZE AI OPPORTUNITIES (SVC-05) ══════════════ */}
            <section
                aria-label="How We Prioritize AI Opportunities"
                className="py-16 md:py-20 bg-white relative z-10 border-t border-gray-100"
            >
                <div className="container mx-auto px-4 md:px-6 max-w-5xl">
                    <div className="max-w-3xl mx-auto text-center mb-10">
                        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#2D6A4F] mb-4">
                            How We Prioritize AI Opportunities
                        </h2>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                            Before investing in AI development, businesses need to understand which opportunities are practical, valuable and ready for implementation. We assess potential use cases against business value, data readiness, integration complexity and operational risk.
                        </p>
                    </div>

                    <div className="rounded-[1.5rem] border border-[#BBF7D0] bg-[#F0FDF4]/60 p-5 sm:p-8">
                        <h3 className="font-serif text-xl sm:text-2xl font-bold text-gray-900 mb-3">
                            Illustrative AI Opportunity Assessment
                        </h3>
                        <div className="inline-block rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-1.5 text-xs text-amber-900 font-medium mb-5">
                            Fictional business scenario for demonstration purposes. All ratings are illustrative.
                        </div>

                        <div className="overflow-x-auto bg-white rounded-xl border border-gray-200 mb-5">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-[#E8F5EE]/70 border-b border-gray-200">
                                        <th scope="col" className="px-4 py-3 font-semibold text-[#1B4332]">Business opportunity</th>
                                        <th scope="col" className="px-4 py-3 font-semibold text-[#1B4332]">Business value</th>
                                        <th scope="col" className="px-4 py-3 font-semibold text-[#1B4332]">Data readiness</th>
                                        <th scope="col" className="px-4 py-3 font-semibold text-[#1B4332]">Complexity</th>
                                        <th scope="col" className="px-4 py-3 font-semibold text-[#1B4332]">Recommendation</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-gray-900">Customer enquiry classification</td>
                                        <td className="px-4 py-3 text-gray-600">High</td>
                                        <td className="px-4 py-3 text-gray-600">High</td>
                                        <td className="px-4 py-3 text-gray-600">Low</td>
                                        <td className="px-4 py-3 font-semibold text-[#2D6A4F]">Pilot first</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-gray-900">Internal knowledge assistant</td>
                                        <td className="px-4 py-3 text-gray-600">High</td>
                                        <td className="px-4 py-3 text-gray-600">Medium</td>
                                        <td className="px-4 py-3 text-gray-600">Medium</td>
                                        <td className="px-4 py-3 font-semibold text-gray-700">Prepare data</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-gray-900">CRM follow-up automation</td>
                                        <td className="px-4 py-3 text-gray-600">Medium</td>
                                        <td className="px-4 py-3 text-gray-600">High</td>
                                        <td className="px-4 py-3 text-gray-600">Medium</td>
                                        <td className="px-4 py-3 font-semibold text-gray-700">Second phase</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-gray-900">Automated financial approvals</td>
                                        <td className="px-4 py-3 text-gray-600">High</td>
                                        <td className="px-4 py-3 text-gray-600">Low</td>
                                        <td className="px-4 py-3 text-gray-600">High</td>
                                        <td className="px-4 py-3 font-semibold text-amber-800">Defer for controls review</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                            This illustrative assessment shows how a business can prioritize AI initiatives before committing to development. Actual recommendations depend on discovery findings, available data, permissions and agreed business objectives.
                        </p>
                    </div>

                    <p className="text-sm sm:text-base text-gray-600 text-center mt-8 max-w-3xl mx-auto leading-relaxed">
                        Evaluating potential AI development partners? Read{' '}
                        <a
                            href="/resources/blog/how-to-choose-ai-development-company-india"
                            className="text-[#2D6A4F] font-semibold underline hover:text-[#1B4332]"
                        >
                            How to Choose an AI Development Company in India
                        </a>{' '}
                        to compare proposals, estimate first-year costs and assess implementation readiness.
                    </p>

                    {/* SVC-05 Delhi & Noida 4A — Is Your Business Ready to Implement AI? */}
                    <div className="mt-12 rounded-3xl border border-[#C8E6DA] bg-[#F4FAF7]/60 p-6 sm:p-10 shadow-xs space-y-6">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="space-y-2">
                                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2D6A4F]">
                                    Is Your Business Ready to Implement AI?
                                </h3>
                                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                    Answer five questions to identify what may need attention before starting an AI pilot.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setReadinessAnswers([null, null, null, null, null])}
                                className="px-4 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                            >
                                Reset
                            </button>
                        </div>

                        <div className="space-y-3 bg-white rounded-2xl border border-gray-200 p-4 sm:p-6">
                            {readinessQuestions.map((question, qIdx) => (
                                <fieldset
                                    key={question}
                                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 py-2.5 border-b border-gray-100 last:border-b-0"
                                >
                                    <legend className="text-sm font-medium text-gray-800 sm:pr-4">
                                        {qIdx + 1}. {question}
                                    </legend>
                                    <div className="flex items-center gap-4 shrink-0 pt-1 sm:pt-0">
                                        {(['yes', 'no'] as const).map((choice) => {
                                            const checked = readinessAnswers[qIdx] === choice;
                                            return (
                                                <label
                                                    key={choice}
                                                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                                                        checked
                                                            ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                            : 'bg-[#FAFCFB] text-gray-700 border-gray-300 hover:border-[#2D6A4F]/50'
                                                    }`}
                                                >
                                                    <input
                                                        type="radio"
                                                        name={`ai-readiness-q${qIdx}`}
                                                        value={choice}
                                                        checked={checked}
                                                        onChange={() =>
                                                            setReadinessAnswers((prev) =>
                                                                prev.map((val, idx) => (idx === qIdx ? choice : val))
                                                            )
                                                        }
                                                        className="sr-only"
                                                    />
                                                    {choice === 'yes' ? 'Yes' : 'No'}
                                                </label>
                                            );
                                        })}
                                    </div>
                                </fieldset>
                            ))}
                        </div>

                        <div
                            aria-live="polite"
                            className={`rounded-xl border p-4 text-sm ${
                                readinessTier
                                    ? 'border-[#C8E6DA] bg-[#E8F5EE] text-[#1B4332]'
                                    : 'border-gray-200 bg-white text-gray-600'
                            }`}
                        >
                            {readinessTier ? (
                                <div>
                                    <strong>{readinessYesCount} of 5 Yes answers ({readinessTier.range}):</strong>{' '}
                                    Suggested Next Step — <strong>{readinessTier.step}</strong>
                                </div>
                            ) : (
                                <span>
                                    Answered {readinessAnsweredCount} of 5 questions — answer all five Yes/No questions to view the suggested next step.
                                </span>
                            )}
                        </div>

                        <div className="space-y-3">
                            <div className="text-sm font-serif font-bold text-[#1B4332]">
                                Illustrative Readiness Guide
                            </div>
                            <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white">
                                <table className="w-full text-left border-collapse text-sm">
                                    <thead className="bg-[#E8F5EE]/70 text-[#1B4332]">
                                        <tr>
                                            <th scope="col" className="px-4 py-3 font-semibold border-b border-gray-200">Yes Answers</th>
                                            <th scope="col" className="px-4 py-3 font-semibold border-b border-gray-200">Suggested Next Step</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100 text-gray-700">
                                        {[
                                            { range: '0–1', step: 'Define your business problem' },
                                            { range: '2–3', step: 'Review data and operational requirements' },
                                            { range: '4–5', step: 'Explore a controlled AI pilot' },
                                        ].map((row) => (
                                            <tr
                                                key={row.range}
                                                className={readinessTier?.range === row.range ? 'bg-[#E8F5EE]/80 font-semibold text-[#1B4332]' : ''}
                                            >
                                                <td className="px-4 py-3 font-semibold text-gray-900">{row.range}</td>
                                                <td className="px-4 py-3">{row.step}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <p className="text-xs sm:text-sm text-gray-600 italic leading-relaxed">
                            This self-assessment provides initial guidance. Individual risks and requirements should be reviewed before implementation.
                        </p>
                    </div>

                    {/* SVC-05 22 Dec 2A — Should You Buy AI Software or Build a Custom AI Solution? */}
                    <div className="mt-12 rounded-3xl border border-gray-200 bg-[#FAFCFB] p-6 sm:p-10 shadow-2xs space-y-6">
                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2D6A4F]">
                                Should You Buy AI Software or Build a Custom AI Solution?
                            </h3>
                            <div className="flex flex-wrap gap-2" role="group" aria-label="Comparison view filter">
                                {([
                                    { id: 'both', label: 'Both options' },
                                    { id: 'buy', label: 'Existing AI Software' },
                                    { id: 'build', label: 'Custom AI Development' },
                                ] as const).map((opt) => (
                                    <button
                                        key={opt.id}
                                        type="button"
                                        aria-pressed={buyBuildView === opt.id}
                                        onClick={() => setBuyBuildView(opt.id)}
                                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                            buyBuildView === opt.id
                                                ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                : 'bg-white text-gray-700 border-gray-300 hover:border-[#2D6A4F]/50'
                                        }`}
                                    >
                                        {opt.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="hidden md:block overflow-x-auto rounded-2xl border border-gray-200 bg-white">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead className="bg-[#E8F5EE]/70 text-[#1B4332]">
                                    <tr>
                                        {buyBuildView !== 'build' && (
                                            <th scope="col" className="px-5 py-3.5 font-serif font-bold border-b border-gray-200">
                                                Existing AI Software
                                            </th>
                                        )}
                                        {buyBuildView !== 'buy' && (
                                            <th scope="col" className="px-5 py-3.5 font-serif font-bold border-b border-gray-200">
                                                Custom AI Development
                                            </th>
                                        )}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 text-gray-700">
                                    {BUY_VS_BUILD_ROWS.map((row, idx) => (
                                        <tr key={idx}>
                                            {buyBuildView !== 'build' && <td className="px-5 py-3.5">{row.buy}</td>}
                                            {buyBuildView !== 'buy' && <td className="px-5 py-3.5">{row.build}</td>}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="grid grid-cols-1 gap-3 md:hidden">
                            {BUY_VS_BUILD_ROWS.map((row, idx) => (
                                <div key={idx} className="rounded-2xl border border-gray-200 bg-white p-4 space-y-2.5">
                                    {buyBuildView !== 'build' && (
                                        <div>
                                            <div className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F]">
                                                Existing AI Software
                                            </div>
                                            <p className="text-sm text-gray-700">{row.buy}</p>
                                        </div>
                                    )}
                                    {buyBuildView !== 'buy' && (
                                        <div className={buyBuildView === 'both' ? 'pt-2 border-t border-gray-100' : ''}>
                                            <div className="text-xs font-bold uppercase tracking-wider text-gray-900">
                                                Custom AI Development
                                            </div>
                                            <p className="text-sm text-gray-700">{row.build}</p>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className="space-y-2 text-sm text-gray-600 leading-relaxed">
                            <p>
                                A hybrid approach may also be suitable. Businesses can use existing AI platforms while developing custom integrations around their internal processes.
                            </p>
                            <p>
                                The decision should consider implementation cost, data requirements, operational control and long-term maintenance.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════════════ SECTION 4.5: ILLUSTRATIVE B2B ENQUIRY PILOT ══════════════ */}
            <section
                aria-label="Illustrative Pilot: Routing B2B Enquiries for Human Review"
                className="py-16 md:py-20 bg-white relative z-10 border-t border-b border-gray-100"
            >
                <div className="container mx-auto px-4 md:px-6 max-w-5xl">
                    <div className="rounded-3xl bg-white border border-[#2D6A4F]/15 shadow-sm p-7 sm:p-10">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold mb-4">
                            Illustrative example using synthetic data. Not a client result or a claim about a live deployment.
                        </div>
                        <h2 className="font-serif text-2xl sm:text-3xl text-[#2D6A4F] font-bold mb-6">
                            Illustrative Pilot: Routing B2B Enquiries for Human Review
                        </h2>

                        <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                            <p>
                                <strong className="text-[#2D6A4F]">Example:</strong> A supplier receives enquiries with incomplete product details. Before building an AI workflow, we would map how the team checks each request, identify the information it can use, and decide which steps need human approval.
                            </p>
                            <p>
                                <strong className="text-[#2D6A4F]">Pilot boundary:</strong> Start with one enquiry channel and one agreed product-information source. Use synthetic enquiries to test category suggestions, missing-information checks and draft summaries for a reviewer. The pilot would not send quotations, promise stock or delivery, or update a customer system without separately agreed permissions.
                            </p>
                            <p>
                                <strong className="text-[#2D6A4F]">Readiness check:</strong> Confirm who owns the enquiry process, which product information is approved, what data may be retained, and whether a CRM sandbox and suitable API access are available. If CRM access is unavailable, test the review output separately and keep integration out of the pilot acceptance claim.
                            </p>
                            <p>
                                <strong className="text-[#2D6A4F]">What the decision package contains:</strong> A workflow map, access and dependency checklist, bounded pilot specification, test cases and an acceptance record. These are agreed outputs for the example, not a new universal deliverables promise.
                            </p>
                            <p>
                                <strong className="text-[#2D6A4F]">Go, refine or stop:</strong> Review whether the workflow uses the approved information, flags missing or conflicting details, routes exceptions to a person and respects access restrictions. Compare reviewer effort and completion quality with the existing process only after collecting a baseline. Agree numerical thresholds before any real pilot; this example claims no measured saving or accuracy result.
                            </p>
                        </div>

                        {/* SVC-05 D23 GEO-02 — Vendor handover portability before vendor selection */}
                        <div className="mt-6 rounded-2xl border border-[#C8E6DA] bg-[#F4FAF7]/65 p-5 space-y-4">
                            <div className="flex flex-wrap items-start justify-between gap-2">
                                <div className="space-y-1 max-w-3xl">
                                    <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                                        Illustrative example · Select an asset
                                    </span>
                                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#2D6A4F]">
                                        If we change AI vendors after a pilot, which prompts, evaluation sets and workflows can we take with us?
                                    </h3>
                                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                        For a Delhi AI pilot, list the prompts, evaluation sets and workflow configurations you will need at handover. Confirm rights and export formats before choosing a vendor.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setHandoverAssetChoice(null)}
                                    className="px-3 py-1 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    Reset
                                </button>
                            </div>

                            <div className="flex flex-wrap gap-2" role="group" aria-label="Select pilot handover asset">
                                {([
                                    { id: 'prompts', label: 'Client-authored prompts' },
                                    { id: 'licensed', label: 'Licensed evaluation set' },
                                ] as const).map((opt) => (
                                    <button
                                        key={opt.id}
                                        type="button"
                                        aria-pressed={handoverAssetChoice === opt.id}
                                        onClick={() => setHandoverAssetChoice(opt.id)}
                                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                            handoverAssetChoice === opt.id
                                                ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                : 'bg-white text-gray-800 border-gray-200 hover:border-[#2D6A4F]/50'
                                        }`}
                                    >
                                        {opt.label}
                                    </button>
                                ))}
                            </div>

                            {handoverAssetChoice && (
                                <div aria-live="polite" className="rounded-xl border-l-4 border-[#2D6A4F] bg-white px-4 py-3 text-xs sm:text-sm font-medium text-[#1B4332]">
                                    {HANDOVER_ASSET_RESULTS[handoverAssetChoice]}
                                </div>
                            )}

                            <div>
                                <Link
                                    to="/contact?service=ai-consulting"
                                    state={{ smartEnquiryService: 'ai-consulting' }}
                                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#2D6A4F] underline underline-offset-4 hover:text-[#1B4332]"
                                >
                                    Plan a vendor handover <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════════════ SECTION 4.75: WHO CONTROLS YOUR AI SYSTEM? (RESPONSIBILITY MATRIX + NCR 5A) ══════════════ */}
            <section
                id="who-controls-ai"
                aria-label="Who Controls Your AI System?"
                className="scroll-mt-24 py-16 md:py-20 bg-white relative z-10 border-b border-gray-100"
            >
                <div className="container mx-auto px-4 md:px-6 max-w-5xl">
                    <div className="rounded-3xl border border-[#C8E6DA] bg-[#F4FAF7]/60 p-6 sm:p-10 shadow-xs space-y-6">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="space-y-2 max-w-3xl">
                                <span className="inline-flex px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                                    Illustrative example · Synthetic data
                                </span>
                                <h2 className="font-serif text-2xl sm:text-3xl text-[#2D6A4F] font-bold">
                                    Who Controls Your AI System?
                                </h2>
                                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                    Define which decisions AI can make, which actions require human approval, who reviews exceptions and when the system should be paused.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => {
                                    setSelectedResponsibilityIdx(0);
                                    setSelectedControlMode('Allowed');
                                }}
                                className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                            >
                                Reset
                            </button>
                        </div>

                        <div className="rounded-2xl border border-[#C8E6DA] bg-white p-4 sm:p-5 space-y-3">
                            <div role="group" aria-label="AI action control levels" className="flex flex-wrap gap-2">
                                {(['Allowed', 'Human Approval Required', 'Blocked'] as const).map((mode) => {
                                    const active = selectedControlMode === mode;
                                    return (
                                        <button
                                            key={mode}
                                            type="button"
                                            aria-pressed={active}
                                            onClick={() => setSelectedControlMode(mode)}
                                            className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                                active
                                                    ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                    : 'bg-[#FAFCFB] text-gray-800 border-gray-200 hover:border-[#2D6A4F]/50'
                                            }`}
                                        >
                                            {mode}
                                        </button>
                                    );
                                })}
                            </div>
                            <div aria-live="polite" className="rounded-xl bg-[#F4FAF7] border border-[#C8E6DA] px-4 py-3 text-xs sm:text-sm">
                                <span className="font-bold text-[#2D6A4F]">{selectedControlMode}: </span>
                                <span className="text-gray-800">{CONTROL_PERMISSION_MODES[selectedControlMode]}</span>
                            </div>
                            <div className="rounded-xl bg-amber-50/70 border border-amber-200 px-4 py-2.5 text-xs text-amber-950">
                                <strong>Pause rule:</strong> If access checks fail, pause automation and route the case to the support lead.
                            </div>
                        </div>

                        <div className="text-sm font-serif font-bold text-[#1B4332]">
                            Illustrative AI Responsibility Matrix
                        </div>

                        <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead className="bg-[#E8F5EE]/70 text-[#1B4332]">
                                    <tr>
                                        <th scope="col" className="px-4 py-3 font-semibold border-b border-gray-200">Business activity</th>
                                        <th scope="col" className="px-4 py-3 font-semibold border-b border-gray-200">AI responsibility</th>
                                        <th scope="col" className="px-4 py-3 font-semibold border-b border-gray-200">Human responsibility</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 text-gray-700">
                                    {RESPONSIBILITY_ROWS.map((row, idx) => {
                                        const isSelected = selectedResponsibilityIdx === idx;
                                        return (
                                            <tr
                                                key={row.activity}
                                                className={isSelected ? 'bg-[#E8F5EE]/75' : 'hover:bg-[#FAFCFB]'}
                                            >
                                                <td className="px-4 py-3 font-semibold text-gray-900">
                                                    <button
                                                        type="button"
                                                        aria-pressed={isSelected}
                                                        onClick={() => setSelectedResponsibilityIdx(idx)}
                                                        className={`text-left underline underline-offset-4 decoration-[#2D6A4F]/40 hover:text-[#2D6A4F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] rounded ${
                                                            isSelected ? 'text-[#1B4332] font-bold' : 'text-gray-900'
                                                        }`}
                                                    >
                                                        {row.activity}
                                                    </button>
                                                </td>
                                                <td className="px-4 py-3">{row.ai}</td>
                                                <td className="px-4 py-3 font-medium text-[#1B4332]">{row.human}</td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        <div
                            aria-live="polite"
                            className="rounded-xl border border-[#C8E6DA] bg-white p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm"
                        >
                            <div>
                                <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500">Selected Activity</div>
                                <div className="font-semibold text-gray-900 mt-0.5">{RESPONSIBILITY_ROWS[selectedResponsibilityIdx].activity}</div>
                            </div>
                            <div>
                                <div className="text-[11px] font-bold uppercase tracking-wider text-[#2D6A4F]">AI Responsibility</div>
                                <div className="font-medium text-gray-800 mt-0.5">{RESPONSIBILITY_ROWS[selectedResponsibilityIdx].ai}</div>
                            </div>
                            <div>
                                <div className="text-[11px] font-bold uppercase tracking-wider text-[#1B4332]">Human Responsibility</div>
                                <div className="font-semibold text-[#1B4332] mt-0.5">{RESPONSIBILITY_ROWS[selectedResponsibilityIdx].human}</div>
                            </div>
                        </div>

                        <p className="text-xs sm:text-sm text-gray-500 italic">
                            Illustrative example only. Actual permissions and responsibilities depend on the agreed implementation scope.
                        </p>

                        {/* SVC-05 NCR buyer demo 6A — Who should approve an AI workflow before it goes live? */}
                        <div className="pt-6 border-t border-[#C8E6DA] space-y-5">
                            <div className="flex flex-wrap items-start justify-between gap-3">
                                <div className="space-y-2 max-w-3xl">
                                    <span className="inline-flex px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                                        Readiness sample · Sample data
                                    </span>
                                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F]">
                                        Who should approve an AI workflow before it goes live?
                                    </h3>
                                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                        Build a sample AI risk register for a Gurugram operations team. Change the data type and decision rights to see where a human checkpoint belongs.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={resetRiskRegisterDemo}
                                    className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    Reset
                                </button>
                            </div>

                            <div className="rounded-2xl border border-[#C8E6DA] bg-white p-5 sm:p-6 space-y-5">
                                <div className="font-serif text-lg font-bold text-gray-900">
                                    Build one risk register entry
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div>
                                        <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2">
                                            Use case
                                        </div>
                                        <div className="flex flex-wrap gap-2" role="group" aria-label="Risk register use case">
                                            {([
                                                { id: 'support', label: 'Support reply' },
                                                { id: 'invoice', label: 'Invoice routing' },
                                            ] as const).map((opt) => (
                                                <button
                                                    key={opt.id}
                                                    type="button"
                                                    aria-pressed={riskUseCase === opt.id}
                                                    onClick={() => setRiskUseCase(opt.id)}
                                                    className={`flex-1 min-w-[115px] px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                                        riskUseCase === opt.id
                                                            ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                            : 'bg-[#FAFCFB] text-gray-800 border-gray-200 hover:border-[#2D6A4F]/50'
                                                    }`}
                                                >
                                                    {opt.label}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2">
                                            Source material
                                        </div>
                                        <div className="flex flex-wrap gap-2" role="group" aria-label="Risk register source material">
                                            {([
                                                { id: 'synthetic', label: 'Synthetic data' },
                                                { id: 'customer', label: 'Customer records' },
                                            ] as const).map((opt) => (
                                                <button
                                                    key={opt.id}
                                                    type="button"
                                                    aria-pressed={riskDataType === opt.id}
                                                    onClick={() => setRiskDataType(opt.id)}
                                                    className={`flex-1 min-w-[115px] px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                                        riskDataType === opt.id
                                                            ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                            : 'bg-[#FAFCFB] text-gray-800 border-gray-200 hover:border-[#2D6A4F]/50'
                                                    }`}
                                                >
                                                    {opt.label}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2">
                                            Decision rights
                                        </div>
                                        <div className="flex flex-wrap gap-2" role="group" aria-label="Risk register decision rights">
                                            {([
                                                { id: 'draft', label: 'Draft only' },
                                                { id: 'automatic', label: 'Act automatically' },
                                            ] as const).map((opt) => (
                                                <button
                                                    key={opt.id}
                                                    type="button"
                                                    aria-pressed={riskDecisionRights === opt.id}
                                                    onClick={() => setRiskDecisionRights(opt.id)}
                                                    className={`flex-1 min-w-[115px] px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                                        riskDecisionRights === opt.id
                                                            ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                            : 'bg-[#FAFCFB] text-gray-800 border-gray-200 hover:border-[#2D6A4F]/50'
                                                    }`}
                                                >
                                                    {opt.label}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div aria-live="polite" className="rounded-2xl bg-[#103F35] text-white p-5 sm:p-6 space-y-3 shadow-sm">
                                    <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-200/90">
                                        Illustrative review status
                                    </div>
                                    <div className={`font-serif text-xl sm:text-2xl font-bold ${isRiskPause ? 'text-amber-300' : 'text-[#D8FD87]'}`}>
                                        {riskReviewStatus}
                                    </div>
                                    <div className="divide-y divide-white/15 text-xs sm:text-sm">
                                        <div className="py-2 flex justify-between gap-2">
                                            <span className="text-emerald-100/85">Owner</span>
                                            <strong>{riskUseCase === 'invoice' ? 'Finance operations lead' : 'Support lead'}</strong>
                                        </div>
                                        <div className="py-2 flex justify-between gap-2">
                                            <span className="text-emerald-100/85">Proposed action</span>
                                            <strong>
                                                {riskUseCase === 'invoice'
                                                    ? riskDecisionRights === 'automatic'
                                                        ? 'Route an invoice'
                                                        : 'Suggest a queue'
                                                    : riskDecisionRights === 'automatic'
                                                        ? 'Send a reply'
                                                        : 'Draft a reply'}
                                            </strong>
                                        </div>
                                        <div className="py-2 flex justify-between gap-2">
                                            <span className="text-emerald-100/85">Data review</span>
                                            <strong>
                                                {riskDataType === 'customer'
                                                    ? 'Check permission and retention'
                                                    : 'Keep pilot data isolated'}
                                            </strong>
                                        </div>
                                    </div>
                                    <p className="text-xs sm:text-sm text-emerald-50/90 leading-relaxed pt-1">
                                        {isRiskPause
                                            ? 'Block automatic actions until access, escalation and rollback tests pass.'
                                            : riskDecisionRights === 'automatic'
                                                ? 'Test the stop control with synthetic inputs before wider access.'
                                                : riskDataType === 'customer'
                                                    ? 'Restrict access and require a named reviewer before use.'
                                                    : 'A reviewer checks every proposed output before use.'}
                                    </p>
                                </div>

                                <ShadowAiAssessmentDemo />

                                <p className="text-xs text-gray-500">
                                    Example decision rules for planning. This is not a compliance certification.
                                </p>

                                <div>
                                    <Link
                                        to="/contact?service=ai-consulting"
                                        state={{
                                            smartEnquiryService: 'ai-consulting',
                                            smartEnquiryPrompt: 'Which teams own the data, approve decisions and handle exceptions?',
                                        }}
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                    >
                                        Plan a governance review <ArrowRight className="w-3.5 h-3.5" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════════════ SECTION 5: IMPLEMENTATION SCENARIOS ══════════════ */}
            <section aria-label="Common AI implementation scenarios" className="py-20 bg-brand-light-bg relative z-10">
                <div className="container mx-auto px-4 md:px-6 max-w-6xl">
                    <div className="text-center max-w-3xl mx-auto mb-14">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-3">
                            <Layers className="w-3.5 h-3.5" />
                            Practical Applications
                        </div>
                        <h2 className="font-serif text-3xl sm:text-4xl text-[#2D6A4F] font-bold mb-4">
                            Common AI implementation scenarios
                        </h2>
                        <p className="text-xs sm:text-sm text-gray-500 italic max-w-xl mx-auto">
                            The examples below are illustrative possibilities, not claims about completed customer projects.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {SCENARIOS.map((item, idx) => (
                            <SpotlightCard
                                key={idx}
                                className={`rounded-2xl md:rounded-3xl border p-6 sm:p-8 transition-all duration-300 ${item.bg} ${item.border} hover:-translate-y-1 hover:shadow-lg`}
                                spotlightColor="rgba(45, 106, 79, 0.03)"
                            >
                                <div className="flex gap-4 items-start">
                                    <div className="w-12 h-12 rounded-xl bg-white/80 border border-gray-200/50 flex items-center justify-center flex-shrink-0 shadow-xs">
                                        <img src={item.icon} alt={item.title} className="w-6 h-6 object-contain" width={24} height={24} loading="lazy" />
                                    </div>
                                    <div>
                                        <h3 className={`font-serif text-lg sm:text-xl font-bold mb-2 ${item.titleColor}`}>
                                            {item.title}
                                        </h3>
                                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                            {item.desc}
                                        </p>
                                    </div>
                                </div>
                            </SpotlightCard>
                        ))}
                    </div>
                </div>
            </section>

            {/* ══════════════ SECTION 6: IN-HOUSE PRODUCT SHOWCASE (TOSMI AI) ══════════════ */}
            <section aria-label="In-house AI product example: TOSMI AI" className="py-16 bg-white relative z-10 border-y border-gray-100">
                <div className="container mx-auto px-4 md:px-6 max-w-4xl">
                    <div className="rounded-3xl p-8 sm:p-12 border border-[#BAE6FD] bg-gradient-to-br from-[#F0F9FF] via-white to-[#F0FDF4] shadow-sm relative overflow-hidden">
                        <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
                            <div className="max-w-xl">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E0F2FE] text-[#0284C7] text-xs font-bold uppercase tracking-wider mb-3">
                                    <Bot className="w-3.5 h-3.5" />
                                    In-House Product Engineering
                                </div>
                                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                                    In-house AI product example: TOSMI AI
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
                                    Frostrek AI developed TOSMI AI to help businesses respond to customer enquiries, capture leads and book meetings. It shows how a customer conversation can lead to a specific action.{' '}
                                    <a
                                        href="https://tosmi.ai/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-semibold text-[#0284C7] hover:underline inline-flex items-center gap-0.5"
                                    >
                                        Visit tosmi.ai <ExternalLink className="w-3 h-3" />
                                    </a>
                                </p>
                                <p className="text-[11px] sm:text-xs text-gray-500 italic border-l-2 border-[#0284C7] pl-3 py-1">
                                    This is an in-house product showcase—not an external client case study, independent proof of consulting outcomes, or a claim of guaranteed business results.
                                </p>
                            </div>
                            <div className="flex-shrink-0">
                                <Link
                                    to="/products/tosmi-ai"
                                    className="px-6 py-3 rounded-full bg-white text-[#0284C7] border border-[#BAE6FD] font-semibold text-xs sm:text-sm hover:bg-[#F0F9FF] transition-all shadow-xs inline-flex items-center gap-2"
                                >
                                    View the TOSMI AI overview <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════════════ SECTION 7: DESIGNED FOR BUSINESS & TECHNICAL TEAMS ══════════════ */}
            <section aria-label="Designed for business and technical teams" className="py-20 bg-brand-light-bg relative z-10">
                <div className="container mx-auto px-4 md:px-6 max-w-5xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                        <div className="space-y-4">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider">
                                <Cpu className="w-3.5 h-3.5" />
                                Stakeholder Alignment
                            </div>
                            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#2D6A4F] font-bold leading-tight">
                                Designed for business and technical teams
                            </h2>
                            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                Business leaders need to understand the likely operational value, dependencies and delivery decisions. Technical teams need clarity on data boundaries, APIs, security controls, test cases and ownership. A useful AI roadmap aligns both groups around the same scope.
                            </p>
                            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                                Frostrek can work end-to-end, from discovery through development and deployment, or provide a roadmap for a client’s existing engineering team. Our approach is designed to help growing international businesses move from uncertainty to implementation without forcing every company toward the same AI stack.
                            </p>
                        </div>

                        {/* Measurement Framework Callout */}
                        <div className="p-8 rounded-3xl bg-white border border-gray-200/90 shadow-sm space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-[#E8F5EE] text-[#2D6A4F] flex items-center justify-center">
                                    <LineChart className="w-5 h-5" />
                                </div>
                                <h3 className="font-serif text-lg font-bold text-gray-900">
                                    How we measure whether a pilot is working
                                </h3>
                            </div>
                            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                Success measures should match the workflow. Examples include response quality against an approved rubric, time spent on a repeatable task, escalation accuracy, rework frequency, handoff completeness, or user adoption.
                            </p>
                            <p className="text-xs text-gray-500 italic border-t border-gray-100 pt-3">
                                A baseline and evaluation method should be agreed before results are interpreted. Outcomes depend on the use case and implementation; no universal improvement percentage is promised.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════════════ SECTION 7.25: CONSULTING DELIVERABLES & ASSESSMENT CTA (SVC-05 SEO 2A) ══════════════ */}
            <section
                aria-label="What will you receive from an AI consulting engagement?"
                className="py-16 bg-white relative z-10 border-t border-gray-100"
            >
                <div className="container mx-auto px-4 md:px-6 max-w-4xl space-y-10">
                    <div className="rounded-3xl border border-[#C8E6DA] bg-[#F4FAF7]/70 p-7 sm:p-10 shadow-xs space-y-5">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider">
                            <FileCheck className="w-3.5 h-3.5" />
                            Consulting Deliverables
                        </div>
                        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2D6A4F]">
                            What will you receive from an AI consulting engagement?
                        </h2>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                            Depending on your business needs, Frostrek AI can prepare a prioritized list of AI opportunities, a review of your existing systems and data, an implementation cost estimate, and a pilot plan with measurable success criteria. Your team can use these deliverables to decide what to build, what to buy and where human oversight is needed.
                        </p>
                        <div>
                            <Link
                                to="/contact?service=ai-consulting"
                                state={{ smartEnquiryService: 'ai-consulting' }}
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2D6A4F] text-white text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                            >
                                Request an AI Consulting Assessment <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>

                    {/* SVC-05 NCR evening buyer gap 5A — AI Feasibility Assessment for Manufacturing Businesses */}
                    <div
                        aria-label="AI Feasibility Assessment for Manufacturing Businesses"
                        className="rounded-3xl border border-[#C8E6DA] bg-white p-7 sm:p-10 shadow-xs space-y-6"
                    >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="space-y-2 max-w-3xl">
                                <span className="inline-flex px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                                    Synthetic example. Sample data only. No live customer data or transactions.
                                </span>
                                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2D6A4F]">
                                    AI Feasibility Assessment for Manufacturing Businesses
                                </h2>
                                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                    Before investing in AI, manufacturers in Delhi NCR can compare potential use cases against data availability, operational impact, integration requirements and implementation risk. This assessment helps decision-makers identify which opportunity is suitable for a controlled pilot and which needs further preparation.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setMfgUseCase('Production report automation')}
                                className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                            >
                                Reset
                            </button>
                        </div>

                        <div className="rounded-2xl border border-gray-200 bg-[#F4FAF7]/60 p-5 sm:p-6 space-y-4">
                            <h3 className="font-serif text-lg sm:text-xl font-bold text-gray-900">
                                Which AI Project Should You Start First?
                            </h3>
                            <p className="text-xs sm:text-sm text-gray-600">
                                Choose each use case to compare example data readiness and a suggested next decision. No guaranteed outcome.
                            </p>

                            <label className="block space-y-1.5 text-xs font-semibold text-gray-700">
                                <span>Use case</span>
                                <select
                                    value={mfgUseCase}
                                    onChange={(e) =>
                                        setMfgUseCase(
                                            e.target.value as
                                                | 'Production report automation'
                                                | 'Equipment downtime prediction'
                                                | 'Quality defect detection'
                                                | 'Purchase order processing'
                                        )
                                    }
                                    className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    <option value="Production report automation">Production report automation</option>
                                    <option value="Equipment downtime prediction">Equipment downtime prediction</option>
                                    <option value="Quality defect detection">Quality defect detection</option>
                                    <option value="Purchase order processing">Purchase order processing</option>
                                </select>
                            </label>

                            <output
                                aria-live="polite"
                                className="block rounded-xl border-l-4 border-[#2D6A4F] bg-white px-4 py-3 text-sm font-semibold text-[#1B4332]"
                            >
                                {MFG_FEASIBILITY_MAP[mfgUseCase]}
                            </output>

                            <div>
                                <Link
                                    to="/contact?service=ai-consulting"
                                    state={{
                                        smartEnquiryService: 'ai-consulting',
                                        smartEnquiryPrompt: 'Which AI Project Should You Start First?',
                                    }}
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    Assess Your Manufacturing AI Opportunities <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════════════ SECTION 7.5: IS AI AUTOMATION WORTH THE INVESTMENT? (SVC-05 3A) ══════════════ */}
            <section
                aria-label="Is AI Automation Worth the Investment?"
                className="py-16 md:py-20 bg-white relative z-10 border-t border-gray-100"
            >
                <div className="container mx-auto px-4 md:px-6 max-w-4xl space-y-10">
                    {/* SVC-05 Visual — Readiness Matrix & Governance Boundary */}
                    <ServiceVisualCard
                        src="/images/services/ai-consulting-readiness.png"
                        alt="A readiness matrix compares three AI pilots by business value and data readiness."
                        caption="Start with a bounded pilot and keep approvals with people."
                        exampleText="Start with invoice triage because the data is ready and the business value is high. Prepare the data for demand forecasting and revisit meeting summaries later."
                    />

                    <div className="rounded-3xl border border-[#C8E6DA] bg-[#F4FAF7]/60 p-6 sm:p-10 shadow-xs space-y-6">
                        <div className="space-y-2">
                            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#2D6A4F]">
                                Is AI Automation Worth the Investment?
                            </h2>
                            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                Estimate the potential value of automating a repetitive business process before committing to development.
                            </p>
                        </div>

                        <div className="rounded-2xl bg-white border border-gray-200 p-5 sm:p-7 space-y-6">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <h3 className="font-serif text-lg sm:text-xl font-bold text-gray-900">
                                    Illustrative AI Business Value Calculator
                                </h3>
                                <button
                                    type="button"
                                    onClick={handleResetCalculator}
                                    className="px-4 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    Reset
                                </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <label className="block space-y-1 text-xs font-semibold text-gray-700">
                                    <span>Monthly enquiries (count)</span>
                                    <input
                                        type="number"
                                        inputMode="numeric"
                                        min={0}
                                        step={1}
                                        value={monthlyEnquiries}
                                        onChange={(e) => setMonthlyEnquiries(e.target.value)}
                                        className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                    />
                                </label>
                                <label className="block space-y-1 text-xs font-semibold text-gray-700">
                                    <span>Current handling time (minutes per enquiry)</span>
                                    <input
                                        type="number"
                                        inputMode="decimal"
                                        min={0}
                                        step="any"
                                        value={handlingMinutes}
                                        onChange={(e) => setHandlingMinutes(e.target.value)}
                                        className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                    />
                                </label>
                                <label className="block space-y-1 text-xs font-semibold text-gray-700">
                                    <span>Estimated time saved per enquiry (minutes)</span>
                                    <input
                                        type="number"
                                        inputMode="decimal"
                                        min={0}
                                        step="any"
                                        value={savedMinutes}
                                        onChange={(e) => setSavedMinutes(e.target.value)}
                                        className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                    />
                                </label>
                                <label className="block space-y-1 text-xs font-semibold text-gray-700">
                                    <span>Staff cost per hour (₹)</span>
                                    <input
                                        type="number"
                                        inputMode="decimal"
                                        min={0}
                                        step="any"
                                        value={hourlyStaffCost}
                                        onChange={(e) => setHourlyStaffCost(e.target.value)}
                                        className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                    />
                                </label>
                                <label className="block space-y-1 text-xs font-semibold text-gray-700">
                                    <span>Monthly AI operating cost (₹)</span>
                                    <input
                                        type="number"
                                        inputMode="decimal"
                                        min={0}
                                        step="any"
                                        value={monthlyAiCost}
                                        onChange={(e) => setMonthlyAiCost(e.target.value)}
                                        className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                    />
                                </label>
                                <label className="block space-y-1 text-xs font-semibold text-gray-700">
                                    <span>Initial implementation cost (₹)</span>
                                    <input
                                        type="number"
                                        inputMode="decimal"
                                        min={0}
                                        step="any"
                                        value={initialCost}
                                        onChange={(e) => setInitialCost(e.target.value)}
                                        className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                    />
                                </label>
                            </div>

                            <div aria-live="polite" className="rounded-2xl bg-[#0b3040] text-white p-5 space-y-3">
                                <div className="text-xs font-bold uppercase tracking-wider text-[#96f2d7]">
                                    Illustrative results
                                </div>
                                {!calcResult.valid ? (
                                    <ul className="list-disc pl-5 space-y-1 text-sm text-amber-200">
                                        {calcResult.errors.map((err) => (
                                            <li key={err}>{err}</li>
                                        ))}
                                    </ul>
                                ) : (
                                    <ul className="space-y-1.5 text-sm">
                                        <li>
                                            Monthly time saved — <strong>{Number(calcResult.hoursSaved.toFixed(2))} hours</strong>
                                        </li>
                                        <li>
                                            Monthly capacity value — <strong>{formatInr(calcResult.capacityValue)}</strong>
                                        </li>
                                        <li>
                                            Net monthly capacity value — <strong>{formatInr(calcResult.netValue)}</strong>
                                        </li>
                                        <li>
                                            {calcResult.paybackMonths !== null ? (
                                                <>
                                                    Estimated payback period —{' '}
                                                    <strong>
                                                        {Number.isInteger(calcResult.paybackMonths)
                                                            ? calcResult.paybackMonths
                                                            : calcResult.paybackMonths.toFixed(1).replace(/\.0$/, '')}{' '}
                                                        months
                                                    </strong>
                                                    , if the full capacity value translates into financial savings.
                                                </>
                                            ) : (
                                                <strong>No payback at these inputs</strong>
                                            )}
                                        </li>
                                    </ul>
                                )}
                            </div>

                            <p className="text-xs sm:text-sm text-gray-500">
                                These figures are hypothetical. Time saved does not automatically translate to cash savings. Actual business value depends on adoption, operating costs, review requirements and how recovered capacity is used.
                            </p>

                            {/* GEO-02 Buyer example 5A — Immediately below Business Value Calculator result */}
                            <div className="rounded-xl border border-[#C8E6DA] bg-[#F4FAF7] p-4 sm:p-5 space-y-1.5">
                                <h4 className="font-serif text-base sm:text-lg font-bold text-[#2D6A4F]">
                                    How will you know whether the pilot worked?
                                </h4>
                                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                                    For an invoice pilot, compare staff minutes per approved invoice before and after the trial. Include time spent correcting mistakes. Ask the finance lead to check error rates before expanding the pilot.
                                </p>
                            </div>

                            {/* SVC-05 — Stage 3 AI Pilot Review Demo (below pilot measurement example, before next CTA) */}
                            <PilotReviewDemo />
                        </div>

                        <div>
                            <Link
                                to="/contact?service=ai-consulting"
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2D6A4F] text-white text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-sm"
                            >
                                Discuss Your AI Business Case <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>

                    {/* SVC-05 NCR 5 Demo #4 — Should a Gurgaon team build or buy an AI tool? */}
                    <div
                        id="svc05-build-buy-calculator"
                        className="rounded-3xl border border-[#C8E6DA] bg-white p-6 sm:p-9 shadow-xs space-y-5"
                    >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="space-y-1">
                                <div className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F]">
                                    Illustrative example · Year-one cost comparison
                                </div>
                                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2D6A4F]">
                                    Should a Gurgaon team build or buy an AI tool?
                                </h3>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    Compare year-one setup, monthly subscriptions, hosting and per-request usage fees as your volume scales.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setBuildBuyInputs(DEFAULT_BUILD_BUY)}
                                className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                            >
                                Reset
                            </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            <label className="space-y-1 text-xs font-semibold text-gray-700">
                                <span>Buy setup cost (₹)</span>
                                <input
                                    type="number"
                                    min={0}
                                    value={buildBuyInputs.buySetup}
                                    onChange={(e) =>
                                        setBuildBuyInputs((prev) => ({ ...prev, buySetup: Number(e.target.value) || 0 }))
                                    }
                                    className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                />
                            </label>
                            <label className="space-y-1 text-xs font-semibold text-gray-700">
                                <span>Build development cost (₹)</span>
                                <input
                                    type="number"
                                    min={0}
                                    value={buildBuyInputs.buildDev}
                                    onChange={(e) =>
                                        setBuildBuyInputs((prev) => ({ ...prev, buildDev: Number(e.target.value) || 0 }))
                                    }
                                    className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                />
                            </label>
                            <label className="space-y-1 text-xs font-semibold text-gray-700">
                                <span>Buy monthly subscription (₹)</span>
                                <input
                                    type="number"
                                    min={0}
                                    value={buildBuyInputs.buyMonth}
                                    onChange={(e) =>
                                        setBuildBuyInputs((prev) => ({ ...prev, buyMonth: Number(e.target.value) || 0 }))
                                    }
                                    className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                />
                            </label>
                            <label className="space-y-1 text-xs font-semibold text-gray-700">
                                <span>Build monthly infra cost (₹)</span>
                                <input
                                    type="number"
                                    min={0}
                                    value={buildBuyInputs.buildMonth}
                                    onChange={(e) =>
                                        setBuildBuyInputs((prev) => ({ ...prev, buildMonth: Number(e.target.value) || 0 }))
                                    }
                                    className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                />
                            </label>
                            <label className="space-y-1 text-xs font-semibold text-gray-700">
                                <span>Buy cost per request (₹)</span>
                                <input
                                    type="number"
                                    min={0}
                                    step="0.5"
                                    value={buildBuyInputs.buyPerReq}
                                    onChange={(e) =>
                                        setBuildBuyInputs((prev) => ({ ...prev, buyPerReq: Number(e.target.value) || 0 }))
                                    }
                                    className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                />
                            </label>
                            <label className="space-y-1 text-xs font-semibold text-gray-700">
                                <span>Build cost per request (₹)</span>
                                <input
                                    type="number"
                                    min={0}
                                    step="0.5"
                                    value={buildBuyInputs.buildPerReq}
                                    onChange={(e) =>
                                        setBuildBuyInputs((prev) => ({ ...prev, buildPerReq: Number(e.target.value) || 0 }))
                                    }
                                    className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                />
                            </label>
                            <label className="space-y-1 text-xs font-semibold text-gray-700 sm:col-span-2">
                                <span>Monthly requests</span>
                                <div className="flex flex-wrap items-center gap-2">
                                    <input
                                        type="number"
                                        min={0}
                                        value={buildBuyInputs.volume}
                                        onChange={(e) =>
                                            setBuildBuyInputs((prev) => ({ ...prev, volume: Number(e.target.value) || 0 }))
                                        }
                                        className="flex-1 min-w-[120px] rounded-xl border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                    />
                                    <button
                                        type="button"
                                        disabled={!buildBuyComparison.canDouble}
                                        onClick={() =>
                                            setBuildBuyInputs((prev) => ({ ...prev, volume: prev.volume * 2 }))
                                        }
                                        className="px-4 py-2 rounded-xl bg-[#2D6A4F] text-white text-xs font-semibold hover:bg-[#1B4332] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
                                    >
                                        Double volume
                                    </button>
                                </div>
                            </label>
                        </div>

                        <div
                            aria-live="polite"
                            className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl bg-[#F4FAF7] border border-[#C8E6DA] p-4 sm:p-5"
                        >
                            <div>
                                <div className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                                    Buy (Year 1 total)
                                </div>
                                <div
                                    data-testid="svc05-buy-total"
                                    className="font-serif text-2xl font-bold text-[#103F35]"
                                >
                                    Buy {buildBuyComparison.buyLabel}
                                </div>
                            </div>
                            <div>
                                <div className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                                    Build (Year 1 total)
                                </div>
                                <div
                                    data-testid="svc05-build-total"
                                    className="font-serif text-2xl font-bold text-[#2D6A4F]"
                                >
                                    Build {buildBuyComparison.buildLabel}
                                </div>
                            </div>
                            <p
                                data-testid="svc05-build-buy-summary"
                                className="sm:col-span-2 text-sm font-semibold text-[#1B4332]"
                            >
                                {buildBuyComparison.summary}
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <p className="text-xs text-gray-500">
                                Illustrative inputs only. Final licensing, model token usage and maintenance costs are reviewed in your scoping call.
                            </p>
                            <Link
                                to="/contact?service=ai-consulting"
                                state={{
                                    smartEnquiryService: 'ai-consulting',
                                    smartEnquiryPrompt: 'Should a Gurgaon team build or buy an AI tool?',
                                }}
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors"
                            >
                                Compare my AI options <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════════════ SECTION 8: 9 FAQS ══════════════ */}
            <section
                id="ai-consulting-faq"
                aria-label="Frequently asked questions about AI consulting"
                className="py-20 bg-white relative z-10 border-y border-gray-100"
            >
                <div className="container mx-auto px-4 md:px-6 max-w-4xl">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-3">
                            <HelpCircle className="w-3.5 h-3.5" />
                            Direct Answers
                        </div>
                        <h2 className="font-serif text-3xl sm:text-4xl text-gray-900 font-bold mb-3">
                            Frequently asked questions
                        </h2>
                        <p className="text-xs sm:text-sm text-gray-500">
                            Clear, practical answers regarding scope, timelines, pricing, and system integration.
                        </p>

                        {/* Search Bar */}
                        <div className="relative w-full max-w-md mx-auto mt-6">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search consulting questions..."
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
                    </div>

                    {filteredFaqs.length === 0 ? (
                        <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
                            <p className="text-gray-500 text-sm">No questions match "{faqSearch}". Try different keywords.</p>
                        </div>
                    ) : (
                        <div className="space-y-4" itemScope itemType="https://schema.org/FAQPage">
                            {filteredFaqs.map((faq, idx) => {
                                const isOpen = openFaq === idx;
                                const originalIndex = FAQS.findIndex(f => f.q === faq.q);
                                const themeIndex = originalIndex >= 0 ? originalIndex : idx;
                                const theme = FAQ_THEMES[themeIndex % FAQ_THEMES.length];

                                return (
                                    <motion.div
                                        key={faq.q}
                                        initial={{ opacity: 0, y: 15 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.35, delay: (idx % 6) * 0.04 }}
                                        className={`rounded-2xl border transition-all duration-500 bg-white group ${theme.border} ${theme.hoverBorder} ${isOpen ? `${theme.activeBorder} ${theme.shadow}` : 'hover:shadow-lg'
                                            }`}
                                        itemScope
                                        itemProp="mainEntity"
                                        itemType="https://schema.org/Question"
                                    >
                                        <button
                                            id={`faq-consulting-${idx}`}
                                            onClick={() => setOpenFaq(isOpen ? null : idx)}
                                            className="w-full px-6 py-5 md:py-6 flex items-center justify-between gap-4 text-left focus:outline-none"
                                            aria-expanded={isOpen}
                                            aria-controls={`faq-answer-consulting-${idx}`}
                                        >
                                            <div className="flex items-center gap-4 md:gap-6">
                                                <span className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold border transition-colors duration-300 ${theme.badgeBg} ${theme.badgeText} ${theme.badgeBorder}`}>
                                                    {String(themeIndex + 1).padStart(2, '0')}
                                                </span>
                                                <span
                                                    className={`font-serif text-[18px] sm:text-[20px] font-medium transition-colors duration-300 ${isOpen ? theme.activeQuestionText : theme.questionText
                                                        }`}
                                                    itemProp="name"
                                                >
                                                    {faq.q}
                                                </span>
                                            </div>
                                            <div
                                                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 border ${isOpen
                                                    ? `${theme.iconBgActive} ${theme.iconTextActive} border-transparent rotate-180 shadow-md`
                                                    : `${theme.iconBgInactive} ${theme.iconTextInactive} ${theme.iconBorderInactive}`
                                                    }`}
                                                aria-hidden="true"
                                            >
                                                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                                            </div>
                                        </button>

                                        <motion.div
                                            id={`faq-answer-consulting-${idx}`}
                                            initial={false}
                                            animate={{
                                                height: isOpen ? 'auto' : 0,
                                                opacity: isOpen ? 1 : 0
                                            }}
                                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                                            className="overflow-hidden"
                                            aria-hidden={!isOpen}
                                            itemScope
                                            itemProp="acceptedAnswer"
                                            itemType="https://schema.org/Answer"
                                            role="region"
                                            aria-labelledby={`faq-consulting-${idx}`}
                                        >
                                            <div className="px-6 pb-6 pt-2 md:pl-[5.5rem] leading-relaxed text-[15px] text-gray-500 max-w-prose space-y-3">
                                                {faq.bullets ? (
                                                    <>
                                                        <p>You can start with one business problem that takes too much time, creates repeated manual work or affects customer experience. Useful information includes:</p>
                                                        <ul className="list-disc pl-5 space-y-1">
                                                            {faq.bullets.map((b) => (
                                                                <li key={b}>{b}</li>
                                                            ))}
                                                        </ul>
                                                        {faq.outro && <p>{faq.outro}</p>}
                                                    </>
                                                ) : faq.tableRows ? (
                                                    <>
                                                        <p>AI consulting costs depend on the number of business processes, systems, stakeholders and technical requirements involved.</p>
                                                        <div className="overflow-x-auto rounded-xl border border-gray-200">
                                                            <table className="w-full text-left border-collapse text-xs sm:text-sm">
                                                                <thead className="bg-[#F4FAF7] text-[#2D6A4F]">
                                                                    <tr>
                                                                        <th scope="col" className="px-4 py-2.5 font-semibold border-b border-gray-200">Engagement</th>
                                                                        <th scope="col" className="px-4 py-2.5 font-semibold border-b border-gray-200">Typical scope</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody className="divide-y divide-gray-100 text-gray-700">
                                                                    {faq.tableRows.map((tr) => (
                                                                        <tr key={tr.engagement}>
                                                                            <td className="px-4 py-2.5 font-medium text-gray-900">{tr.engagement}</td>
                                                                            <td className="px-4 py-2.5">{tr.scope}</td>
                                                                        </tr>
                                                                    ))}
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                        {faq.outro && <p>{faq.outro}</p>}
                                                    </>
                                                ) : (
                                                    <p itemProp="text">{faq.a}</p>
                                                )}
                                            </div>
                                        </motion.div>
                                        {!isOpen && (
                                            <div className="sr-only" itemProp="acceptedAnswer" itemScope itemType="https://schema.org/Answer">
                                                <p itemProp="text">{faq.a}</p>
                                            </div>
                                        )}
                                    </motion.div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </section>

            {/* ══════════════ SECTION 9: CLOSING CTA ══════════════ */}
            <section className="py-20 bg-brand-light-bg relative overflow-hidden font-sans">
                <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-[1200px]">
                    <div className="max-w-4xl mx-auto bg-white p-8 sm:p-12 md:p-16 rounded-[2.5rem] border border-[#E6EFE6] shadow-[0_20px_60px_rgba(45,106,79,0.04)]">
                        <div className="flex flex-col items-center">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-4">
                                Next Step
                            </div>
                            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#2D6A4F] font-bold leading-tight mb-4">
                                Move from AI exploration to a clear next decision
                            </h2>
                            <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-2xl mb-8">
                                Tell us which business workflow you want to improve and how your team works today. Frostrek AI can help assess the opportunity, create a roadmap, develop the right solution and support deployment. The first step is a focused project discussion.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto items-center justify-center">
                                <Link
                                    to="/contact?service=ai-consulting"
                                    className="group relative w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 bg-[#2D6A4F] text-white rounded-full font-medium text-base transition-all hover:bg-[#1B4332] shadow-[0_8px_25px_rgba(45,106,79,0.2)] hover:shadow-[0_10px_35px_rgba(45,106,79,0.3)] hover:-translate-y-0.5"
                                >
                                    Discuss Your AI Project
                                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                                </Link>
                                <Link
                                    to="/solutions/ai-agents"
                                    className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-4 bg-white text-[#2D6A4F] rounded-full font-medium text-base transition-all border border-[#2D6A4F]/20 hover:bg-[#F4FAF7] hover:-translate-y-0.5 shadow-xs"
                                >
                                    Explore AI Agents
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </article>
    );
}