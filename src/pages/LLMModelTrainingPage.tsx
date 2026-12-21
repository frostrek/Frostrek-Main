import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, HelpCircle } from 'lucide-react';
import CuteBackground from '../components/ui/CuteBackground';
import SplitTextReveal from '../components/ui/SplitTextReveal';
import SEO from '../components/seo/SEO';

gsap.registerPlugin(ScrollTrigger);

/* ──────────────────── DATA ──────────────────── */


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

    useEffect(() => { window.scrollTo(0, 0); }, []);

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
                title="LLM Training Data & RLHF Services in India | Frostrek AI"
                description="LLM training services for domain-specific tasks. Scope SFT datasets, human preference review and model fine-tuning support with Frostrek AI."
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
                            Frostrek AI prepares supervised fine-tuning data and human preference comparisons for domain-specific AI tasks. We agree the task examples, expected responses and review criteria with your team. Where model fine-tuning is included, we scope the model, access requirements, evaluation and handover before the training run.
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
                            <a
                                href="/contact"
                                id="llm-hero-cta-primary"
                                className="group relative w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-[#2D6A4F] text-white rounded-full font-medium text-lg transition-all hover:bg-[#1B4332] shadow-[0_10px_30px_rgba(45,106,79,0.2)] hover:shadow-[0_10px_40px_rgba(45,106,79,0.3)] hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#2D6A4F] focus:ring-offset-2"
                            >
                                Discuss Your LLM Training Project
                                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                            </a>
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
                                Frostrek prepares training data for supervised fine-tuning and human preference evaluation. For supervised fine-tuning, we create task examples and expected responses using agreed instructions and quality criteria. For preference data, reviewers compare two responses against an agreed rubric and record which response better meets the criteria and why. If your project includes model fine-tuning, we agree on the model, access requirements, evaluation criteria, and handover deliverables before scoping the training run.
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

            {/* ═══════ SECTION 2.6 — SYNTHETIC PREFERENCE-DATA EXAMPLE ═══════ */}
            <section
                aria-label="How a Preference-Data Record Works"
                className="py-16 lg:py-20 bg-[#FAFCFB] relative z-10 border-t border-b border-gray-100"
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

                        <p className="max-w-3xl mx-auto text-center text-sm sm:text-base text-gray-700 font-medium">
                            Our Gurugram operation includes 200 full-time AI trainers and workspace capacity for 200 people. Project allocation depends on reviewer qualifications and availability.
                        </p>
                    </div>

                    <div className="border-t border-gray-200 pt-12">
                        <div className="text-center max-w-3xl mx-auto mb-10">
                            <h2 className="font-serif text-3xl md:text-4xl text-[#2D6A4F] leading-[1.15] mb-3">
                                Managed Delivery and Quality Control
                            </h2>
                            <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                                Frostrek uses managed annotation and review workflows with defined responsibilities for data preparation, quality checks and escalation.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                            {[
                                {
                                    title: 'Project Team',
                                    description: 'Team composition and capacity are confirmed according to the subject matter, workload and delivery schedule.',
                                },
                                {
                                    title: 'Quality Review',
                                    description: 'Reviewers assess examples against agreed guidelines. Items requiring correction or clarification are identified for further review.',
                                },
                                {
                                    title: 'Delivery Planning',
                                    description: 'Batch sizes, turnaround expectations and acceptance criteria are agreed before delivery begins.',
                                },
                                {
                                    title: 'Project Pricing',
                                    description: 'Pricing depends on task complexity, required expertise, review depth and delivery volume.',
                                },
                            ].map((card) => (
                                <div key={card.title} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs">
                                    <h3 className="font-serif text-lg font-bold text-gray-900 mb-2">{card.title}</h3>
                                    <p className="text-xs md:text-sm text-gray-600 leading-relaxed">{card.description}</p>
                                </div>
                            ))}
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
                        <a
                            href="/contact"
                            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#2D6A4F] hover:bg-[#1B4332] text-white font-semibold text-sm sm:text-base transition-colors shadow-sm"
                        >
                            Discuss Your Training Data Requirements
                            <ArrowRight className="w-4 h-4" />
                        </a>
                    </div>
                </div>
            </section>

            {/* ═══════ SECTION 8 — FREQUENTLY ASKED QUESTIONS ═══════ */}
            <section aria-label="Frequently Asked Questions" className="py-16 lg:py-24 bg-[#FAFCFB] relative z-10 overflow-hidden border-t border-gray-100">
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
                            <a
                                href="/contact"
                                id="llm-cta-talk-ml-team"
                                className="cta-btn group relative flex items-center gap-3 px-10 py-5 bg-[#2D6A4F] text-white rounded-full text-lg transition-all hover:bg-[#1B4332] shadow-[0_10px_30px_rgba(45,106,79,0.2)] hover:shadow-[0_10px_40px_rgba(45,106,79,0.3)] hover:-translate-y-0.5 overflow-hidden"
                            >
                                Discuss Your LLM Training Project
                                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LLMModelTrainingPage;