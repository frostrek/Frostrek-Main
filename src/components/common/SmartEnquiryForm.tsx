import { useId, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';

export type SmartServiceId =
    | 'website-development'
    | 'seo-geo-aeo'
    | 'custom-software'
    | 'llm-training'
    | 'ai-consulting'
    | 'ai-agents'
    | 'llm-evaluation-rlhf';

export interface WebsiteBriefPrefill {
    websiteType?: string;
    existingWebsite?: string;
    features?: string[];
    location?: string;
}

export interface SmartEnquiryFormProps {
    initialService?: SmartServiceId;
    initialAuditReviewType?: 'Shopify store' | 'General website';
    initialWebsiteBrief?: WebsiteBriefPrefill;
}

type FormStep = 'project' | 'contact' | 'review';

interface ServiceConfig {
    id: SmartServiceId;
    name: string;
    heading: string;
    intro: string;
    reviewOptions?: readonly string[];
    reviewLabel?: string;
    websiteLabel?: string;
    websitePlaceholder?: string;
    focusLabel: string;
    focusOptions: readonly string[];
    forLabel: string;
    forOptions: readonly ['My business', 'A client'];
    extraTextLabel: string;
    extraTextPlaceholder: string;
    extraSelectLabel: string;
    extraSelectOptions: readonly string[];
    detailsLabel: string;
    detailsPlaceholder: string;
    detailsHelper?: string;
}

const SMART_SERVICES: readonly ServiceConfig[] = [
    {
        id: 'website-development',
        name: 'Website Development',
        heading: 'Plan your website',
        intro: 'Choose a starting point or describe your project in your own words.',
        focusLabel: 'What kind of website do you need?',
        focusOptions: ['Business website', 'Shopify store', 'B2B ordering', 'Redesign', 'Other'],
        forLabel: 'Who is this for?',
        forOptions: ['My business', 'A client'],
        extraTextLabel: 'Current website',
        extraTextPlaceholder: 'example.com',
        extraSelectLabel: 'Main goal',
        extraSelectOptions: ['Online sales', 'More enquiries', 'Self-service orders', 'Other'],
        detailsLabel: 'Project details',
        detailsPlaceholder: 'We need a catalogue where dealers can request quotes for multiple products.',
    },
    {
        id: 'seo-geo-aeo',
        name: 'SEO, GEO & AEO',
        heading: 'Request a visibility audit',
        intro: 'Free preliminary review. Implementation is scoped separately.',
        reviewLabel: 'Which review do you need?',
        reviewOptions: ['Shopify store', 'General website'],
        websiteLabel: 'Website URL',
        websitePlaceholder: 'https://example.com',
        focusLabel: 'What should we check?',
        focusOptions: [
            'Google Search',
            'AI mentions & citations',
            'Technical SEO',
            'Local visibility',
            'Lead tracking',
        ],
        forLabel: 'Who is this for?',
        forOptions: ['My business', 'A client'],
        extraTextLabel: 'Target market',
        extraTextPlaceholder: 'Gurugram, India',
        extraSelectLabel: 'Business type',
        extraSelectOptions: [
            'E-commerce / D2C',
            'SaaS / B2B tech',
            'Professional services',
            'Other',
        ],
        detailsLabel: 'Project details',
        detailsPlaceholder: 'We want to see where buyers find our products and which competitors appear instead.',
    },
    {
        id: 'custom-software',
        name: 'Custom Software',
        heading: 'Scope your software project',
        intro: 'Choose a starting point or describe your project in your own words.',
        focusLabel: 'What are you planning?',
        focusOptions: ['New software', 'Upgrade a system', 'CRM integration', 'Workflow automation', 'Other'],
        forLabel: 'Who is this for?',
        forOptions: ['My business', 'A client'],
        extraTextLabel: 'Current tools',
        extraTextPlaceholder: 'Excel, ERP or CRM',
        extraSelectLabel: 'Project stage',
        extraSelectOptions: ['Exploring options', 'Requirements ready', 'Replacing a system'],
        detailsLabel: 'Project details',
        detailsPlaceholder: 'We copy orders from our CRM into our ERP. We need a way to catch duplicates.',
    },
    {
        id: 'llm-training',
        name: 'LLM Training',
        heading: 'Plan a training data pilot',
        intro: 'Choose a starting point or describe your project in your own words.',
        focusLabel: 'What do you need help with?',
        focusOptions: ['Data annotation', 'Instruction data', 'Preference pairs', 'Fine-tuning', 'Other'],
        forLabel: 'Who is this for?',
        forOptions: ['My business', 'A client'],
        extraTextLabel: 'Languages & expertise',
        extraTextPlaceholder: 'Hindi, English, Python',
        extraSelectLabel: 'Monthly examples',
        extraSelectOptions: ['Under 1,000', '1,000–10,000', 'Over 10,000', 'Not sure yet'],
        detailsLabel: 'Project details',
        detailsPlaceholder: 'We need bilingual reviewers to label support requests and flag ambiguous examples.',
        detailsHelper: 'Use a short, anonymised example. Leave out private data and credentials.',
    },
    {
        id: 'ai-consulting',
        name: 'AI Consulting',
        heading: 'Explore your first AI use case',
        intro: 'Choose a starting point or describe your project in your own words.',
        focusLabel: 'What decision are you facing?',
        focusOptions: ['Where to start', 'Build or buy', 'Pilot planning', 'Cost and ROI', 'Other'],
        forLabel: 'Who is this for?',
        forOptions: ['My business', 'A client'],
        extraTextLabel: 'Current workflow',
        extraTextPlaceholder: 'Manual invoice review',
        extraSelectLabel: 'Goal',
        extraSelectOptions: ['Save time', 'Reduce errors', 'Improve service', 'Assess feasibility'],
        detailsLabel: 'Project details',
        detailsPlaceholder: 'Our team checks invoices manually. We want to test whether AI can flag exceptions.',
    },
    {
        id: 'ai-agents',
        name: 'AI Agents',
        heading: 'Plan your AI agent',
        intro: 'Choose a starting point or describe your project in your own words.',
        focusLabel: 'What would you like to automate?',
        focusOptions: [
            'Customer support',
            'Sales & lead qualification',
            'WhatsApp replies',
            'CRM updates',
            'Other',
        ],
        forLabel: 'Who is this for?',
        forOptions: ['My business', 'A client'],
        extraTextLabel: 'Current tools',
        extraTextPlaceholder: 'WhatsApp, Zoho CRM',
        extraSelectLabel: 'Channel',
        extraSelectOptions: ['WhatsApp', 'Website chat', 'Email', 'Multiple channels'],
        detailsLabel: 'Project details',
        detailsPlaceholder: 'We want an agent to qualify WhatsApp enquiries, update our CRM and hand complex cases to a person.',
    },
    {
        id: 'llm-evaluation-rlhf',
        name: 'LLM Evaluation & RLHF',
        heading: 'Scope an evaluation pilot',
        intro: 'Choose a starting point or describe your project in your own words.',
        focusLabel: 'What should reviewers assess?',
        focusOptions: ['Answer quality', 'Pairwise preferences', 'Policy adherence', 'Model comparison', 'Other'],
        forLabel: 'Who is this for?',
        forOptions: ['My business', 'A client'],
        extraTextLabel: 'Responses & languages',
        extraTextPlaceholder: '500 responses in English',
        extraSelectLabel: 'Scoring rubric',
        extraSelectOptions: ['Already available', 'Needs refinement', 'Need help creating one'],
        detailsLabel: 'Project details',
        detailsPlaceholder: 'Compare two sets of answers for accuracy and explain each preference. Use synthetic examples only.',
        detailsHelper: 'Use a short, anonymised example. Leave out private data and credentials.',
    },
];

interface ProjectDraft {
    reviewType: string;
    websiteUrl: string;
    focus: string;
    forWhom: string;
    extraText: string;
    extraSelect: string;
    businessTypeAutoSet: boolean;
    details: string;
}

const createEmptyDraft = (): ProjectDraft => ({
    reviewType: '',
    websiteUrl: '',
    focus: '',
    forWhom: '',
    extraText: '',
    extraSelect: '',
    businessTypeAutoSet: false,
    details: '',
});

const createInitialDrafts = (
    initialAuditReviewType?: 'Shopify store' | 'General website',
    initialWebsiteBrief?: WebsiteBriefPrefill
): Record<SmartServiceId, ProjectDraft> => {
    const drafts: Record<SmartServiceId, ProjectDraft> = {
        'website-development': createEmptyDraft(),
        'seo-geo-aeo': createEmptyDraft(),
        'custom-software': createEmptyDraft(),
        'llm-training': createEmptyDraft(),
        'ai-consulting': createEmptyDraft(),
        'ai-agents': createEmptyDraft(),
        'llm-evaluation-rlhf': createEmptyDraft(),
    };

    if (initialAuditReviewType === 'Shopify store') {
        drafts['seo-geo-aeo'] = {
            ...drafts['seo-geo-aeo'],
            reviewType: 'Shopify store',
            extraSelect: 'E-commerce / D2C',
            businessTypeAutoSet: true,
        };
    } else if (initialAuditReviewType === 'General website') {
        drafts['seo-geo-aeo'] = {
            ...drafts['seo-geo-aeo'],
            reviewType: 'General website',
        };
    }

    if (initialWebsiteBrief) {
        const typeMap: Record<string, string> = {
            'Business Website': 'Business website',
            'Shopify Store': 'Shopify store',
            'B2B Ordering Portal': 'B2B ordering',
            'Custom Ecommerce': 'Other',
            'Website Redesign': 'Redesign',
            'Not Sure Yet': 'Other',
        };
        const mappedFocus = initialWebsiteBrief.websiteType
            ? typeMap[initialWebsiteBrief.websiteType] || ''
            : '';
        const briefLines = [
            initialWebsiteBrief.websiteType ? `Website type: ${initialWebsiteBrief.websiteType}` : '',
            initialWebsiteBrief.location ? `Location: ${initialWebsiteBrief.location}` : '',
            initialWebsiteBrief.features && initialWebsiteBrief.features.length > 0
                ? `Required features: ${initialWebsiteBrief.features.join(', ')}`
                : '',
            initialWebsiteBrief.existingWebsite
                ? `Existing website: ${initialWebsiteBrief.existingWebsite}`
                : '',
        ].filter(Boolean);

        drafts['website-development'] = {
            ...drafts['website-development'],
            focus: mappedFocus,
            details: briefLines.join(' | ').slice(0, 1500),
        };
    }

    return drafts;
};

function normalizeAndValidateAuditUrl(rawValue: string): { valid: boolean; normalized: string } {
    const trimmed = rawValue.trim();
    if (!trimmed) {
        return { valid: false, normalized: '' };
    }
    if (/\s/.test(trimmed)) {
        return { valid: false, normalized: trimmed };
    }
    const hasScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed);
    const candidate = hasScheme ? trimmed : `https://${trimmed}`;
    try {
        const parsed = new URL(candidate);
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
            return { valid: false, normalized: trimmed };
        }
        const host = parsed.hostname.toLowerCase();
        if (!host || !host.includes('.') || host.startsWith('.') || host.endsWith('.')) {
            return { valid: false, normalized: trimmed };
        }
        const labels = host.split('.');
        const validDomain = labels.every(
            (label) => label.length > 0 && /^[a-z0-9-]+$/i.test(label) && !label.startsWith('-') && !label.endsWith('-')
        );
        const tld = labels[labels.length - 1];
        if (!validDomain || !/^[a-z]{2,}$/i.test(tld)) {
            return { valid: false, normalized: trimmed };
        }
        return { valid: true, normalized: parsed.href.replace(/\/$/, trimmed.endsWith('/') ? '/' : '') };
    } catch {
        return { valid: false, normalized: trimmed };
    }
}

export default function SmartEnquiryForm({
    initialService = 'website-development',
    initialAuditReviewType,
    initialWebsiteBrief,
}: SmartEnquiryFormProps) {
    const [activeService, setActiveService] = useState<SmartServiceId>(initialService);
    const [step, setStep] = useState<FormStep>('project');
    const [drafts, setDrafts] = useState<Record<SmartServiceId, ProjectDraft>>(() =>
        createInitialDrafts(initialAuditReviewType, initialWebsiteBrief)
    );

    // Contact details shared across steps/services
    const [fullName, setFullName] = useState('');
    const [workEmail, setWorkEmail] = useState('');
    const [company, setCompany] = useState('');

    // Error state
    const [errorField, setErrorField] = useState<string | null>(null);
    const [errorMessage, setErrorMessage] = useState('');

    const selectId = useId();
    const websiteUrlInputId = useId();
    const extraTextInputId = useId();
    const extraSelectId = useId();
    const detailsTextareaId = useId();
    const fullNameInputId = useId();
    const workEmailInputId = useId();
    const companyInputId = useId();

    const websiteUrlRef = useRef<HTMLInputElement>(null);
    const detailsRef = useRef<HTMLTextAreaElement>(null);
    const fullNameRef = useRef<HTMLInputElement>(null);
    const workEmailRef = useRef<HTMLInputElement>(null);

    const currentService = useMemo(
        () => SMART_SERVICES.find((s) => s.id === activeService) || SMART_SERVICES[0],
        [activeService]
    );
    const currentDraft = drafts[activeService];

    const handleServiceSwitch = (nextId: SmartServiceId) => {
        if (nextId === activeService) return;
        setActiveService(nextId);
        setStep('project');
        setErrorField(null);
        setErrorMessage('');
    };

    const updateDraft = (patch: Partial<ProjectDraft>) => {
        setDrafts((prev) => ({
            ...prev,
            [activeService]: {
                ...prev[activeService],
                ...patch,
            },
        }));
    };

    const handleReviewChipClick = (choice: string) => {
        const nextReview = currentDraft.reviewType === choice ? '' : choice;
        if (nextReview === 'Shopify store') {
            updateDraft({
                reviewType: 'Shopify store',
                extraSelect: 'E-commerce / D2C',
                businessTypeAutoSet: true,
            });
        } else {
            updateDraft({
                reviewType: nextReview,
                extraSelect: currentDraft.businessTypeAutoSet ? '' : currentDraft.extraSelect,
                businessTypeAutoSet: false,
            });
        }
    };

    const toggleSingleChip = (field: 'focus' | 'forWhom', value: string) => {
        updateDraft({
            [field]: currentDraft[field] === value ? '' : value,
        } as Partial<ProjectDraft>);
    };

    const handleProjectContinue = () => {
        setErrorField(null);
        setErrorMessage('');

        if (activeService === 'seo-geo-aeo') {
            const urlCheck = normalizeAndValidateAuditUrl(currentDraft.websiteUrl);
            if (!urlCheck.valid) {
                setErrorField('websiteUrl');
                setErrorMessage('Enter a website address such as https://example.com.');
                requestAnimationFrame(() => websiteUrlRef.current?.focus());
                return;
            }
            if (urlCheck.normalized !== currentDraft.websiteUrl) {
                updateDraft({ websiteUrl: urlCheck.normalized });
            }
        }

        if (!currentDraft.details.trim()) {
            setErrorField('details');
            setErrorMessage('Briefly describe what you need.');
            requestAnimationFrame(() => detailsRef.current?.focus());
            return;
        }

        setStep('contact');
    };

    const handleContactReview = () => {
        setErrorField(null);
        setErrorMessage('');

        if (!fullName.trim()) {
            setErrorField('fullName');
            setErrorMessage('Enter your name.');
            requestAnimationFrame(() => fullNameRef.current?.focus());
            return;
        }

        const trimmedEmail = workEmail.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!trimmedEmail || !emailRegex.test(trimmedEmail)) {
            setErrorField('workEmail');
            setErrorMessage('Enter a valid work email.');
            requestAnimationFrame(() => workEmailRef.current?.focus());
            return;
        }

        setStep('review');
    };

    const fillSampleContact = () => {
        setFullName('Alex Sharma');
        setWorkEmail('alex@example.com');
        setCompany('Example Studio');
        if (errorField === 'fullName' || errorField === 'workEmail') {
            setErrorField(null);
            setErrorMessage('');
        }
    };

    const isPartnerEnquiry = currentDraft.forWhom === 'A client';
    const contactSubtitle = `${currentService.name} · ${isPartnerEnquiry ? 'Partner enquiry' : 'Project enquiry'}`;

    const reviewRows = useMemo(() => {
        const rows: Array<{ label: string; value: string }> = [
            { label: 'Service', value: currentService.name },
            {
                label: 'Enquiry',
                value: isPartnerEnquiry ? 'Partnership · Client project' : 'Project enquiry',
            },
        ];

        if (activeService === 'seo-geo-aeo') {
            if (currentDraft.reviewType.trim()) {
                rows.push({ label: 'Review', value: currentDraft.reviewType.trim() });
            }
            if (currentDraft.websiteUrl.trim()) {
                rows.push({ label: 'Website', value: currentDraft.websiteUrl.trim() });
            }
        }

        if (currentDraft.focus.trim()) {
            rows.push({ label: 'Focus', value: currentDraft.focus.trim() });
        }
        if (currentDraft.forWhom.trim()) {
            rows.push({ label: 'For', value: currentDraft.forWhom.trim() });
        }
        if (currentDraft.extraText.trim()) {
            rows.push({ label: currentService.extraTextLabel, value: currentDraft.extraText.trim() });
        }
        if (currentDraft.extraSelect.trim()) {
            rows.push({ label: currentService.extraSelectLabel, value: currentDraft.extraSelect.trim() });
        }
        if (currentDraft.details.trim()) {
            rows.push({ label: 'Project details', value: currentDraft.details.trim() });
        }
        if (fullName.trim()) {
            rows.push({ label: 'Name', value: fullName.trim() });
        }
        if (workEmail.trim()) {
            rows.push({ label: 'Work email', value: workEmail.trim() });
        }
        if (company.trim()) {
            rows.push({ label: 'Company', value: company.trim() });
        }

        return rows;
    }, [activeService, company, currentDraft, currentService, fullName, isPartnerEnquiry, workEmail]);

    const stepsList: ReadonlyArray<{ id: FormStep; label: string; num: number }> = [
        { id: 'project', label: 'Project', num: 1 },
        { id: 'contact', label: 'Contact', num: 2 },
        { id: 'review', label: 'Review', num: 3 },
    ];

    return (
        <section
            aria-label="Smart Enquiry Form"
            className="rounded-3xl border border-[#2D6A4F]/20 bg-[#2D6A4F] shadow-2xl shadow-[#2D6A4F]/10 overflow-hidden"
        >
            <div className="flex flex-col md:flex-row">
                {/* Desktop Service Rail */}
                <aside
                    aria-label="Choose a service"
                    className="hidden md:flex md:w-56 lg:w-60 shrink-0 flex-col justify-between bg-[#2D6A4F] text-white p-5"
                >
                    <div>
                        <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-100/80 mb-3 px-2">
                            Choose a service
                        </div>
                        <nav aria-label="Service selection" className="space-y-1.5">
                            {SMART_SERVICES.map((svc) => {
                                const isActive = svc.id === activeService;
                                return (
                                    <button
                                        key={svc.id}
                                        type="button"
                                        aria-current={isActive ? 'true' : undefined}
                                        onClick={() => handleServiceSwitch(svc.id)}
                                        className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer ${
                                            isActive
                                                ? 'bg-white text-[#1B4332] shadow-sm font-bold'
                                                : 'text-emerald-50/90 hover:bg-white/10'
                                        }`}
                                    >
                                        {svc.name}
                                    </button>
                                );
                            })}
                        </nav>
                    </div>

                    <div className="pt-4 mt-6 border-t border-white/15 px-2 text-[11px] text-emerald-100/80 leading-relaxed">
                        Interactive scope builder for preview &amp; QA.
                    </div>
                </aside>

                {/* Mobile Labelled Service Dropdown */}
                <div className="md:hidden bg-[#2D6A4F] text-white p-4 pb-3 border-b border-white/15">
                    <label
                        htmlFor={selectId}
                        className="block text-[11px] font-bold uppercase tracking-wider text-emerald-100 mb-1.5"
                    >
                        Choose a service
                    </label>
                    <select
                        id={selectId}
                        value={activeService}
                        onChange={(e) => handleServiceSwitch(e.target.value as SmartServiceId)}
                        className="w-full rounded-xl bg-white text-gray-900 text-sm font-semibold px-3.5 py-2.5 border border-emerald-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                        {SMART_SERVICES.map((svc) => (
                            <option key={svc.id} value={svc.id}>
                                {svc.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* White Form Panel */}
                <div className="flex-1 bg-white p-5 sm:p-7 md:p-8 flex flex-col justify-between min-w-0">
                    <div>
                        {/* Steps Bar */}
                        <ol
                            aria-label="Form steps"
                            className="flex items-center gap-2 sm:gap-3 pb-5 mb-6 border-b border-gray-100"
                        >
                            {stepsList.map((s, idx) => {
                                const isCurrent = step === s.id;
                                const currentIndex = stepsList.findIndex((item) => item.id === step);
                                const isCompleted = idx < currentIndex;
                                return (
                                    <li key={s.id} className="flex items-center gap-1.5 sm:gap-2 flex-1 min-w-0">
                                        <div
                                            aria-current={isCurrent ? 'step' : undefined}
                                            className={`flex items-center gap-1.5 sm:gap-2 px-2.5 py-1 rounded-full text-xs font-semibold transition-colors w-full justify-center ${
                                                isCurrent
                                                    ? 'bg-[#2D6A4F] text-white'
                                                    : isCompleted
                                                    ? 'bg-[#E8F5EE] text-[#1B4332]'
                                                    : 'bg-gray-100 text-gray-500'
                                            }`}
                                        >
                                            <span className="font-bold">{s.num}.</span>
                                            <span className="truncate">{s.label}</span>
                                        </div>
                                        {idx < stepsList.length - 1 && (
                                            <span className="text-gray-300 text-xs hidden sm:inline" aria-hidden="true">
                                                →
                                            </span>
                                        )}
                                    </li>
                                );
                            })}
                        </ol>

                        {/* Error announcement region */}
                        <div aria-live="assertive" className="sr-only">
                            {errorMessage}
                        </div>

                        {errorMessage && (
                            <div
                                role="alert"
                                className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold"
                            >
                                {errorMessage}
                            </div>
                        )}

                        {/* STEP 1: PROJECT */}
                        {step === 'project' && (
                            <div className="space-y-5">
                                <div>
                                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#2D6A4F] mb-1">
                                        {currentService.name}
                                    </div>
                                    <h2 className="font-serif text-xl sm:text-2xl font-bold text-gray-900">
                                        {currentService.heading}
                                    </h2>
                                    <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">
                                        {currentService.intro}
                                    </p>
                                </div>

                                {/* Optional Review Type (SVC-02 Audit only) */}
                                {currentService.reviewOptions && currentService.reviewLabel && (
                                    <div className="space-y-2">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <span className="text-xs font-bold text-gray-800">
                                                {currentService.reviewLabel}
                                            </span>
                                            <span className="text-[11px] font-semibold text-gray-400">
                                                Optional
                                            </span>
                                        </div>
                                        <div
                                            role="group"
                                            aria-label={currentService.reviewLabel}
                                            className="flex flex-wrap gap-2"
                                        >
                                            {currentService.reviewOptions.map((opt) => {
                                                const selected = currentDraft.reviewType === opt;
                                                return (
                                                    <button
                                                        key={opt}
                                                        type="button"
                                                        aria-pressed={selected}
                                                        onClick={() => handleReviewChipClick(opt)}
                                                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                                            selected
                                                                ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                                : 'bg-[#FAFCFB] text-gray-700 border-gray-200 hover:border-[#2D6A4F]/50'
                                                        }`}
                                                    >
                                                        {opt}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>
                                )}

                                {/* Required Website URL (SVC-02 Audit only) */}
                                {activeService === 'seo-geo-aeo' && currentService.websiteLabel && (
                                    <div className="space-y-1.5">
                                        <label
                                            htmlFor={websiteUrlInputId}
                                            className="block text-xs font-bold text-gray-800"
                                        >
                                            {currentService.websiteLabel}{' '}
                                            <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            ref={websiteUrlRef}
                                            id={websiteUrlInputId}
                                            type="text"
                                            inputMode="url"
                                            maxLength={180}
                                            value={currentDraft.websiteUrl}
                                            onChange={(e) => {
                                                updateDraft({ websiteUrl: e.target.value.slice(0, 180) });
                                                if (errorField === 'websiteUrl') {
                                                    setErrorField(null);
                                                    setErrorMessage('');
                                                }
                                            }}
                                            aria-invalid={errorField === 'websiteUrl' ? 'true' : undefined}
                                            placeholder={currentService.websitePlaceholder}
                                            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/20 ${
                                                errorField === 'websiteUrl'
                                                    ? 'border-red-400 focus:border-red-500'
                                                    : 'border-gray-200 focus:border-[#2D6A4F]'
                                            }`}
                                        />
                                    </div>
                                )}

                                {/* Focus chips */}
                                <div className="space-y-2">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <span className="text-xs font-bold text-gray-800">
                                            {currentService.focusLabel}
                                        </span>
                                        <span className="text-[11px] font-semibold text-gray-400">
                                            Optional
                                        </span>
                                    </div>
                                    <div
                                        role="group"
                                        aria-label={currentService.focusLabel}
                                        className="flex flex-wrap gap-2"
                                    >
                                        {currentService.focusOptions.map((opt) => {
                                            const selected = currentDraft.focus === opt;
                                            return (
                                                <button
                                                    key={opt}
                                                    type="button"
                                                    aria-pressed={selected}
                                                    onClick={() => toggleSingleChip('focus', opt)}
                                                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                                        selected
                                                            ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                            : 'bg-[#FAFCFB] text-gray-700 border-gray-200 hover:border-[#2D6A4F]/50'
                                                    }`}
                                                >
                                                    {opt}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Who is this for */}
                                <div className="space-y-2">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <span className="text-xs font-bold text-gray-800">
                                            {currentService.forLabel}
                                        </span>
                                        <span className="text-[11px] font-semibold text-gray-400">
                                            Optional
                                        </span>
                                    </div>
                                    <div
                                        role="group"
                                        aria-label={currentService.forLabel}
                                        className="flex flex-wrap gap-2"
                                    >
                                        {currentService.forOptions.map((opt) => {
                                            const selected = currentDraft.forWhom === opt;
                                            return (
                                                <button
                                                    key={opt}
                                                    type="button"
                                                    aria-pressed={selected}
                                                    onClick={() => toggleSingleChip('forWhom', opt)}
                                                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                                        selected
                                                            ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                            : 'bg-[#FAFCFB] text-gray-700 border-gray-200 hover:border-[#2D6A4F]/50'
                                                    }`}
                                                >
                                                    {opt}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Paired service-specific fields: side-by-side on wide screens, stacked on narrow screens */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                    <div className="space-y-1.5">
                                        <div className="flex items-center justify-between gap-2">
                                            <label
                                                htmlFor={extraTextInputId}
                                                className="text-xs font-bold text-gray-800"
                                            >
                                                {currentService.extraTextLabel}
                                            </label>
                                            <span className="text-[11px] font-semibold text-gray-400">
                                                Optional
                                            </span>
                                        </div>
                                        <input
                                            id={extraTextInputId}
                                            type="text"
                                            maxLength={180}
                                            value={currentDraft.extraText}
                                            onChange={(e) =>
                                                updateDraft({ extraText: e.target.value.slice(0, 180) })
                                            }
                                            placeholder={currentService.extraTextPlaceholder}
                                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#2D6A4F] focus:ring-2 focus:ring-[#2D6A4F]/20"
                                        />
                                    </div>

                                    <div className="space-y-1.5">
                                        <div className="flex items-center justify-between gap-2">
                                            <label
                                                htmlFor={extraSelectId}
                                                className="text-xs font-bold text-gray-800"
                                            >
                                                {currentService.extraSelectLabel}
                                            </label>
                                            <span className="text-[11px] font-semibold text-gray-400">
                                                Optional
                                            </span>
                                        </div>
                                        <select
                                            id={extraSelectId}
                                            value={currentDraft.extraSelect}
                                            onChange={(e) =>
                                                updateDraft({
                                                    extraSelect: e.target.value,
                                                    businessTypeAutoSet: false,
                                                })
                                            }
                                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 focus:outline-none focus:border-[#2D6A4F] focus:ring-2 focus:ring-[#2D6A4F]/20"
                                        >
                                            <option value="">Select…</option>
                                            {currentService.extraSelectOptions.map((opt) => (
                                                <option key={opt} value={opt}>
                                                    {opt}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                {/* Project details * */}
                                <div className="space-y-1.5">
                                    <label
                                        htmlFor={detailsTextareaId}
                                        className="block text-xs font-bold text-gray-800"
                                    >
                                        {currentService.detailsLabel}{' '}
                                        <span className="text-red-500">*</span>
                                    </label>
                                    <textarea
                                        ref={detailsRef}
                                        id={detailsTextareaId}
                                        rows={3}
                                        maxLength={1500}
                                        value={currentDraft.details}
                                        onChange={(e) => {
                                            updateDraft({ details: e.target.value.slice(0, 1500) });
                                            if (errorField === 'details') {
                                                setErrorField(null);
                                                setErrorMessage('');
                                            }
                                        }}
                                        aria-invalid={errorField === 'details' ? 'true' : undefined}
                                        placeholder={currentService.detailsPlaceholder}
                                        className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-gray-900 placeholder-gray-400 resize-y focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/20 ${
                                            errorField === 'details'
                                                ? 'border-red-400 focus:border-red-500'
                                                : 'border-gray-200 focus:border-[#2D6A4F]'
                                        }`}
                                    />
                                    {currentService.detailsHelper && (
                                        <p className="text-xs text-gray-500">
                                            {currentService.detailsHelper}
                                        </p>
                                    )}
                                </div>

                                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                                    <span className="text-xs text-gray-400">* Required field</span>
                                    <button
                                        type="button"
                                        onClick={handleProjectContinue}
                                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#2D6A4F] hover:bg-[#1B4332] text-white text-sm font-semibold transition-colors shadow-sm cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] focus-visible:ring-offset-2"
                                    >
                                        Continue <ArrowRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* STEP 2: CONTACT */}
                        {step === 'contact' && (
                            <div className="space-y-5">
                                <div className="flex flex-wrap items-start justify-between gap-3">
                                    <div>
                                        <div className="text-xs font-bold text-[#2D6A4F] mb-1">
                                            {contactSubtitle}
                                        </div>
                                        <h2 className="font-serif text-xl sm:text-2xl font-bold text-gray-900">
                                            How can we reach you?
                                        </h2>
                                        <p className="text-xs sm:text-sm text-gray-600 mt-1">
                                            Preview only. Use sample details to try this step.
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={fillSampleContact}
                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#E8F5EE] border border-[#2D6A4F]/20 text-[#2D6A4F] text-xs font-semibold hover:bg-[#d8eee2] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                    >
                                        <Sparkles className="w-3.5 h-3.5" />
                                        Use sample contact details
                                    </button>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                    <div className="space-y-1.5">
                                        <label
                                            htmlFor={fullNameInputId}
                                            className="block text-xs font-bold text-gray-800"
                                        >
                                            Full name <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            ref={fullNameRef}
                                            id={fullNameInputId}
                                            type="text"
                                            maxLength={180}
                                            value={fullName}
                                            onChange={(e) => {
                                                setFullName(e.target.value.slice(0, 180));
                                                if (errorField === 'fullName') {
                                                    setErrorField(null);
                                                    setErrorMessage('');
                                                }
                                            }}
                                            aria-invalid={errorField === 'fullName' ? 'true' : undefined}
                                            placeholder="Alex Sharma"
                                            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/20 ${
                                                errorField === 'fullName'
                                                    ? 'border-red-400 focus:border-red-500'
                                                    : 'border-gray-200 focus:border-[#2D6A4F]'
                                            }`}
                                        />
                                    </div>

                                    <div className="space-y-1.5">
                                        <label
                                            htmlFor={workEmailInputId}
                                            className="block text-xs font-bold text-gray-800"
                                        >
                                            Work email <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            ref={workEmailRef}
                                            id={workEmailInputId}
                                            type="email"
                                            maxLength={180}
                                            value={workEmail}
                                            onChange={(e) => {
                                                setWorkEmail(e.target.value.slice(0, 180));
                                                if (errorField === 'workEmail') {
                                                    setErrorField(null);
                                                    setErrorMessage('');
                                                }
                                            }}
                                            aria-invalid={errorField === 'workEmail' ? 'true' : undefined}
                                            placeholder="alex@example.com"
                                            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/20 ${
                                                errorField === 'workEmail'
                                                    ? 'border-red-400 focus:border-red-500'
                                                    : 'border-gray-200 focus:border-[#2D6A4F]'
                                            }`}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <div className="flex items-center justify-between gap-2">
                                        <label
                                            htmlFor={companyInputId}
                                            className="text-xs font-bold text-gray-800"
                                        >
                                            Company
                                        </label>
                                        <span className="text-[11px] font-semibold text-gray-400">
                                            Optional
                                        </span>
                                    </div>
                                    <input
                                        id={companyInputId}
                                        type="text"
                                        maxLength={180}
                                        value={company}
                                        onChange={(e) => setCompany(e.target.value.slice(0, 180))}
                                        placeholder="Example Studio"
                                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#2D6A4F] focus:ring-2 focus:ring-[#2D6A4F]/20"
                                    />
                                </div>

                                <p className="text-xs text-gray-400">* Required fields</p>

                                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setErrorField(null);
                                            setErrorMessage('');
                                            setStep('project');
                                        }}
                                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-gray-300 bg-white text-gray-700 text-sm font-semibold hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                    >
                                        <ArrowLeft className="w-4 h-4" /> Back
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleContactReview}
                                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#2D6A4F] hover:bg-[#1B4332] text-white text-sm font-semibold transition-colors shadow-sm cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] focus-visible:ring-offset-2"
                                    >
                                        Review enquiry <ArrowRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* STEP 3: REVIEW */}
                        {step === 'review' && (
                            <div className="space-y-5">
                                <div>
                                    <h2 className="font-serif text-xl sm:text-2xl font-bold text-gray-900">
                                        Review your enquiry
                                    </h2>
                                    <p className="text-xs sm:text-sm text-gray-600 mt-1">
                                        This is how your project brief would look.
                                    </p>
                                </div>

                                <dl className="rounded-2xl border border-gray-200 bg-[#FAFCFB] divide-y divide-gray-200/80 text-xs sm:text-sm overflow-hidden">
                                    {reviewRows.map((row) => (
                                        <div
                                            key={row.label}
                                            className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3"
                                        >
                                            <dt className="font-semibold text-gray-500">{row.label}</dt>
                                            <dd className="sm:col-span-2 font-medium text-gray-900 break-words whitespace-pre-wrap">
                                                {row.value}
                                            </dd>
                                        </div>
                                    ))}
                                </dl>

                                <div
                                    role="status"
                                    className="flex items-center gap-2.5 rounded-xl border border-[#C8E6DA] bg-[#F4FAF7] px-4 py-3 text-xs sm:text-sm font-semibold text-[#1B4332]"
                                >
                                    <CheckCircle2 className="w-4 h-4 text-[#2D6A4F] shrink-0" />
                                    <span>Preview complete. No message has been sent.</span>
                                </div>

                                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                                    <button
                                        type="button"
                                        onClick={() => setStep('contact')}
                                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-gray-300 bg-white text-gray-700 text-sm font-semibold hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                    >
                                        <ArrowLeft className="w-4 h-4" /> Back
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setStep('project')}
                                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#2D6A4F] hover:bg-[#1B4332] text-white text-sm font-semibold transition-colors shadow-sm cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                    >
                                        Edit project details
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Preview Footer on Project and Review */}
                    {(step === 'project' || step === 'review') && (
                        <div className="mt-6 pt-4 border-t border-gray-100 text-center text-xs font-medium text-gray-500">
                            Preview only · Nothing will be sent
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
