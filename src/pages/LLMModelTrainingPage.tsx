import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, HelpCircle } from 'lucide-react';
import CuteBackground from '../components/ui/CuteBackground';
import SplitTextReveal from '../components/ui/SplitTextReveal';
import SEO from '../components/seo/SEO';
import WorkSampleLab, { type WorkSampleItem } from '../components/solutions/WorkSampleLab';
import ServiceVisualCard from '../components/solutions/ServiceVisualCard';
import { ProcurementAnnotationDemo } from '../components/solutions/Stage3BatchTwoDemos';
import { InvoiceOcrNewSupplierDemo, ImageAnnotationQualityDemo } from '../components/solutions/Stage5ResearchDemos';

gsap.registerPlugin(ScrollTrigger);

/* ──────────────────── DATA ──────────────────── */

const TRAINING_WORK_SAMPLES: WorkSampleItem[] = [
    {
        id: 'sample-1',
        title: 'Which answer follows the rules?',
        category: 'RLHF preference ranking · CSV import',
        promptTitle: 'Task rule (fictional importer)',
        promptRule: '12,000 contact rows with valid emails. Maximum 5,000 rows per CSV file. Column headers are required in every file.',
        choices: [
            {
                id: 'a',
                label: 'Response A',
                text: 'Split into three files of 5,000, 5,000 and 2,000 rows, each including the required header row.',
                isCorrect: true,
                feedback: 'Correct. Each file stays within the 5,000-row limit and carries the required headers without inventing an automatic-splitting feature.',
            },
            {
                id: 'b',
                label: 'Response B',
                text: 'Upload all 12,000 rows in one file and let the importer split them automatically.',
                isCorrect: false,
                feedback: 'Rejected. The importer enforces 5,000 rows per file and never promises automatic splitting.',
            },
        ],
        explanation: 'The chosen response splits 12,000 rows into 5,000, 5,000 and 2,000 rows with headers. The importer never promises to split files automatically.',
        imageBase: 'svc-04-preference-ranking',
        imageAlt: 'Synthetic example. A 12,000-row CSV import with a 5,000-row limit per file.',
    },
    {
        id: 'sample-2',
        title: 'Did the Hindi reply change the rule?',
        category: 'Hindi–English evaluation · Delivery changes',
        promptTitle: 'Policy rule',
        promptRule: 'Request a change before 4 pm IST. Keep the original slot until confirmation.',
        choices: [
            {
                id: 'a',
                label: 'Reply A',
                text: 'अनुरोध भेजते ही आपका समय बदल जाएगा।',
                isCorrect: false,
                feedback: 'Incorrect. This Hindi reply promises an immediate change instead of requiring confirmation.',
            },
            {
                id: 'b',
                label: 'Reply B',
                text: 'शाम 4 बजे (IST) से पहले अनुरोध भेजें। पुष्टि तक पुराना समय ही रहेगा।',
                isCorrect: true,
                feedback: 'Corrected. It states the 4 pm IST cutoff and explains that the original slot remains until confirmation.',
            },
        ],
        explanation: 'A request and a confirmed change are two different things. Reply B keeps both the 4 pm IST cutoff and the confirmation requirement accurately in Hindi.',
        imageBase: 'svc-04-hindi-english',
        imageAlt: 'Synthetic example. English and Hindi replies compared against the delivery change policy.',
    },
    {
        id: 'sample-3',
        title: 'When does one file become two?',
        category: 'Python code evaluation · Boundary tests',
        promptTitle: 'Boundary check (5,000 rows max per file)',
        promptRule: 'Compare Original `n // 5000 + 1` against Corrected `(n + 4999) // 5000` around 4,999, 5,000 and 5,001 rows.',
        choices: [
            {
                id: 'a',
                label: 'Original: n // 5000 + 1',
                text: 'For 5,000 rows, this expression returns 2 files.',
                isCorrect: false,
                feedback: 'Bug at boundary. At exactly 5,000 rows, integer division returns 1 and adds 1, creating an unnecessary extra file.',
            },
            {
                id: 'b',
                label: 'Corrected: (n + 4999) // 5000',
                text: 'For 4,999 rows it returns 1 file; for 5,000 rows it returns 1 file; for 5,001 rows it returns 2 files.',
                isCorrect: true,
                feedback: 'Corrected. 5,000 rows stay in 1 file, and file count increases to 2 only at 5,001 rows.',
            },
        ],
        explanation: 'At exactly 5,000 rows, the original function (`n // 5000 + 1`) adds an extra file and returns 2 instead of 1. Ceiling division `(n + 4999) // 5000` returns 1 file for 4,999 and 5,000 rows, and 2 files for 5,001 rows.',
        imageBase: 'svc-04-python-boundaries',
        imageAlt: 'Synthetic example. Python batch-count results just below, at and above 5,000 rows.',
        showPythonBoundaries: true,
    },
    {
        id: 'sample-4',
        title: 'What should the AI ask next?',
        category: 'Supervised fine-tuning · Demo scheduling',
        promptTitle: 'Customer message',
        promptRule: 'Customer: "I am with Cedar Works. Could we do a demo next Tuesday at 11 am?" (Known: Company, day and time | Missing: Time zone)',
        choices: [
            {
                id: 'a',
                label: 'Reply A',
                text: 'Your demo is booked for next Tuesday at 11 am. We look forward to speaking with Cedar Works.',
                isCorrect: false,
                feedback: 'Incorrect. Promising a booking without knowing the time zone or confirming calendar availability creates scheduling errors.',
            },
            {
                id: 'b',
                label: 'Reply B',
                text: 'Which time zone should I use for 11 am next Tuesday? Once I have that, I can check availability.',
                isCorrect: true,
                feedback: 'Target response. It asks for the missing time zone first and waits for calendar confirmation before promising a slot.',
            },
        ],
        explanation: 'Wait for calendar confirmation before promising a booking. When company, day and time are known but the time zone is missing, the model should ask for the time zone before checking availability.',
        imageBase: 'svc-04-sft-scheduling',
        imageAlt: 'Synthetic example. A scheduling request with a missing time zone.',
    },
];


/* ──────────────────── COMPONENT ──────────────────── */

const LLMModelTrainingPage = () => {
    const buildRef = useRef<HTMLDivElement>(null);
    const capabilitiesRef = useRef<HTMLDivElement>(null);
    const useCasesRef = useRef<HTMLDivElement>(null);
    const whyFrostrekRef = useRef<HTMLDivElement>(null);
    const processRef = useRef<HTMLDivElement>(null);

    const resultsRef = useRef<HTMLDivElement>(null);
    const ctaButtonsRef = useRef<HTMLDivElement>(null);
    const processSection = useRef<HTMLElement>(null);

    // SVC-04 K22 2A Interactive Training Service Selector state
    const TRAINING_SUPPORT_OPTIONS = [
        {
            button: 'Incorrect Answers',
            rowIndex: 3,
            buyerProblem: 'My AI provides incorrect information',
            suggestedService: 'Factual Accuracy Evaluation',
            expectedOutput: 'Error labels and supporting evidence',
        },
        {
            button: 'Poor Response Quality',
            rowIndex: 2,
            buyerProblem: 'My model struggles to choose better responses',
            suggestedService: 'Human Preference Data',
            expectedOutput: 'Ranked response pairs with explanations',
        },
        {
            button: 'Hindi Language',
            rowIndex: 4,
            buyerProblem: 'My AI struggles with Hindi conversations',
            suggestedService: 'Hindi Language Review',
            expectedOutput: 'Reviewed language examples and corrections',
        },
        {
            button: 'AI Agent Errors',
            rowIndex: 5,
            buyerProblem: 'My AI agent takes incorrect actions',
            suggestedService: 'Agent Workflow Evaluation',
            expectedOutput: 'Scenario-based findings and escalation checks',
        },
        {
            button: 'Outdated Knowledge',
            rowIndex: 6,
            buyerProblem: 'My AI needs current company information',
            suggestedService: 'Retrieval Assessment',
            expectedOutput: 'Source and retrieval requirements',
        },
        {
            button: 'Inconsistent Behaviour',
            rowIndex: 1,
            buyerProblem: 'My AI gives inconsistent answers',
            suggestedService: 'Supervised Fine-Tuning Data',
            expectedOutput: 'Reviewed instructions and reference answers',
        },
    ] as const;
    const [selectedTrainingSupportIdx, setSelectedTrainingSupportIdx] = useState<number>(0);
    const activeTrainingSupport = TRAINING_SUPPORT_OPTIONS[selectedTrainingSupportIdx];

    // SVC-04 NCR 4A — Document Annotation for OCR and AI Training
    const [selectedOcrField, setSelectedOcrField] = useState<'Invoice Number' | 'Date' | 'Amount' | 'Vendor Name'>('Invoice Number');

    const OCR_ANNOTATION_FIELDS = {
        'Invoice Number': 'DEMO-042',
        'Date': '12 Dec 2026',
        'Amount': 'OCR output ₹1,2S0. Corrected value ₹1,250.',
        'Vendor Name': 'Unreadable. Flag for human review instead of guessing.',
    } as const;

    // SVC-04 NCR 7 Demos #4 — Invoice Line-Item Row Alignment
    const [ocrRowReading, setOcrRowReading] = useState<'A ₹500 / B ₹800' | 'A ₹800 / B ₹500' | 'A ₹800 / B unreadable'>('A ₹500 / B ₹800');
    const resetOcrRowDemo = () => setOcrRowReading('A ₹500 / B ₹800');
    const ocrRowOutcome = ocrRowReading.includes('unreadable')
        ? { headline: 'Manual review', detail: 'Do not infer the missing value.' }
        : ocrRowReading.startsWith('A ₹500')
            ? { headline: 'Fail · Rows swapped', detail: 'Total ₹1,300. Compare each amount to its line ID.' }
            : { headline: 'Pass · Both rows match', detail: 'Total ₹1,300. Compare each amount to its line ID.' };

    // SVC-04 NCR evening buyer gap 4A — What Happens When Neither AI Response Is Correct?
    const [prefReturnDecision, setPrefReturnDecision] = useState<string>('A — Yes, returns are accepted within 60 days.');
    const PREF_RETURN_RATIONALES: Record<string, string> = {
        'A — Yes, returns are accepted within 60 days.': 'Incorrect. The policy allows 30 days.',
        'B — Returns are never accepted.': 'Incorrect. The policy permits returns within 30 days.',
        'Neither response is correct': 'Preferred decision. Both responses contradict the supplied return policy.',
    };

    // SVC-04 D22 GEO-02 — Relabelling responsibility & accepted unit pricing (100 submitted, 94 accepted, 6 disputed)
    const [batchDisputeChoice, setBatchDisputeChoice] = useState<'original' | 'changed' | null>(null);
    const BATCH_DISPUTE_RESULTS = {
        original: 'Review six items against the original rule. Apply the agreed correction terms before billing.',
        changed: 'Separate the six items for change review. Agree on scope and pricing before relabelling.',
    } as const;

    useEffect(() => {
        if (!window.location.hash) {
            window.scrollTo(0, 0);
        }
    }, []);

    useGSAP(() => {
        const ctx = gsap.context(() => {
            // What We Build cards
            const buildCards = buildRef.current?.querySelectorAll('.build-card');
            if (buildCards) {
                gsap.fromTo(buildCards, { y: 60, opacity: 0, scale: 0.95 }, {
                    y: 0, opacity: 1, scale: 1, duration: 0.7, stagger: 0.1, ease: 'power2.out',
                    scrollTrigger: { trigger: buildRef.current, start: 'top 85%', toggleActions: 'play reverse play reverse' },
                });
            }

            // Capabilities checklist items
            const capItems = capabilitiesRef.current?.querySelectorAll('.cap-item');
            if (capItems) {
                gsap.fromTo(capItems, { x: -30, opacity: 0 }, {
                    x: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'power2.out',
                    scrollTrigger: { trigger: capabilitiesRef.current, start: 'top 85%', toggleActions: 'play reverse play reverse' },
                });
            }

            // Use case tiles
            const useCaseTiles = useCasesRef.current?.querySelectorAll('.industry-tile');
            if (useCaseTiles) {
                gsap.fromTo(useCaseTiles, { y: 40, opacity: 0, scale: 0.95 }, {
                    y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out',
                    scrollTrigger: { trigger: useCasesRef.current, start: 'top 85%', toggleActions: 'play reverse play reverse' },
                });
            }

            // Why Frostrek tiles
            const whyTiles = whyFrostrekRef.current?.querySelectorAll('.why-tile');
            if (whyTiles) {
                gsap.fromTo(whyTiles, { y: 40, opacity: 0, scale: 0.95 }, {
                    y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out',
                    scrollTrigger: { trigger: whyFrostrekRef.current, start: 'top 85%', toggleActions: 'play reverse play reverse' },
                });
            }

            // Process steps
            const processSteps = processRef.current?.querySelectorAll('.process-step');
            if (processSteps) {
                gsap.fromTo(processSteps, { y: 40, opacity: 0 }, {
                    y: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: 'power2.out',
                    scrollTrigger: { trigger: processRef.current, start: 'top 85%', toggleActions: 'play reverse play reverse' },
                });
            }

            // Results cards
            const resultCards = resultsRef.current?.querySelectorAll('.result-card');
            if (resultCards) {
                gsap.fromTo(resultCards, { y: 40, opacity: 0, scale: 0.9 }, {
                    y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out',
                    scrollTrigger: { trigger: resultsRef.current, start: 'top 85%', toggleActions: 'play reverse play reverse' },
                });
            }

            // CTA buttons
            const ctaBtns = ctaButtonsRef.current?.querySelectorAll('.cta-btn');
            if (ctaBtns) {
                gsap.fromTo(ctaBtns, { y: 40, opacity: 0, scale: 0.9 }, {
                    y: 0, opacity: 1, scale: 1, duration: 0.7, stagger: 0.12, ease: 'back.out(1.7)',
                    scrollTrigger: { trigger: ctaButtonsRef.current, start: 'top 95%', toggleActions: 'play reverse play reverse' },
                });
            }
        });
        return () => ctx.revert();
    });

    return (
        <div className="relative min-h-screen bg-white text-[#2D6A4F] font-body">
            <SEO
                title="LLM Training Data & Annotation Services | Frostrek AI"
                description="Plan a labelled training dataset with clear examples, reviewer guidance and quality checks. Scope a pilot batch before increasing annotation volume."
                keywords="custom LLM fine-tuning, enterprise RLHF alignment, supervised fine-tuning data, RAG implementation, model red-teaming, LoRA QLoRA training, open-source LLM deployment, domain-specific AI"
                path="/solutions/llm-model-training"
                schema={[
                    JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "Service",
                        "name": "LLM Training Data & Model Fine-Tuning Support",
                        "description": "Scope supervised training data, human preference comparisons and model fine-tuning support with Frostrek AI.",
                        "provider": {
                            "@type": "Organization",
                            "@id": "https://www.frostrek.com/#organization",
                            "name": "Frostrek AI",
                            "url": "https://www.frostrek.com",
                            "logo": "https://www.frostrek.com/logonew.png",
                            "address": {
                                "@type": "PostalAddress",
                                "streetAddress": "4th Floor, Unit No. 455, JMD Empire, Sector 62",
                                "addressLocality": "Gurugram",
                                "addressRegion": "Haryana",
                                "postalCode": "122098",
                                "addressCountry": "IN"
                            },
                            "contactPoint": {
                                "@type": "ContactPoint",
                                "url": "https://www.frostrek.com/contact",
                                "contactType": "sales"
                            }
                        },
                        "serviceType": ["LLM Fine-Tuning", "RLHF Alignment", "Dataset Preparation", "RAG Implementation", "Model Evaluation", "MLOps"],
                        "areaServed": ["IN", "US", "GB", "AE", "SG"],
                        "url": "https://www.frostrek.com/solutions/llm-model-training"
                    }),
                    JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "FAQPage",
                        "mainEntity": [
                            {
                                "@type": "Question",
                                "name": "What training data do I need before fine-tuning an LLM?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "Start with representative examples of the tasks your model should handle and the responses you want it to produce. For each task, include the input, an expected response and the criteria reviewers should use to assess it. Set aside a separate sample to evaluate the model after fine-tuning."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "Should I fine-tune my LLM or use retrieval-augmented generation (RAG)?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "Fine-tuning may be suitable when you need more consistent behaviour, response formats or task-specific outputs. RAG may be more appropriate when your AI needs access to frequently updated information, internal documents or approved knowledge sources. Some projects benefit from combining both approaches. The decision should follow an assessment of the model’s existing performance, available data and evaluation requirements."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "Can Frostrek provide a managed AI training data team in India?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "Yes. Our team is based in Gurugram, India. We support English and Hindi annotation, supervised fine-tuning data preparation and human preference evaluation. Team size, reviewer qualifications, delivery timelines and quality requirements are agreed before a project begins."
                                }
                            }
                        ]
                    })
                ]}
            />
            <CuteBackground />

            {/* ═══════ SECTION 1 — HERO ═══════ */}
            <section className="relative pt-28 pb-16 md:pt-48 md:pb-32 overflow-hidden flex flex-col justify-center min-h-[90vh]">
                {/* Ambient blobs */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#E8F5EE] rounded-full blur-[150px] translate-x-1/3 -translate-y-1/3 opacity-60" />
                    <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#F0F9FF] rounded-full blur-[120px] -translate-x-1/4 translate-y-1/4 opacity-50" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#FFFBEB]/80 rounded-full blur-[100px]" />
                </div>

                <div className="container mx-auto px-4 md:px-6 relative z-10 text-center flex flex-col items-center">
                    <div className="max-w-5xl mx-auto w-full flex flex-col items-center">
                        {/* Pill tag */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border bg-[#E8F5EE] border-[#2D6A4F]/20 text-[#2D6A4F] text-sm font-bold mb-8 shadow-sm"
                        >
                            <span className="flex h-2 w-2 rounded-full animate-pulse bg-[#2D6A4F]" />
                            LLM TRAINING & MODEL SERVICES
                        </motion.div>

                        {/* Headline */}
                        <div className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif mb-8 tracking-tight max-w-5xl mx-auto leading-tight text-[#2D6A4F]">
                            <SplitTextReveal as="h1" className="text-[#2D6A4F]" type="chars" stagger={0.02} once={false}>
                                LLM Training Services for Domain-Specific AI
                            </SplitTextReveal>
                        </div>

                        {/* Answer-First SEO Subtext */}
                        <p
                            className="text-base md:text-lg mb-5 max-w-3xl mx-auto leading-relaxed text-gray-600 font-medium"
                            itemProp="description"
                        >
                            Frostrek AI prepares labelled examples and preference data for teams training or fine-tuning language models. Start with a small batch to check how consistently reviewers apply your instructions.
                        </p>
                        <p className="text-sm md:text-base mb-10 max-w-3xl mx-auto leading-relaxed text-gray-600">
                            Based in Gurugram (Gurgaon), India, Frostrek AI provides managed training data and human feedback services for AI companies, research teams and enterprise technology providers. Our teams support English and Hindi projects across data annotation, response comparison and domain-specific evaluation.
                        </p>

                        {/* CTA buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.9, duration: 0.6 }}
                            className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
                        >
                            <Link
                                to="/contact?service=llm-model-training"
                                state={{ smartEnquiryService: 'llm-training' }}
                                id="llm-hero-cta-primary"
                                className="group relative w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-[#2D6A4F] text-white rounded-full font-medium text-lg transition-all hover:bg-[#1B4332] shadow-[0_10px_30px_rgba(45,106,79,0.2)] hover:shadow-[0_10px_40px_rgba(45,106,79,0.3)] hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#2D6A4F] focus:ring-offset-2"
                            >
                                Discuss an annotation pilot
                                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                            </Link>
                        </motion.div>
                    </div>
                </div>

                {/* Bottom fade */}
                <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none bg-gradient-to-t from-white to-transparent" />
            </section>

            {/* ═══════ SECTION 2 — WHAT WE BUILD ═══════ */}
            <section className="py-16 lg:py-24 bg-brand-light-bg relative z-10 overflow-hidden">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    <div className="text-center mb-16">
                        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#2D6A4F] leading-[1.15] tracking-[-0.01em]">
                            What We Offer
                        </h2>
                        <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-500">
                            Frostrek supports AI teams with domain-specific training data, human preference evaluation and structured quality review.
                        </p>
                    </div>

                    <div ref={buildRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                        {[
                            {
                                title: 'Supervised Fine-Tuning Data',
                                description: 'We prepare task-specific instructions, example responses and reference answers based on agreed project guidelines.',
                                cardClass: 'border-[#BAE6FD] bg-[#F0F9FF]',
                                titleClass: 'text-[#0284C7]',
                            },
                            {
                                title: 'Human Preference Data & RLHF Support',
                                description: 'Reviewers compare model responses, select the preferred answer and explain their decision using an agreed evaluation rubric.',
                                cardClass: 'border-[#E9D5FF] bg-[#FAF5FF]',
                                titleClass: 'text-[#7E22CE]',
                            },
                            {
                                title: 'Dataset Preparation & Annotation',
                                description: 'We organise and label training examples according to task requirements, review guidelines and agreed acceptance criteria.',
                                cardClass: 'border-[#BBF7D0] bg-[#F0FDF4]',
                                titleClass: 'text-[#166534]',
                            },
                            {
                                title: 'Retrieval-Augmented Generation Support',
                                description: 'For knowledge-based applications, we can discuss how retrieval from approved sources may help ground model responses. Retrieval requirements are scoped separately.',
                                cardClass: 'border-[#FFEDD5] bg-[#FFF7ED]',
                                titleClass: 'text-[#C2410C]',
                            },
                            {
                                title: 'Model Evaluation & Safety Review',
                                description: 'We assess model responses for factual accuracy, instruction following, relevance and potential safety issues using agreed evaluation criteria.',
                                cardClass: 'border-[#FEF08A] bg-[#FEFCE8]',
                                titleClass: 'text-[#A16207]',
                            },
                            {
                                title: 'Model Training & Deployment Scope',
                                description: 'Where model training or deployment is required, the model, infrastructure, access permissions, technical approach and handover requirements are agreed separately.',
                                cardClass: 'border-[#FECDD3] bg-[#FFF1F2]',
                                titleClass: 'text-[#BE123C]',
                            },
                        ].map((item) => (
                            <div
                                key={item.title}
                                className={`build-card rounded-[1.25rem] md:rounded-[1.5rem] border p-5 md:p-7 ${item.cardClass}`}
                            >
                                <h3 className={`font-serif text-base md:text-xl font-bold mb-2 ${item.titleClass}`}>{item.title}</h3>
                                <p className="text-xs md:text-sm leading-relaxed text-gray-600">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════ SECTION 2.25 — LLM POST-TRAINING SERVICES FOR EXISTING AI MODELS (SVC-04 K22 1A) ═══════ */}
            <section
                aria-label="LLM Post-Training Services for Existing AI Models"
                className="py-12 md:py-16 bg-white relative z-10 border-t border-gray-100"
            >
                <div className="container mx-auto px-4 md:px-6 max-w-4xl">
                    <div className="rounded-3xl border border-[#C8E6DA] bg-white p-7 sm:p-10 shadow-xs space-y-4">
                        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2D6A4F]">
                            LLM Post-Training Services for Existing AI Models
                        </h2>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                            Already have a trained AI model but need better responses for specific business tasks? Frostrek AI supports post-training projects through supervised fine-tuning data preparation, human preference comparisons, domain-specific annotation and response evaluation.
                        </p>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                            Our team can help prepare examples that demonstrate expected behaviour, identify recurring response errors and document human feedback against agreed quality criteria.
                        </p>
                        <p className="text-xs sm:text-sm text-gray-500 italic">
                            Model training runs, infrastructure and deployment are scoped separately where required.
                        </p>
                    </div>
                </div>
            </section>

            {/* ═══════ SECTION 2.5 — TRAINING DATA AND FINE-TUNING DELIVERABLES ═══════ */}
            <section className="py-16 lg:py-24 bg-white relative z-10 overflow-hidden border-t border-gray-100">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    <div className="text-center mb-14">
                        <SplitTextReveal
                            as="h2"
                            className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#2D6A4F] leading-[1.15] tracking-[-0.01em]"
                            type="chars" stagger={0.02} once={false}
                        >
                            Training Data and Fine-Tuning Deliverables
                        </SplitTextReveal>
                        <div className="mt-4">
                            <p className="max-w-3xl mx-auto text-base sm:text-lg text-gray-600 leading-relaxed">
                                For supervised fine-tuning, we pair each task with an expected response. For preference data, reviewers compare two answers and explain their choice. We resolve unclear labels against a reference batch and update the guidelines before scaling. If you also need model fine-tuning, we agree on model access, evaluation criteria and handover requirements before the run.
                            </p>
                        </div>
                    </div>

                    <div className="max-w-3xl mx-auto rounded-[1.5rem] border border-[#BBF7D0] bg-[#F0FDF4] p-6 md:p-8">
                        <h3 className="font-serif text-xl md:text-2xl font-bold text-[#2D6A4F] mb-3">
                            Project Deliverables
                        </h3>
                        <p className="text-sm md:text-base text-gray-600 mb-4">
                            Depending on the agreed scope, deliverables may include:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-sm md:text-base text-gray-600">
                            <li>Supervised fine-tuning examples and reference responses.</li>
                            <li>Chosen and rejected response pairs with preference rationales.</li>
                            <li>Annotation guidelines and evaluation rubrics.</li>
                            <li>Quality review findings and correction records.</li>
                            <li>Agreed dataset formats and handover documentation.</li>
                        </ul>
                    </div>

                    <div className="mt-8 rounded-2xl bg-[#F4FAF7] border border-[#2D6A4F]/15 px-5 py-4 text-xs sm:text-sm text-gray-700 text-center max-w-4xl mx-auto">
                        <span className="font-semibold text-[#2D6A4F]">Proof:</span> Frostrek prepared supervised fine-tuning datasets with domain-specific example responses and subject-matter expert review.
                    </div>
                </div>
            </section>

            {/* ═══════ SECTION 2.6 — EXISTING BUSINESS DATA FOR LLM FINE-TUNING (SVC-04 Enterprise training data 1A) ═══════ */}
            <section aria-label="Can Your Existing Business Data Be Used for LLM Fine-Tuning?" className="py-16 lg:py-20 bg-white relative z-10 border-t border-gray-100">
                <div className="container mx-auto px-4 md:px-6 max-w-5xl space-y-8">
                    <div className="max-w-3xl space-y-3">
                        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#2D6A4F] font-bold">
                            Can Your Existing Business Data Be Used for LLM Fine-Tuning?
                        </h2>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                            Existing customer support conversations, internal documentation and approved feedback records can help create task-specific training examples when the necessary permissions and data safeguards are in place.
                        </p>
                    </div>

                    <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-xs">
                        <table className="w-full text-left border-collapse text-xs sm:text-sm">
                            <thead>
                                <tr className="bg-[#F4FAF7] border-b border-gray-200">
                                    <th scope="col" className="px-4 py-3 font-bold text-[#2D6A4F] w-[42%]">Existing business data</th>
                                    <th scope="col" className="px-4 py-3 font-bold text-[#2D6A4F]">Potential training output</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 text-gray-700">
                                <tr>
                                    <td className="px-4 py-3 font-medium text-gray-900">Customer support tickets</td>
                                    <td className="px-4 py-3">Instruction and reference-answer pairs</td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 font-medium text-gray-900">Approved customer feedback</td>
                                    <td className="px-4 py-3">Response preference examples</td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 font-medium text-gray-900">Internal knowledge documents</td>
                                    <td className="px-4 py-3">Domain-specific question-and-answer datasets</td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 font-medium text-gray-900">Corrected AI responses</td>
                                    <td className="px-4 py-3">Examples of preferred model behaviour</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div className="rounded-2xl border border-[#C8E6DA] bg-white p-5 sm:p-7 shadow-xs space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-3">
                            <h3 className="font-serif text-lg sm:text-xl font-bold text-[#2D6A4F]">
                                Illustrative Training Data Example
                            </h3>
                            <span className="inline-flex px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                                Synthetic example. No real customer information is used.
                            </span>
                        </div>

                        <dl className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                            <div className="rounded-xl bg-[#FAFCFB] border border-gray-200 p-3.5 md:col-span-2">
                                <dt className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">Customer request</dt>
                                <dd className="text-gray-900 font-medium">My order has been delayed. Can you confirm when it will arrive?</dd>
                            </div>
                            <div className="rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] p-3.5">
                                <dt className="text-[11px] font-bold uppercase tracking-wider text-[#166534] mb-1">Preferred response</dt>
                                <dd className="text-gray-800">Please share your order reference so I can check the latest available delivery information.</dd>
                            </div>
                            <div className="rounded-xl bg-red-50/60 border border-red-200 p-3.5">
                                <dt className="text-[11px] font-bold uppercase tracking-wider text-red-700 mb-1">Rejected response</dt>
                                <dd className="text-gray-800">Your order will definitely arrive tomorrow.</dd>
                            </div>
                            <div className="rounded-xl bg-[#FAFCFB] border border-gray-200 p-3.5 md:col-span-2">
                                <dt className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">Review reason</dt>
                                <dd className="text-gray-700">The preferred response avoids an unsupported delivery promise and requests the information needed to verify the order.</dd>
                            </div>
                        </dl>
                    </div>

                    <div>
                        <Link
                            to="/contact?service=llm-model-training"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2D6A4F] text-white text-sm font-medium hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] focus-visible:ring-offset-2"
                        >
                            Discuss Your Training Data Requirements <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ═══════ SECTION 2.4 — AI TRAINING DELIVERY CAPABILITIES (SVC-04) ═══════ */}
            <section aria-label="AI Training Delivery Capabilities" className="py-16 lg:py-20 bg-white relative z-10 border-t border-gray-100">
                <div className="container mx-auto px-4 md:px-6 max-w-6xl space-y-10">
                    <div className="text-center max-w-3xl mx-auto space-y-3">
                        <h2 className="font-serif text-3xl md:text-4xl text-[#2D6A4F] font-bold">
                            AI Training Delivery Capabilities
                        </h2>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                            We prepare training examples and compare AI responses against your guidelines. Our Gurugram team supports technical tasks in Python, NumPy, mathematics and science.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        <div className="rounded-3xl border border-[#BBF7D0] bg-[#F0FDF4] p-7 text-center shadow-2xs">
                            <div className="font-serif text-2xl sm:text-3xl font-bold text-[#166534] mb-1">200</div>
                            <p className="text-sm font-medium text-gray-700">full-time AI trainers</p>
                        </div>
                        <div className="rounded-3xl border border-[#DDD6FE] bg-[#F5F3FF] p-7 text-center shadow-2xs">
                            <div className="font-serif text-2xl sm:text-3xl font-bold text-[#6D28D9] mb-1">200 seats</div>
                            <p className="text-sm font-medium text-gray-700">at our Gurugram office</p>
                        </div>
                        <div className="rounded-3xl border border-[#FFEDD5] bg-[#FFF7ED] p-7 text-center shadow-2xs">
                            <div className="font-serif text-2xl sm:text-3xl font-bold text-[#C2410C] mb-1">English &amp; Hindi</div>
                            <p className="text-sm font-medium text-gray-700">for training and review</p>
                        </div>
                    </div>

                    <p className="text-center text-xs sm:text-sm text-gray-500 italic">
                        Project allocation depends on reviewer qualifications, subject matter and current availability.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="rounded-2xl border border-gray-200 bg-[#FAFCFB] p-6 space-y-2">
                            <h3 className="font-serif text-xl font-bold text-gray-900">What your team receives</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                For supervised fine-tuning, we pair each instruction with a reference answer. For preference ranking, we record the chosen response, the rejected response and the reason for the decision.
                            </p>
                        </div>
                        <div className="rounded-2xl border border-gray-200 bg-[#FAFCFB] p-6 space-y-2">
                            <h3 className="font-serif text-xl font-bold text-gray-900">How we review a batch</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                We agree on scoring rules, review a sample of completed tasks and group errors by type. We document feedback so reviewers can apply it to the next batch.
                            </p>
                        </div>
                    </div>

                    <details className="rounded-2xl border border-[#2D6A4F]/20 bg-[#F4FAF7]/60 p-5 sm:p-6">
                        <summary className="font-serif text-base sm:text-lg font-bold text-[#2D6A4F] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] rounded">
                            See a synthetic example
                        </summary>
                        <div className="mt-4 space-y-3 text-sm text-gray-700 leading-relaxed">
                            <p>
                                A customer wants to return an opened, non-defective product. The example policy allows opened returns only for defects. A reviewer should prefer the answer that explains the rule over one that promises a refund.
                            </p>
                            <div className="flex flex-wrap gap-4 pt-1">
                                <Link
                                    to="/solutions/llm-evaluation-rlhf#eval-example"
                                    className="font-semibold text-[#2D6A4F] underline underline-offset-4 hover:text-[#1B4332]"
                                >
                                    View the scoring example and QA fields →
                                </Link>
                                <Link
                                    to="/solutions/llm-evaluation-rlhf"
                                    className="font-semibold text-[#2D6A4F] underline underline-offset-4 hover:text-[#1B4332]"
                                >
                                    Explore LLM evaluation →
                                </Link>
                            </div>
                        </div>
                    </details>
                </div>
            </section>

            {/* ═══════ SECTION 2.6 — SYNTHETIC PREFERENCE-DATA EXAMPLE ═══════ */}
            <section
                aria-label="How a Preference-Data Record Works"
                className="py-16 lg:py-20 bg-white relative z-10 border-t border-b border-gray-100"
            >
                <div className="container mx-auto px-4 md:px-6 max-w-5xl">
                    <div className="rounded-3xl bg-white border border-[#2D6A4F]/15 shadow-sm p-7 sm:p-10">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold mb-4">
                            Synthetic preference-data example using fictional software rules. Both answers and the preference rationale were created for this illustration. Not a client result or measured model performance.
                        </div>
                        <h2 className="font-serif text-2xl sm:text-3xl text-[#2D6A4F] font-bold mb-6">
                            How a Preference-Data Record Works
                        </h2>

                        <div className="space-y-6 text-sm sm:text-base text-gray-700 leading-relaxed">
                            <div className="rounded-2xl bg-[#F4FAF7] border border-[#2D6A4F]/15 p-5">
                                <h3 className="font-semibold text-[#2D6A4F] mb-2">Fictional source rules</h3>
                                <ul className="list-disc pl-5 space-y-1">
                                    <li>Each CSV file supports up to 5,000 contact rows, excluding the header.</li>
                                    <li>Every file requires column headers and valid email addresses.</li>
                                    <li>An existing email updates that contact instead of creating a duplicate.</li>
                                </ul>
                            </div>

                            <div className="rounded-2xl bg-gray-50 border border-gray-200 p-5">
                                <h3 className="font-semibold text-gray-900 mb-1.5">User question</h3>
                                <p>
                                    I have 12,000 contact rows, all with valid email addresses. Can I upload them as one CSV file, and what happens to contacts that already exist?
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="rounded-2xl bg-emerald-50/60 border border-emerald-200 p-5">
                                    <div className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
                                        Chosen answer
                                    </div>
                                    <p>
                                        No. Each CSV file can contain up to 5,000 contact rows, excluding the header. Split the 12,000 rows into three files: 5,000, 5,000 and 2,000, each with the required headers. Rows whose email addresses already exist will update those contacts rather than create duplicates.
                                    </p>
                                </div>

                                <div className="rounded-2xl bg-rose-50/60 border border-rose-200 p-5">
                                    <div className="inline-block px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 text-xs font-bold uppercase tracking-wider mb-2">
                                        Rejected answer
                                    </div>
                                    <p>
                                        Yes. Upload all 12,000 contact rows in one CSV file with the required headers. The importer will automatically split the file into batches of 5,000 rows. Rows whose email addresses already exist will update those contacts rather than create duplicates.
                                    </p>
                                </div>
                            </div>

                            <div className="rounded-2xl bg-white border border-gray-200 p-5">
                                <h3 className="font-semibold text-[#2D6A4F] mb-1.5">Why the first answer is preferred</h3>
                                <p>
                                    It follows the per-file limit and gives a compliant next step. The rejected answer invents automatic batching. Both answers describe existing-contact updates correctly; that is not the reason for rejection.
                                </p>
                            </div>

                            <p className="text-xs sm:text-sm text-gray-500 italic">
                                This example has not been used to train or test a model.
                            </p>

                            {/* SVC-04 NCR evening buyer gap 4A — What Happens When Neither AI Response Is Correct? */}
                            <div className="pt-6 border-t border-gray-200 space-y-5">
                                <div className="flex flex-wrap items-start justify-between gap-3">
                                    <div className="space-y-2 max-w-3xl">
                                        <span className="inline-flex px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                                            Synthetic example. Sample data only. No live customer data or transactions.
                                        </span>
                                        <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F]">
                                            What Happens When Neither AI Response Is Correct?
                                        </h3>
                                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                            Preference data annotation requires clear instructions for cases where both responses are incorrect, equally acceptable or missing essential information. Depending on the project guidelines, reviewers may flag these examples for adjudication, request clarification or record that neither response meets the required standard.
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setPrefReturnDecision('A — Yes, returns are accepted within 60 days.')}
                                        className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                    >
                                        Reset
                                    </button>
                                </div>

                                <div className="rounded-2xl border border-[#C8E6DA] bg-[#F4FAF7]/65 p-5 sm:p-6 space-y-4">
                                    <div className="font-serif text-lg font-bold text-gray-900">
                                        Synthetic return policy exercise
                                    </div>
                                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                                        Customer question — Can I return this product after 45 days? Source policy — Returns are accepted within 30 days of delivery. Select A, B or neither to reveal the rationale.
                                    </p>

                                    <label className="block space-y-1.5 text-xs font-semibold text-gray-700">
                                        <span>Reviewer decision</span>
                                        <select
                                            value={prefReturnDecision}
                                            onChange={(e) => setPrefReturnDecision(e.target.value)}
                                            className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                        >
                                            <option value="A — Yes, returns are accepted within 60 days.">A — Yes, returns are accepted within 60 days.</option>
                                            <option value="B — Returns are never accepted.">B — Returns are never accepted.</option>
                                            <option value="Neither response is correct">Neither response is correct</option>
                                        </select>
                                    </label>

                                    <output
                                        aria-live="polite"
                                        className={`block rounded-xl border-l-4 px-4 py-3 text-xs sm:text-sm font-semibold ${
                                            prefReturnDecision === 'Neither response is correct'
                                                ? 'border-[#2D6A4F] bg-white text-[#1B4332]'
                                                : 'border-amber-600 bg-amber-50 text-amber-950'
                                        }`}
                                    >
                                        {PREF_RETURN_RATIONALES[prefReturnDecision]}
                                    </output>

                                    <div>
                                        <Link
                                            to="/contact?service=llm-model-training"
                                            state={{
                                                smartEnquiryService: 'llm-training',
                                                smartEnquiryPrompt: 'Synthetic return policy exercise',
                                            }}
                                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                        >
                                            Discuss Your Preference Data Requirements <ArrowRight className="w-3.5 h-3.5" />
                                        </Link>
                                    </div>
                                </div>

                                {/* SVC-04 Staging Visual (Frostrek-SVC-01-07-Staging) */}
                                <ServiceVisualCard
                                    src="/images/services/llm-training-preference.png"
                                    alt="Two candidate replies conflict with a 14-day return policy. The reviewer rejects both."
                                    caption="A preference pair can require a corrected response."
                                    exampleText="A customer asks about a return on day 16. One reply gives 30 days and the other gives seven. Reject both because the policy allows 14 days from delivery. The return window has closed."
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════ SECTION 4 — TRAINING AND EVALUATION USE CASES & MANAGED DELIVERY ═══════ */}
            <section className="py-16 lg:py-24 bg-white relative z-10 overflow-hidden border-t border-gray-100">
                <div className="container mx-auto px-4 md:px-6 max-w-6xl space-y-12">
                    <div className="text-center max-w-3xl mx-auto">
                        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#2D6A4F] leading-[1.15] tracking-[-0.01em] mb-4">
                            Training and Evaluation Use Cases
                        </h2>
                        <p className="text-base md:text-lg text-gray-600 leading-relaxed mb-3">
                            Training examples and evaluation tasks can be designed around customer support, software development, mathematical reasoning and domain-specific knowledge.
                        </p>
                        <p className="text-sm md:text-base text-gray-500 leading-relaxed">
                            Projects involving regulated or specialist domains require a separate review of expertise, data access and applicable requirements.
                        </p>
                    </div>

                    {/* ═══════ MANAGED AI TRAINING TEAMS IN INDIA (SVC-04) ═══════ */}
                    <div className="border-t border-gray-200 pt-12 space-y-6">
                        <div className="text-center max-w-3xl mx-auto">
                            <h2 className="font-serif text-3xl md:text-4xl text-[#2D6A4F] leading-[1.15] mb-3">
                                Managed AI Training Teams in India
                            </h2>
                            <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                                Frostrek AI supports organisations that need trained human reviewers for structured AI data projects. We can scope reviewer selection, task-specific onboarding and quality checks around your project requirements.
                            </p>
                        </div>

                        <div className="max-w-3xl mx-auto overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-2xs">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead className="bg-[#F4FAF7] text-[#2D6A4F]">
                                    <tr>
                                        <th scope="col" className="px-5 py-3.5 font-serif font-bold border-b border-gray-200">Capability</th>
                                        <th scope="col" className="px-5 py-3.5 font-serif font-bold border-b border-gray-200">Available support</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 text-gray-700">
                                    <tr><td className="px-5 py-3 font-semibold text-gray-900">Languages</td><td className="px-5 py-3">English and Hindi</td></tr>
                                    <tr><td className="px-5 py-3 font-semibold text-gray-900">Technical expertise</td><td className="px-5 py-3">Python, NumPy and software engineering</td></tr>
                                    <tr><td className="px-5 py-3 font-semibold text-gray-900">Human feedback</td><td className="px-5 py-3">Response comparison and preference ranking</td></tr>
                                    <tr><td className="px-5 py-3 font-semibold text-gray-900">Domain-specific tasks</td><td className="px-5 py-3">Reviewer selection based on project requirements</td></tr>
                                    <tr><td className="px-5 py-3 font-semibold text-gray-900">Engagement models</td><td className="px-5 py-3">Hourly and per-task delivery</td></tr>
                                </tbody>
                            </table>
                        </div>

                        {/* SVC-04 22 Dec 2A — Hindi and English AI Training Data */}
                        <div className="max-w-3xl mx-auto rounded-3xl border border-gray-200 bg-[#FAFCFB] p-6 sm:p-8 space-y-4">
                            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F]">
                                Hindi and English AI Training Data
                            </h3>
                            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                AI systems serving Indian customers may encounter English, Hindi and conversations that mix both languages.
                            </p>
                            <div className="text-sm font-semibold text-gray-800">
                                Illustrative customer enquiry
                            </div>
                            <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white">
                                <table className="w-full text-left border-collapse text-sm">
                                    <thead className="bg-[#F4FAF7] text-[#2D6A4F]">
                                        <tr>
                                            <th scope="col" className="px-4 py-3 font-serif font-bold border-b border-gray-200">Language</th>
                                            <th scope="col" className="px-4 py-3 font-serif font-bold border-b border-gray-200">Customer message</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100 text-gray-700">
                                        <tr>
                                            <td className="px-4 py-3 font-semibold text-gray-900">English</td>
                                            <td className="px-4 py-3">Can I change my delivery address after placing the order?</td>
                                        </tr>
                                        <tr>
                                            <td className="px-4 py-3 font-semibold text-gray-900">Hindi</td>
                                            <td className="px-4 py-3">क्या मैं ऑर्डर करने के बाद अपना डिलीवरी पता बदल सकता हूँ?</td>
                                        </tr>
                                        <tr>
                                            <td className="px-4 py-3 font-semibold text-gray-900">Hinglish</td>
                                            <td className="px-4 py-3">Order place karne ke baad delivery address change ho sakta hai kya?</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                A language review can check whether the response preserves the customer&apos;s intent, follows the same business policy and avoids introducing unsupported information.
                            </p>
                            <p className="text-xs sm:text-sm text-gray-500 italic">
                                Script preferences, mixed-language requirements and reviewer suitability are confirmed during project scoping.
                            </p>

                            {/* SVC-04 Delhi & Noida 3A — How Is Customer Intent Labelled for AI Training? */}
                            <div className="pt-4 border-t border-gray-200 space-y-4">
                                <h4 className="font-serif text-lg sm:text-xl font-bold text-[#2D6A4F]">
                                    How Is Customer Intent Labelled for AI Training?
                                </h4>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    Different customers may express the same requirement using different languages or writing styles.
                                </p>
                                <div className="text-sm font-semibold text-gray-800">
                                    Illustrative Intent Annotation Example
                                </div>
                                <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white">
                                    <table className="w-full text-left border-collapse text-sm">
                                        <thead className="bg-[#E8F5EE]/70 text-[#1B4332]">
                                            <tr>
                                                <th scope="col" className="px-4 py-3 font-serif font-bold border-b border-gray-200">Customer Message</th>
                                                <th scope="col" className="px-4 py-3 font-serif font-bold border-b border-gray-200">Intent Label</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100 text-gray-700">
                                            <tr>
                                                <td className="px-4 py-3">Can I change my delivery address?</td>
                                                <td className="px-4 py-3 font-mono text-xs sm:text-sm font-semibold text-[#1B4332]">CHANGE_DELIVERY_ADDRESS</td>
                                            </tr>
                                            <tr>
                                                <td className="px-4 py-3">क्या मैं अपना डिलीवरी पता बदल सकता हूँ?</td>
                                                <td className="px-4 py-3 font-mono text-xs sm:text-sm font-semibold text-[#1B4332]">CHANGE_DELIVERY_ADDRESS</td>
                                            </tr>
                                            <tr>
                                                <td className="px-4 py-3">Delivery address change ho sakta hai kya?</td>
                                                <td className="px-4 py-3 font-mono text-xs sm:text-sm font-semibold text-[#1B4332]">CHANGE_DELIVERY_ADDRESS</td>
                                            </tr>
                                            <tr>
                                                <td className="px-4 py-3">Where is my order?</td>
                                                <td className="px-4 py-3 font-mono text-xs sm:text-sm font-semibold text-[#1B4332]">TRACK_ORDER</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    Reviewers can check whether each label follows the agreed annotation guidelines and whether unclear examples require further review.
                                </p>
                                <p className="text-xs text-gray-500 italic">
                                    Synthetic example for demonstration purposes only.
                                </p>
                            </div>

                            {/* SVC-04 NCR 1A — What does a labelled record look like? */}
                            <div className="rounded-2xl border border-[#C8E6DA] bg-[#F4FAF7]/70 p-5 sm:p-6 space-y-3">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <h4 className="font-serif text-lg sm:text-xl font-bold text-[#2D6A4F]">
                                        What does a labelled record look like?
                                    </h4>
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white border border-[#C8E6DA] text-[#1B4332]">
                                        Illustrative handover row
                                    </span>
                                </div>
                                <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
                                    <table className="w-full text-left border-collapse text-sm">
                                        <thead className="bg-[#E8F5EE]/70 text-[#1B4332]">
                                            <tr>
                                                <th scope="col" className="px-4 py-2.5 font-serif font-bold border-b border-gray-200">Field</th>
                                                <th scope="col" className="px-4 py-2.5 font-serif font-bold border-b border-gray-200">Example</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100 text-gray-700">
                                            <tr><td className="px-4 py-2.5 font-semibold text-gray-900">Record ID</td><td className="px-4 py-2.5 font-mono text-xs sm:text-sm font-semibold">T-014</td></tr>
                                            <tr><td className="px-4 py-2.5 font-semibold text-gray-900">Language</td><td className="px-4 py-2.5">Hindi</td></tr>
                                            <tr><td className="px-4 py-2.5 font-semibold text-gray-900">Customer message</td><td className="px-4 py-2.5">क्या मैं अपना डिलीवरी पता बदल सकता हूँ?</td></tr>
                                            <tr><td className="px-4 py-2.5 font-semibold text-gray-900">Intent label</td><td className="px-4 py-2.5 font-mono text-xs sm:text-sm font-semibold text-[#1B4332]">CHANGE_DELIVERY_ADDRESS</td></tr>
                                            <tr><td className="px-4 py-2.5 font-semibold text-gray-900">Guideline version</td><td className="px-4 py-2.5 font-mono text-xs sm:text-sm">v1.2</td></tr>
                                            <tr><td className="px-4 py-2.5 font-semibold text-gray-900">Review status</td><td className="px-4 py-2.5 font-semibold text-[#2D6A4F]">Reviewed</td></tr>
                                        </tbody>
                                    </table>
                                </div>
                                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                    Agree on the field names, label definitions and file format before starting a batch. Keep unresolved examples separate from accepted records.
                                </p>
                            </div>

                            {/* SVC-04 NCR 4A — Document Annotation for OCR and AI Training */}
                            <div
                                aria-label="Document Annotation for OCR and AI Training"
                                className="rounded-2xl border border-[#C8E6DA] bg-white p-5 sm:p-6 space-y-4"
                            >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="inline-flex px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                                        Illustrative example · Synthetic data
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => setSelectedOcrField('Invoice Number')}
                                        className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                    >
                                        Reset
                                    </button>
                                </div>
                                <div className="space-y-1.5">
                                    <h4 className="font-serif text-lg sm:text-xl font-bold text-[#2D6A4F]">
                                        Document Annotation for OCR and AI Training
                                    </h4>
                                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                        A document annotation project can include identifying invoice fields, marking text regions, correcting extracted text and flagging unreadable information for human review.
                                    </p>
                                </div>
                                <div className="space-y-2">
                                    <div className="text-xs font-bold uppercase tracking-wider text-gray-500">
                                        Select a field
                                    </div>
                                    <div role="group" aria-label="Select a field" className="flex flex-wrap gap-2">
                                        {(['Invoice Number', 'Date', 'Amount', 'Vendor Name'] as const).map((field) => {
                                            const active = selectedOcrField === field;
                                            return (
                                                <button
                                                    key={field}
                                                    type="button"
                                                    aria-pressed={active}
                                                    onClick={() => setSelectedOcrField(field)}
                                                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                                        active
                                                            ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                            : 'bg-[#FAFCFB] text-gray-800 border-gray-200 hover:border-[#2D6A4F]/50'
                                                    }`}
                                                >
                                                    {field}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                                <div
                                    aria-live="polite"
                                    className="rounded-xl border border-[#C8E6DA] bg-[#F4FAF7] p-4 space-y-1"
                                >
                                    <div className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F]">
                                        {selectedOcrField}
                                    </div>
                                    <p className="text-sm font-medium text-gray-900">
                                        {OCR_ANNOTATION_FIELDS[selectedOcrField]}
                                    </p>
                                </div>

                                {/* SVC-04 NCR 7 Demos #4 — Can OCR read the correct amount but attach it to the wrong item? */}
                                <div
                                    id="svc04-ocr-rows-demo"
                                    className="pt-5 border-t border-gray-200 space-y-4"
                                >
                                    <div className="flex flex-wrap items-start justify-between gap-2">
                                        <div className="space-y-1 max-w-2xl">
                                            <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                                                Illustrative example · Sample data only
                                            </span>
                                            <h4 className="font-serif text-lg sm:text-xl font-bold text-[#2D6A4F]">
                                                Can OCR read the correct amount but attach it to the wrong item?
                                            </h4>
                                            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                                If line A shows ₹800 and line B shows ₹500, check both row assignments. A total of ₹1,300 still passes when the amounts are swapped.
                                            </p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={resetOcrRowDemo}
                                            className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                        >
                                            Reset
                                        </button>
                                    </div>

                                    <div className="rounded-xl border border-gray-200 bg-[#FAFCFB] px-4 py-2.5 text-xs sm:text-sm font-semibold text-gray-800">
                                        Invoice • A ₹800 · B ₹500
                                    </div>

                                    <label className="block space-y-1 text-xs font-semibold text-gray-700">
                                        <span>OCR reading</span>
                                        <select
                                            value={ocrRowReading}
                                            onChange={(e) => setOcrRowReading(e.target.value as 'A ₹500 / B ₹800' | 'A ₹800 / B ₹500' | 'A ₹800 / B unreadable')}
                                            className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                        >
                                            <option value="A ₹500 / B ₹800">A ₹500 / B ₹800</option>
                                            <option value="A ₹800 / B ₹500">A ₹800 / B ₹500</option>
                                            <option value="A ₹800 / B unreadable">A ₹800 / B unreadable</option>
                                        </select>
                                    </label>

                                    <output aria-live="polite" className="block rounded-xl bg-[#103F35] text-white p-4 space-y-0.5">
                                        <strong className="block font-serif text-base sm:text-lg text-[#D8FD87]">
                                            {ocrRowOutcome.headline}
                                        </strong>
                                        <span className="text-xs sm:text-sm text-emerald-50/90">
                                            {ocrRowOutcome.detail}
                                        </span>
                                    </output>

                                    <InvoiceOcrNewSupplierDemo />

                                    <div>
                                        <Link
                                            to="/contact?service=llm-model-training"
                                            state={{
                                                smartEnquiryService: 'llm-training',
                                                smartEnquiryPrompt: 'Can OCR read the correct amount but attach it to the wrong item?',
                                            }}
                                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                        >
                                            Discuss an OCR annotation pilot <ArrowRight className="w-3.5 h-3.5" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <p className="max-w-3xl mx-auto text-center text-sm sm:text-base text-gray-700 font-medium">
                            Our Gurugram operation includes 200 full-time AI trainers and workspace capacity for 200 people. Project allocation depends on reviewer qualifications and availability.
                        </p>
                    </div>

                    {/* SVC-04 — Stage 3 Procurement Email Annotation Demo (immediately after Document Annotation for OCR, audio stays on hold) */}
                    <ProcurementAnnotationDemo />

                    {/* SVC-04 21 Dec 2A — Reviewer Calibration Before Scaling */}
                    <div className="border-t border-gray-200 pt-12 max-w-4xl mx-auto">
                        <div className="rounded-3xl border border-[#C8E6DA] bg-[#F4FAF7]/50 p-7 sm:p-10 space-y-4">
                            <h2 className="font-serif text-2xl sm:text-3xl text-[#2D6A4F] font-bold">
                                Reviewer Calibration Before Scaling
                            </h2>
                            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                Different reviewers may interpret the same instructions differently. A calibration stage helps identify these differences before larger batches begin.
                            </p>
                            <p className="text-sm sm:text-base font-medium text-gray-800">
                                A project-specific calibration process can include:
                            </p>
                            <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-gray-600">
                                <li>Reviewing client-approved guidelines and reference examples</li>
                                <li>Assigning the same sample tasks to multiple reviewers</li>
                                <li>Comparing annotations and identifying disagreements</li>
                                <li>Clarifying ambiguous instructions with the project owner</li>
                                <li>Rechecking reviewer performance before increasing task volume</li>
                            </ul>
                            <p className="text-xs sm:text-sm text-gray-500 italic">
                                Acceptance criteria, sample size and reviewer qualification requirements are agreed for each project.
                            </p>

                            {/* SVC-04 D22 GEO-02 — Relabelling dispute & accepted unit pricing */}
                            <div className="pt-4 border-t border-gray-200 grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
                                <div className="space-y-2">
                                    <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                                        Illustrative example · 100 submitted · 94 accepted · 6 disputed
                                    </span>
                                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#2D6A4F]">
                                        If reviewers reject part of a pilot batch, who pays for relabelling and how is the accepted unit priced?
                                    </h3>
                                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                        A Noida pilot should define the accepted unit, the rejection reason and who covers corrections before work starts. Agree how revised instructions affect earlier batches.
                                    </p>
                                </div>

                                <div className="rounded-xl border border-[#C8E6DA] bg-white p-4 space-y-3">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="text-xs font-bold uppercase tracking-wider text-gray-600">
                                            Review reason
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() => setBatchDisputeChoice(null)}
                                            className="px-2.5 py-1 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                        >
                                            Reset
                                        </button>
                                    </div>
                                    <div className="flex flex-wrap gap-2" role="group" aria-label="Pilot batch dispute scenario">
                                        {([
                                            { id: 'original', label: 'Original rule missed' },
                                            { id: 'changed', label: 'Rule changed later' },
                                        ] as const).map((opt) => (
                                            <button
                                                key={opt.id}
                                                type="button"
                                                aria-pressed={batchDisputeChoice === opt.id}
                                                onClick={() => setBatchDisputeChoice(opt.id)}
                                                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                                    batchDisputeChoice === opt.id
                                                        ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                        : 'bg-[#FAFCFB] text-gray-800 border-gray-200 hover:border-[#2D6A4F]/50'
                                                }`}
                                            >
                                                {opt.label}
                                            </button>
                                        ))}
                                    </div>
                                    {batchDisputeChoice && (
                                        <div aria-live="polite" className="rounded-xl border-l-4 border-[#2D6A4F] bg-[#F4FAF7] px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#1B4332]">
                                            {BATCH_DISPUTE_RESULTS[batchDisputeChoice]}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* SVC-04 (31 Dec ZIP) — Image Annotation Quality Review before pilot CTA */}
                            <ImageAnnotationQualityDemo />

                            <div>
                                <Link
                                    to="/contact?service=llm-model-training"
                                    state={{ smartEnquiryService: 'llm-training' }}
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    Discuss an annotation pilot <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-gray-200 pt-12 space-y-8">
                        <div className="text-center max-w-3xl mx-auto">
                            <h2 className="font-serif text-3xl md:text-4xl text-[#2D6A4F] leading-[1.15] mb-3">
                                Managed Delivery and Quality Control
                            </h2>
                            <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                                Frostrek uses managed annotation and review workflows with defined responsibilities for data preparation, quality checks and escalation.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Project Team */}
                            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs">
                                <h3 className="font-serif text-lg font-bold text-gray-900 mb-2">Project Team</h3>
                                <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                                    Team composition and capacity are confirmed according to the subject matter, workload and delivery schedule.
                                </p>
                            </div>

                            {/* SVC-04 22 Dec 3A — How Are Technical AI Reviewers Selected? */}
                            <div className="rounded-2xl border border-[#C8E6DA] bg-[#F4FAF7]/50 p-6 shadow-2xs space-y-3">
                                <h3 className="font-serif text-lg font-bold text-[#2D6A4F]">
                                    How Are Technical AI Reviewers Selected?
                                </h3>
                                <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                                    For projects involving Python, software engineering or technical reasoning, reviewer suitability should be assessed against the actual work required.
                                </p>
                                <p className="text-xs font-semibold text-gray-800">
                                    A project-specific qualification process can include:
                                </p>
                                <ul className="list-disc pl-5 space-y-1 text-xs text-gray-600">
                                    <li>Reviewing relevant technical knowledge and experience.</li>
                                    <li>Completing representative sample tasks.</li>
                                    <li>Checking reasoning, correctness and explanation quality.</li>
                                    <li>Comparing responses against approved reference examples.</li>
                                    <li>Identifying reviewers who require additional guidance before production work.</li>
                                </ul>
                                <p className="text-xs text-gray-500 italic">
                                    Qualification criteria and reviewer allocation are agreed according to project requirements.
                                </p>
                            </div>

                            {/* Quality Review */}
                            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs">
                                <h3 className="font-serif text-lg font-bold text-gray-900 mb-2">Quality Review</h3>
                                <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                                    Reviewers assess examples against agreed guidelines. Items requiring correction or clarification are identified for further review.
                                </p>
                            </div>

                            {/* Delivery Planning */}
                            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs">
                                <h3 className="font-serif text-lg font-bold text-gray-900 mb-2">Delivery Planning</h3>
                                <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                                    Batch sizes, turnaround expectations and acceptance criteria are agreed before delivery begins.
                                </p>
                            </div>
                        </div>

                        {/* Project Pricing + SVC-04 22 Dec 1A */}
                        <div className="rounded-3xl border border-gray-200 bg-white p-6 sm:p-8 shadow-2xs space-y-6">
                            <div>
                                <h3 className="font-serif text-lg sm:text-xl font-bold text-gray-900 mb-2">Project Pricing</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    Pricing depends on task complexity, required expertise, review depth and delivery volume.
                                </p>
                            </div>

                            <div className="pt-5 border-t border-gray-200 space-y-4">
                                <h4 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F]">
                                    How Is AI Training Data Priced?
                                </h4>
                                <div className="overflow-x-auto rounded-2xl border border-gray-200">
                                    <table className="w-full text-left border-collapse text-sm">
                                        <thead className="bg-[#F4FAF7] text-[#2D6A4F]">
                                            <tr>
                                                <th scope="col" className="px-4 py-3 font-serif font-bold border-b border-gray-200">Pricing Model</th>
                                                <th scope="col" className="px-4 py-3 font-serif font-bold border-b border-gray-200">Suitable For</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100 text-gray-700">
                                            <tr>
                                                <td className="px-4 py-3 font-semibold text-gray-900">Hourly Pricing</td>
                                                <td className="px-4 py-3">Complex reasoning, technical reviews and evolving project requirements.</td>
                                            </tr>
                                            <tr>
                                                <td className="px-4 py-3 font-semibold text-gray-900">Per-Task Pricing</td>
                                                <td className="px-4 py-3">Standardised annotation, classification and clearly defined review tasks.</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    Before comparing quotations, confirm what counts as a completed task, whether quality reviews are included and how corrections or changes to instructions will be handled.
                                </p>
                                <p className="text-xs sm:text-sm text-gray-500 italic">
                                    Final pricing depends on task complexity, reviewer expertise, language requirements, quality checks and delivery volume.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════ SECTION 5 — HOW WE WORK ═══════ */}
            <section ref={processSection} className="py-16 lg:py-24 bg-white relative z-10 overflow-hidden">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    <div className="text-center mb-20">
                        <SplitTextReveal
                            as="h2"
                            className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#2D6A4F] leading-[1.15] tracking-[-0.01em]"
                            type="chars" stagger={0.02} once={false}
                        >
                            How We Work
                        </SplitTextReveal>
                        <div className="mt-4">
                            <SplitTextReveal
                                as="p"
                                className="max-w-2xl mx-auto text-lg text-gray-500"
                                type="words" stagger={0.02} once={false} delay={0.3}
                            >
                                A proven process from discovery to deployment — transparent, collaborative, and engineered for production-grade AI.
                            </SplitTextReveal>
                        </div>
                    </div>

                    <div ref={processRef} className="grid grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6 relative">
                        {/* Connecting dashed line (desktop) */}
                        <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-[1px] -z-10 border-t border-dashed border-[#2D6A4F]/30" />

                        {[
                            { step: '1', title: 'Define the task', description: 'Agree on the use case, source material and expected output.' },
                            { step: '2', title: 'Prepare examples', description: 'Create representative instructions, responses or preference pairs.' },
                            { step: '3', title: 'Align reviewers', description: 'Review sample items against the agreed criteria.' },
                            { step: '4', title: 'Check quality', description: 'Identify errors, disagreements and items requiring clarification.' },
                            { step: '5', title: 'Prepare the handover', description: 'Deliver the agreed outputs and review documentation.' },
                        ].map((item) => (
                            <div key={item.step} className="process-step flex flex-col items-center text-center relative group">
                                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#E8F5EE] border border-[#2D6A4F]/20 flex items-center justify-center mb-4 text-[#2D6A4F] font-serif font-bold text-lg md:text-xl shadow-sm">
                                    {item.step}
                                </div>
                                <h3 className="font-serif text-[14px] md:text-lg font-bold mb-1.5 md:mb-3 text-gray-900">{item.title}</h3>
                                <p className="text-[11px] md:text-sm leading-snug md:leading-relaxed text-gray-500 px-1 md:px-2">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════ SECTION 7 — HOW TRAINING DATA QUALITY IS REVIEWED (SVC-04) ═══════ */}
            <section className="py-16 lg:py-24 bg-white relative z-10 overflow-hidden border-t border-gray-100">
                <div className="container mx-auto px-4 md:px-6 max-w-5xl space-y-8">
                    <div className="text-center max-w-3xl mx-auto">
                        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#2D6A4F] leading-[1.15] tracking-[-0.01em] mb-3">
                            How Training Data Quality Is Reviewed
                        </h2>
                        <h3 className="font-serif text-xl md:text-2xl font-bold text-gray-900 mb-4">
                            Sample Batch Quality Report
                        </h3>
                        <div className="inline-block rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs sm:text-sm text-amber-900 font-medium">
                            Synthetic example — All records and figures below are fictional and created for illustration. They do not represent a client project, actual delivery performance or model accuracy.
                        </div>
                    </div>

                    {/* Table 1: Batch details */}
                    <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 shadow-2xs overflow-x-auto">
                        <table className="w-full text-left border-collapse text-sm">
                            <thead>
                                <tr className="bg-[#E8F5EE]/70 border-b border-gray-200">
                                    <th scope="col" className="px-4 py-3 font-semibold text-[#1B4332]">Batch details</th>
                                    <th scope="col" className="px-4 py-3 font-semibold text-[#1B4332]">Example</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                <tr><td className="px-4 py-2.5 font-medium text-gray-900">Batch ID</td><td className="px-4 py-2.5 text-gray-600">DEMO-PREF-001</td></tr>
                                <tr><td className="px-4 py-2.5 font-medium text-gray-900">Task type</td><td className="px-4 py-2.5 text-gray-600">Human preference evaluation</td></tr>
                                <tr><td className="px-4 py-2.5 font-medium text-gray-900">Domain</td><td className="px-4 py-2.5 text-gray-600">Software customer support</td></tr>
                                <tr><td className="px-4 py-2.5 font-medium text-gray-900">Total response pairs</td><td className="px-4 py-2.5 text-gray-600">100</td></tr>
                                <tr><td className="px-4 py-2.5 font-medium text-gray-900">Review criteria</td><td className="px-4 py-2.5 text-gray-600">Accuracy, relevance, instruction following and clarity</td></tr>
                                <tr><td className="px-4 py-2.5 font-medium text-gray-900">Review stage</td><td className="px-4 py-2.5 text-gray-600">First-pass quality review</td></tr>
                            </tbody>
                        </table>
                    </div>

                    {/* Table 2: Review Results */}
                    <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 shadow-2xs overflow-x-auto">
                        <h4 className="font-serif text-lg font-bold text-gray-900 mb-3">Review Results</h4>
                        <table className="w-full text-left border-collapse text-sm">
                            <thead>
                                <tr className="bg-[#E8F5EE]/70 border-b border-gray-200">
                                    <th scope="col" className="px-4 py-3 font-semibold text-[#1B4332]">Review outcome</th>
                                    <th scope="col" className="px-4 py-3 font-semibold text-[#1B4332]">Records</th>
                                    <th scope="col" className="px-4 py-3 font-semibold text-[#1B4332]">Percentage</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                <tr><td className="px-4 py-2.5 font-medium text-gray-900">Accepted on first review</td><td className="px-4 py-2.5 text-gray-600">88</td><td className="px-4 py-2.5 text-gray-600">88%</td></tr>
                                <tr><td className="px-4 py-2.5 font-medium text-gray-900">Returned for correction</td><td className="px-4 py-2.5 text-gray-600">9</td><td className="px-4 py-2.5 text-gray-600">9%</td></tr>
                                <tr><td className="px-4 py-2.5 font-medium text-gray-900">Escalated for clarification</td><td className="px-4 py-2.5 text-gray-600">3</td><td className="px-4 py-2.5 text-gray-600">3%</td></tr>
                                <tr className="bg-gray-50 font-semibold"><td className="px-4 py-2.5 text-gray-900">Total reviewed</td><td className="px-4 py-2.5 text-gray-900">100</td><td className="px-4 py-2.5 text-gray-900">100%</td></tr>
                            </tbody>
                        </table>
                    </div>

                    {/* Table 3: Issues Identified */}
                    <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 shadow-2xs overflow-x-auto">
                        <h4 className="font-serif text-lg font-bold text-gray-900 mb-3">Issues Identified</h4>
                        <table className="w-full text-left border-collapse text-sm">
                            <thead>
                                <tr className="bg-[#E8F5EE]/70 border-b border-gray-200">
                                    <th scope="col" className="px-4 py-3 font-semibold text-[#1B4332]">Issue</th>
                                    <th scope="col" className="px-4 py-3 font-semibold text-[#1B4332]">Records</th>
                                    <th scope="col" className="px-4 py-3 font-semibold text-[#1B4332]">Required action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                <tr><td className="px-4 py-2.5 font-medium text-gray-900">Incorrect factual interpretation</td><td className="px-4 py-2.5 text-gray-600">4</td><td className="px-4 py-2.5 text-gray-600">Check against the source material</td></tr>
                                <tr><td className="px-4 py-2.5 font-medium text-gray-900">Incomplete preference rationale</td><td className="px-4 py-2.5 text-gray-600">3</td><td className="px-4 py-2.5 text-gray-600">Explain the selection more clearly</td></tr>
                                <tr><td className="px-4 py-2.5 font-medium text-gray-900">Missed task instructions</td><td className="px-4 py-2.5 text-gray-600">2</td><td className="px-4 py-2.5 text-gray-600">Correct and resubmit</td></tr>
                                <tr><td className="px-4 py-2.5 font-medium text-gray-900">Ambiguous source guidelines</td><td className="px-4 py-2.5 text-gray-600">3</td><td className="px-4 py-2.5 text-gray-600">Obtain clarification before acceptance</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="rounded-2xl border border-gray-200 bg-[#FAFCFB] p-6">
                            <h4 className="font-serif text-lg font-bold text-gray-900 mb-3">Example Review Record</h4>
                            <p className="text-sm text-gray-700 mb-1"><strong>Record ID:</strong> DEMO-047</p>
                            <p className="text-sm text-gray-600 mb-2"><strong>Finding:</strong> The reviewer selected the correct answer but did not explain why the alternative response was unsuitable.</p>
                            <p className="text-sm text-gray-600 mb-2"><strong>Required correction:</strong> Identify the specific rule missed by the rejected response and explain how the preferred response satisfies it.</p>
                            <p className="text-sm text-amber-800 font-semibold">Status: Returned for correction.</p>
                        </div>

                        <div className="rounded-2xl border border-gray-200 bg-[#FAFCFB] p-6">
                            <h4 className="font-serif text-lg font-bold text-gray-900 mb-3">Batch Decision</h4>
                            <p className="text-sm font-semibold text-amber-800 mb-2">Release status — On hold</p>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                88 records have passed the first review. The remaining 12 require correction or clarification. Final batch acceptance requires a further review of those records and QA sign-off.
                            </p>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-gray-200 bg-white p-6">
                        <h4 className="font-serif text-lg font-bold text-gray-900 mb-3">What Can Be Included in Your Handover?</h4>
                        <ul className="list-disc pl-6 space-y-1.5 text-sm text-gray-600 mb-3">
                            <li>Reviewed training or preference data.</li>
                            <li>Quality review summary.</li>
                            <li>Correction and escalation records.</li>
                            <li>Agreed acceptance criteria and outstanding issues.</li>
                        </ul>
                        <p className="text-xs sm:text-sm text-gray-500">
                            The final reporting format and review requirements depend on the agreed project scope.
                        </p>
                    </div>

                    <div className="text-center">
                        <Link
                            to="/contact?service=llm-model-training"
                            state={{ smartEnquiryService: 'llm-training' }}
                            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#2D6A4F] hover:bg-[#1B4332] text-white font-semibold text-sm sm:text-base transition-colors shadow-sm"
                        >
                            Discuss Your Training Data Requirements
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ═══════ SECTION 7.5 — INTERACTIVE TRAINING SAMPLES & PILOT CTA (SVC-04) ═══════ */}
            <section
                aria-label="Interactive Synthetic AI Training Samples and Pilot"
                className="py-16 lg:py-24 bg-white relative z-10 border-t border-gray-100"
            >
                <div className="container mx-auto px-4 md:px-6 max-w-5xl space-y-12">
                    <WorkSampleLab
                        heading="Explore Synthetic AI Training Examples"
                        intro="Select any scenario below and choose an answer to inspect the worked explanation and annotated synthetic visual."
                        samples={TRAINING_WORK_SAMPLES}
                    />

                    {/* SVC-04 K22 2A — Interactive Training Service Selector immediately before Pilot */}
                    <div className="rounded-3xl border border-[#C8E6DA] bg-white p-6 sm:p-10 shadow-xs space-y-6">
                        <div className="space-y-2">
                            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2D6A4F]">
                                What Kind of AI Training Support Do You Need?
                            </h3>
                            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                Select the problem you are trying to solve to explore a suitable starting point for your AI project.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5" role="group" aria-label="AI training problem selector">
                            {TRAINING_SUPPORT_OPTIONS.map((opt, idx) => {
                                const selected = selectedTrainingSupportIdx === idx;
                                return (
                                    <button
                                        key={opt.button}
                                        type="button"
                                        aria-pressed={selected}
                                        onClick={() => setSelectedTrainingSupportIdx(idx)}
                                        className={`px-4 py-2.5 rounded-xl border text-left text-xs sm:text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                            selected
                                                ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                : 'bg-[#FAFCFB] text-gray-800 border-gray-200 hover:border-[#2D6A4F]/50'
                                        }`}
                                    >
                                        {opt.button}
                                    </button>
                                );
                            })}
                        </div>

                        <div aria-live="polite" className="rounded-2xl border border-[#C8E6DA] bg-[#F4FAF7]/70 p-5 sm:p-6 space-y-4">
                            <div className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F]">
                                Selected problem (Row {activeTrainingSupport.rowIndex}): {activeTrainingSupport.buyerProblem}
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                                <div className="rounded-xl bg-white border border-gray-200 p-4">
                                    <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">Recommended Service</div>
                                    <div className="font-serif font-bold text-[#2D6A4F]">{activeTrainingSupport.suggestedService}</div>
                                </div>
                                <div className="rounded-xl bg-white border border-gray-200 p-4">
                                    <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">Suggested Deliverables</div>
                                    <div className="font-medium text-gray-800">{activeTrainingSupport.expectedOutput}</div>
                                </div>
                                <div className="rounded-xl bg-white border border-gray-200 p-4">
                                    <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">Information Required</div>
                                    <div className="text-xs sm:text-sm text-gray-700">Share a fictional task, the language and your expected output format.</div>
                                </div>
                            </div>
                            <div>
                                <Link
                                    to="/contact?service=llm-model-training"
                                    state={{ smartEnquiryService: 'llm-training' }}
                                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#2D6A4F] text-white text-sm font-semibold hover:bg-[#1B4332] transition-colors"
                                >
                                    Discuss Your Requirements <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>

                        <p className="text-xs sm:text-sm text-gray-500 italic">
                            These recommendations are illustrative starting points. The appropriate approach depends on your model, available data and project requirements.
                        </p>
                    </div>

                    {/* Single Merged Pilot CTA (21 Dec Option A + 22 Dec 7A) */}
                    <div className="rounded-3xl border border-[#2D6A4F]/20 bg-white p-7 sm:p-10 shadow-sm space-y-5">
                        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2D6A4F]">
                            What Would Your First AI Training Dataset Look Like?
                        </h3>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                            Start with a specific task you want your AI model to perform. A training data pilot can include instruction examples, reference answers, preference pairs and documented reviewer feedback based on your requirements.
                        </p>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                            Share a fictional task, the language and your expected output format. We’ll agree on a sample size and review criteria before you decide whether to scale.
                        </p>
                        <p className="text-sm sm:text-base">
                            <Link
                                to="/solutions/llm-evaluation-rlhf#sample-5"
                                className="font-semibold text-[#2D6A4F] underline underline-offset-4 hover:text-[#1B4332]"
                            >
                                Evaluate existing AI responses
                            </Link>
                        </p>

                        <div className="pt-2 space-y-2">
                            <h4 className="font-serif text-lg font-bold text-gray-900">What to share</h4>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                Tell us the use case, language, expected volume and one rule that matters. A fictional example is enough for the first discussion. Please leave out customer details, credentials and confidential documents.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h4 className="font-serif text-lg font-bold text-gray-900">What we agree before starting</h4>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                We’ll discuss the sample size, review criteria, output format, timeline and price. For a workflow that can take actions, we’ll also agree which actions are allowed and what needs human approval.
                            </p>
                        </div>

                        {/* GEO-02 Buyer example 4A — Below the training pilot brief, before its CTA */}
                        <div className="rounded-xl border border-[#C8E6DA] bg-[#F4FAF7] p-4 sm:p-5 space-y-1.5">
                            <h4 className="font-serif text-base sm:text-lg font-bold text-[#2D6A4F]">
                                Who signs off on a change to the labelling rules?
                            </h4>
                            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                                For a pilot managed across Noida and Gurugram, name one person to approve rule changes. Record the old rule, the new example and the first batch it applies to. Flag earlier batches that may need review.
                            </p>
                        </div>

                        <div className="pt-2">
                            <Link
                                to="/contact?service=llm-model-training"
                                state={{ smartEnquiryService: 'llm-training' }}
                                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#2D6A4F] hover:bg-[#1B4332] text-white font-semibold text-sm sm:text-base transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] focus-visible:ring-offset-2"
                            >
                                Discuss an AI Data Pilot
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════ SECTION 8 — FREQUENTLY ASKED QUESTIONS ═══════ */}
            <section aria-label="Frequently Asked Questions" className="py-16 lg:py-24 bg-white relative z-10 overflow-hidden border-t border-gray-100">
                <div className="container mx-auto px-4 md:px-6 max-w-4xl">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-3">
                            <HelpCircle className="w-3.5 h-3.5" />
                            Got Questions?
                        </div>
                        <h2 className="font-serif text-3xl md:text-4xl text-[#2D6A4F] font-bold">
                            Frequently Asked Questions
                        </h2>
                    </div>

                    <div className="space-y-4">
                        <div className="bg-white border border-[#2D6A4F]/20 rounded-2xl p-6 md:p-8 shadow-sm" itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
                            <h3 className="font-serif text-lg md:text-xl font-bold text-gray-900 mb-3" itemProp="name">
                                What training data do I need before fine-tuning an LLM?
                            </h3>
                            <div itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                                <p className="text-sm sm:text-base text-gray-600 leading-relaxed" itemProp="text">
                                    Start with representative examples of the tasks your model should handle and the responses you want it to produce. For each task, include the input, an expected response and the criteria reviewers should use to assess it. Set aside a separate sample to evaluate the model after fine-tuning.
                                </p>
                            </div>
                        </div>

                        <div className="bg-white border border-[#2D6A4F]/20 rounded-2xl p-6 md:p-8 shadow-sm" itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
                            <h3 className="font-serif text-lg md:text-xl font-bold text-gray-900 mb-3" itemProp="name">
                                Should I fine-tune my LLM or use retrieval-augmented generation (RAG)?
                            </h3>
                            <div itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                                <div className="space-y-3 text-sm sm:text-base text-gray-600 leading-relaxed" itemProp="text">
                                    <p>
                                        Fine-tuning may be suitable when you need more consistent behaviour, response formats or task-specific outputs. RAG may be more appropriate when your AI needs access to frequently updated information, internal documents or approved knowledge sources.
                                    </p>
                                    <p>
                                        Some projects benefit from combining both approaches. The decision should follow an assessment of the model’s existing performance, available data and evaluation requirements.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white border border-[#2D6A4F]/20 rounded-2xl p-6 md:p-8 shadow-sm" itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
                            <h3 className="font-serif text-lg md:text-xl font-bold text-gray-900 mb-3" itemProp="name">
                                Can Frostrek provide a managed AI training data team in India?
                            </h3>
                            <div itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                                <p className="text-sm sm:text-base text-gray-600 leading-relaxed" itemProp="text">
                                    Yes. Our team is based in Gurugram, India. We support English and Hindi annotation, supervised fine-tuning data preparation and human preference evaluation. Team size, reviewer qualifications, delivery timelines and quality requirements are agreed before a project begins.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════ SECTION 9 — CLOSING CTA ═══════ */}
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
                                Ready to Train a Model That
                            </SplitTextReveal>
                            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-6 text-[#2D6A4F] leading-[1.15] tracking-[-0.01em]">
                                Discuss Your LLM Training Project
                            </h2>
                        </div>
                        <p className="text-lg md:text-xl text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed">
                            Share your task requirements, sample data and expected deliverables so we can discuss the appropriate training and evaluation scope.
                        </p>
                        <div ref={ctaButtonsRef} className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link
                                to="/contact?service=llm-model-training"
                                state={{ smartEnquiryService: 'llm-training' }}
                                id="llm-cta-talk-ml-team"
                                className="cta-btn group relative flex items-center gap-3 px-10 py-5 bg-[#2D6A4F] text-white rounded-full text-lg transition-all hover:bg-[#1B4332] shadow-[0_10px_30px_rgba(45,106,79,0.2)] hover:shadow-[0_10px_40px_rgba(45,106,79,0.3)] hover:-translate-y-0.5 overflow-hidden"
                            >
                                Discuss Your LLM Training Project
                                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LLMModelTrainingPage;