import { Fragment, useEffect, useRef, useState, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { scrollToFragment } from '../utils/scrollToFragment';
import { motion } from 'framer-motion';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
    ArrowRight,
    Code2,
    LayoutDashboard,
    Database,
    Cpu,
    Webhook,
    Search,
    Plus,
    Minus,
    HelpCircle,
    Bot,
    ExternalLink,
    Workflow,
    GitBranch,
    Boxes,
    Factory
} from 'lucide-react';
import CuteBackground from '../components/ui/CuteBackground';
import SpotlightCard from '../components/ui/SpotlightCard';
import SplitTextReveal from '../components/ui/SplitTextReveal';
import SEO from '../components/seo/SEO';
import ServiceVisualCard from '../components/solutions/ServiceVisualCard';
import { BatchExpiryDemo, BatchTraceabilityDemo } from '../components/solutions/Stage3BatchTwoDemos';
import { InventoryReconciliationDemo } from '../components/solutions/Stage4InternationalDemos';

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
            '@id': 'https://www.frostrek.com/solutions/custom-software-ai-integration#service',
            name: 'Custom Software Development & AI Integration for Business',
            serviceType: [
                'Custom Web Applications & Portals',
                'Operational Dashboards & Reporting',
                'CRM & ERP Integration & Workflow Automation',
                'AI-Enabled Application Features',
                'API & Systems Integration'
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
                { '@type': 'City', name: 'Manesar' },
            ],
            description: 'Build custom web apps, dashboards and CRM- or ERP-connected workflows with Frostrek AI. From development to AI integration, testing and deployment.',
            url: 'https://www.frostrek.com/solutions/custom-software-ai-integration'
        }
    ]
});

/* ────────────────────────────────── DATA ────────────────────────────────── */

const WHAT_WE_BUILD = [
    {
        title: 'Custom web applications and business portals',
        desc: 'Develop applications for teams, partners or customers when off-the-shelf tools do not match your requirements. Examples include role-based portals, approval workflows, customer-facing interfaces and internal operations tools. Functionality, access rights and data boundaries are defined for each project.',
        icon: Code2,
        color: 'text-[#0284C7]',
        bg: 'bg-[#F0F9FF]',
        border: 'border-[#BAE6FD]',
        tag: 'Web & Portals'
    },
    {
        title: 'Operational dashboards and reporting tools',
        desc: 'Bring relevant data into a usable view so teams can monitor work, review exceptions and make informed decisions. We design dashboards around agreed data sources and users rather than presenting disconnected charts without an operational purpose.',
        icon: LayoutDashboard,
        color: 'text-[#166534]',
        bg: 'bg-[#F0FDF4]',
        border: 'border-[#BBF7D0]',
        tag: 'Dashboards'
    },
    {
        title: 'CRM and ERP integration and workflow automation',
        desc: 'Connect approved CRM or ERP systems with custom applications, customer-facing tools or business workflows when suitable APIs, permissions and data access are available. Depending on the system, use cases may include enquiry routing, customer-record updates, sales-process visibility, inventory or order-data exchange, operational approvals, and human-reviewed follow-ups. Integration feasibility and supported platforms are assessed project by project.',
        icon: Database,
        color: 'text-[#C2410C]',
        bg: 'bg-[#FFF7ED]',
        border: 'border-[#FFEDD5]',
        tag: 'CRM / ERP Integration'
    },
    {
        title: 'AI-enabled application features',
        desc: 'Add AI only where it solves a defined problem. Depending on the requirements, this might mean document search, contextual answers over approved information, structured content assistance, enquiry triage or guided internal workflows. AI responses, permissions, review requirements and fallback behavior should be tested before release.',
        icon: Cpu,
        color: 'text-[#6D28D9]',
        bg: 'bg-[#F5F3FF]',
        border: 'border-[#DDD6FE]',
        tag: 'AI Features'
    },
    {
        title: 'API and system integration',
        desc: 'Build or adapt the application interfaces and data exchanges needed for an agreed workflow. We identify the source of truth, authentication method, error-handling approach and reconciliation rules so integrations remain understandable and maintainable.',
        icon: Webhook,
        color: 'text-[#B45309]',
        bg: 'bg-[#FFFBEB]',
        border: 'border-[#FEF3C7]',
        tag: 'API Engineering'
    }
];

const DEVELOPMENT_PROCESS = [
    {
        step: '01',
        title: 'Requirements and workflow discovery',
        desc: 'Review the existing process with business owners and end users. Capture user roles, key screens, approval points, edge cases, available data and technical constraints. Prioritize the features that are essential to the first release.',
        tag: 'Stage 1 • Discovery'
    },
    {
        step: '02',
        title: 'Architecture, design and project scope',
        desc: 'Define the solution approach, integration boundaries, security considerations and acceptance criteria. Agree on scope, dependencies, milestones and change-control expectations before implementation.',
        tag: 'Stage 2 • Architecture'
    },
    {
        step: '03',
        title: 'Software and AI feature development',
        desc: 'Build the agreed application modules and interfaces. Where AI is involved, define its data sources, permissions, uncertainty handling and human-review requirements. Business rules and conventional automation remain valid choices where they are more reliable.',
        tag: 'Stage 3 • Engineering'
    },
    {
        step: '04',
        title: 'Integration, QA and user acceptance',
        desc: 'Test functions, permissions, data exchanges, failure handling and representative user workflows. Resolve critical issues against agreed acceptance criteria before release. Security testing depth and third-party validation depend on the project scope.',
        tag: 'Stage 4 • Quality Assurance'
    },
    {
        step: '05',
        title: 'Deployment and support handover',
        desc: 'Prepare release steps, operational ownership, documentation and monitoring responsibilities. Maintenance and enhancements are discussed as part of the commercial scope, not assumed to be universally included.',
        tag: 'Stage 5 • Deployment'
    }
];

const FAQS = [
    {
        q: 'What types of custom software does Frostrek build?',
        a: 'Project scope may include web applications, internal business portals, operational dashboards, customer-facing tools and CRM- or ERP-connected workflows. We recommend confirming the intended users and required functionality before selecting a platform or development approach.'
    },
    {
        q: 'Can you integrate AI into our existing application?',
        a: 'Yes, AI-enabled application features can be scoped and developed where the existing software, data access, security requirements and architecture permit. Some workflows may be better solved by conventional automation rather than AI.'
    },
    {
        q: 'Can you connect a new application to our CRM or ERP?',
        a: 'Yes. CRM and ERP integrations are available services, subject to the client’s system, approved APIs and permissions, data quality, security requirements, integration testing and agreed project scope. Specific platforms should be named only after delivery capability is verified.'
    },
    {
        q: 'Can you build dashboards for our business?',
        a: 'Yes. A custom dashboard can be designed around defined metrics, dependable source data, authorized access and the decisions the dashboard needs to support.'
    },
    {
        q: 'What is the usual project delivery process?',
        a: 'We typically define requirements and architecture, agree an implementation scope, develop features, test the workflows, complete acceptance steps and prepare deployment and support handover. The exact sequence depends on the project.'
    },
    {
        q: 'How do you address software and data security?',
        a: 'Security needs are mapped to the systems and information involved. They can include authentication, role-based permissions, logging, secure integration access, test controls and environment-specific deployment checks. No certification or security outcome is guaranteed.'
    },
    {
        q: 'Do you maintain software after it is launched?',
        a: 'Maintenance, bug fixing, monitoring and further improvements can be discussed as part of an agreed support scope. Terms and coverage depend on the engagement.'
    },
    {
        q: 'How much does custom software development cost?',
        a: 'Cost depends on features, integrations, data readiness, testing requirements, delivery stages and ongoing support needs. We scope requirements before estimating commercial terms.'
    },
    {
        q: 'How long will it take to build?',
        a: 'Timelines depend on project scope, technical dependencies, stakeholder availability, integration access and testing requirements. We agree milestones after requirements are understood rather than advertise a universal delivery promise.'
    },
    {
        q: 'Can my business work with Frostrek AI remotely from Rajasthan or Gujarat?',
        a: 'If your business is based in Jaipur, Udaipur, Surat, or elsewhere in Rajasthan or Gujarat, tell us what you need help with, such as tracking orders, managing inventory, or automating manual work. We can discuss your requirements and whether remote delivery fits your project.'
    },
    {
        q: 'Can you develop custom software for businesses in Gurgaon?',
        a: 'Yes. Frostrek AI is based in Sector 62, Gurugram (Gurgaon). We develop custom business applications and can integrate them with existing CRM, ERP and other approved systems. We begin by understanding your current workflow, identifying integration requirements and defining the project scope.'
    }
];

// Rotating color themes matching site FAQ design (Blue, Green, Pink, Orange, Purple)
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

// 5 rotating color themes for Delivery Framework stages (Blue, Green, Pink, Orange, Purple)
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

const SAAS_SEGMENT_VALUES = {
    all: { label: 'All Accounts', selectedCountLabel: 'Registered accounts: 1,250' },
    paid: { label: 'Paid', selectedCountLabel: 'Selected segment — Active paid subscriptions: 850' },
    trial: { label: 'Trial', selectedCountLabel: 'Selected segment — Trial accounts: 200' },
    inactive: { label: 'Inactive', selectedCountLabel: 'Selected segment — Inactive accounts: 200' },
} as const;

type SaasSegmentKey = keyof typeof SAAS_SEGMENT_VALUES;

const REAL_ESTATE_CITY_VALUES = {
    all: { label: 'All Locations', enquiries: 150, qualified: 65, visits: 28, pending: 22, confirmed: 5 },
    gurgaon: { label: 'Gurgaon', enquiries: 90, qualified: 40, visits: 17, pending: 13, confirmed: 3 },
    noida: { label: 'Noida', enquiries: 60, qualified: 25, visits: 11, pending: 9, confirmed: 2 },
} as const;

type RealEstateCityKey = keyof typeof REAL_ESTATE_CITY_VALUES;

const LOGISTICS_CITY_VALUES = {
    all: { label: 'All Locations', total: 250, delivered: 185, inTransit: 45, delayed: 20, docsPending: 12 },
    gurugram: { label: 'Gurugram', total: 100, delivered: 75, inTransit: 18, delayed: 7, docsPending: 5 },
    faridabad: { label: 'Faridabad', total: 80, delivered: 60, inTransit: 14, delayed: 6, docsPending: 4 },
    noida: { label: 'Noida', total: 70, delivered: 50, inTransit: 13, delayed: 7, docsPending: 3 },
} as const;

type LogisticsCityKey = keyof typeof LOGISTICS_CITY_VALUES;

const RFQ_STEPS = [
    'Sales records the quantity and delivery date.',
    'The team attaches the latest drawing.',
    'Engineering confirms feasibility.',
    'Sales prepares the quote against the reviewed drawing.',
    'A manager approves the quote before sales shares it.',
    'Order tracking starts only after buyer acceptance or a purchase order.',
];

export default function CustomSoftwarePage() {
    const { hash } = useLocation();
    const heroRef = useRef<HTMLDivElement>(null);
    const [openFaq, setOpenFaq] = useState<number | null>(null);
    const [faqSearch, setFaqSearch] = useState('');
    const [rfqRevision, setRfqRevision] = useState<'Rev A' | 'Rev B'>('Rev A');
    const [rfqStage, setRfqStage] = useState<0 | 1 | 2 | 3 | 4>(0);
    const [rfqSuperseded, setRfqSuperseded] = useState(false);

    // SVC-03 Batch 3 interactive industry dashboards
    const [saasOpen, setSaasOpen] = useState(false);
    const [saasFilter, setSaasFilter] = useState<SaasSegmentKey>('all');
    const [realEstateCrmOpen, setRealEstateCrmOpen] = useState(false);
    const [realEstateCity, setRealEstateCity] = useState<RealEstateCityKey>('all');
    const [logisticsOpen, setLogisticsOpen] = useState(false);
    const [logisticsCity, setLogisticsCity] = useState<LogisticsCityKey>('all');

    // SVC-03 NCR 3A — Modernise Your Existing Business Software interactive demo
    const MODERNISE_STEPS = [
        { id: 'existing', label: 'Existing Software', text: 'Order entry uses a legacy database.' },
        { id: 'mapping', label: 'Data Mapping', text: 'Match order ID, quantity and total.' },
        { id: 'parallel', label: 'Parallel Testing', text: 'Compare the same test orders in both systems.' },
        { id: 'migration', label: 'Migration', text: 'Copy sample orders into a test environment.' },
        { id: 'verification', label: 'Verification', text: '99 of 100 records match. Hold the switch and investigate the mismatch.' },
    ] as const;
    const [moderniseStepIdx, setModerniseStepIdx] = useState(0);
    const [mismatchResolved, setMismatchResolved] = useState(false);

    // SVC-03 NCR buyer demo 2A — What happens when a dealer places an order above their credit limit?
    const [dealerOrderQty, setDealerOrderQty] = useState<50 | 100>(50);
    const [dealerSecondarySold, setDealerSecondarySold] = useState<40 | 60>(40);
    const [dealerPaymentRecorded, setDealerPaymentRecorded] = useState(false);
    const [dealerCreditNoteApplied, setDealerCreditNoteApplied] = useState(false);

    const dealerPaidAmount = dealerPaymentRecorded ? 30000 : 0;
    const dealerCreditAmount = dealerCreditNoteApplied ? 5000 : 0;
    const dealerClosingBeforeNew = 65000 - dealerPaidAmount - dealerCreditAmount;
    const dealerNewOrderAmount = dealerOrderQty * 500;
    const dealerProjectedDue = dealerClosingBeforeNew + dealerNewOrderAmount;
    const dealerOverLimit = Math.max(0, dealerProjectedDue - 100000);
    const dealerStockOnHand = 80 - dealerSecondarySold;
    const resetDealerCreditDemo = () => {
        setDealerOrderQty(50);
        setDealerSecondarySold(40);
        setDealerPaymentRecorded(false);
        setDealerCreditNoteApplied(false);
    };

    // SVC-03 NCR evening buyer gap 3A — Inventory Reconciliation + 31 Dec Stage Investigation
    const [physicalStockInput, setPhysicalStockInput] = useState<string>('820');
    const [stockStepIdx, setStockStepIdx] = useState<number>(0);
    const [inventoryReviewed, setInventoryReviewed] = useState<boolean>(false);
    const [inventoryApprovalQueued, setInventoryApprovalQueued] = useState<boolean>(false);

    const physicalStockNum = Number(physicalStockInput);
    const isPhysicalStockValid =
        physicalStockInput.trim() !== '' &&
        Number.isSafeInteger(physicalStockNum) &&
        physicalStockNum >= 0 &&
        physicalStockNum <= 999999;
    const stockVariance = isPhysicalStockValid ? physicalStockNum - 850 : null;
    const inventoryOutputText = inventoryApprovalQueued
        ? 'Sample request queued for human approval. No stock changed.'
        : !isPhysicalStockValid
            ? 'Enter whole quantities from 0 to 999,999.'
            : stockVariance === 0
                ? 'Variance 0. No adjustment required.'
                : `Variance ${stockVariance! > 0 ? `+${stockVariance}` : stockVariance} units. Check receipts, transfers and consumption.${inventoryReviewed ? ' Review the count before requesting approval.' : ''}`;
    const stockStepCheckText = !isPhysicalStockValid
        ? 'Enter whole quantities from 0 to 999,999.'
        : stockVariance === 0
            ? 'Counts match for this step. No adjustment suggested.'
            : `${Math.abs(stockVariance!)} ${Math.abs(stockVariance!) === 1 ? 'unit' : 'units'} ${stockVariance! < 0 ? 'short' : 'over'}. ${[
                  'Check the receiving note and destination bin scan.',
                  'Compare the pick list with the dispatch scan.',
                  'Request a blind recount and check pending transfers.',
              ][stockStepIdx]} Hold adjustment.`;
    const canReviewDiscrepancy = Boolean(isPhysicalStockValid && stockVariance !== 0);
    const resetInventoryReconciliation = () => {
        setPhysicalStockInput('820');
        setStockStepIdx(0);
        setInventoryReviewed(false);
        setInventoryApprovalQueued(false);
    };

    // SVC-03 D21 GEO-02 — Duplicate barcode dispatch check
    const [dispatchScanChoice, setDispatchScanChoice] = useState<'carton1' | 'carton2' | null>(null);
    const DISPATCH_SCAN_RESULTS = {
        carton1: 'Duplicate scan flagged. Keep one carton on D71 and record the attempted repeat.',
        carton2: 'New carton reference. D71 now contains two cartons, subject to the order limit.',
    } as const;

    // SVC-03 NCR 5 Demos #3 — Faridabad Factory Job Card Tracker
    const [jobAccepted, setJobAccepted] = useState(80);
    const [jobInspection, setJobInspection] = useState(12);
    const [jobRework, setJobRework] = useState(8);
    const resetJobCardTracker = () => {
        setJobAccepted(80);
        setJobInspection(12);
        setJobRework(8);
    };

    // SVC-03 NCR 7 Demos #3 — Serial Number & Warranty Return Tracker
    const [returnedSerial, setReturnedSerial] = useState<'FR-201' | 'FR-202'>('FR-201');
    const [serialInspection, setSerialInspection] = useState<'Pending' | 'Cleared' | 'Failed'>('Pending');
    const resetSerialDemo = () => {
        setReturnedSerial('FR-201');
        setSerialInspection('Pending');
    };
    const serialResult =
        returnedSerial !== 'FR-201'
            ? {
                  headline: 'Hold for serial mismatch',
                  detail: 'Dispatch and warranty unconfirmed. No stock change.',
              }
            : serialInspection === 'Cleared'
                ? {
                      headline: 'Release one unit',
                      detail: 'Dispatch matched. Warranty active. Inspection controls stock release.',
                  }
                : serialInspection === 'Failed'
                    ? {
                          headline: 'Send to rework',
                          detail: 'Dispatch matched. Warranty active. Inspection controls stock release.',
                      }
                    : {
                          headline: 'Hold for inspection',
                          detail: 'Dispatch matched. Warranty active. Inspection controls stock release.',
                      };

    const toggleAndScroll = (
        currentOpen: boolean,
        setOpen: React.Dispatch<React.SetStateAction<boolean>>,
        targetId: string
    ) => {
        const nextOpen = !currentOpen;
        setOpen(nextOpen);
        if (nextOpen) {
            setTimeout(() => {
                document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 60);
        }
    };

    useEffect(() => {
        const currentHash = (hash || window.location.hash).replace(/^#/, '');
        if (!currentHash) return;
        const timerId = window.setTimeout(() => {
            if (currentHash === 'real-estate-crm') {
                setRealEstateCrmOpen(true);
                scrollToFragment('real-estate-crm');
            } else {
                scrollToFragment(currentHash);
            }
        }, 60);
        return () => window.clearTimeout(timerId);
    }, [hash]);

    const rfqStatusText = useMemo(() => {
        if (rfqStage === 0) {
            return rfqSuperseded
                ? 'Rev B • Engineering review required. Rev A is superseded. Any earlier quote is on hold.'
                : `${rfqRevision} • Engineering review required.`;
        }
        if (rfqStage === 1) return `${rfqRevision} • Feasibility confirmed. Pricing pending.`;
        if (rfqStage === 2) return `${rfqRevision} • Quote drafted. Manager approval required.`;
        if (rfqStage === 3) return `${rfqRevision} • Quote approved. Awaiting buyer acceptance.`;
        return `${rfqRevision} • Buyer acceptance recorded. Order tracking started.`;
    }, [rfqRevision, rfqStage, rfqSuperseded]);

    const rfqAdvanceLabel =
        rfqStage === 0
            ? 'Confirm feasibility'
            : rfqStage === 1
                ? 'Draft quote'
                : rfqStage === 2
                    ? 'Approve quote'
                    : rfqStage === 3
                        ? 'Simulate buyer acceptance'
                        : 'Order recorded';

    const handleAdvanceRfq = () => {
        if (rfqStage < 4) {
            setRfqSuperseded(false);
            setRfqStage((prev) => (prev + 1) as 0 | 1 | 2 | 3 | 4);
        }
    };

    const handleReceiveRevB = () => {
        if (rfqRevision === 'Rev A' && rfqStage < 4) {
            setRfqRevision('Rev B');
            setRfqStage(0);
            setRfqSuperseded(true);
        }
    };

    const handleResetRfq = () => {
        setRfqRevision('Rev A');
        setRfqStage(0);
        setRfqSuperseded(false);
    };

    useGSAP(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.software-hero-el',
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
                title="Custom Software Development Company in Gurgaon | Frostrek AI"
                description="Plan and build software for business workflows with Frostrek AI. Scope dashboards, internal tools, integrations, testing and ongoing support."
                path="/solutions/custom-software-ai-integration"
                keywords="custom software development, AI integration, business portals, operational dashboards, CRM ERP integration, API development, Frostrek AI"
                schema={[graphSchema, faqSchema]}
            />
            <CuteBackground />

            {/* Semantic metadata */}
            <meta itemProp="name" content="Custom Software Development & AI Integration for Business" />
            <meta itemProp="serviceType" content="Custom Software Engineering & AI Systems Integration" />
            <meta itemProp="url" content="https://www.frostrek.com/solutions/custom-software-ai-integration" />

            {/* ══════════════ SECTION 1: HERO ══════════════ */}
            <section
                ref={heroRef}
                aria-label="Custom Software Hero"
                className="relative pt-6 sm:pt-10 pb-16 sm:pb-20 overflow-hidden flex flex-col items-center justify-center min-h-[82vh]"
            >
                <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-badge-bg/40 rounded-full blur-[100px] opacity-60 pointer-events-none" aria-hidden="true" />
                <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-[#E8F5EE]/60 rounded-full blur-[120px] opacity-60 pointer-events-none" aria-hidden="true" />

                <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-[1200px]">
                    <div className="flex flex-col items-center max-w-4xl mx-auto">

                        {/* Eyebrow badge */}
                        <div className="software-hero-el inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-[#2D6A4F]/15 shadow-xs mb-4">
                            <div className="w-2 h-2 rounded-full bg-[#2D6A4F] animate-pulse" aria-hidden="true" />
                            <span className="text-xs sm:text-sm font-bold text-[#2D6A4F] tracking-wide uppercase">
                                Engineering & AI Systems Integration
                            </span>
                        </div>

                        {/* Exact Approved H1 */}
                        <SplitTextReveal
                            as="h1"
                            className="software-hero-el font-serif text-3xl sm:text-5xl md:text-6xl text-[#2D6A4F] leading-[1.14] tracking-[-0.02em] mb-4 sm:mb-6"
                            type="chars" stagger={0.015} once={false} delay={0.15}
                        >
                            Custom Software Development & AI Integration for Business
                        </SplitTextReveal>

                        {/* Approved Subheading */}
                        <p className="software-hero-el text-lg sm:text-xl md:text-2xl font-serif text-gray-800 font-semibold mb-6">
                            Software built around your workflows—not the other way around.
                        </p>

                        {/* Approved Public Intro Copy */}
                        <div className="software-hero-el text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed mb-8 max-w-3xl space-y-4">
                            <p>
                                Frostrek AI is a custom software development company based in Gurugram (Gurgaon), India. We build business applications, internal dashboards, customer portals and AI-enabled software that connect existing systems and simplify day-to-day operations.
                            </p>
                            <p className="text-xs sm:text-sm md:text-base text-gray-500">
                                We handle both custom software development and AI integration—from internal dashboards and customer portals to CRM- and ERP-connected workflows and AI-enabled features. Our team can support requirements, design, development, quality assurance and deployment, with support arrangements agreed upfront.
                            </p>
                        </div>

                        {/* Primary & Secondary CTAs */}
                        <div className="software-hero-el flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto items-center justify-center">
                            <Link
                                to="/contact?service=custom-software-ai-integration"
                                state={{ smartEnquiryService: 'custom-software' }}
                                aria-label="Map my inventory workflow"
                                className="group relative w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 bg-[#2D6A4F] text-white rounded-full font-medium text-base transition-all hover:bg-[#1B4332] shadow-[0_8px_25px_rgba(45,106,79,0.2)] hover:shadow-[0_10px_35px_rgba(45,106,79,0.3)] hover:-translate-y-0.5"
                            >
                                Map my inventory workflow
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

                        <p className="software-hero-el text-[11px] sm:text-xs text-gray-400 mt-4">
                            Web apps • Dashboards • CRM/ERP workflows • Tested APIs • Staged delivery
                        </p>
                    </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none bg-gradient-to-t from-white to-transparent" aria-hidden="true" />
            </section>

            {/* ══════════════ SECTION 2: WHAT WE CAN BUILD ══════════════ */}
            <section aria-label="What we can build" className="py-20 bg-white relative z-10 border-y border-gray-100">
                <div className="container mx-auto px-4 md:px-6 max-w-6xl">
                    <div className="text-center max-w-3xl mx-auto mb-14">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-3">
                            <Boxes className="w-3.5 h-3.5" />
                            Engineering Capabilities
                        </div>
                        <h2 className="font-serif text-3xl sm:text-4xl text-gray-900 font-bold mb-4">
                            What we can build
                        </h2>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                            Bespoke software engineered to remove departmental friction, connect siloed tools, and embed practical intelligence.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {WHAT_WE_BUILD.map((item, idx) => {
                            const IconComponent = item.icon;
                            return (
                                <Fragment key={idx}>
                                <SpotlightCard
                                    className={`rounded-2xl md:rounded-3xl border p-6 sm:p-7 transition-all duration-300 ${item.bg} ${item.border} hover:-translate-y-1 hover:shadow-lg flex flex-col justify-between`}
                                    spotlightColor="rgba(45, 106, 79, 0.03)"
                                >
                                    <div>
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="w-12 h-12 rounded-xl bg-white/90 border border-gray-200/50 flex items-center justify-center shadow-2xs">
                                                <IconComponent className={`w-6 h-6 ${item.color}`} />
                                            </div>
                                            <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider bg-white/70 px-2.5 py-0.5 rounded-full border border-black/5">
                                                {item.tag}
                                            </span>
                                        </div>
                                        <h3 className="font-serif text-lg font-bold text-gray-900 mb-2.5">
                                            {item.title}
                                        </h3>
                                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                            {item.desc}
                                        </p>
                                        {item.title === 'CRM and ERP integration and workflow automation' && (
                                            <div className="mt-4 pt-3 border-t border-black/10 space-y-1.5">
                                                <div className="text-[11px] font-bold uppercase tracking-wider text-[#2D6A4F]">
                                                    Inventory Reconciliation Example
                                                </div>
                                                <p className="text-xs text-gray-700 leading-relaxed">
                                                    When warehouse and ERP records disagree, your team needs a way to investigate the difference before changing stock levels. For example, if the warehouse counts 48 units and the ERP shows 52, flag the four-unit difference. Check pending transfers, assign a reviewer and record the decision before updating stock.
                                                </p>
                                            </div>
                                        )}
                                        {item.title === 'Custom web applications and business portals' && (
                                            <div className="mt-4 pt-3 border-t border-black/10 space-y-3">
                                                <button
                                                    type="button"
                                                    aria-expanded={saasOpen}
                                                    onClick={() => toggleAndScroll(saasOpen, setSaasOpen, 'saas-product-development')}
                                                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0284C7] underline underline-offset-4 hover:text-[#2D6A4F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] rounded"
                                                >
                                                    {saasOpen ? 'Hide' : 'View'} SaaS Product Development (Delhi NCR)
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                    <div className="mt-5 pt-3 border-t border-black/5 flex items-center gap-1.5 text-[11px] font-semibold text-gray-400">
                                        <span>Scoped to business specification</span>
                                    </div>
                                </SpotlightCard>

                                {item.title === 'CRM and ERP integration and workflow automation' && (
                                    <>
                                    <InventoryReconciliationDemo />
                                    <div
                                        aria-label="Modernise Your Existing Business Software"
                                        className="md:col-span-2 lg:col-span-3 rounded-3xl border border-[#FFEDD5] bg-[#FFF7ED]/55 p-6 sm:p-8 shadow-xs space-y-5"
                                    >
                                        <div className="flex flex-wrap items-start justify-between gap-3">
                                            <div className="space-y-2 max-w-3xl">
                                                <span className="inline-flex px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                                                    Illustrative example · Synthetic data
                                                </span>
                                                <h3 className="font-serif text-xl sm:text-2xl font-bold text-gray-900">
                                                    Modernise Your Existing Business Software
                                                </h3>
                                                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                                    Explore how an outdated application can be upgraded in stages. Start with one workflow, map existing dependencies, validate migrated records and agree on a rollback plan before switching systems.
                                                </p>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setModerniseStepIdx(0);
                                                    setMismatchResolved(false);
                                                }}
                                                className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                            >
                                                Reset
                                            </button>
                                        </div>

                                        <div
                                            role="group"
                                            aria-label="Software modernisation stages"
                                            className="flex flex-wrap gap-2"
                                        >
                                            {MODERNISE_STEPS.map((st, sIdx) => {
                                                const active = moderniseStepIdx === sIdx;
                                                return (
                                                    <button
                                                        key={st.id}
                                                        type="button"
                                                        aria-pressed={active}
                                                        onClick={() => setModerniseStepIdx(sIdx)}
                                                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                                            active
                                                                ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                                : 'bg-white text-gray-800 border-gray-200 hover:border-[#2D6A4F]/50'
                                                        }`}
                                                    >
                                                        {sIdx + 1}. {st.label}
                                                    </button>
                                                );
                                            })}
                                        </div>

                                        <div
                                            aria-live="polite"
                                            className="rounded-2xl bg-white border border-gray-200 p-4 sm:p-5 space-y-3"
                                        >
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <div className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F]">
                                                    {MODERNISE_STEPS[moderniseStepIdx].label}
                                                </div>
                                                {moderniseStepIdx === 4 && (
                                                    <button
                                                        type="button"
                                                        aria-pressed={mismatchResolved}
                                                        onClick={() => setMismatchResolved((prev) => !prev)}
                                                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                                            mismatchResolved
                                                                ? 'bg-[#E8F5EE] text-[#1B4332] border-[#2D6A4F]/40'
                                                                : 'bg-amber-600 text-white border-amber-700 hover:bg-amber-700'
                                                        }`}
                                                    >
                                                        Resolve mismatch
                                                    </button>
                                                )}
                                            </div>
                                            <p className="text-sm text-gray-800 leading-relaxed">
                                                {moderniseStepIdx === 4 && mismatchResolved
                                                    ? '100 of 100 match. Review rollback readiness and request sign-off.'
                                                    : MODERNISE_STEPS[moderniseStepIdx].text}
                                            </p>
                                            <div className="text-xs font-medium text-gray-600 pt-1 border-t border-gray-100">
                                                Sign-off review:{' '}
                                                {moderniseStepIdx === 4 && mismatchResolved
                                                    ? 'Unlocked for stakeholder review (no automatic cutover).'
                                                    : 'Locked until Verification confirms 100 of 100 records match.'}
                                            </div>
                                        </div>
                                    </div>
                                    </>
                                )}
                                </Fragment>
                            );
                        })}
                    </div>

                    {/* Expandable SaaS Product Development & Admin Dashboard (IT & SaaS 1A + Link 5A) */}
                    {saasOpen && (
                        <div id="saas-product-development" className="scroll-mt-24 mt-8 rounded-3xl border border-[#BAE6FD] bg-[#F0F9FF]/50 p-6 sm:p-10 space-y-6">
                            <div className="flex flex-wrap items-start justify-between gap-3">
                                <div className="space-y-2 max-w-3xl">
                                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-gray-900">
                                        SaaS Product Development for Startups and Businesses in Delhi NCR
                                    </h3>
                                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                        Building a SaaS product requires planning how customers register, access features, manage subscriptions and interact with your platform.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setSaasOpen(false)}
                                    className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50"
                                >
                                    Collapse
                                </button>
                            </div>

                            <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white">
                                <table className="w-full text-left border-collapse text-sm">
                                    <thead className="bg-[#F0F9FF] text-[#0369A1]">
                                        <tr>
                                            <th scope="col" className="px-5 py-3.5 font-serif font-bold border-b border-gray-200">
                                                Product Requirement
                                            </th>
                                            <th scope="col" className="px-5 py-3.5 font-serif font-bold border-b border-gray-200">
                                                Potential Solution
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100 text-gray-700">
                                        <tr><td className="px-5 py-3 font-semibold text-gray-900">Customer onboarding</td><td className="px-5 py-3">Account registration and guided setup</td></tr>
                                        <tr><td className="px-5 py-3 font-semibold text-gray-900">User management</td><td className="px-5 py-3">Role-based access and permissions</td></tr>
                                        <tr><td className="px-5 py-3 font-semibold text-gray-900">Subscription management</td><td className="px-5 py-3">Plan selection and billing integration</td></tr>
                                        <tr><td className="px-5 py-3 font-semibold text-gray-900">Multi-tenant architecture</td><td className="px-5 py-3">Separation of customer data and workspaces</td></tr>
                                        <tr><td className="px-5 py-3 font-semibold text-gray-900">Product analytics</td><td className="px-5 py-3">Usage and subscription reporting</td></tr>
                                    </tbody>
                                </table>
                            </div>

                            <div className="rounded-2xl bg-white border border-gray-200 p-5 sm:p-6 space-y-4">
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                    <div>
                                        <span className="inline-flex px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold mb-2">
                                            All figures are synthetic. Product architecture, billing and security requirements are agreed during project scoping.
                                        </span>
                                        <h4 className="font-serif text-xl font-bold text-gray-900">
                                            Illustrative SaaS Admin Dashboard
                                        </h4>
                                    </div>
                                    <div className="flex flex-wrap gap-2" role="group" aria-label="SaaS account segment filters">
                                        {(['all', 'paid', 'trial', 'inactive'] as const).map((seg) => (
                                            <button
                                                key={seg}
                                                type="button"
                                                aria-pressed={saasFilter === seg}
                                                onClick={() => setSaasFilter(seg)}
                                                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                                                    saasFilter === seg
                                                        ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                        : 'bg-[#FAFCFB] text-gray-700 border-gray-300 hover:border-[#2D6A4F]/50'
                                                }`}
                                            >
                                                {SAAS_SEGMENT_VALUES[seg].label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div aria-live="polite" className="rounded-xl bg-[#F4FAF7] border border-[#C8E6DA] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#2D6A4F]">
                                    {SAAS_SEGMENT_VALUES[saasFilter].selectedCountLabel}
                                </div>

                                <div className="overflow-x-auto">
                                    <table className="w-full text-left border-collapse text-sm">
                                        <thead className="bg-[#F4FAF7] text-[#2D6A4F]">
                                            <tr>
                                                <th scope="col" className="px-4 py-3 font-semibold border-b border-gray-200">Metric (Overall Workspace KPIs)</th>
                                                <th scope="col" className="px-4 py-3 font-semibold border-b border-gray-200">Example</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100 text-gray-700">
                                            <tr><td className="px-4 py-2.5 font-medium text-gray-900">Registered accounts</td><td className="px-4 py-2.5 font-semibold">1,250</td></tr>
                                            <tr className={saasFilter === 'paid' ? 'bg-[#E8F5EE]/50' : ''}><td className="px-4 py-2.5 font-medium text-gray-900">Active paid subscriptions</td><td className="px-4 py-2.5 font-semibold">850</td></tr>
                                            <tr className={saasFilter === 'trial' ? 'bg-[#E8F5EE]/50' : ''}><td className="px-4 py-2.5 font-medium text-gray-900">Trial accounts</td><td className="px-4 py-2.5 font-semibold">200</td></tr>
                                            <tr className={saasFilter === 'inactive' ? 'bg-[#E8F5EE]/50' : ''}><td className="px-4 py-2.5 font-medium text-gray-900">Inactive accounts</td><td className="px-4 py-2.5 font-semibold">200</td></tr>
                                            <tr><td className="px-4 py-2.5 font-medium text-gray-900">Total monthly recurring revenue (MRR)</td><td className="px-4 py-2.5 font-semibold">₹8,50,000</td></tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {/* SVC-03 NCR Link 5A */}
                            <p className="text-sm text-gray-700">
                                Planning your product launch? Explore{' '}
                                <Link
                                    to="/solutions/ai-visibility#saas-visibility"
                                    className="font-semibold text-[#2D6A4F] underline underline-offset-4 hover:text-[#1B4332]"
                                >
                                    SEO and AI search visibility for SaaS companies
                                </Link>{' '}
                                to help potential buyers discover and compare your software.
                            </p>

                            <div>
                                <Link
                                    to="/contact?service=custom-software-ai-integration"
                                    state={{ smartEnquiryService: 'custom-software' }}
                                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2D6A4F] text-white text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-sm"
                                >
                                    Discuss Your SaaS Product <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* ══════════════ SECTION 2.2: CUSTOM SOFTWARE FOR GURUGRAM & DELHI NCR (SVC-03) ══════════════ */}
            <section aria-label="Custom Software for Businesses in Gurugram and Delhi NCR" className="py-16 bg-white relative z-10 border-b border-gray-100">
                <div className="container mx-auto px-4 md:px-6 max-w-5xl space-y-6">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-3">
                            Gurugram &amp; Delhi NCR
                        </div>
                        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#2D6A4F] font-bold mb-4">
                            Custom Software for Businesses in Gurugram and Delhi NCR
                        </h2>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                            Businesses across Gurugram and Delhi NCR often manage operations through multiple applications, spreadsheets and disconnected business systems. Frostrek AI helps assess these workflows and develop software around specific operational requirements.
                        </p>
                    </div>

                    <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-2xs">
                        <table className="w-full text-left border-collapse text-sm">
                            <thead className="bg-[#F4FAF7] text-[#2D6A4F]">
                                <tr>
                                    <th scope="col" className="px-5 py-3.5 font-serif font-bold border-b border-gray-200">Business type</th>
                                    <th scope="col" className="px-5 py-3.5 font-serif font-bold border-b border-gray-200">Illustrative software requirements</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 text-gray-700">
                                <tr><td className="px-5 py-3 font-semibold text-gray-900">Manufacturing</td><td className="px-5 py-3">Production monitoring and inventory dashboards</td></tr>
                                <tr><td className="px-5 py-3 font-semibold text-gray-900">Ecommerce</td><td className="px-5 py-3">Order management and fulfilment integration</td></tr>
                                <tr id="real-estate-crm" className="scroll-mt-24">
                                    <td className="px-5 py-3 font-semibold text-gray-900 align-top">Real Estate</td>
                                    <td className="px-5 py-3 space-y-3">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <span>Lead tracking and sales workflows</span>
                                            <button
                                                type="button"
                                                aria-expanded={realEstateCrmOpen}
                                                onClick={() => toggleAndScroll(realEstateCrmOpen, setRealEstateCrmOpen, 'real-estate-crm-panel')}
                                                className="text-xs font-bold text-[#2D6A4F] underline underline-offset-4 hover:text-[#1B4332] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] rounded"
                                            >
                                                {realEstateCrmOpen ? 'Hide' : 'View'} Real Estate CRM Dashboard
                                            </button>
                                        </div>
                                        {realEstateCrmOpen && (
                                            <div id="real-estate-crm-panel" className="scroll-mt-24 rounded-2xl border border-[#C8E6DA] bg-[#F4FAF7]/60 p-5 space-y-4">
                                                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#2D6A4F]">
                                                    Custom Real Estate CRM and Lead Management Software
                                                </h3>
                                                <p className="text-xs sm:text-sm text-gray-600">
                                                    Bring property enquiries, buyer preferences, sales assignments and site visit follow-ups into a connected workflow.
                                                </p>
                                                <div className="flex flex-wrap items-center justify-between gap-2">
                                                    <span className="font-serif text-sm font-bold text-gray-900">
                                                        Illustrative Sales Dashboard
                                                    </span>
                                                    <div className="flex flex-wrap gap-1.5" role="group" aria-label="Real Estate city filters">
                                                        {(['all', 'gurgaon', 'noida'] as const).map((city) => (
                                                            <button
                                                                key={city}
                                                                type="button"
                                                                aria-pressed={realEstateCity === city}
                                                                onClick={() => setRealEstateCity(city)}
                                                                className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                                                                    realEstateCity === city
                                                                        ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                                                                }`}
                                                            >
                                                                {REAL_ESTATE_CITY_VALUES[city].label}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div aria-live="polite" className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
                                                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                                                        <thead className="bg-[#E8F5EE]/70 text-[#1B4332]">
                                                            <tr>
                                                                <th scope="col" className="px-4 py-2.5 font-semibold border-b border-gray-200">
                                                                    Sales activity ({REAL_ESTATE_CITY_VALUES[realEstateCity].label})
                                                                </th>
                                                                <th scope="col" className="px-4 py-2.5 font-semibold border-b border-gray-200">Example</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody className="divide-y divide-gray-100 text-gray-700">
                                                            <tr><td className="px-4 py-2 font-medium text-gray-900">Total enquiries</td><td className="px-4 py-2 font-semibold">{REAL_ESTATE_CITY_VALUES[realEstateCity].enquiries}</td></tr>
                                                            <tr><td className="px-4 py-2 font-medium text-gray-900">Qualified buyers</td><td className="px-4 py-2 font-semibold">{REAL_ESTATE_CITY_VALUES[realEstateCity].qualified}</td></tr>
                                                            <tr><td className="px-4 py-2 font-medium text-gray-900">Site visits scheduled</td><td className="px-4 py-2 font-semibold">{REAL_ESTATE_CITY_VALUES[realEstateCity].visits}</td></tr>
                                                            <tr><td className="px-4 py-2 font-medium text-gray-900">Follow-ups pending</td><td className="px-4 py-2 font-semibold">{REAL_ESTATE_CITY_VALUES[realEstateCity].pending}</td></tr>
                                                            <tr><td className="px-4 py-2 font-medium text-gray-900">Bookings confirmed</td><td className="px-4 py-2 font-semibold">{REAL_ESTATE_CITY_VALUES[realEstateCity].confirmed}</td></tr>
                                                        </tbody>
                                                    </table>
                                                </div>

                                                {/* SVC-03 NCR 5A — What happened after the site visit was scheduled? (All Locations only) */}
                                                {realEstateCity === 'all' && (
                                                    <div className="rounded-xl border border-[#C8E6DA] bg-white p-4 space-y-3">
                                                        <h4 className="font-serif text-base font-bold text-[#2D6A4F]">
                                                            What happened after the site visit was scheduled?
                                                        </h4>
                                                        <div className="overflow-x-auto rounded-lg border border-gray-200">
                                                            <table className="w-full text-left border-collapse text-xs sm:text-sm">
                                                                <thead className="bg-[#E8F5EE]/70 text-[#1B4332]">
                                                                    <tr>
                                                                        <th scope="col" className="px-4 py-2 font-semibold border-b border-gray-200">Site visit status</th>
                                                                        <th scope="col" className="px-4 py-2 font-semibold border-b border-gray-200">Illustrative result</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody className="divide-y divide-gray-100 text-gray-700">
                                                                    <tr><td className="px-4 py-2 font-medium text-gray-900">Completed</td><td className="px-4 py-2 font-semibold">18</td></tr>
                                                                    <tr><td className="px-4 py-2 font-medium text-gray-900">Rescheduled</td><td className="px-4 py-2 font-semibold">4</td></tr>
                                                                    <tr><td className="px-4 py-2 font-medium text-gray-900">Cancelled</td><td className="px-4 py-2 font-semibold">3</td></tr>
                                                                    <tr><td className="px-4 py-2 font-medium text-gray-900">Missed</td><td className="px-4 py-2 font-semibold">3</td></tr>
                                                                    <tr className="bg-[#F4FAF7]/60"><td className="px-4 py-2 font-bold text-gray-900">Total</td><td className="px-4 py-2 font-bold text-[#2D6A4F]">28</td></tr>
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                        <p className="text-xs text-gray-600 leading-relaxed">
                                                            Keep the original enquiry when a buyer reschedules. Record the next visit date and follow-up owner without creating a second lead.
                                                        </p>
                                                    </div>
                                                )}

                                                <p className="text-xs text-gray-500">
                                                    These figures are synthetic and illustrate a possible dashboard design. They do not represent client performance.
                                                </p>
                                                <div>
                                                    <Link
                                                        to="/contact?service=custom-software-ai-integration"
                                                        state={{ smartEnquiryService: 'custom-software' }}
                                                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs font-semibold hover:bg-[#1B4332]"
                                                    >
                                                        Discuss Your Real Estate CRM <ArrowRight className="w-3.5 h-3.5" />
                                                    </Link>
                                                </div>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                                <tr><td className="px-5 py-3 font-semibold text-gray-900">Distribution</td><td className="px-5 py-3">Dealer portals and bulk ordering</td></tr>
                                <tr><td className="px-5 py-3 font-semibold text-gray-900">Professional Services</td><td className="px-5 py-3">Client portals and approval workflows</td></tr>
                                <tr>
                                    <td className="px-5 py-3 font-semibold text-gray-900 align-top">Logistics</td>
                                    <td className="px-5 py-3 space-y-3">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <span>Trip planning, shipment monitoring and freight billing workflows</span>
                                            <button
                                                type="button"
                                                aria-expanded={logisticsOpen}
                                                onClick={() => toggleAndScroll(logisticsOpen, setLogisticsOpen, 'logistics-dashboard-panel')}
                                                className="text-xs font-bold text-[#2D6A4F] underline underline-offset-4 hover:text-[#1B4332] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] rounded"
                                            >
                                                {logisticsOpen ? 'Hide' : 'View'} Logistics Dashboard
                                            </button>
                                        </div>
                                        {logisticsOpen && (
                                            <div id="logistics-dashboard-panel" className="scroll-mt-24 rounded-2xl border border-[#C8E6DA] bg-[#F4FAF7]/60 p-5 space-y-4">
                                                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#2D6A4F]">
                                                    Custom Logistics and Transport Management Software for Delhi NCR
                                                </h3>
                                                <p className="text-xs sm:text-sm text-gray-600">
                                                    Transporters, manufacturers and distribution businesses often manage shipments, delivery documents and billing across multiple systems. A custom logistics application can bring these workflows together.
                                                </p>
                                                <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
                                                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                                                        <thead className="bg-[#F4FAF7] text-[#2D6A4F]">
                                                            <tr>
                                                                <th scope="col" className="px-4 py-2.5 font-semibold border-b border-gray-200">Business Requirement</th>
                                                                <th scope="col" className="px-4 py-2.5 font-semibold border-b border-gray-200">Potential Solution</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody className="divide-y divide-gray-100 text-gray-700">
                                                            <tr><td className="px-4 py-2 font-medium text-gray-900">Trip planning</td><td className="px-4 py-2">Vehicle and driver assignment</td></tr>
                                                            <tr><td className="px-4 py-2 font-medium text-gray-900">Shipment monitoring</td><td className="px-4 py-2">Delivery status dashboard</td></tr>
                                                            <tr><td className="px-4 py-2 font-medium text-gray-900">Proof of delivery</td><td className="px-4 py-2">Digital document collection and verification</td></tr>
                                                            <tr><td className="px-4 py-2 font-medium text-gray-900">Freight billing</td><td className="px-4 py-2">Rate and invoice reconciliation</td></tr>
                                                            <tr><td className="px-4 py-2 font-medium text-gray-900">Delivery exceptions</td><td className="px-4 py-2">Delayed shipment alerts and follow-up</td></tr>
                                                        </tbody>
                                                    </table>
                                                </div>

                                                <div className="flex flex-wrap items-center justify-between gap-2">
                                                    <span className="font-serif text-sm font-bold text-gray-900">
                                                        Illustrative Logistics Dashboard
                                                    </span>
                                                    <div className="flex flex-wrap gap-1.5" role="group" aria-label="Logistics location filters">
                                                        {(['all', 'gurugram', 'faridabad', 'noida'] as const).map((loc) => (
                                                            <button
                                                                key={loc}
                                                                type="button"
                                                                aria-pressed={logisticsCity === loc}
                                                                onClick={() => setLogisticsCity(loc)}
                                                                className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                                                                    logisticsCity === loc
                                                                        ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                                                                }`}
                                                            >
                                                                {LOGISTICS_CITY_VALUES[loc].label}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>

                                                <div aria-live="polite" className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
                                                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                                                        <thead className="bg-[#E8F5EE]/70 text-[#1B4332]">
                                                            <tr>
                                                                <th scope="col" className="px-4 py-2.5 font-semibold border-b border-gray-200">
                                                                    Metric ({LOGISTICS_CITY_VALUES[logisticsCity].label})
                                                                </th>
                                                                <th scope="col" className="px-4 py-2.5 font-semibold border-b border-gray-200">Example</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody className="divide-y divide-gray-100 text-gray-700">
                                                            <tr><td className="px-4 py-2 font-medium text-gray-900">Total shipments</td><td className="px-4 py-2 font-semibold">{LOGISTICS_CITY_VALUES[logisticsCity].total}</td></tr>
                                                            <tr><td className="px-4 py-2 font-medium text-gray-900">Delivered</td><td className="px-4 py-2 font-semibold">{LOGISTICS_CITY_VALUES[logisticsCity].delivered}</td></tr>
                                                            <tr><td className="px-4 py-2 font-medium text-gray-900">In transit</td><td className="px-4 py-2 font-semibold">{LOGISTICS_CITY_VALUES[logisticsCity].inTransit}</td></tr>
                                                            <tr><td className="px-4 py-2 font-medium text-gray-900">Delayed</td><td className="px-4 py-2 font-semibold">{LOGISTICS_CITY_VALUES[logisticsCity].delayed}</td></tr>
                                                            <tr><td className="px-4 py-2 font-medium text-gray-900">Delivery documents pending (separate flag)</td><td className="px-4 py-2 font-semibold">{LOGISTICS_CITY_VALUES[logisticsCity].docsPending}</td></tr>
                                                        </tbody>
                                                    </table>
                                                </div>

                                                <p className="text-xs text-gray-500">
                                                    All figures are synthetic. Integration requirements depend on available systems, APIs and operational processes.
                                                </p>

                                                {/* SVC-03 NCR Link 4A */}
                                                <p className="text-xs sm:text-sm text-gray-700">
                                                    Explore how{' '}
                                                    <Link
                                                        to="/solutions/ai-consulting#logistics-document-review"
                                                        className="font-semibold text-[#2D6A4F] underline underline-offset-4 hover:text-[#1B4332]"
                                                    >
                                                        AI-assisted logistics document verification
                                                    </Link>{' '}
                                                    can help identify missing delivery information and invoice discrepancies.
                                                </p>

                                                <div>
                                                    <Link
                                                        to="/contact?service=custom-software-ai-integration"
                                                        state={{ smartEnquiryService: 'custom-software' }}
                                                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs font-semibold hover:bg-[#1B4332]"
                                                    >
                                                        Discuss Your Logistics Software <ArrowRight className="w-3.5 h-3.5" />
                                                    </Link>
                                                </div>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <p className="text-xs sm:text-sm text-gray-500 italic">
                        These are illustrative use cases. Features and integrations depend on project requirements and available system access.
                    </p>

                    {/* SVC-03 Option A — RFQ and Quotation Management Software for Manufacturers */}
                    <div className="mt-10 rounded-3xl border border-[#C8E6DA] bg-[#F4FAF7]/60 p-6 sm:p-10 space-y-6">
                        <div className="space-y-3">
                            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2D6A4F]">
                                RFQ and Quotation Management Software for Manufacturers
                            </h3>
                            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                When a buyer sends a revised drawing, which version is your team quoting against? Frostrek can design a custom request for quotation (RFQ) workflow for manufacturers in Delhi NCR. Keep the buyer’s requirements, drawing revisions, engineering checks and pricing approvals together in one enquiry record.
                            </p>
                        </div>

                        <div className="rounded-2xl bg-white border border-gray-200 p-5 sm:p-6 space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <h4 className="font-serif text-lg sm:text-xl font-bold text-gray-900">
                                    What happens when the drawing changes?
                                </h4>
                                <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                                    Illustrative example · 500 steel brackets · RFQ 014
                                </span>
                            </div>

                            <ol className="list-decimal pl-5 space-y-2 text-sm text-gray-700">
                                {RFQ_STEPS.map((stepText, idx) => (
                                    <li key={idx}>{stepText}</li>
                                ))}
                            </ol>

                            {/* Interactive Rev A / Rev B Simulation */}
                            <div className="pt-4 border-t border-gray-200 space-y-4">
                                <div
                                    role="status"
                                    aria-live="polite"
                                    className="rounded-xl bg-[#0b3040] text-white px-4 py-3 text-sm font-medium"
                                >
                                    {rfqStatusText}
                                </div>
                                <div className="flex flex-wrap items-center gap-3">
                                    <button
                                        type="button"
                                        onClick={handleAdvanceRfq}
                                        disabled={rfqStage === 4}
                                        className="px-4 py-2.5 rounded-xl bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                    >
                                        {rfqAdvanceLabel}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleReceiveRevB}
                                        disabled={rfqRevision === 'Rev B' || rfqStage === 4}
                                        className="px-4 py-2.5 rounded-xl border border-amber-600 bg-amber-50 text-amber-900 text-xs sm:text-sm font-semibold hover:bg-amber-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                                    >
                                        Receive Rev B
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleResetRfq}
                                        className="px-4 py-2.5 rounded-xl border border-gray-300 bg-white text-gray-700 text-xs sm:text-sm font-semibold hover:bg-gray-50 transition-colors"
                                    >
                                        Reset
                                    </button>
                                </div>
                            </div>

                            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                In this example, a revised drawing puts the previous quote on hold until engineering and pricing are reviewed again.
                            </p>
                        </div>

                        {/* SVC-03 NCR 3A — Are you sending an RFQ or responding to one? */}
                        <div className="rounded-2xl border border-[#C8E6DA] bg-[#F4FAF7]/60 p-5 sm:p-6 space-y-2.5">
                            <h4 className="font-serif text-lg sm:text-xl font-bold text-[#2D6A4F]">
                                Are you sending an RFQ or responding to one?
                            </h4>
                            <p className="text-sm text-gray-700 leading-relaxed">
                                A purchasing team sends an RFQ to suppliers and compares prices, lead times and terms. A sales team receives an RFQ, checks the drawing and prepares a quote for approval.
                            </p>
                            <p className="text-sm text-gray-700 leading-relaxed">
                                The example above follows the sales team. When requesting a demo, tell us which side of the process you manage.
                            </p>
                        </div>

                        <div>
                            <Link
                                to="/contact?service=custom-software-ai-integration"
                                state={{ smartEnquiryService: 'custom-software' }}
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2D6A4F] text-white text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-sm"
                            >
                                Discuss Your RFQ Workflow <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>

                    {/* SVC-03 NCR buyer demo 2A — Dealer credit-limit workflow */}
                    <div className="mt-10 rounded-3xl border border-[#C8E6DA] bg-[#F4FAF7]/60 p-6 sm:p-10 space-y-6">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="space-y-2 max-w-3xl">
                                <span className="inline-flex px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                                    Concept only · Sample data
                                </span>
                                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2D6A4F]">
                                    What happens when a dealer places an order above their credit limit?
                                </h3>
                                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                    Follow a Faridabad distributor’s order from stock allocation to payment. Change the receipt and credit note to see what the dealer owes and when a manager needs to review the order.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={resetDealerCreditDemo}
                                className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                            >
                                Reset
                            </button>
                        </div>

                        <div className="rounded-2xl bg-white border border-gray-200 p-5 sm:p-6 space-y-5">
                            <div className="font-serif text-lg sm:text-xl font-bold text-gray-900">
                                Dealer 014 · Faridabad
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                                <div className="space-y-4">
                                    <div>
                                        <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2">
                                            Primary order · ₹500 per unit
                                        </div>
                                        <div className="flex flex-wrap gap-2" role="group" aria-label="Primary order quantity">
                                            {([50, 100] as const).map((qty) => (
                                                <button
                                                    key={qty}
                                                    type="button"
                                                    aria-pressed={dealerOrderQty === qty}
                                                    onClick={() => setDealerOrderQty(qty)}
                                                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                                        dealerOrderQty === qty
                                                            ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                            : 'bg-[#FAFCFB] text-gray-800 border-gray-200 hover:border-[#2D6A4F]/50'
                                                    }`}
                                                >
                                                    {qty} units
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2">
                                            Secondary sales · Dealer to retailer
                                        </div>
                                        <div className="flex flex-wrap gap-2" role="group" aria-label="Secondary sales quantity">
                                            {([40, 60] as const).map((sold) => (
                                                <button
                                                    key={sold}
                                                    type="button"
                                                    aria-pressed={dealerSecondarySold === sold}
                                                    onClick={() => setDealerSecondarySold(sold)}
                                                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                                        dealerSecondarySold === sold
                                                            ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                            : 'bg-[#FAFCFB] text-gray-800 border-gray-200 hover:border-[#2D6A4F]/50'
                                                    }`}
                                                >
                                                    {sold} sold
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="divide-y divide-gray-100 rounded-xl border border-gray-200 bg-[#FAFCFB] px-4">
                                        <label htmlFor="dealer-payment-check" className="flex items-center gap-3 py-3 text-xs sm:text-sm font-semibold text-gray-800 cursor-pointer select-none">
                                            <input
                                                id="dealer-payment-check"
                                                type="checkbox"
                                                checked={dealerPaymentRecorded}
                                                onChange={(e) => setDealerPaymentRecorded(e.target.checked)}
                                                className="w-4 h-4 rounded border-gray-300 text-[#2D6A4F] focus:ring-[#2D6A4F]"
                                            />
                                            <span>Record ₹30,000 payment</span>
                                        </label>
                                        <label htmlFor="dealer-credit-check" className="flex items-center gap-3 py-3 text-xs sm:text-sm font-semibold text-gray-800 cursor-pointer select-none">
                                            <input
                                                id="dealer-credit-check"
                                                type="checkbox"
                                                checked={dealerCreditNoteApplied}
                                                onChange={(e) => setDealerCreditNoteApplied(e.target.checked)}
                                                className="w-4 h-4 rounded border-gray-300 text-[#2D6A4F] focus:ring-[#2D6A4F]"
                                            />
                                            <span>Apply ₹5,000 credit note</span>
                                        </label>
                                    </div>
                                </div>

                                <div aria-live="polite" className="rounded-2xl bg-[#103F35] text-white p-5 sm:p-6 space-y-3 shadow-sm">
                                    <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-200/90">
                                        Projected amount due
                                    </div>
                                    <div className="font-serif text-2xl sm:text-3xl font-bold text-white">
                                        ₹{dealerProjectedDue.toLocaleString('en-IN')}
                                    </div>
                                    <div className="divide-y divide-white/15 text-xs sm:text-sm">
                                        <div className="py-2 flex justify-between gap-2">
                                            <span className="text-emerald-100/85">Opening balance</span>
                                            <strong>₹65,000</strong>
                                        </div>
                                        <div className="py-2 flex justify-between gap-2">
                                            <span className="text-emerald-100/85">Payment received</span>
                                            <strong>−₹{dealerPaidAmount.toLocaleString('en-IN')}</strong>
                                        </div>
                                        <div className="py-2 flex justify-between gap-2">
                                            <span className="text-emerald-100/85">Credit note</span>
                                            <strong>−₹{dealerCreditAmount.toLocaleString('en-IN')}</strong>
                                        </div>
                                        <div className="py-2 flex justify-between gap-2">
                                            <span className="text-emerald-100/85">New order</span>
                                            <strong>+₹{dealerNewOrderAmount.toLocaleString('en-IN')}</strong>
                                        </div>
                                        <div className="py-2 flex justify-between gap-2">
                                            <span className="text-emerald-100/85">Credit limit</span>
                                            <strong>₹1,00,000</strong>
                                        </div>
                                    </div>
                                    <p className={`pt-1 text-xs sm:text-sm font-semibold ${dealerOverLimit ? 'text-amber-300' : 'text-[#D8FD87]'}`}>
                                        {dealerOverLimit
                                            ? `Hold for review · ₹${dealerOverLimit.toLocaleString('en-IN')} above limit`
                                            : `Within limit · ₹${(100000 - dealerProjectedDue).toLocaleString('en-IN')} available`}
                                    </p>
                                </div>
                            </div>

                            <div aria-live="polite" className="rounded-xl border-l-4 border-[#2D6A4F] bg-[#F4FAF7] px-4 py-3 text-xs sm:text-sm text-gray-800">
                                Opening stock 80 − {dealerSecondarySold} sold = {dealerStockOnHand} units on hand.{' '}
                                {dealerOverLimit
                                    ? 'Pending order excluded from stock.'
                                    : `After delivery, projected stock is ${dealerStockOnHand + dealerOrderQty} units.`}
                            </div>

                            <p className="text-xs text-gray-500">
                                Secondary sales change stock. Only payments and credits reduce the dealer balance.
                            </p>

                            <div>
                                <Link
                                    to="/contact?service=custom-software-ai-integration"
                                    state={{
                                        smartEnquiryService: 'custom-software',
                                        smartEnquiryPrompt: 'How do you track dealer credit, primary orders and secondary sales today?',
                                    }}
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    Discuss a dealer portal <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════════════ SECTION 2.5: FROM WORKFLOW TO WORKING SOFTWARE ══════════════ */}
            <section aria-label="From Workflow to Working Software" className="py-20 bg-brand-light-bg relative z-10">
                <div className="container mx-auto px-4 md:px-6 max-w-5xl space-y-8">
                    <div className="p-8 sm:p-10 rounded-3xl bg-white border border-gray-200/90 shadow-sm">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-3">
                            <Workflow className="w-3.5 h-3.5" />
                            Practical Execution
                        </div>
                        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-gray-900 font-bold mb-4">
                            From Workflow to Working Software
                        </h2>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-3xl">
                            We start by mapping the current process, the people who use it and the information they need. We agree which steps the software should support, what systems it needs to connect to and how we will test it. We then build the agreed workflow and document how the team will use and maintain it.
                        </p>
                    </div>

                    {/* SVC-03 21 Dec 2A — Modernise Your Existing Software in Stages */}
                    <div className="p-8 sm:p-10 rounded-3xl bg-white border border-[#2D6A4F]/20 shadow-sm space-y-4">
                        <h3 className="font-serif text-2xl sm:text-3xl text-gray-900 font-bold">
                            Modernise Your Existing Software in Stages
                        </h3>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                            You may be able to improve your business software without replacing every system at once.
                        </p>
                        <p className="text-sm sm:text-base font-medium text-gray-800">
                            A phased modernisation plan can include:
                        </p>
                        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-gray-600">
                            <li>Reviewing existing applications and dependencies</li>
                            <li>Identifying workflows that need improvement</li>
                            <li>Connecting existing systems through available APIs</li>
                            <li>Testing one workflow alongside the current process</li>
                            <li>Expanding the rollout after validation and approval</li>
                        </ul>
                        <p className="text-xs sm:text-sm text-gray-500 italic">
                            The right approach depends on your existing technology, system access, data quality and operational requirements.
                        </p>
                    </div>

                    {/* SVC-03 Delhi & Noida 2A — What Do You Receive When Your Software Project Is Completed? */}
                    <div className="p-8 sm:p-10 rounded-3xl bg-white border border-[#C8E6DA] shadow-sm space-y-4">
                        <h3 className="font-serif text-2xl sm:text-3xl text-[#2D6A4F] font-bold">
                            What Do You Receive When Your Software Project Is Completed?
                        </h3>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                            Before development begins, agree on the ownership, access and handover requirements for your software.
                        </p>
                        <p className="text-sm sm:text-base font-medium text-gray-800">
                            A project handover may include:
                        </p>
                        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-gray-600">
                            <li>Source code and repository access</li>
                            <li>Database structure and technical documentation</li>
                            <li>Deployment and configuration instructions</li>
                            <li>Administrative access and account ownership</li>
                            <li>Third-party software and licensing information</li>
                            <li>Maintenance and support arrangements</li>
                        </ul>
                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                            Source code ownership, intellectual property rights and deliverables are defined in the agreed project contract.
                        </p>
                    </div>
                </div>
            </section>

            {/* ══════════════ SECTION 3: WHEN CUSTOM SOFTWARE MAKES SENSE ══════════════ */}
            <section aria-label="When custom software makes sense" className="py-20 bg-white relative z-10 border-t border-gray-100">
                <div className="container mx-auto px-4 md:px-6 max-w-4xl">
                    <div className="p-8 sm:p-12 rounded-3xl bg-[#FAFCFB] border border-[#2D6A4F]/20 shadow-sm space-y-6">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider">
                            <Workflow className="w-3.5 h-3.5" />
                            Decision Framework
                        </div>
                        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-gray-900 font-bold">
                            When custom software makes sense
                        </h2>
                        <div className="text-sm sm:text-base text-gray-600 leading-relaxed space-y-4">
                            <p>
                                A custom build may be worth considering when an essential workflow cannot be handled safely or efficiently by existing tools, when teams are repeatedly exporting and re-entering data, or when employees and customers need a unified interface across several approved processes. Not every requirement needs bespoke engineering: where a standard product is sufficient, using it may be the better decision.
                            </p>
                            <p>
                                A useful project brief identifies the problem, users, success measures, essential integrations, constraints and what can wait until a later release.
                            </p>
                        </div>
                        <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
                            <span className="text-xs text-gray-500 italic">
                                Need help scoping feasibility and trade-offs first?
                            </span>
                            <Link
                                to="/solutions/ai-consulting"
                                className="text-xs sm:text-sm font-semibold text-[#2D6A4F] hover:underline inline-flex items-center gap-1.5"
                            >
                                Explore AI Consulting & Roadmap <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════════════ SECTION 4: 5-STAGE DEVELOPMENT PROCESS ══════════════ */}
            <section aria-label="Our development and delivery process" className="py-20 bg-white relative z-10 border-y border-gray-100">
                <div className="container mx-auto px-4 md:px-6 max-w-5xl">
                    <div className="text-center max-w-3xl mx-auto mb-14">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-3">
                            <GitBranch className="w-3.5 h-3.5" />
                            Delivery Framework
                        </div>
                        <h2 className="font-serif text-3xl sm:text-4xl text-gray-900 font-bold mb-4">
                            Our development and delivery process
                        </h2>
                        <p className="text-sm sm:text-base text-gray-500">
                            Clear gates, defined acceptance criteria, and predictable milestone handover.
                        </p>
                    </div>

                    <div className="space-y-6">
                        {DEVELOPMENT_PROCESS.map((stage, idx) => {
                            const theme = STAGE_THEMES[idx % STAGE_THEMES.length];
                            return (
                                <SpotlightCard
                                    key={stage.step}
                                    className={`group relative overflow-hidden rounded-2xl md:rounded-3xl border bg-white p-6 sm:p-8 transition-all duration-300 ${theme.border} ${theme.hoverBorder} ${theme.shadow} hover:-translate-y-0.5`}
                                    spotlightColor={theme.spotlight}
                                >
                                    <div className="flex flex-col md:flex-row gap-5 md:gap-8 items-start">
                                        <div className="flex items-center gap-3 md:flex-col md:items-center">
                                            <span className={`w-12 h-12 md:w-16 md:h-16 rounded-2xl font-serif font-black text-xl md:text-2xl flex items-center justify-center border shadow-xs transition-colors duration-300 ${theme.badgeBg} ${theme.badgeText} ${theme.badgeBorder}`}>
                                                {stage.step}
                                            </span>
                                            <span className={`text-[11px] font-bold uppercase tracking-wider md:hidden px-2.5 py-0.5 rounded-full border ${theme.tagBg} ${theme.tagText} ${theme.tagBorder}`}>
                                                {stage.tag}
                                            </span>
                                        </div>
                                        <div className="flex-1">
                                            <div className={`hidden md:inline-block text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3 border ${theme.tagBg} ${theme.tagText} ${theme.tagBorder}`}>
                                                {stage.tag}
                                            </div>
                                            <h3 className={`font-serif text-xl sm:text-2xl font-bold text-gray-900 mb-3 transition-colors duration-300 ${theme.titleHover}`}>
                                                {stage.title}
                                            </h3>
                                            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                                {stage.desc}
                                            </p>
                                        </div>
                                    </div>
                                </SpotlightCard>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ══════════════ SECTION 5: BUILT FOR BUSINESS & IN-HOUSE EXPERIENCE ══════════════ */}
            <section aria-label="Built for practical business requirements" className="py-20 bg-brand-light-bg relative z-10">
                <div className="container mx-auto px-4 md:px-6 max-w-6xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch mb-12">
                        {/* Practical Business Needs */}
                        <div className="p-7 rounded-3xl bg-white border border-gray-200/90 shadow-sm flex flex-col justify-between">
                            <div>
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-4">
                                    Target Market
                                </div>
                                <h3 className="font-serif text-xl sm:text-2xl font-bold text-gray-900 mb-3">
                                    Built for practical business requirements
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-3">
                                    Frostrek AI works with B2B startups, growing businesses and mid-market teams internationally, with enterprise engagements considered according to project requirements. We aim to connect business and engineering decisions so the delivered solution addresses a clear operational need.
                                </p>
                                <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                                    Whether your priority is a customer portal, a business dashboard or a CRM- or ERP-connected workflow, the first conversation should clarify the actual users, existing systems and business outcome you want the software to support.
                                </p>
                            </div>
                        </div>

                        {/* Manufacturing OS Card with Screenshot + Visible Demo Label */}
                        <div className="p-7 rounded-3xl bg-white border border-[#BBF7D0] shadow-sm flex flex-col justify-between">
                            <div>
                                <div className="flex items-center justify-between gap-2 mb-4">
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0FDF4] text-[#166534] border border-[#BBF7D0] text-xs font-bold uppercase tracking-wider">
                                        <Factory className="w-3.5 h-3.5" />
                                        Manufacturing OS
                                    </span>
                                    <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-200 text-[11px] font-bold uppercase tracking-wider">
                                        Demo
                                    </span>
                                </div>

                                {/* Screenshot / Preview Container */}
                                <div className="rounded-2xl border border-gray-200 bg-[#F8FAFC] overflow-hidden mb-3">
                                    <img
                                        src="/Manufacturing OS - Demo Dashboard Screenshot.jpg"
                                        alt="Sample production monitoring dashboard with line activity and status."
                                        className="w-full h-44 object-cover"
                                        loading="lazy"
                                    />
                                </div>
                                <p className="text-[11px] text-gray-500 italic mb-4">
                                    Illustrative production-monitoring dashboard showing line status and throughput.
                                </p>

                                <h3 className="font-serif text-xl font-bold text-gray-900 mb-2">
                                    Manufacturing OS — Production Monitoring
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
                                    Frostrek’s Manufacturing OS brings production monitoring and operational information into a single dashboard so teams can review factory activity and spot issues in one place.
                                </p>
                            </div>

                            <div className="pt-4 border-t border-gray-100 mt-2">
                                <a
                                    href="/solutions/manufacturing-intelligence"
                                    className="text-xs sm:text-sm font-semibold text-[#166534] hover:underline inline-flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-[#166534] focus:ring-offset-2 rounded"
                                >
                                    Explore Manufacturing Intelligence <ArrowRight className="w-3.5 h-3.5" />
                                </a>
                            </div>
                        </div>

                        {/* SVC-03 NCR 5 Demos #3 — How can a Faridabad factory track job cards across shifts? */}
                        <div className="lg:col-span-2 p-7 sm:p-8 rounded-3xl bg-white border border-[#C8E6DA] shadow-sm space-y-5">
                            <div className="flex flex-wrap items-start justify-between gap-3">
                                <div className="space-y-2 max-w-3xl">
                                    <span className="inline-flex px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                                        Illustrative example · Sample data
                                    </span>
                                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2D6A4F]">
                                        How can a Faridabad factory track job cards across shifts?
                                    </h3>
                                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                        Start with the batch size. Separate accepted parts from those awaiting inspection or rework. Give each open item an owner and a deadline. When a part passes inspection, move it to accepted so the next shift counts it only once.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={resetJobCardTracker}
                                    className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    Reset
                                </button>
                            </div>

                            <div className="rounded-2xl border border-gray-200 bg-[#FAFCFB] p-5 sm:p-6 space-y-4">
                                <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                                    Job card 024 · 100 parts
                                </div>
                                <div className="flex h-4 w-full overflow-hidden rounded-full bg-gray-200" aria-hidden="true">
                                    <div style={{ width: `${jobAccepted}%` }} className="bg-[#2D6A4F] transition-all duration-200" />
                                    <div style={{ width: `${jobInspection}%` }} className="bg-sky-500 transition-all duration-200" />
                                    <div style={{ width: `${jobRework}%` }} className="bg-amber-400 transition-all duration-200" />
                                </div>
                                <div className="text-xs sm:text-sm text-gray-800 space-y-1">
                                    <div><strong>Accepted · {jobAccepted}</strong></div>
                                    <div>Inspection · {jobInspection} — QA lead, 4 pm</div>
                                    <div>Rework · {jobRework} — Shift lead, 3 pm</div>
                                </div>
                                <div className="flex flex-wrap gap-2.5">
                                    <button
                                        type="button"
                                        disabled={jobRework === 0}
                                        onClick={() => {
                                            if (jobRework > 0) {
                                                setJobRework((r) => r - 1);
                                                setJobInspection((i) => i + 1);
                                            }
                                        }}
                                        className="px-4 py-2 rounded-xl bg-white border border-gray-300 text-xs sm:text-sm font-semibold text-gray-800 hover:bg-gray-50 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                    >
                                        Recheck 1 reworked part
                                    </button>
                                    <button
                                        type="button"
                                        disabled={jobInspection === 0}
                                        onClick={() => {
                                            if (jobInspection > 0) {
                                                setJobInspection((i) => i - 1);
                                                setJobAccepted((a) => a + 1);
                                            }
                                        }}
                                        className="px-4 py-2 rounded-xl bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                    >
                                        Accept 1 inspected part
                                    </button>
                                </div>
                                <output aria-live="polite" className="block rounded-xl bg-[#103F35] text-white p-4">
                                    <strong className="block font-serif text-lg sm:text-xl text-[#D8FD87]">
                                        {jobInspection + jobRework} open parts
                                    </strong>
                                    <span className="text-xs sm:text-sm text-emerald-50/90">
                                        {jobAccepted} accepted + {jobInspection} awaiting inspection + {jobRework} in rework = 100
                                    </span>
                                </output>
                                <div>
                                    <Link
                                        to="/contact?service=custom-software-ai-integration"
                                        state={{ smartEnquiryService: 'custom-software' }}
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                    >
                                        Plan my job card workflow <ArrowRight className="w-3.5 h-3.5" />
                                    </Link>
                                </div>
                            </div>

                            {/* SVC-03 NCR 7 Demos #3 — Can a Faridabad factory trace one returned unit? */}
                            <div
                                id="svc03-serial-returns-demo"
                                className="pt-6 border-t border-gray-200 space-y-4"
                            >
                                <div className="flex flex-wrap items-start justify-between gap-2">
                                    <div className="space-y-1 max-w-3xl">
                                        <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                                            Illustrative example · Sample data only
                                        </span>
                                        <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F]">
                                            Can a Faridabad factory trace one returned unit?
                                        </h3>
                                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                            Match its serial number to the dispatch record, warranty status and inspection result. Keep the unit out of available stock until inspection clears it.
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={resetSerialDemo}
                                        className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                    >
                                        Reset
                                    </button>
                                </div>

                                <div className="rounded-xl border border-gray-200 bg-[#FAFCFB] px-4 py-2.5 text-xs sm:text-sm font-semibold text-gray-800">
                                    Dispatched unit FR-201 · Warranty active
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <label className="block space-y-1 text-xs font-semibold text-gray-700">
                                        <span>Returned serial</span>
                                        <select
                                            value={returnedSerial}
                                            onChange={(e) => setReturnedSerial(e.target.value as 'FR-201' | 'FR-202')}
                                            className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                        >
                                            <option value="FR-201">FR-201</option>
                                            <option value="FR-202">FR-202</option>
                                        </select>
                                    </label>
                                    <label className="block space-y-1 text-xs font-semibold text-gray-700">
                                        <span>Inspection</span>
                                        <select
                                            value={serialInspection}
                                            onChange={(e) => setSerialInspection(e.target.value as 'Pending' | 'Cleared' | 'Failed')}
                                            className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                        >
                                            <option value="Pending">Pending</option>
                                            <option value="Cleared">Cleared</option>
                                            <option value="Failed">Failed</option>
                                        </select>
                                    </label>
                                </div>

                                <output aria-live="polite" className="block rounded-xl bg-[#103F35] text-white p-4 space-y-0.5">
                                    <strong className="block font-serif text-base sm:text-lg text-[#D8FD87]">
                                        {serialResult.headline}
                                    </strong>
                                    <span className="text-xs sm:text-sm text-emerald-50/90">
                                        {serialResult.detail}
                                    </span>
                                </output>

                                <div>
                                    <Link
                                        to="/contact?service=custom-software-ai-integration"
                                        state={{
                                            smartEnquiryService: 'custom-software',
                                            smartEnquiryPrompt: 'Can a Faridabad factory trace one returned unit?',
                                        }}
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                    >
                                        Discuss serial number tracking <ArrowRight className="w-3.5 h-3.5" />
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* SVC-03 NCR evening buyer gap 3A — Custom Inventory Tracking Software for Manufacturers */}
                        <div
                            aria-label="Custom Inventory Tracking Software for Manufacturers"
                            className="lg:col-span-2 p-7 sm:p-8 rounded-3xl bg-white border border-[#C8E6DA] shadow-sm space-y-5"
                        >
                            <div className="flex flex-wrap items-start justify-between gap-3">
                                <div className="space-y-2 max-w-3xl">
                                    <span className="inline-flex px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                                        Synthetic example. Sample data only. No live customer data or transactions.
                                    </span>
                                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2D6A4F]">
                                        Custom Inventory Tracking Software for Manufacturers
                                    </h2>
                                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                        Manufacturing businesses in Manesar and Gurugram can use custom inventory software to track material receipts, warehouse transfers, production consumption and dispatches. A stock reconciliation workflow can help teams investigate differences between recorded inventory and physical stock before approving adjustments.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={resetInventoryReconciliation}
                                    className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    Reset
                                </button>
                            </div>

                            <div className="rounded-2xl border border-gray-200 bg-[#F4FAF7]/60 p-5 sm:p-6 space-y-4">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                                    <div className="space-y-4">
                                        <h3 className="font-serif text-lg sm:text-xl font-bold text-gray-900">
                                            Inventory Reconciliation
                                        </h3>
                                        <p className="text-xs sm:text-sm font-medium text-gray-700">
                                            Opening stock 1,000 · Material received 500 · Production consumption 650 · Expected stock 850
                                        </p>

                                        <label className="block space-y-1.5 text-xs font-semibold text-gray-700 max-w-sm">
                                            <span>Physical stock</span>
                                            <input
                                                type="number"
                                                min={0}
                                                max={999999}
                                                step={1}
                                                value={physicalStockInput}
                                                onChange={(e) => {
                                                    setPhysicalStockInput(e.target.value);
                                                    setInventoryReviewed(false);
                                                    setInventoryApprovalQueued(false);
                                                }}
                                                className="w-full min-h-[44px] rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                            />
                                        </label>

                                        <div className="flex flex-wrap gap-3">
                                            <button
                                                type="button"
                                                disabled={!canReviewDiscrepancy}
                                                onClick={() => {
                                                    setInventoryReviewed(true);
                                                    setInventoryApprovalQueued(false);
                                                }}
                                                className="px-4 py-2 rounded-xl bg-[#103F35] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                            >
                                                Review discrepancy
                                            </button>
                                            <button
                                                type="button"
                                                disabled={!inventoryReviewed || inventoryApprovalQueued}
                                                onClick={() => setInventoryApprovalQueued(true)}
                                                className="px-4 py-2 rounded-xl bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                            >
                                                Request approval
                                            </button>
                                        </div>

                                        <output
                                            aria-live="polite"
                                            className="block rounded-xl border-l-4 border-[#2D6A4F] bg-white px-4 py-3 text-xs sm:text-sm font-semibold text-[#1B4332]"
                                        >
                                            {inventoryOutputText}
                                        </output>

                                        {/* SVC-03 (31 Dec ZIP) — Extend Inventory Reconciliation directly after result */}
                                        <div
                                            id="svc03-warehouse-stock"
                                            className="rounded-xl border border-[#C8E6DA] bg-white p-4 space-y-3"
                                        >
                                            <div className="space-y-1">
                                                <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                                                    Trace one carton · Bin B12
                                                </span>
                                                <h4 className="font-serif text-base sm:text-lg font-bold text-[#2D6A4F]">
                                                    Where did the stock count change?
                                                </h4>
                                                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                                    Choose one item and one bin. Compare the last recorded quantity (850) with the physical count at put-away, picking or a cycle count. The point where the numbers diverge tells your team which record to check first.
                                                </p>
                                                <p className="text-xs text-gray-600">
                                                    Keep the adjustment on hold until someone verifies the movement.
                                                </p>
                                            </div>

                                            <label className="block space-y-1 text-xs font-semibold text-gray-700 max-w-sm">
                                                <span>Warehouse step</span>
                                                <select
                                                    value={stockStepIdx}
                                                    onChange={(e) => setStockStepIdx(Number(e.target.value))}
                                                    className="w-full min-h-[44px] rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                                >
                                                    <option value={0}>Put-away</option>
                                                    <option value={1}>Picking</option>
                                                    <option value={2}>Cycle count</option>
                                                </select>
                                            </label>

                                            <output
                                                aria-live="polite"
                                                className="block rounded-xl bg-[#103F35] text-white px-4 py-3 text-xs sm:text-sm font-semibold leading-relaxed"
                                            >
                                                {stockStepCheckText}
                                            </output>
                                        </div>
                                    </div>

                                    {/* SVC-03 Staging Visual beside Inventory Reconciliation on desktop, below on mobile */}
                                    <ServiceVisualCard
                                        src="/images/services/custom-software-stock.png"
                                        alt="Stock dashboard comparing 1,240 recorded units with 1,216 counted units and a 24-unit shortfall."
                                        caption="Isolate the stock variance before changing the ledger."
                                        exampleText="The ledger shows 1,240 units, but the count is 1,216. Bin 02 accounts for the 24 missing units. Recount its 376 units against the expected 400 before updating stock."
                                    />
                                </div>

                                {/* GEO-02 Buyer example 3A — Under stock variance example, before ledger update */}
                                <div className="rounded-xl border border-[#C8E6DA] bg-white p-4 space-y-1">
                                    <h4 className="font-serif text-base font-bold text-[#2D6A4F]">
                                        Which record should you trust when stock counts disagree?
                                    </h4>
                                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                                        Before adjusting a 24-unit difference, check whether a dispatch was recorded after the count began. Compare the same bin at the same cut-off time, then ask the warehouse lead to approve any correction.
                                    </p>
                                </div>

                                {/* SVC-03 D21 GEO-02 — Duplicate barcode scan interactive example */}
                                <div className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5 space-y-3">
                                    <div className="flex flex-wrap items-start justify-between gap-2">
                                        <div className="space-y-1 max-w-3xl">
                                            <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                                                Illustrative example · Dispatch D71 · carton 01 already scanned
                                            </span>
                                            <h4 className="font-serif text-base sm:text-lg font-bold text-[#2D6A4F]">
                                                How can two warehouses stop a barcode scanned twice from posting the same dispatch twice?
                                            </h4>
                                            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                                When a Faridabad warehouse scans the same carton twice, compare the dispatch ID, item and carton reference. A repeat scan and a second carton need different treatment.
                                            </p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => setDispatchScanChoice(null)}
                                            className="px-3 py-1 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                        >
                                            Reset
                                        </button>
                                    </div>

                                    <div className="flex flex-wrap gap-2" role="group" aria-label="Barcode dispatch scenario">
                                        {([
                                            { id: 'carton1', label: 'Rescan carton 01' },
                                            { id: 'carton2', label: 'Scan carton 02' },
                                        ] as const).map((opt) => (
                                            <button
                                                key={opt.id}
                                                type="button"
                                                aria-pressed={dispatchScanChoice === opt.id}
                                                onClick={() => setDispatchScanChoice(opt.id)}
                                                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                                    dispatchScanChoice === opt.id
                                                        ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                        : 'bg-[#FAFCFB] text-gray-800 border-gray-200 hover:border-[#2D6A4F]/50'
                                                }`}
                                            >
                                                {opt.label}
                                            </button>
                                        ))}
                                    </div>

                                    {dispatchScanChoice && (
                                        <div aria-live="polite" className="rounded-xl border-l-4 border-[#2D6A4F] bg-[#F4FAF7] px-4 py-3 text-xs sm:text-sm font-medium text-[#1B4332]">
                                            {DISPATCH_SCAN_RESULTS[dispatchScanChoice]}
                                        </div>
                                    )}

                                    <div>
                                        <Link
                                            to="/contact?service=custom-software-ai-integration"
                                            state={{ smartEnquiryService: 'custom-software' }}
                                            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#2D6A4F] underline underline-offset-4 hover:text-[#1B4332]"
                                        >
                                            Review an inventory workflow <ArrowRight className="w-3.5 h-3.5" />
                                        </Link>
                                    </div>
                                </div>

                                {/* SVC-03 — Stage 3 Batch Expiry & Batch Traceability Demos (before CTA) */}
                                <BatchExpiryDemo />
                                <BatchTraceabilityDemo />

                                <div>
                                    <Link
                                        to="/contact?service=custom-software-ai-integration"
                                        state={{
                                            smartEnquiryService: 'custom-software',
                                            smartEnquiryPrompt: 'What makes a batch eligible for dispatch at your warehouse?',
                                            originPage: '/solutions/custom-software-ai-integration',
                                            originButton: 'Discuss Your Inventory Software',
                                        }}
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                    >
                                        Discuss Your Inventory Software <ArrowRight className="w-3.5 h-3.5" />
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* 3A — How Custom Software Connects Your Business Systems */}
                        <div className="p-7 rounded-3xl bg-white border border-gray-200 shadow-sm">
                            <h3 className="font-serif text-xl sm:text-2xl font-bold text-gray-900 mb-3">
                                How Custom Software Connects Your Business Systems
                            </h3>
                            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6">
                                A custom business application can connect approved data sources, existing software and operational workflows in one place. Depending on the available integrations, teams can monitor activity, identify exceptions and coordinate follow-up actions through a shared interface.
                            </p>

                            <div className="rounded-2xl bg-[#FAFCFB] border border-gray-200 p-5 sm:p-6">
                                <div className="text-sm font-bold text-[#166534] uppercase tracking-wider mb-4 text-center">
                                    Illustrative Manufacturing Workflow
                                </div>
                                <div className="flex flex-col items-center gap-2 max-w-md mx-auto">
                                    {[
                                        'ERP / Production Data',
                                        'API Integration',
                                        'Data Validation',
                                        'Manufacturing Dashboard',
                                        'Operational Exception',
                                        'Human Review & Action',
                                        'Status Update',
                                    ].map((step, idx, arr) => (
                                        <div key={step} className="w-full flex flex-col items-center">
                                            <div className="w-full text-center px-4 py-2.5 rounded-xl bg-white border border-[#2D6A4F]/20 text-xs sm:text-sm font-semibold text-gray-800 shadow-2xs">
                                                {step}
                                            </div>
                                            {idx < arr.length - 1 && (
                                                <span className="text-[#2D6A4F] font-bold text-sm my-0.5" aria-hidden="true">↓</span>
                                            )}
                                        </div>
                                    ))}
                                </div>
                                <p className="text-[11px] sm:text-xs text-gray-500 mt-5 text-center leading-relaxed">
                                    This fictional workflow illustrates a possible integration approach. Actual data sources, permissions, automation rules and system interfaces are defined during project scoping.
                                </p>
                            </div>
                        </div>

                        {/* 1A — TOSMI AI In-House Product Showcase */}
                        <div className="p-7 rounded-3xl bg-gradient-to-br from-[#F0F9FF] via-white to-[#F0FDF4] border border-[#BAE6FD] shadow-sm flex flex-col justify-between">
                            <div>
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E0F2FE] text-[#0284C7] text-xs font-bold uppercase tracking-wider mb-4">
                                    <Bot className="w-3.5 h-3.5" />
                                    In-House Showcase
                                </div>
                                <h3 className="font-serif text-xl sm:text-2xl font-bold text-gray-900 mb-3">
                                    Our Own Product Engineering Experience
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-5">
                                    TOSMI AI is an in-house AI sales and customer engagement product developed by Frostrek AI. It illustrates our experience in building AI-enabled business applications and customer interaction workflows.
                                </p>
                                <a
                                    href="https://tosmi.ai/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs sm:text-sm font-semibold transition-colors shadow-2xs focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:ring-offset-2"
                                >
                                    Explore TOSMI AI <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════════════ SECTION 6: 9 FAQS ══════════════ */}
            <section
                id="custom-software-faq"
                aria-label="Frequently asked questions about custom software development"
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
                            Clear, technical and commercial answers regarding our custom software and AI integration engagements.
                        </p>

                        {/* Search Bar */}
                        <div className="relative w-full max-w-md mx-auto mt-6">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search software development questions..."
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
                                            id={`faq-software-${idx}`}
                                            onClick={() => setOpenFaq(isOpen ? null : idx)}
                                            className="w-full px-6 py-5 md:py-6 flex items-center justify-between gap-4 text-left focus:outline-none"
                                            aria-expanded={isOpen}
                                            aria-controls={`faq-answer-software-${idx}`}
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
                                            id={`faq-answer-software-${idx}`}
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
                                            aria-labelledby={`faq-software-${idx}`}
                                        >
                                            <div className="px-6 pb-6 pt-2 md:pl-[5.5rem] leading-relaxed text-[15px] text-gray-500 max-w-prose">
                                                <p itemProp="text">{faq.a}</p>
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

            {/* ══════════════ SECTION 6.5: RELATED WEBSITE DEVELOPMENT LINK (SVC-03) ══════════════ */}
            <section aria-label="Explore Related AI and Development Services" className="py-10 bg-white relative z-10 border-t border-gray-100">
                <div className="container mx-auto px-4 md:px-6 max-w-4xl">
                    <div className="rounded-2xl border border-[#C8E6DA] bg-[#F4FAF7]/60 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F] mb-1.5">
                                Explore Related AI and Development Services
                            </h2>
                            <p className="text-sm text-gray-600">
                                <Link to="/solutions/website-development" className="font-semibold text-[#2D6A4F] underline hover:text-[#1B4332]">
                                    Website Development
                                </Link> — Connect customer-facing websites with business applications.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════════════ SECTION 7: CLOSING CTA ══════════════ */}
            <section className="py-20 bg-brand-light-bg relative overflow-hidden font-sans">
                <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-[1200px]">
                    <div className="max-w-4xl mx-auto bg-white p-8 sm:p-12 md:p-16 rounded-[2.5rem] border border-[#E6EFE6] shadow-[0_20px_60px_rgba(45,106,79,0.04)]">
                        <div className="flex flex-col items-center">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-4">
                                Get Started
                            </div>
                            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#2D6A4F] font-bold leading-tight mb-4">
                                Start with the workflow you need to improve
                            </h2>
                            <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-2xl mb-8">
                                Tell us what your team is trying to build or connect, what systems you use today and which workflow is creating delays. Frostrek AI can discuss a practical project scope, software options and the right way to approach development and integration.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto items-center justify-center">
                                <Link
                                    to="/contact?service=custom-software-ai-integration"
                                    state={{ smartEnquiryService: 'custom-software' }}
                                    className="group relative w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 bg-[#2D6A4F] text-white rounded-full font-medium text-base transition-all hover:bg-[#1B4332] shadow-[0_8px_25px_rgba(45,106,79,0.2)] hover:shadow-[0_10px_35px_rgba(45,106,79,0.3)] hover:-translate-y-0.5"
                                >
                                    Discuss Your Project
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