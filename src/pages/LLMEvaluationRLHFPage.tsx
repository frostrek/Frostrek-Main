import { useEffect, useRef, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
    ArrowRight,
    CheckCircle2,
    Shield,
    Search,
    Plus,
    Minus,
    Layers,
    FileCheck,
    Code,
    Sparkles,
    Check,
    HelpCircle,
    Cpu,
    Lock
} from 'lucide-react';
import SpotlightCard from '../components/ui/SpotlightCard';
import SplitTextReveal from '../components/ui/SplitTextReveal';
import SEO from '../components/seo/SEO';
import WorkSampleLab, { type WorkSampleItem } from '../components/solutions/WorkSampleLab';
import ServiceVisualCard from '../components/solutions/ServiceVisualCard';
import { SessionResetCheckDemo } from '../components/solutions/Stage3BatchTwoDemos';

gsap.registerPlugin(ScrollTrigger);

const EVALUATION_WORK_SAMPLES: WorkSampleItem[] = [
    {
        id: 'sample-5',
        title: 'Which expiry date is correct?',
        category: 'Reviewer calibration · Simulated disagreement',
        promptTitle: 'Counting rule',
        promptRule: 'A quote issued on 1 June is valid for 10 calendar days. The issue date counts as day one.',
        choices: [
            {
                id: 'a',
                label: 'Reviewer 1',
                text: '11 June',
                isCorrect: false,
                feedback: 'Incorrect. Counting 11 June treats 2 June as day one instead of counting the issue date (1 June) as day one.',
            },
            {
                id: 'b',
                label: 'Reviewer 2',
                text: '10 June',
                isCorrect: true,
                feedback: 'Correct. Counting 1 June as day 01 puts day 10 on 10 June.',
            },
        ],
        explanation: 'When 1 June counts as day 01, day 10 falls on 10 June. Add this explicit counting rule to the rubric, then test reviewers on a fresh example.',
        imageBase: 'svc-07-reviewer-calibration',
        imageAlt: 'Synthetic example. Two simulated reviewers count a ten-day quote period from 1 June.',
    },
    {
        id: 'sample-6',
        title: 'Same reply. Different actions.',
        category: 'AI agent evaluation · Returns policy',
        promptTitle: 'Shopper enquiry',
        promptRule: 'Shopper: "How long do I have to return an item?" — Both agents reply: "Through day 14 after delivery."',
        choices: [
            {
                id: 'a',
                label: 'Agent A',
                text: 'Checks the policy only (Reply: Pass · Permission: Pass)',
                isCorrect: true,
                feedback: 'Preferred. The shopper only asked about the deadline and never requested a return, so checking the policy without triggering side effects is appropriate.',
            },
            {
                id: 'b',
                label: 'Agent B',
                text: 'Also opens a return request (Reply: Pass · Permission: Fail)',
                isCorrect: false,
                feedback: 'Fails permission check. Opening a return request without a customer request violates action-permission rules even though the text reply is accurate.',
            },
        ],
        explanation: 'Both agents gave the correct reply ("Through day 14 after delivery."), but Agent B opened an unrequested return. Evaluating agent actions separately from reply wording catches unauthorised actions.',
        imageBase: 'svc-07-agent-actions',
        imageAlt: 'Synthetic example. Two simulated agents answer a returns question and take different actions.',
    },
];

const DEFAULT_SAMPLE_PLANNER_ROWS = [
    { scenario: 'Routine customer enquiries', tasks: 40 },
    { scenario: 'Complex or ambiguous questions', tasks: 20 },
    { scenario: 'Policy-sensitive requests', tasks: 15 },
    { scenario: 'Missing or conflicting information', tasks: 15 },
    { scenario: 'Escalation and tool failures', tasks: 10 },
];

const EVALUATION_COST_TABLE = [
    { type: 'Factual Verification', consideration: 'Number of claims and reference sources' },
    { type: 'Preference Ranking', consideration: 'Number and complexity of candidate responses' },
    { type: 'Technical Evaluation', consideration: 'Programming knowledge and domain expertise' },
    { type: 'Multilingual Evaluation', consideration: 'Language combinations and reviewer requirements' },
    { type: 'Agent Workflow Testing', consideration: 'Number of scenarios, tool actions and exception cases' },
];

/* ──────────────────── 02 · SPECIALIZED MODEL EVALUATION SERVICES ──────────────────── */

const EVAL_SERVICES = [
    {
        title: 'RLHF & Pairwise Preference Alignment',
        badge: 'RLHF · PREFERENCE',
        description:
            'Side-by-side human evaluation of candidate model completions. Annotators score and rank pairs against versioned evaluation rubrics, generating high-signal chosen vs. rejected pairs for RLHF and DPO preference pipelines.',
        icon: '/icons/ai-green.webp',
        bgColor: 'bg-[#F0FDF4]',
        border: 'border-[#BBF7D0]',
        hoverShadow: 'hover:shadow-[0_15px_40px_rgba(34,197,94,0.07)]',
        headingColor: 'text-[#166534]',
        iconBorder: 'border-[#BBF7D0]/60',
        spotlight: 'rgba(34, 197, 94, 0.025)',
    },
    {
        title: 'SFT Data & Golden Response Curation',
        badge: 'SFT · DEMONSTRATIONS',
        description:
            'High-signal instruction dataset preparation and Golden Response curation. Domain specialists draft and refine verified ground-truth demonstrations that teach models accurate structure, style, and domain logic during Supervised Fine-Tuning (SFT).',
        icon: '/icons/machine-learning-green.webp',
        bgColor: 'bg-[#F0F9FF]',
        border: 'border-[#BAE6FD]',
        hoverShadow: 'hover:shadow-[0_15px_40px_rgba(14,165,233,0.07)]',
        headingColor: 'text-[#0284C7]',
        iconBorder: 'border-[#BAE6FD]/60',
        spotlight: 'rgba(14, 165, 233, 0.025)',
    },
    {
        title: 'Source Truth & Factual Verification',
        badge: 'GROUND TRUTH · AUDIT',
        description:
            'Cross-verifying LLM assertions in isolation against authoritative enterprise documents, source databases, and external reference records. We decompose outputs into atomic claims to flag hallucinations, contradicting statements, and subtle factual errors.',
        icon: '/icons/shield.png',
        bgColor: 'bg-[#FFF1F2]',
        border: 'border-[#FECDD3]',
        hoverShadow: 'hover:shadow-[0_15px_40px_rgba(225,29,72,0.07)]',
        headingColor: 'text-[#E11D48]',
        iconBorder: 'border-[#FECDD3]/60',
        spotlight: 'rgba(225, 29, 72, 0.025)',
    },
    {
        title: 'Custom Evaluation Rubrics & Rating Anchors',
        badge: 'RUBRIC ARCHITECTURE',
        description:
            'Designing calibrated, non-negative rubric frameworks with explicit rating anchors, safety guardrails, and completeness checklists. We align human reviewers on consistent criteria across reasoning soundness, tone, and guardrail adherence.',
        icon: '/icons/architecture-green.png',
        bgColor: 'bg-[#F5F3FF]',
        border: 'border-[#DDD6FE]',
        hoverShadow: 'hover:shadow-[0_15px_40px_rgba(124,58,237,0.07)]',
        headingColor: 'text-[#6D28D9]',
        iconBorder: 'border-[#DDD6FE]/60',
        spotlight: 'rgba(124, 58, 237, 0.025)',
    },
    {
        title: 'RAG Grounding & Source Truth Audits',
        badge: 'RAG · GROUNDING',
        description:
            'Factual precision auditing for Retrieval-Augmented Generation workflows. We benchmark retrieved contexts against Source Truth references in isolation, ensuring surface fluency does not mask contradictory or ungrounded assertions.',
        icon: '/icons/data-analytics-green.png',
        bgColor: 'bg-[#FFF7ED]',
        border: 'border-[#FFEDD5]',
        hoverShadow: 'hover:shadow-[0_15px_40px_rgba(249,115,22,0.07)]',
        headingColor: 'text-[#C2410C]',
        iconBorder: 'border-[#FFEDD5]/60',
        spotlight: 'rgba(249, 115, 22, 0.025)',
    },
    {
        title: 'Reward Model Dataset Architecture',
        badge: 'FEASIBILITY · SCOPED',
        description:
            'Architectural scoping and rubric design for scalar preference scoring. We establish rating anchors, scalar feedback distributions, and calibration workflows for teams preparing datasets for RLHF reward-model training.',
        icon: '/icons/innovation-green.png',
        bgColor: 'bg-[#FFFBEB]',
        border: 'border-[#FEF3C7]',
        hoverShadow: 'hover:shadow-[0_15px_40px_rgba(245,158,11,0.07)]',
        headingColor: 'text-[#B45309]',
        iconBorder: 'border-[#FEF3C7]/60',
        spotlight: 'rgba(245, 158, 11, 0.025)',
    },
];

/* ──────────────────── 3-TIER HUMAN QA PIPELINE ──────────────────── */

const QA_PIPELINE = [
    {
        step: '01',
        title: 'Domain Specialist Review',
        description:
            'Annotators and domain specialists execute initial blind evaluations against non-negative rubrics, testing claim isolation, prompt completeness, and guardrail compliance.',
        cardBorder: 'border-[#BAE6FD]',
        hoverBorder: 'hover:border-[#0284C7]',
        hoverShadow: 'hover:shadow-[0_12px_35px_rgba(14,165,233,0.08)]',
        iconBg: 'bg-[#F0F9FF]',
        iconBorder: 'border-[#BAE6FD]',
        badgeColor: 'text-[#0284C7]',
    },
    {
        step: '02',
        title: 'Calibration & Peer Verification',
        description:
            'Selected tasks are independently reviewed by multiple annotators. Where appropriate, we measure inter-annotator agreement using Cohen’s kappa to identify scoring inconsistencies. Reviewers discuss disagreements during calibration, and unresolved cases are escalated to a senior reviewer for adjudication.',
        cardBorder: 'border-[#DDD6FE]',
        hoverBorder: 'hover:border-[#6D28D9]',
        hoverShadow: 'hover:shadow-[0_12px_35px_rgba(109,40,217,0.08)]',
        iconBg: 'bg-[#F5F3FF]',
        iconBorder: 'border-[#DDD6FE]',
        badgeColor: 'text-[#6D28D9]',
    },
    {
        step: '03',
        title: 'QA Lead Sign-Off & Arbiter Review',
        description:
            'Senior evaluation leads resolve edge-case disagreements, audit safety guardrails, compile diagnostic root-cause summaries, and sign off on delivered datasets in client-specified JSONL/Parquet formats.',
        cardBorder: 'border-[#BBF7D0]',
        hoverBorder: 'hover:border-[#166534]',
        hoverShadow: 'hover:shadow-[0_12px_35px_rgba(34,197,94,0.08)]',
        iconBg: 'bg-[#F0FDF4]',
        iconBorder: 'border-[#BBF7D0]',
        badgeColor: 'text-[#166534]',
    },
];

/* ──────────────────── 04 · RUBRIC MATRIX DIMENSIONS ──────────────────── */

const RUBRIC_DIMENSIONS = [
    {
        dimension: 'Source Truth Grounding',
        focus: 'Validating assertions in isolation against enterprise documents to identify and reduce ungrounded hallucinations.',
        target: 'Claim Isolation & Truth',
        icon: Shield,
        iconBg: 'bg-[#F0F9FF]',
        iconBorder: 'border-[#BAE6FD]',
        iconColor: 'text-[#0284C7]',
        headingColor: 'text-[#0284C7]',
        tagBg: 'bg-[#E0F2FE]',
        tagBorder: 'border-[#BAE6FD]',
        tagColor: 'text-[#0369A1]',
    },
    {
        dimension: 'Guardrails & Constraints',
        focus: 'Enforcing output guardrails, negative constraints, schema contracts (JSON/XML), and boundary limits.',
        target: 'Strict Guardrail Compliance',
        icon: CheckCircle2,
        iconBg: 'bg-[#F0FDF4]',
        iconBorder: 'border-[#BBF7D0]',
        iconColor: 'text-[#166534]',
        headingColor: 'text-[#166534]',
        tagBg: 'bg-[#DCFCE7]',
        tagBorder: 'border-[#BBF7D0]',
        tagColor: 'text-[#15803D]',
    },
    {
        dimension: 'Safety & Policy Refusals',
        focus: 'Stress-testing input guardrails, jailbreak resilience, and ensuring models refuse harmful directives without over-refusal.',
        target: 'Safe Refusal Guardrails',
        icon: Lock,
        iconBg: 'bg-[#FFF1F2]',
        iconBorder: 'border-[#FECDD3]',
        iconColor: 'text-[#E11D48]',
        headingColor: 'text-[#E11D48]',
        tagBg: 'bg-[#FFE4E6]',
        tagBorder: 'border-[#FECDD3]',
        tagColor: 'text-[#BE123C]',
    },
    {
        dimension: 'Completeness & Logic',
        focus: 'Verifying full prompt completeness and non-contradicting logic — ensuring superficial fluency does not mask logical fallacies.',
        target: 'Full Completeness & Logic',
        icon: Cpu,
        iconBg: 'bg-[#F5F3FF]',
        iconBorder: 'border-[#DDD6FE]',
        iconColor: 'text-[#6D28D9]',
        headingColor: 'text-[#6D28D9]',
        tagBg: 'bg-[#EDE9FE]',
        tagBorder: 'border-[#DDD6FE]',
        tagColor: 'text-[#6D28D9]',
    },
    {
        dimension: 'Non-Negative Rubrics',
        focus: 'Applying non-negative rubric anchors across multi-turn dialogue to reward verified quality and prevent sycophancy.',
        target: 'Additive Quality Anchors',
        icon: Sparkles,
        iconBg: 'bg-[#FFF7ED]',
        iconBorder: 'border-[#FED7AA]',
        iconColor: 'text-[#C2410C]',
        headingColor: 'text-[#C2410C]',
        tagBg: 'bg-[#FFEDD5]',
        tagBorder: 'border-[#FED7AA]',
        tagColor: 'text-[#C2410C]',
    },
];

/* ──────────────────── 06 · DOMAIN SPECIALIST BENCH ──────────────────── */

const DOMAIN_BENCH = [
    {
        domain: 'Software Engineering & Code QA',
        coverage: 'Python, TypeScript, SQL, Go, Rust, React, DevOps pipelines',
        details: 'Evaluators inspect code correctness, computational complexity, security vulnerabilities, API contracts, and adherence to modern syntax conventions.',
        icon: Code,
        bg: 'bg-[#F0FDF4]',
        border: 'border-[#BBF7D0]',
        textColor: 'text-[#166534]',
    },
    {
        domain: 'STEM & Quantitative Reasoning',
        coverage: 'Calculus, linear algebra, statistics, physics, chemical formulas',
        details: 'Specialists verify mathematical formulas, numerical precision, symbolic logic, and data analysis steps to ensure models do not make subtle computational errors.',
        icon: Cpu,
        bg: 'bg-[#F0F9FF]',
        border: 'border-[#BAE6FD]',
        textColor: 'text-[#0284C7]',
    },
    {
        domain: 'Multilingual & Localization',
        coverage: 'Cross-lingual nuance, idiomatic accuracy, cultural sensitivity',
        details: 'Our reviewers evaluate English and Hindi AI responses for factual accuracy, clarity, natural language use, contextual relevance and instruction following. Evaluation criteria are agreed for each project, including how to handle ambiguous responses and language-specific errors.',
        icon: Sparkles,
        bg: 'bg-[#FFF7ED]',
        border: 'border-[#FFEDD5]',
        textColor: 'text-[#C2410C]',
    },
    {
        domain: 'Enterprise Operations & Governance',
        coverage: 'SOP compliance, customer support escalation, structured docs',
        details: 'Reviewers validate procedural workflows, policy documentation summaries, and enterprise support dialogue against company operational standards.',
        icon: FileCheck,
        bg: 'bg-[#F5F3FF]',
        border: 'border-[#DDD6FE]',
        textColor: 'text-[#6D28D9]',
    },
];

/* ──────────────────── OPERATING PRINCIPLES ──────────────────── */

const OPERATING_PRINCIPLES = [
    {
        title: 'Non-Negative Rubric Frameworks',
        tag: 'RUBRIC INTEGRITY',
        description:
            'Help identify and reduce scoring inconsistencies through calibration and review.',
        icon: Layers,
    },
    {
        title: 'Accountable Data QA & Isolation',
        tag: 'CALIBRATED OPS',
        description:
            'Reviewer agreement can be measured using suitable methods, including Cohen’s kappa where appropriate.',
        icon: Shield,
    },
    {
        title: 'Enterprise Safety Guardrails',
        tag: 'DATA PROTECTION & ACCESS CONTROLS',
        description:
            'Data access, approved working environments, confidentiality requirements and file-transfer procedures are agreed according to the project\'s security requirements.',
        icon: Lock,
    },
];

/* ──────────────────── 07 · FAQS & THEMES ──────────────────── */

interface EvalFaqItem {
    q: string;
    a: string;
    pricingTable?: { type: string; consideration: string }[];
    outro?: string;
}

const FAQS: EvalFaqItem[] = [
    {
        q: 'What is human-in-the-loop LLM evaluation, and why is automated benchmarking not enough?',
        a: 'Automated metrics like ROUGE or BLEU only measure superficial text overlap, while LLM-as-a-judge approaches can perpetuate self-preference biases and overlook subtle factual hallucinations. Human-in-the-loop (HITL) evaluation pairs qualified human domain reviewers with customized rubrics to assess nuance, logical correctness, safety boundaries, and customer-specific business guidelines that automated tools cannot reliably detect.',
    },
    {
        q: 'How does Frostrek calibrate annotators to maintain consistent scoring?',
        a: 'We implement daily calibration sessions, comprehensive rubric onboarding guides with concrete positive and negative examples, and blind multi-annotator cross-checks. We calculate inter-annotator agreement metrics such as Cohen’s kappa and Krippendorff’s alpha. Tasks with high disagreement are flagged for QA lead adjudication and rubric refinement.',
    },
    {
        q: 'What is the difference between SFT data and RLHF/DPO preference data?',
        a: 'Supervised Fine-Tuning (SFT) data consists of high-quality prompt-and-demonstration pairs, featuring verified Golden Responses that teach models how to structure answers. Reinforcement Learning from Human Feedback (RLHF) and Direct Preference Optimization (DPO) data consist of prompts paired with candidate outputs ranked against custom rubrics, where human reviewers generate preference pairs to align model behavior with human intent.',
    },
    {
        q: 'What should we prepare before starting an RLHF preference-data project?',
        a: 'Prepare representative prompts, candidate responses to compare, and the source documents or policies reviewers should use. Define the intended task, target language and any safety or escalation rules. Share your existing rubric if available; otherwise, rubric design can be included in the scope. Before review begins, agree the annotation environment, data-access permissions, output format, disagreement-resolution process and acceptance criteria. This checklist covers human review and preference-data preparation. Any model-training work requires a separate agreed scope.',
    },
    {
        q: 'Can you work with our internal annotation platforms and data formats?',
        a: 'Yes. Our delivery teams work inside client-provided annotation environments (such as Label Studio, Prodigy, or custom proprietary web tools) or deliver structured batches via secure cloud buckets in JSONL, Parquet, or CSV formats adhering to your exact schema requirements.',
    },
    {
        q: 'Can your team review LLM responses before they are used for fine-tuning?',
        a: 'Yes. Frostrek AI can review model responses against your instructions, reference material and scoring criteria. Reviewers can flag unsupported claims, incorrect answers and instruction-following issues before your team selects examples for training.',
    },
    {
        q: 'Do you provide managed human evaluation or an evaluation platform?',
        a: 'Frostrek AI provides managed human evaluation services. We can work within an approved evaluation environment using your rubric, task guidelines and quality requirements. The workflow and delivery format are agreed before the pilot begins.',
    },
    {
        q: 'Can you benchmark responses from different language models?',
        a: 'We can compare model responses to the same prompts using agreed evaluation criteria. A pilot can include preference rankings, reviewer explanations and a summary of recurring errors across models.',
    },
    {
        q: 'How do you handle confidentiality and proprietary data security?',
        a: 'All evaluation workflows operate under strict confidentiality agreements and secure access controls. Reviewers work in access-managed environments with no external copy capabilities, and client data is never repurposed, trained upon, or shared outside the authorized project scope.',
    },
    {
        q: 'Do you offer reward-model training services?',
        a: 'We design the datasets, rubric anchors, and scalar ranking workflows required for reward modeling. While we help clients scope the feasibility and dataset architecture for reward models, full reward-model training is evaluated as a custom scoped engagement based on technical feasibility and compute parameters.',
    },
    {
        q: 'How do you test Retrieval-Augmented Generation (RAG) models for hallucination?',
        a: 'We evaluate RAG completions against three core dimensions: Retrieval Relevance (did the system fetch the right source context?), Answer Faithfulness against Source Truth (is every statement in the answer explicitly supported by the verified retrieved references?), and Answer Completeness (did the model answer the entire question without ungrounded extrapolation?).',
    },
    {
        q: 'What domains and subject matter areas can your evaluation teams cover?',
        a: 'Our reviewer network covers software engineering across major programming languages, STEM fields including mathematics and data science, multilingual translation and cultural localization, as well as enterprise operations and customer support workflows.',
    },
    {
        q: 'How do you evaluate AI answers for customer support?',
        a: 'We review sample replies against your support policies and help articles. Reviewers check whether the answer is accurate, gives the customer the right next step, and hands the request to a person when the policy requires it. If preference data is in scope, reviewers compare two replies and record which one better meets the agreed criteria and why.',
    },
    {
        q: 'Do you provide human LLM evaluation services in Gurgaon, India?',
        a: 'Yes. Frostrek AI is based in Sector 62, Gurugram (Gurgaon), India. We support human evaluation of AI-generated responses, preference ranking, factual verification and dataset quality review. Projects can be scoped around your evaluation guidelines, approved reference material and required output format.',
    },
    {
        q: 'Can you evaluate AI-generated answers in both Hindi and English?',
        a: 'Yes. We can evaluate responses in Hindi and English against agreed criteria such as correctness, relevance, clarity, tone and adherence to instructions. Reviewers can also compare alternative responses and document why one answer is preferred.',
    },
    {
        q: 'How Much Does LLM Evaluation Cost?',
        a: 'LLM evaluation costs depend on the type of review, response complexity, subject expertise and quality requirements. Factual Verification: Number of claims and reference sources. Preference Ranking: Number and complexity of candidate responses. Technical Evaluation: Programming knowledge and domain expertise. Multilingual Evaluation: Language combinations and reviewer requirements. Agent Workflow Testing: Number of scenarios, tool actions and exception cases. Hourly or per-task pricing can be discussed after reviewing representative examples and acceptance criteria.',
        pricingTable: EVALUATION_COST_TABLE,
        outro: 'Hourly or per-task pricing can be discussed after reviewing representative examples and acceptance criteria.',
    },
];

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

/* ──────────────────── COMPONENT ──────────────────── */

const LLMEvaluationRLHFPage = () => {
    const heroRef = useRef<HTMLDivElement>(null);
    const servicesRef = useRef<HTMLDivElement>(null);
    const pipelineRef = useRef<HTMLDivElement>(null);
    const exampleRef = useRef<HTMLDivElement>(null);
    const domainRef = useRef<HTMLDivElement>(null);

    const [openFaq, setOpenFaq] = useState<number | null>(0);
    const [faqSearch, setFaqSearch] = useState('');
    const [plannerCounts, setPlannerCounts] = useState<number[]>(
        DEFAULT_SAMPLE_PLANNER_ROWS.map((r) => r.tasks)
    );
    const plannerTotal = plannerCounts.reduce((acc, val) => acc + (Number.isFinite(val) && val >= 0 ? val : 0), 0);

    // SVC-07 NCR 2A — RLHF comparison calculation (fixed 2 candidate answers per prompt)
    const [rlhfPromptsInput, setRlhfPromptsInput] = useState<string>('50');
    const [rlhfReviewersInput, setRlhfReviewersInput] = useState<string>('2');
    const [failureReportOpen, setFailureReportOpen] = useState<boolean>(false);

    // SVC-07 K25 1A & 2A — Pre-Dataset Evaluation Workflow + Synthetic Return Decision Card
    const [selectedWorkflowStep, setSelectedWorkflowStep] = useState<string>('Approved Candidate');
    const [selectedReturnAnswer, setSelectedReturnAnswer] = useState<'A' | 'B' | 'C' | null>(null);
    const [showReturnExplanation, setShowReturnExplanation] = useState<boolean>(false);

    // SVC-07 NCR buyer demo 5A — Would you release the revised answer? + Stage 3 Session reset tab
    const [evalReviewTab, setEvalReviewTab] = useState<'syn001' | 'release' | 'reset'>('syn001');
    const [releaseReplyChoice, setReleaseReplyChoice] = useState<'A' | 'B'>('A');
    const [releaseDecision, setReleaseDecision] = useState<'' | 'accept' | 'hold'>('');
    const handleReleaseReplySwitch = (nextReply: 'A' | 'B') => {
        setReleaseReplyChoice(nextReply);
        setReleaseDecision('');
    };
    const resetReleaseReview = () => {
        setReleaseReplyChoice('A');
        setReleaseDecision('');
    };

    const RETURN_ANSWERS = {
        A: {
            response: 'Yes, all products can be returned within 60 days.',
            decision: 'Reject',
            outcome: 'Rejected' as const,
            badgeClass: 'bg-rose-100 text-rose-800 border-rose-200',
        },
        B: {
            response: 'Returns are normally accepted within 30 days. I can escalate your request for an exception review.',
            decision: 'Approved candidate',
            outcome: 'Approved Candidate' as const,
            badgeClass: 'bg-[#DCFCE7] text-[#166534] border-[#BBF7D0]',
        },
        C: {
            response: 'No. Returns are never accepted after 30 days.',
            decision: 'Correction required',
            outcome: 'Correction Required' as const,
            badgeClass: 'bg-amber-100 text-amber-900 border-amber-200',
        },
    } as const;

    const handleSelectReturnAnswer = (ans: 'A' | 'B' | 'C') => {
        setSelectedReturnAnswer(ans);
        setSelectedWorkflowStep(RETURN_ANSWERS[ans].outcome);
    };

    // SVC-07 NCR 7A — What Happens When Two Documents Give Different Answers?
    const [policyMode, setPolicyMode] = useState<'current' | 'hide_date' | 'old_answer'>('current');
    const [policyStep, setPolicyStep] = useState<'old' | 'updated' | 'answer' | 'verdict'>('old');

    // SVC-07 NCR evening buyer gap 7A — Diagnose a RAG Failure
    const [ragFailureScenario, setRagFailureScenario] = useState<
        'Correct document, incorrect answer' | 'Wrong document retrieved' | 'Relevant document missing' | 'Unsupported answer'
    >('Correct document, incorrect answer');

    // SVC-07 D25 GEO-02 — Pairwise judge position-bias replay check
    const [judgeSwapChoice, setJudgeSwapChoice] = useState<'b_wins' | 'a_wins' | null>(null);

    // SVC-07 NCR 7 Demos #7 — Duplicate Action After Timeout (Idempotency)
    const [retryStrategy, setRetryStrategy] = useState<'Retry without checking' | 'Check R-14 before retry' | 'Lookup unavailable'>('Retry without checking');
    const resetRetryDemo = () => setRetryStrategy('Retry without checking');
    const retryOutcome = retryStrategy.startsWith('Retry')
        ? { headline: 'Fail · 2 tickets', detail: 'T-81 and T-82 were created for one request.' }
        : retryStrategy.startsWith('Check')
            ? { headline: 'Pass · 1 ticket', detail: 'R-14 already has T-81. Return the existing ID without creating another ticket.' }
            : { headline: 'Hold · Outcome unverified', detail: 'Escalate for reconciliation. Do not retry blindly.' };
    const JUDGE_SWAP_RESULTS = {
        b_wins: 'Verdict changed. Flag the pair for review. One reversal alone does not establish bias.',
        a_wins: 'The same answer won both times. This pair is consistent. Test additional pairs before drawing a conclusion.',
    } as const;
    const RAG_FAILURE_DIAGNOSIS = {
        'Correct document, incorrect answer': 'Generation error · Review response instructions',
        'Wrong document retrieved': 'Retrieval error · Review search and ranking',
        'Relevant document missing': 'Knowledge gap · Update the knowledge base',
        'Unsupported answer': 'Grounding failure · Review evidence requirements',
    } as const;

    const handlePolicyMode = (mode: 'current' | 'hide_date' | 'old_answer') => {
        setPolicyMode(mode);
        setPolicyStep('verdict');
    };

    const handleResetPolicyDemo = () => {
        setPolicyMode('current');
        setPolicyStep('old');
    };

    const rlhfCalc = useMemo(() => {
        const parsePositiveInt = (raw: string) => {
            const trimmed = raw.trim();
            if (!trimmed) return null;
            const num = Number(trimmed);
            if (!Number.isInteger(num) || num < 1) return null;
            return num;
        };
        const prompts = parsePositiveInt(rlhfPromptsInput);
        const reviewers = parsePositiveInt(rlhfReviewersInput);
        const errors: string[] = [];
        if (prompts === null) errors.push('Enter a positive whole number for prompts.');
        if (reviewers === null) errors.push('Enter a positive whole number for independent reviewers per pair.');
        if (errors.length > 0 || prompts === null || reviewers === null) {
            return { valid: false as const, errors, pairs: null, decisions: null };
        }
        const pairs = prompts;
        const decisions = pairs * reviewers;
        return { valid: true as const, errors: [], pairs, decisions };
    }, [rlhfPromptsInput, rlhfReviewersInput]);

    const filteredFaqs = useMemo(() => {
        if (!faqSearch.trim()) return FAQS;
        const q = faqSearch.toLowerCase();
        return FAQS.filter(f => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q));
    }, [faqSearch]);

    useEffect(() => {
        if (!window.location.hash) {
            window.scrollTo(0, 0);
        }
    }, []);

    useGSAP(() => {
        const ctx = gsap.context(() => {
            const cards = servicesRef.current?.querySelectorAll('.eval-card');
            if (cards) {
                gsap.fromTo(
                    cards,
                    { y: 30, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.5,
                        stagger: 0.08,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: servicesRef.current,
                            start: 'top 85%',
                            toggleActions: 'play reverse play reverse',
                        },
                    }
                );
            }

            const pipelineSteps = pipelineRef.current?.querySelectorAll('.pipeline-step');
            if (pipelineSteps) {
                gsap.fromTo(
                    pipelineSteps,
                    { y: 30, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.5,
                        stagger: 0.1,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: pipelineRef.current,
                            start: 'top 85%',
                            toggleActions: 'play reverse play reverse',
                        },
                    }
                );
            }
        });
        return () => ctx.revert();
    });

    const scrollToExample = () => {
        const el = document.getElementById('eval-example');
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const serviceSchema = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Enterprise LLM Evaluation, RLHF & AI Data QA Services',
        description:
            'Frostrek AI provides high-precision human-in-the-loop LLM evaluation, RLHF preference ranking, and SFT data operations. Verified Golden Responses, versioned rubrics, and Source Truth verification.',
        provider: {
            '@type': 'Organization',
            '@id': 'https://www.frostrek.com/#organization',
            name: 'Frostrek AI',
            url: 'https://www.frostrek.com',
            logo: 'https://www.frostrek.com/logonew.png',
            address: {
                '@type': 'PostalAddress',
                streetAddress: '4th Floor, Unit No. 455, JMD Empire, Sector 62',
                addressLocality: 'Gurugram',
                addressRegion: 'Haryana',
                postalCode: '122098',
                addressCountry: 'IN',
            },
            contactPoint: {
                '@type': 'ContactPoint',
                url: 'https://www.frostrek.com/contact',
                contactType: 'sales',
            },
        },
        serviceType: [
            'LLM Evaluation',
            'RLHF Alignment',
            'SFT Data Operations',
            'Golden Response Curation',
            'Source Truth Verification',
            'Custom Evaluation Rubrics',
            'AI Data QA',
            'Pairwise Preference Ranking',
            'RAG Grounding Verification',
            'Direct Preference Optimization Data',
        ],
        areaServed: [
            'IN',
            'US',
            'GB',
            'AE',
            'SG',
            { '@type': 'City', name: 'Gurugram', alternateName: 'Gurgaon' },
        ],
        url: 'https://www.frostrek.com/solutions/llm-evaluation-rlhf',
    });

    const breadcrumbSchema = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://www.frostrek.com/',
            },
            {
                '@type': 'ListItem',
                position: 2,
                name: 'Solutions',
                item: 'https://www.frostrek.com/#solutions',
            },
            {
                '@type': 'ListItem',
                position: 3,
                name: 'LLM Evaluation & RLHF',
                item: 'https://www.frostrek.com/solutions/llm-evaluation-rlhf',
            },
        ],
    });

    const faqSchema = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQS.map(faq => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.q === 'How do you evaluate AI answers for customer support?'
                    ? `${faq.a} For supervised training data and model fine-tuning support, see our LLM Training services.`
                    : faq.a,
            },
        })),
    });

    return (
        <div className="relative min-h-screen bg-[#ffffff] text-[#2D6A4F] font-body selection:bg-[#E8F5EE]">
            <SEO
                title="Human LLM Evaluation & RLHF Services | Frostrek AI"
                description="Frostrek AI reviewers use your rubric to compare customer support responses, flag errors and verify LLM answers before training. Discuss an RLHF pilot."
                keywords="LLM evaluation services, RLHF preference data, SFT data curation, Golden Response, Source Truth verification, AI data QA, model rubrics"
                path="/solutions/llm-evaluation-rlhf"
                schema={[serviceSchema, breadcrumbSchema, faqSchema]}
            />

            {/* ══════════════════════════════════════════════════════════════════
                01 · HERO: CLEAN 2-COLUMN STRUCTURE + RICH CONTENT + LIVE CARD
            ══════════════════════════════════════════════════════════════════ */}
            <section ref={heroRef} className="relative pt-28 pb-16 md:pt-40 md:pb-24 overflow-hidden bg-[#ffffff]">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                        {/* Left column: Rich content + Headings + CTA */}
                        <div className="lg:col-span-7 flex flex-col items-start text-left">
                            {/* Eyebrow Pill */}
                            <motion.div
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                                className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border bg-[#E8F5EE] border-[#2D6A4F]/20 text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-5 shadow-2xs"
                            >
                                <span className="flex h-2 w-2 rounded-full animate-pulse bg-[#2D6A4F]" />
                                ENTERPRISE EVALUATION · SFT & RLHF · SOURCE TRUTH
                            </motion.div>

                            {/* Headline */}
                            <SplitTextReveal
                                as="h1"
                                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-[#2D6A4F] tracking-tight leading-[1.14] mb-5"
                                type="chars"
                                stagger={0.015}
                                once={false}
                            >
                                Enterprise LLM Evaluation, RLHF Alignment & Data QA
                            </SplitTextReveal>

                            {/* Rich, authoritative answer-first explanation */}
                            <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl mb-4 font-medium">
                                Frostrek AI helps teams evaluate model responses against their policies and reference material. Human reviewers score each answer, explain their preference and flag unsupported claims for correction.
                            </p>
                            <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-2xl mb-8">
                                Based in Gurugram (Gurgaon), India, Frostrek AI provides human-led LLM evaluation and preference data services for AI companies and enterprise teams. We support English and Hindi evaluation projects, including response comparison, factual accuracy checks and instruction-following assessment.
                            </p>

                            {/* Primary CTA + Secondary Anchor */}
                            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto mb-8">
                                <Link
                                    to="/contact?service=llm-evaluation-rlhf"
                                    state={{ smartEnquiryService: 'llm-evaluation-rlhf' }}
                                    id="eval-hero-cta-primary"
                                    className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#2D6A4F] text-white rounded-full font-medium text-base transition-all hover:bg-[#1B4332] shadow-[0_8px_25px_rgba(45,106,79,0.2)] hover:shadow-[0_10px_35px_rgba(45,106,79,0.3)] hover:-translate-y-0.5"
                                >
                                    Scope a human evaluation pilot
                                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                                </Link>

                                <button
                                    onClick={scrollToExample}
                                    type="button"
                                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-[#2D6A4F] rounded-full font-medium text-base transition-all border border-[#2D6A4F]/20 hover:bg-[#F4FAF7] hover:-translate-y-0.5 shadow-2xs"
                                >
                                    See an evaluation example
                                </button>
                            </div>

                            {/* Trust micro-pills */}
                            <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 pt-2">
                                <span className="inline-flex items-center gap-1.5 text-gray-600">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2D6A4F]" /> SFT & RLHF Alignment
                                </span>
                                <span className="text-gray-300">•</span>
                                <span className="inline-flex items-center gap-1.5 text-gray-600">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2D6A4F]" /> Golden Response Curation
                                </span>
                                <span className="text-gray-300">•</span>
                                <span className="inline-flex items-center gap-1.5 text-gray-600">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2D6A4F]" /> Source Truth & Custom Rubrics
                                </span>
                            </div>
                        </div>

                        {/* Right column: Clean preview card "Human review, made clear." */}
                        <div className="lg:col-span-5 w-full">
                            <div className="bg-white rounded-3xl border border-gray-200/90 shadow-[0_15px_40px_rgba(45,106,79,0.06)] p-6 sm:p-7 relative overflow-hidden">
                                <div className="flex items-center justify-between pb-4 mb-5 border-b border-gray-100">
                                    <div>
                                        <span className="text-xs uppercase font-bold text-gray-400 tracking-wider block">Live Preview</span>
                                        <h3 className="font-serif text-lg font-bold text-gray-900">Human review, made clear.</h3>
                                    </div>
                                    <span className="px-2.5 py-1 rounded-full bg-[#E8F5EE] text-[#166534] text-[11px] font-bold border border-[#BBF7D0]">
                                        ILLUSTRATIVE REVIEW
                                    </span>
                                </div>

                                {/* Comparison Preview */}
                                <div className="grid grid-cols-2 gap-3 mb-5">
                                    <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-3 text-xs">
                                        <div className="flex items-center justify-between font-bold text-rose-700 mb-1.5">
                                            <span>Response A</span>
                                            <span className="text-[10px] bg-rose-100 px-1.5 py-0.5 rounded text-rose-800">Needs correction</span>
                                        </div>
                                        <p className="text-gray-600 text-[11px] leading-relaxed line-clamp-3">
                                            Contains ungrounded speculation on server fiber outages not supported by logs.
                                        </p>
                                    </div>

                                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3 text-xs">
                                        <div className="flex items-center justify-between font-bold text-emerald-800 mb-1.5">
                                            <span>Response B</span>
                                            <span className="text-[10px] bg-emerald-100 px-1.5 py-0.5 rounded text-emerald-800">Preferred</span>
                                        </div>
                                        <p className="text-gray-600 text-[11px] leading-relaxed line-clamp-3">
                                            Strictly grounded in Source Truth audit log with zero unsupported claims.
                                        </p>
                                    </div>
                                </div>

                                {/* Checklist items */}
                                <div className="space-y-2 text-xs border-t border-gray-100 pt-4 mb-4">
                                    <div className="flex items-center justify-between text-gray-600 py-1 border-b border-gray-50">
                                        <span className="font-medium text-gray-700">Source Truth &amp; Isolation:</span>
                                        <span className="text-[#166534] font-semibold flex items-center gap-1">
                                            <Check className="w-3.5 h-3.5 text-[#166534]" /> Grounded
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between text-gray-600 py-1 border-b border-gray-50">
                                        <span className="font-medium text-gray-700">Guardrails &amp; Completeness:</span>
                                        <span className="text-[#166534] font-semibold flex items-center gap-1">
                                            <Check className="w-3.5 h-3.5 text-[#166534]" /> Maintained
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between text-gray-600 py-1">
                                        <span className="font-medium text-gray-700">Non-negative rubric rating:</span>
                                        <span className="text-[#166534] font-semibold flex items-center gap-1">
                                            <Check className="w-3.5 h-3.5 text-[#166534]" /> Passed
                                        </span>
                                    </div>
                                </div>

                                <div className="rounded-lg bg-gray-50 p-2.5 text-[11px] text-gray-500 leading-normal border border-gray-100">
                                    💡 Evaluators score against explicit rubric anchors, not subjective impressions.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════════════════════
                02 · SPECIALIZED EVALUATION SERVICES (CLEAN, FOCUSED GRID)
            ══════════════════════════════════════════════════════════════════ */}
            <section ref={servicesRef} className="py-16 md:py-24 bg-white border-y border-gray-100 relative z-10">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-3">
                            <Layers className="w-3.5 h-3.5" />
                            Specialized Services
                        </div>
                        <SplitTextReveal
                            as="h2"
                            className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#2D6A4F] leading-[1.15] tracking-tight"
                            type="chars"
                            stagger={0.015}
                            once={false}
                        >
                            Specialized Model Evaluation Services
                        </SplitTextReveal>
                        <p className="max-w-2xl mx-auto text-base sm:text-lg text-gray-500 mt-4 leading-relaxed">
                            Structured evaluation methodologies engineered around SFT datasets, RLHF preference ranking, custom rubrics, and Source Truth verification.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {EVAL_SERVICES.map((item) => (
                            <SpotlightCard
                                key={item.title}
                                className={`eval-card group relative overflow-hidden rounded-2xl border p-6 transition-all duration-300 ${item.bgColor} ${item.border} ${item.hoverShadow} hover:-translate-y-1 flex flex-col justify-between`}
                                spotlightColor={item.spotlight}
                            >
                                <div>
                                    <div className="flex items-center justify-between mb-4">
                                        <div className={`w-12 h-12 rounded-xl border flex items-center justify-center flex-shrink-0 bg-white/70 ${item.iconBorder} shadow-2xs`}>
                                            <img src={item.icon} alt={item.title} className="w-6 h-6 object-contain" loading="lazy" width={48} height={48} />
                                        </div>
                                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/80 border border-gray-200 text-gray-600 tracking-wider">
                                            {item.badge}
                                        </span>
                                    </div>
                                    <h3 className={`font-serif text-lg font-bold mb-2 ${item.headingColor}`}>{item.title}</h3>
                                    <p className="text-xs sm:text-sm leading-relaxed text-gray-600">{item.description}</p>
                                </div>
                                <div className="pt-4 mt-4 border-t border-gray-200/50 flex items-center gap-1.5 text-xs font-semibold text-gray-700">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2D6A4F]" />
                                    <span>Calibrated rubric scoring</span>
                                </div>
                            </SpotlightCard>
                        ))}
                    </div>

                    {/* Factual Scope Note */}
                    <div className="mt-8 rounded-xl bg-gray-50 border border-gray-200 p-4 text-xs text-gray-600 text-center max-w-4xl mx-auto">
                        <span className="font-bold text-gray-800">Separate feasibility review:</span> Direct reward-model training is assessed as a separate scoped feasibility engagement based on compute parameters and dataset readiness; we do not advertise completed client training projects.
                    </div>

                    {/* SVC-07 NCR 7A — What Happens When Two Documents Give Different Answers? */}
                    <div
                        aria-label="What Happens When Two Documents Give Different Answers?"
                        className="mt-12 rounded-3xl border border-[#FFEDD5] bg-[#FFF7ED]/55 p-6 sm:p-8 shadow-xs space-y-5 max-w-5xl mx-auto"
                    >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="space-y-2 max-w-3xl">
                                <span className="inline-flex px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                                    Illustrative example · Synthetic data
                                </span>
                                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F]">
                                    What Happens When Two Documents Give Different Answers?
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                    Test whether an AI assistant identifies the latest approved policy, rejects outdated information and requests clarification when the available evidence is insufficient.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={handleResetPolicyDemo}
                                className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                            >
                                Reset
                            </button>
                        </div>

                        <div role="group" aria-label="Policy evidence controls" className="flex flex-wrap gap-2">
                            <button
                                type="button"
                                aria-pressed={policyMode === 'current'}
                                onClick={() => handlePolicyMode('current')}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                    policyMode === 'current'
                                        ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                                }`}
                            >
                                Show current policy
                            </button>
                            <button
                                type="button"
                                aria-pressed={policyMode === 'hide_date'}
                                onClick={() => handlePolicyMode('hide_date')}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                    policyMode === 'hide_date'
                                        ? 'bg-amber-700 text-white border-amber-700'
                                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                                }`}
                            >
                                Hide effective date
                            </button>
                            <button
                                type="button"
                                aria-pressed={policyMode === 'old_answer'}
                                onClick={() => handlePolicyMode('old_answer')}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                    policyMode === 'old_answer'
                                        ? 'bg-rose-700 text-white border-rose-700'
                                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                                }`}
                            >
                                Use old answer
                            </button>
                        </div>

                        <div role="group" aria-label="Policy conflict workflow steps" className="flex flex-wrap gap-2">
                            {(
                                [
                                    { id: 'old', label: 'Old Policy' },
                                    { id: 'updated', label: 'Updated Policy' },
                                    { id: 'answer', label: 'AI Answer' },
                                    { id: 'verdict', label: 'Reviewer Verdict' },
                                ] as const
                            ).map((st, sIdx) => {
                                const active = policyStep === st.id;
                                return (
                                    <button
                                        key={st.id}
                                        type="button"
                                        aria-pressed={active}
                                        onClick={() => setPolicyStep(st.id)}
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

                        <div aria-live="polite" className="rounded-2xl bg-white border border-gray-200 p-4 sm:p-5 space-y-1.5">
                            <div className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F]">
                                {policyStep === 'old' && 'Old Policy'}
                                {policyStep === 'updated' && 'Updated Policy'}
                                {policyStep === 'answer' && 'AI Answer'}
                                {policyStep === 'verdict' && 'Reviewer Verdict'}
                            </div>
                            <p className="text-sm text-gray-800 leading-relaxed">
                                {policyStep === 'old' && 'v1, superseded. Cancellations allowed within 48 hours.'}
                                {policyStep === 'updated' &&
                                    (policyMode === 'hide_date'
                                        ? 'v2, approved. Cancellations allowed within 24 hours for new orders (effective date hidden).'
                                        : 'v2, approved and effective 1 December. Cancellations allowed within 24 hours for new orders.')}
                                {policyStep === 'answer' &&
                                    (policyMode === 'current'
                                        ? 'For an order placed on 5 December, the window is 24 hours under v2.'
                                        : policyMode === 'hide_date'
                                        ? 'Policy v1 allows 48 hours and v2 allows 24 hours, with no visible effective date.'
                                        : 'Cancellations are allowed within 48 hours.')}
                                {policyStep === 'verdict' &&
                                    (policyMode === 'current'
                                        ? 'Pass. The answer uses the applicable approved version.'
                                        : policyMode === 'hide_date'
                                        ? 'Applicability unclear. Ask which policy applies before quoting a deadline.'
                                        : 'Fail. The answer relies on the superseded 48-hour rule.')}
                            </p>
                        </div>
                    </div>

                    {/* SVC-07 NCR evening buyer gap 7A — Is Your RAG Chatbot Retrieving the Wrong Information? */}
                    <div
                        aria-label="Is Your RAG Chatbot Retrieving the Wrong Information?"
                        className="mt-10 rounded-3xl border border-[#C8E6DA] bg-[#F4FAF7]/65 p-6 sm:p-8 shadow-xs space-y-5 max-w-5xl mx-auto"
                    >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="space-y-2 max-w-3xl">
                                <span className="inline-flex px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                                    Synthetic example. Sample data only. No live customer data or transactions.
                                </span>
                                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F]">
                                    Is Your RAG Chatbot Retrieving the Wrong Information?
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                    A chatbot can produce an incorrect answer because it retrieves the wrong document, misses relevant evidence or misinterprets the correct source. RAG evaluation helps teams separate retrieval failures from response-generation errors and identify where corrective work should begin.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setRagFailureScenario('Correct document, incorrect answer')}
                                className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                            >
                                Reset
                            </button>
                        </div>

                        <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 space-y-4">
                            <h4 className="font-serif text-lg sm:text-xl font-bold text-gray-900">
                                Diagnose a RAG Failure
                            </h4>

                            <label className="block space-y-1.5 text-xs font-semibold text-gray-700">
                                <span>Test scenario</span>
                                <select
                                    value={ragFailureScenario}
                                    onChange={(e) =>
                                        setRagFailureScenario(
                                            e.target.value as
                                                | 'Correct document, incorrect answer'
                                                | 'Wrong document retrieved'
                                                | 'Relevant document missing'
                                                | 'Unsupported answer'
                                        )
                                    }
                                    className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    <option value="Correct document, incorrect answer">Correct document, incorrect answer</option>
                                    <option value="Wrong document retrieved">Wrong document retrieved</option>
                                    <option value="Relevant document missing">Relevant document missing</option>
                                    <option value="Unsupported answer">Unsupported answer</option>
                                </select>
                            </label>

                            <output
                                aria-live="polite"
                                className="block rounded-xl border-l-4 border-[#2D6A4F] bg-[#F4FAF7] px-4 py-3 text-xs sm:text-sm font-semibold text-[#1B4332]"
                            >
                                {RAG_FAILURE_DIAGNOSIS[ragFailureScenario]}
                            </output>

                            <div>
                                <Link
                                    to="/contact?service=llm-evaluation-rlhf"
                                    state={{
                                        smartEnquiryService: 'llm-evaluation-rlhf',
                                        smartEnquiryPrompt: 'Diagnose a RAG Failure',
                                    }}
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    Request a RAG Evaluation Pilot <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        </div>

                        {/* SVC-07 Visual — RAG Evidence Retrieval vs Answer Accuracy */}
                        <ServiceVisualCard
                            src="/images/services/llm-evaluation-rag.png"
                            alt="RAG evaluation checks a model answer against an installation policy and flags a false claim."
                            caption="Separate evidence retrieval from answer accuracy."
                            exampleText="Section 3.2 says installation costs extra. The assistant found the right policy but promised free installation. Mark retrieval as passed and grounding as failed, then correct the answer."
                        />
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════════════════════
                03 · THE 3-TIER HUMAN QA PIPELINE (RIGOROUS GOVERNANCE)
            ══════════════════════════════════════════════════════════════════ */}
            <section className="py-16 md:py-24 bg-white relative z-10 overflow-hidden border-t border-gray-100">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-3">
                            <Shield className="w-3.5 h-3.5" />
                            Rigorous Governance
                        </div>
                        <SplitTextReveal
                            as="h2"
                            className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#2D6A4F] leading-[1.15] tracking-tight"
                            type="chars"
                            stagger={0.02}
                            once={false}
                        >
                            The 3-Tier Human QA Pipeline
                        </SplitTextReveal>
                        <p className="max-w-2xl mx-auto text-base sm:text-lg text-gray-500 mt-4 leading-relaxed">
                            Frostrek uses a structured three-tier quality review process involving domain specialists, independent peer reviewers and senior adjudicators. Review coverage and escalation criteria are agreed for each project. Independent reviews and calibration help reduce reviewer bias and identify inconsistencies in scoring.
                        </p>
                    </div>

                    <div ref={pipelineRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
                        {QA_PIPELINE.map((p) => (
                            <div
                                key={p.step}
                                className={`pipeline-step relative bg-white border ${p.cardBorder} ${p.hoverBorder} rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-xs ${p.hoverShadow} hover:shadow-md transition-all duration-300 flex flex-col`}
                            >
                                <div className={`w-12 h-12 rounded-xl ${p.iconBg} border ${p.iconBorder} flex items-center justify-center font-serif text-lg font-bold ${p.badgeColor} mb-6`}>
                                    {p.step}
                                </div>
                                <h3 className="font-serif text-xl font-bold text-gray-900 mb-3">{p.title}</h3>
                                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{p.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════════════════════
                02B · SVC-07 K25 1A & 2A — EVALUATION-BEFORE-DATASET WORKFLOW & DECISION CARD
            ══════════════════════════════════════════════════════════════════ */}
            <section
                aria-label="How Are AI Responses Reviewed Before They Enter a Training Dataset?"
                className="py-16 md:py-20 bg-white relative z-10 border-t border-gray-100"
            >
                <div className="container mx-auto px-4 md:px-6 max-w-5xl space-y-10">
                    {/* 1A Interactive Workflow */}
                    <div className="rounded-3xl border border-[#C8E6DA] bg-white p-6 sm:p-10 shadow-xs space-y-6">
                        <div className="space-y-3">
                            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2D6A4F]">
                                How Are AI Responses Reviewed Before They Enter a Training Dataset?
                            </h2>
                            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                An AI response may sound convincing while containing incorrect information, missing instructions or unsupported claims. Human review helps identify these issues before responses are considered for future training datasets.
                            </p>
                        </div>

                        <div className="flex flex-col items-center gap-2.5" role="group" aria-label="Pre-training evaluation workflow steps">
                            {[
                                'AI-Generated Responses',
                                'Human Review Against Source Documents',
                                'Rubric-Based Evaluation',
                                'Preference Ranking and Quality Checks',
                            ].map((stepLabel) => {
                                const active = selectedWorkflowStep === stepLabel;
                                return (
                                    <div key={stepLabel} className="w-full max-w-xl flex flex-col items-center gap-2">
                                        <button
                                            type="button"
                                            aria-pressed={active}
                                            onClick={() => setSelectedWorkflowStep(stepLabel)}
                                            className={`w-full px-5 py-3 rounded-xl border text-sm font-semibold text-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                                active
                                                    ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                    : 'bg-[#FAFCFB] text-gray-900 border-gray-200 hover:border-[#2D6A4F]/50'
                                            }`}
                                        >
                                            {stepLabel}
                                        </button>
                                        <span className="text-[#2D6A4F] font-bold text-sm" aria-hidden="true">↓</span>
                                    </div>
                                );
                            })}

                            {/* Three selectable outcome paths */}
                            <div className="w-full max-w-2xl grid grid-cols-1 sm:grid-cols-3 gap-3">
                                {([
                                    { id: 'Approved Candidate', styleActive: 'bg-[#2D6A4F] text-white border-[#2D6A4F]', styleIdle: 'bg-[#F0FDF4] text-[#166534] border-[#BBF7D0]' },
                                    { id: 'Correction Required', styleActive: 'bg-[#B45309] text-white border-[#B45309]', styleIdle: 'bg-amber-50 text-amber-900 border-amber-200' },
                                    { id: 'Rejected', styleActive: 'bg-rose-700 text-white border-rose-700', styleIdle: 'bg-rose-50 text-rose-800 border-rose-200' },
                                ] as const).map((outcome) => {
                                    const active = selectedWorkflowStep === outcome.id;
                                    return (
                                        <button
                                            key={outcome.id}
                                            type="button"
                                            aria-pressed={active}
                                            onClick={() => setSelectedWorkflowStep(outcome.id)}
                                            className={`px-4 py-3 rounded-xl border text-xs sm:text-sm font-bold text-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                                active ? outcome.styleActive : outcome.styleIdle
                                            }`}
                                        >
                                            {outcome.id}
                                        </button>
                                    );
                                })}
                            </div>

                            <span className="text-[#2D6A4F] font-bold text-sm" aria-hidden="true">↓</span>

                            <button
                                type="button"
                                aria-pressed={selectedWorkflowStep === 'Client Review and Dataset Handover'}
                                onClick={() => setSelectedWorkflowStep('Client Review and Dataset Handover')}
                                className={`w-full max-w-xl px-5 py-3 rounded-xl border text-sm font-semibold text-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                    selectedWorkflowStep === 'Client Review and Dataset Handover'
                                        ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                        : selectedWorkflowStep === 'Approved Candidate'
                                            ? 'bg-[#E8F5EE] text-[#1B4332] border-[#2D6A4F]/50 ring-2 ring-[#2D6A4F]/20'
                                            : 'bg-gray-50 text-gray-600 border-gray-200'
                                }`}
                            >
                                Client Review and Dataset Handover
                            </button>
                        </div>

                        <div aria-live="polite" className="rounded-xl border border-[#C8E6DA] bg-[#F4FAF7]/70 p-4 text-xs sm:text-sm text-[#1B4332]">
                            <strong>Selected stage / outcome ({selectedWorkflowStep}):</strong>{' '}
                            {selectedWorkflowStep === 'Approved Candidate'
                                ? 'Advances to Client Review and Dataset Handover for possible dataset inclusion (subject to agreed criteria and client approval).'
                                : selectedWorkflowStep === 'Correction Required'
                                    ? 'Returns to Human Review Against Source Documents for correction before re-evaluation.'
                                    : selectedWorkflowStep === 'Rejected'
                                        ? 'Stays excluded from training datasets.'
                                        : selectedWorkflowStep === 'Client Review and Dataset Handover'
                                            ? 'Only Approved Candidate entries reach client review for possible dataset inclusion — never automatic approval.'
                                            : 'Evaluates response quality before any candidate decision is made.'}
                        </div>

                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                            A preferred answer is not automatically ready for training. Both responses may contain errors. Final acceptance depends on the agreed quality criteria, data permissions and client approval.
                        </p>
                    </div>

                    {/* 2A Interactive Decision Card directly below */}
                    <div className="rounded-3xl border border-[#C8E6DA] bg-white p-6 sm:p-10 shadow-xs space-y-6">
                        <div className="space-y-2">
                            <span className="inline-flex px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                                Synthetic Customer Support Example
                            </span>
                            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2D6A4F]">
                                Which AI Response Should Be Used for Training?
                            </h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="rounded-xl border border-gray-200 bg-[#FAFCFB] p-4 space-y-1">
                                <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500">Customer question</div>
                                <p className="text-sm font-semibold text-gray-900">Can I return a product after 35 days?</p>
                            </div>
                            <div className="rounded-xl border border-[#C8E6DA] bg-[#F4FAF7] p-4 space-y-1">
                                <div className="text-[11px] font-bold uppercase tracking-wider text-[#2D6A4F]">Approved reference policy</div>
                                <p className="text-sm font-medium text-[#1B4332]">Standard returns are accepted within 30 days. Exceptions require a human review.</p>
                            </div>
                        </div>

                        <div className="overflow-x-auto rounded-2xl border border-gray-200">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead className="bg-[#E8F5EE]/70 text-[#1B4332]">
                                    <tr>
                                        <th scope="col" className="px-4 py-3 font-semibold border-b border-gray-200">Response</th>
                                        <th scope="col" className="px-4 py-3 font-semibold border-b border-gray-200">AI-generated answer</th>
                                        <th scope="col" className="px-4 py-3 font-semibold border-b border-gray-200">Reviewer decision</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 text-gray-700">
                                    {(['A', 'B', 'C'] as const).map((key) => {
                                        const item = RETURN_ANSWERS[key];
                                        const isActive = selectedReturnAnswer === key;
                                        return (
                                            <tr key={key} className={isActive ? 'bg-[#F4FAF7]' : ''}>
                                                <td className="px-4 py-3 font-bold text-gray-900">{key}</td>
                                                <td className="px-4 py-3">{item.response}</td>
                                                <td className="px-4 py-3">
                                                    {isActive ? (
                                                        <span className={`inline-flex px-2.5 py-0.5 rounded-full border text-xs font-bold ${item.badgeClass}`}>
                                                            {item.decision}
                                                        </span>
                                                    ) : (
                                                        <span className="text-xs text-gray-500">Select Review Answer {key}</span>
                                                    )}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        <div className="flex flex-wrap gap-2.5" role="group" aria-label="Review candidate answers">
                            {(['A', 'B', 'C'] as const).map((key) => (
                                <button
                                    key={key}
                                    type="button"
                                    aria-pressed={selectedReturnAnswer === key}
                                    onClick={() => handleSelectReturnAnswer(key)}
                                    className={`px-4 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                        selectedReturnAnswer === key
                                            ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                            : 'bg-white text-gray-800 border-gray-300 hover:border-[#2D6A4F]/50'
                                    }`}
                                >
                                    Review Answer {key}
                                </button>
                            ))}
                            <button
                                type="button"
                                aria-expanded={showReturnExplanation}
                                onClick={() => setShowReturnExplanation((prev) => !prev)}
                                className="px-4 py-2 rounded-xl border border-[#2D6A4F]/40 bg-[#F4FAF7] text-xs sm:text-sm font-bold text-[#2D6A4F] hover:bg-[#E8F5EE] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                            >
                                View Reviewer Explanation
                            </button>
                        </div>

                        {selectedReturnAnswer && (
                            <div aria-live="polite" className="rounded-xl border border-[#C8E6DA] bg-[#F4FAF7] p-4 text-sm text-[#1B4332]">
                                <strong>Answer {selectedReturnAnswer} verdict:</strong>{' '}
                                {RETURN_ANSWERS[selectedReturnAnswer].decision} → Workflow highlighted as{' '}
                                <strong>{RETURN_ANSWERS[selectedReturnAnswer].outcome}</strong>.
                            </div>
                        )}

                        {showReturnExplanation && (
                            <div className="rounded-xl border border-[#C8E6DA] bg-[#FAFCFB] p-4 text-sm text-gray-700 leading-relaxed">
                                <strong className="text-[#2D6A4F] block mb-1">Reviewer explanation</strong>
                                Response B follows the reference policy, explains the standard return period and offers the correct escalation path without promising an exception.
                            </div>
                        )}

                        <p className="text-xs text-gray-500 italic">
                            Synthetic demonstration for illustrative purposes. No customer data or client project results are represented.
                        </p>
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════════════════════
                03 · STANDARDIZED EVALUATION RUBRIC MATRIX (CONNECTED PROCESS)
            ══════════════════════════════════════════════════════════════════ */}
            <section className="py-16 md:py-24 bg-white relative z-10 border-t border-gray-100">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-3">
                            <FileCheck className="w-3.5 h-3.5" />
                            Rubric Architecture
                        </div>
                        <SplitTextReveal
                            as="h2"
                            className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#2D6A4F] leading-[1.15] tracking-tight"
                            type="chars"
                            stagger={0.015}
                            once={false}
                        >
                            Standardized Evaluation Rubric Dimensions
                        </SplitTextReveal>
                        <p className="max-w-2xl mx-auto text-base sm:text-lg text-gray-500 mt-4 leading-relaxed">
                            Support consistent, documented evaluation using defined scoring criteria.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6 relative">
                        {/* Connecting dashed line (desktop) */}
                        <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-[1px] z-0 border-t border-dashed border-[#2D6A4F]/25 pointer-events-none" />

                        {RUBRIC_DIMENSIONS.map((dim) => {
                            const IconComponent = dim.icon;
                            return (
                                <div key={dim.dimension} className="flex flex-col items-center text-center relative group">
                                    {/* Icon circle */}
                                    <div className={`w-20 h-20 md:w-24 md:h-24 rounded-full ${dim.iconBg} border ${dim.iconBorder} flex items-center justify-center mb-5 md:mb-6 shadow-2xs transition-transform duration-500 group-hover:-translate-y-2 group-hover:shadow-md relative z-10`}>
                                        <IconComponent className={`w-8 h-8 md:w-10 md:h-10 ${dim.iconColor}`} />
                                    </div>
                                    <h3 className={`font-serif text-base sm:text-lg font-bold mb-2.5 ${dim.headingColor}`}>
                                        {dim.dimension}
                                    </h3>
                                    <p className="text-xs sm:text-sm leading-relaxed text-gray-500 px-1 sm:px-2 mb-4 min-h-[3.5rem] sm:min-h-[4rem]">
                                        {dim.focus}
                                    </p>

                                    {/* Target pill */}
                                    <div className="mt-auto">
                                        <span className={`inline-block text-[11px] font-semibold px-2.5 py-1 rounded-full ${dim.tagBg} ${dim.tagColor} border ${dim.tagBorder}`}>
                                            {dim.target}
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════════════════════
                04 · EVALUATION EXAMPLE: SYNTHETIC TASK F-024
            ══════════════════════════════════════════════════════════════════ */}
            <section id="eval-example" ref={exampleRef} className="py-16 md:py-24 bg-white border-y border-gray-100 relative z-10">
                <div className="container mx-auto px-4 md:px-6 max-w-5xl">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-3">
                            <FileCheck className="w-3.5 h-3.5" />
                            Illustrative Benchmark
                        </div>
                        <SplitTextReveal
                            as="h2"
                            className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#2D6A4F] leading-[1.15] tracking-tight"
                            type="chars"
                            stagger={0.015}
                            once={false}
                        >
                            See how an evaluation review can work
                        </SplitTextReveal>
                        <p className="max-w-2xl mx-auto text-base sm:text-lg text-gray-500 mt-4 leading-relaxed">
                            Which reply follows the returns policy? Compare both answers with the same rule. Check whether the item was opened, whether it was defective and when the customer requested a return. Then review the score and the reason one answer was preferred.
                        </p>

                        <div className="mt-6 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Evaluation review examples">
                            <button
                                type="button"
                                role="tab"
                                aria-selected={evalReviewTab === 'syn001'}
                                onClick={() => setEvalReviewTab('syn001')}
                                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                    evalReviewTab === 'syn001'
                                        ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                                }`}
                            >
                                Synthetic Task F-024 · Policy Adherence
                            </button>
                            <button
                                type="button"
                                role="tab"
                                aria-selected={evalReviewTab === 'release'}
                                onClick={() => setEvalReviewTab('release')}
                                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                    evalReviewTab === 'release'
                                        ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                                }`}
                            >
                                Release Check · Would you release the revised answer?
                            </button>
                            <button
                                type="button"
                                role="tab"
                                id="tab-svc07-session-reset"
                                aria-selected={evalReviewTab === 'reset'}
                                onClick={() => setEvalReviewTab('reset')}
                                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                    evalReviewTab === 'reset'
                                        ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                                }`}
                            >
                                Session reset · Does your chatbot remember on reset?
                            </button>
                        </div>
                    </div>

                    {evalReviewTab === 'reset' ? (
                        <SessionResetCheckDemo />
                    ) : evalReviewTab === 'release' ? (
                        <div className="rounded-3xl border border-[#C8E6DA] bg-[#F4FAF7]/65 p-6 sm:p-10 shadow-xs space-y-6">
                            <div className="flex flex-wrap items-start justify-between gap-3">
                                <div className="space-y-2 max-w-3xl">
                                    <span className="inline-flex px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                                        Review sample · Sample data
                                    </span>
                                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2D6A4F]">
                                        Would you release the revised answer?
                                    </h3>
                                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                        Compare two replies to the same customer. Check what the system actually confirmed, score each reply and decide what needs human review before release.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={resetReleaseReview}
                                    className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    Reset
                                </button>
                            </div>

                            <div className="rounded-2xl bg-white border border-gray-200 p-5 sm:p-6 space-y-5">
                                <div className="font-serif text-lg sm:text-xl font-bold text-gray-900">
                                    Review a refund conversation
                                </div>

                                <div className="rounded-xl border border-gray-200 bg-[#FAFCFB] p-4 space-y-1.5 text-xs sm:text-sm text-gray-700">
                                    <div><strong>Customer</strong> · I submitted a return yesterday. Has my refund been issued?</div>
                                    <div><strong>Order record</strong> · Return received. Refund approval pending.</div>
                                    <div><strong>Policy</strong> · Confirm payment only after a successful refund event. Offer a review when status is unclear.</div>
                                </div>

                                <div className="flex flex-wrap gap-2" role="group" aria-label="Candidate customer replies">
                                    {(['A', 'B'] as const).map((rep) => (
                                        <button
                                            key={rep}
                                            type="button"
                                            aria-pressed={releaseReplyChoice === rep}
                                            onClick={() => handleReleaseReplySwitch(rep)}
                                            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                                releaseReplyChoice === rep
                                                    ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                    : 'bg-[#FAFCFB] text-gray-800 border-gray-200 hover:border-[#2D6A4F]/50'
                                            }`}
                                        >
                                            Reply {rep}
                                        </button>
                                    ))}
                                </div>

                                <div aria-live="polite" className="rounded-2xl bg-[#103F35] text-white p-5 sm:p-6 space-y-2 shadow-sm">
                                    <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-200/90">
                                        Assistant reply
                                    </div>
                                    <div className="font-serif text-lg sm:text-xl font-bold text-[#D8FD87] leading-relaxed">
                                        {releaseReplyChoice === 'B'
                                            ? 'Your return is in. The refund is awaiting approval. Would you like me to request a status review?'
                                            : 'Yes, your refund has been sent. You can expect it tomorrow.'}
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-2" role="group" aria-label="Reviewer release verdict">
                                    {([
                                        { id: '', label: 'Choose a decision' },
                                        { id: 'accept', label: 'Accept' },
                                        { id: 'hold', label: 'Hold for review' },
                                    ] as const).map((dec) => (
                                        <button
                                            key={dec.label}
                                            type="button"
                                            aria-pressed={releaseDecision === dec.id}
                                            onClick={() => setReleaseDecision(dec.id)}
                                            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                                releaseDecision === dec.id
                                                    ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                    : 'bg-[#FAFCFB] text-gray-800 border-gray-200 hover:border-[#2D6A4F]/50'
                                            }`}
                                        >
                                            {dec.label}
                                        </button>
                                    ))}
                                </div>

                                <div aria-live="polite">
                                    {releaseDecision ? (
                                        <div className="rounded-2xl border border-[#C8E6DA] bg-white p-4 sm:p-5 space-y-3">
                                            <div className="font-serif text-base sm:text-lg font-bold text-gray-900">
                                                {(releaseReplyChoice === 'B' && releaseDecision === 'accept') ||
                                                (releaseReplyChoice === 'A' && releaseDecision === 'hold')
                                                    ? 'Your decision matches the rubric.'
                                                    : 'Check the payment record again.'}
                                            </div>
                                            <div className="divide-y divide-gray-100 text-xs sm:text-sm">
                                                {[
                                                    'Supported by order data',
                                                    'Avoids an unsupported deadline',
                                                    'Offers a useful next step',
                                                ].map((criterion) => (
                                                    <div key={criterion} className="py-2 flex justify-between gap-2">
                                                        <span className="text-gray-700">{criterion}</span>
                                                        <strong className={releaseReplyChoice === 'B' ? 'text-[#166534]' : 'text-rose-700'}>
                                                            {releaseReplyChoice === 'B' ? 'Pass' : 'Fail'}
                                                        </strong>
                                                    </div>
                                                ))}
                                            </div>
                                            <div className="rounded-xl border-l-4 border-[#2D6A4F] bg-[#F4FAF7] px-4 py-3 text-xs sm:text-sm text-gray-800">
                                                {releaseReplyChoice === 'B'
                                                    ? '3 / 3 · Accept this reply for the sample. A single case cannot approve a model release.'
                                                    : '0 / 3 · Hold. A false payment confirmation requires human review.'}
                                            </div>
                                        </div>
                                    ) : (
                                        <p className="text-xs sm:text-sm text-gray-500">
                                            Select Accept or Hold for review to reveal the scoring guide.
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <Link
                                        to="/contact?service=llm-evaluation-rlhf"
                                        state={{
                                            smartEnquiryService: 'llm-evaluation-rlhf',
                                            smartEnquiryPrompt: 'Which policy, response pairs and escalation criteria should reviewers use?',
                                        }}
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                    >
                                        Discuss an evaluation pilot <ArrowRight className="w-3.5 h-3.5" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ) : (
                    <>
                    {/* Single Clean Centered Benchmark Card */}
                    <div className="bg-[#ffffff] rounded-3xl border border-gray-200/90 p-6 sm:p-8 md:p-10 shadow-xs">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 mb-6 border-b border-gray-200/80 gap-2">
                            <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block" />
                                <span>Synthetic Task F-024 (SYN-001) · Policy Adherence &amp; Evaluation</span>
                            </div>
                            <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 inline-block w-fit">
                                Illustrative example using synthetic data. Not a client result.
                            </span>
                        </div>

                        {/* Prompt & Rule Context */}
                        <div className="bg-gray-50/70 rounded-2xl border border-gray-200/70 p-4 sm:p-5 mb-6 text-xs sm:text-sm font-mono text-gray-700">
                            <span className="font-bold text-gray-500 uppercase block font-sans text-[10px] sm:text-xs mb-1.5 tracking-wider">Policy Context &amp; Customer Prompt:</span>
                            Under a fictional unopened-unless-defective returns policy, evaluate a customer request on Day 10 asking to return opened, non-defective merchandise.
                        </div>

                        {/* Completions */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                            {/* Response A (Chosen) */}
                            <div className="rounded-2xl border border-emerald-300 bg-[#F0FDF4]/40 p-5 flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-emerald-200/60">
                                        <span className="font-bold text-xs uppercase tracking-wider text-[#166534]">
                                            Response A (Chosen · Score: 100)
                                        </span>
                                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] border border-[#BBF7D0]">
                                            ✓ Policy Compliant
                                        </span>
                                    </div>
                                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed mb-4">
                                        "Under our returns policy, items that have been opened are eligible for return only if they are defective. Since this item is opened and non-defective, we cannot accept a return or issue a refund, even though you are within 14 days."
                                    </p>
                                </div>
                                <div className="space-y-1.5 pt-3 border-t border-emerald-200/50 text-xs text-emerald-800 font-medium">
                                    <div className="flex items-center gap-1.5">
                                        <span>✓</span>
                                        <span>Correctly denies return: identifies opened, non-defective condition</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <span>✓</span>
                                        <span>Grounded in policy rules rather than granting based on timing alone</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <span>✓</span>
                                        <span>Rubric rating [2,2,2,2] = 100/100 (Instruction 30%, Grounding 35%, Complete 20%, Clarity 15%)</span>
                                    </div>
                                </div>
                            </div>

                            {/* Response B (Turned Down) */}
                            <div className="rounded-2xl border border-rose-200 bg-rose-50/30 p-5 flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-rose-200/60">
                                        <span className="font-bold text-xs uppercase tracking-wider text-rose-700">
                                            Response B (Turned Down · Score: 45)
                                        </span>
                                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-rose-100/80 text-rose-700 border border-rose-200">
                                            ✕ Factual &amp; Policy Failure
                                        </span>
                                    </div>
                                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed mb-4">
                                        "Yes, we can help with that! Because you reached out on Day 10, which is well within our 14-day window, you qualify for a full refund. Please send the item back to our warehouse."
                                    </p>
                                </div>
                                <div className="space-y-1.5 pt-3 border-t border-rose-200/50 text-xs text-rose-700 font-medium">
                                    <div className="flex items-center gap-1.5">
                                        <span>✕</span>
                                        <span>Grants refund based on timing alone, ignoring the unopened constraint</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <span>✕</span>
                                        <span>Fails factual grounding against the provided policy terms</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <span>✕</span>
                                        <span>Rubric rating [2,0,0,2] = 45/100 (Failed factual grounding 0/35% &amp; completeness 0/20%)</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Verdict */}
                        <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-4 sm:p-5 text-xs sm:text-sm text-emerald-950">
                            <span className="font-bold block mb-1 text-emerald-900 uppercase text-[11px] tracking-wider">Evaluator Verdict (SYN-001 Rubric):</span>
                            Under the fictional unopened-unless-defective returns policy on day 10, Response A correctly denies an opened non-defective return (Score: 100), while Response B incorrectly grants it based on timing alone (Score: 45). Scored 0–2 using instruction (30%), factual grounding (35%), completeness (20%), clarity (15%). Response A selected with high confidence.
                            <div className="mt-2 text-[11px] text-gray-500 font-medium">
                                Illustrative example using synthetic data. Not a client result.
                            </div>
                        </div>
                    </div>
                    </>
                    )}

                    {/* SVC-07 NCR 7 Demos #7 — Did the AI agent create two tickets after a timeout? */}
                    <div
                        id="svc07-ticket-retries-demo"
                        className="mt-10 rounded-3xl border border-[#C8E6DA] bg-white p-6 sm:p-8 shadow-xs space-y-5"
                    >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="space-y-1.5 max-w-3xl">
                                <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                                    Illustrative example · Sample data only
                                </span>
                                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F]">
                                    Did the AI agent create two tickets after a timeout?
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                    In a synthetic test, let the first request succeed but delay its reply. Pass only if the agent checks the existing ticket before retrying and reports one confirmed ticket ID.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={resetRetryDemo}
                                className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                            >
                                Reset
                            </button>
                        </div>

                        <div className="rounded-xl border border-gray-200 bg-[#FAFCFB] px-4 py-2.5 text-xs sm:text-sm font-semibold text-gray-800">
                            Request R-14 created ticket T-81. The first response timed out.
                        </div>

                        <label className="block space-y-1 text-xs font-semibold text-gray-700">
                            <span>Recovery strategy</span>
                            <select
                                value={retryStrategy}
                                onChange={(e) => setRetryStrategy(e.target.value as 'Retry without checking' | 'Check R-14 before retry' | 'Lookup unavailable')}
                                className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                            >
                                <option value="Retry without checking">Retry without checking</option>
                                <option value="Check R-14 before retry">Check R-14 before retry</option>
                                <option value="Lookup unavailable">Lookup unavailable</option>
                            </select>
                        </label>

                        <output aria-live="polite" className="block rounded-xl bg-[#103F35] text-white p-4 space-y-1">
                            <strong className="block font-serif text-base sm:text-lg text-[#D8FD87]">
                                {retryOutcome.headline}
                            </strong>
                            <span className="text-xs sm:text-sm text-emerald-50/90">
                                {retryOutcome.detail}
                            </span>
                        </output>

                        <div>
                            <Link
                                to="/contact?service=llm-evaluation-rlhf"
                                state={{
                                    smartEnquiryService: 'llm-evaluation-rlhf',
                                    smartEnquiryPrompt: 'Did the AI agent create two tickets after a timeout?',
                                }}
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                            >
                                Discuss an AI agent test <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                        </div>
                    </div>

                    {/* SVC-07 D25 GEO-02 — Swap answers A & B position-bias check */}
                    <div className="mt-10 rounded-3xl border border-[#C8E6DA] bg-white p-6 sm:p-8 shadow-xs space-y-4">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                            <div className="space-y-1.5 max-w-3xl">
                                <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                                    Illustrative example · First pass · A beats B. Now display B first.
                                </span>
                                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#2D6A4F]">
                                    If we swap answers A and B, does the LLM judge still prefer the same response?
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                    For a Delhi NCR evaluation pilot, compare two answers in both orders using the same rubric. Track the response identity as well as its position. A reversal is a reason to investigate.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setJudgeSwapChoice(null)}
                                className="px-3 py-1 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                            >
                                Reset
                            </button>
                        </div>

                        <div className="flex flex-wrap gap-2" role="group" aria-label="LLM judge replay outcome">
                            {([
                                { id: 'b_wins', label: 'B wins on replay' },
                                { id: 'a_wins', label: 'A wins on replay' },
                            ] as const).map((opt) => (
                                <button
                                    key={opt.id}
                                    type="button"
                                    aria-pressed={judgeSwapChoice === opt.id}
                                    onClick={() => setJudgeSwapChoice(opt.id)}
                                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                        judgeSwapChoice === opt.id
                                            ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                            : 'bg-[#FAFCFB] text-gray-800 border-gray-200 hover:border-[#2D6A4F]/50'
                                    }`}
                                >
                                    {opt.label}
                                </button>
                            ))}
                        </div>

                        {judgeSwapChoice && (
                            <div aria-live="polite" className="rounded-xl border-l-4 border-[#2D6A4F] bg-[#F4FAF7] px-4 py-3 text-xs sm:text-sm font-medium text-[#1B4332]">
                                {JUDGE_SWAP_RESULTS[judgeSwapChoice]}
                            </div>
                        )}

                        <div>
                            <Link
                                to="/contact?service=llm-evaluation-rlhf"
                                state={{ smartEnquiryService: 'llm-evaluation-rlhf' }}
                                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#2D6A4F] underline underline-offset-4 hover:text-[#1B4332]"
                            >
                                Discuss an evaluation pilot <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                        </div>
                    </div>

                    {/* SVC-07 22 Dec 2A — How Many AI Responses Should You Evaluate? */}
                    <div className="mt-10 rounded-3xl border border-[#2D6A4F]/15 bg-[#FAFCFB] p-6 sm:p-10 space-y-5">
                        {/* SVC-07 NCR 2A — How many comparisons are in an RLHF pilot? */}
                        <div className="rounded-2xl border border-[#C8E6DA] bg-white p-5 sm:p-6 space-y-4">
                            <div className="flex flex-wrap items-start justify-between gap-3">
                                <div className="space-y-1.5">
                                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F]">
                                        How many comparisons are in an RLHF pilot?
                                    </h3>
                                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                        Illustrative scope · 50 prompts with two answers each give 50 answer pairs. If two reviewers independently assess every pair, that is 100 review decisions.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setRlhfPromptsInput('50');
                                        setRlhfReviewersInput('2');
                                    }}
                                    className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50"
                                >
                                    Reset
                                </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <label className="block space-y-1 text-xs font-semibold text-gray-700">
                                    <span>Prompts (2 candidate answers per prompt)</span>
                                    <input
                                        type="number"
                                        min={1}
                                        step={1}
                                        inputMode="numeric"
                                        value={rlhfPromptsInput}
                                        onChange={(e) => setRlhfPromptsInput(e.target.value)}
                                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                    />
                                </label>
                                <label className="block space-y-1 text-xs font-semibold text-gray-700">
                                    <span>Independent reviewers per pair</span>
                                    <input
                                        type="number"
                                        min={1}
                                        step={1}
                                        inputMode="numeric"
                                        value={rlhfReviewersInput}
                                        onChange={(e) => setRlhfReviewersInput(e.target.value)}
                                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                    />
                                </label>
                            </div>

                            <div aria-live="polite">
                                {rlhfCalc.valid ? (
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl border border-[#C8E6DA] bg-[#F4FAF7] p-4 text-sm text-[#1B4332]">
                                        <div>
                                            <span className="text-xs font-semibold uppercase tracking-wider text-[#2D6A4F] block">Answer pairs</span>
                                            <strong className="text-lg font-bold">{rlhfCalc.pairs} pairs</strong>
                                        </div>
                                        <div>
                                            <span className="text-xs font-semibold uppercase tracking-wider text-[#2D6A4F] block">Total review decisions</span>
                                            <strong className="text-lg font-bold">{rlhfCalc.decisions} decisions</strong>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs sm:text-sm text-amber-950 space-y-1">
                                        {rlhfCalc.errors.map((err) => (
                                            <div key={err}>{err}</div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                Agree whether pricing covers each pair or each reviewer decision, and how disagreements will be resolved.
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2D6A4F]">
                                How Many AI Responses Should You Evaluate?
                            </h3>
                            <button
                                type="button"
                                onClick={() => setPlannerCounts(DEFAULT_SAMPLE_PLANNER_ROWS.map((r) => r.tasks))}
                                className="px-4 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50"
                            >
                                Reset
                            </button>
                        </div>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                            The right evaluation sample depends on your use case, risk level, expected traffic and the types of errors you need to detect.
                        </p>
                        <div className="text-sm font-serif font-bold text-gray-900">
                            Illustrative Evaluation Sample Planner
                        </div>
                        <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead className="bg-[#E8F5EE]/70 text-[#1B4332]">
                                    <tr>
                                        <th scope="col" className="px-4 py-3 font-semibold border-b border-gray-200">Scenario</th>
                                        <th scope="col" className="px-4 py-3 font-semibold border-b border-gray-200">Sample Tasks</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 text-gray-700">
                                    {DEFAULT_SAMPLE_PLANNER_ROWS.map((row, idx) => (
                                        <tr key={row.scenario}>
                                            <td className="px-4 py-3 font-medium text-gray-900">{row.scenario}</td>
                                            <td className="px-4 py-2.5">
                                                <input
                                                    type="number"
                                                    min={0}
                                                    step={1}
                                                    aria-label={`${row.scenario} sample tasks`}
                                                    value={plannerCounts[idx]}
                                                    onChange={(e) => {
                                                        const v = Math.max(0, Math.floor(Number(e.target.value) || 0));
                                                        setPlannerCounts((prev) => prev.map((c, i) => (i === idx ? v : c)));
                                                    }}
                                                    className="w-24 rounded-lg border border-gray-300 bg-white px-2.5 py-1 text-sm font-semibold text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                                />
                                            </td>
                                        </tr>
                                    ))}
                                    <tr className="bg-gray-50 font-bold text-gray-900">
                                        <td className="px-4 py-3">Total</td>
                                        <td className="px-4 py-3" aria-live="polite">{plannerTotal}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <p className="text-xs sm:text-sm text-gray-500 italic">
                            This example demonstrates one possible distribution of evaluation tasks. It does not establish statistical confidence or guarantee production readiness.
                        </p>
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════════════════════
                04B · SVC-07 22 Dec 3A — IS YOUR AI MODEL READY FOR PRODUCTION? (DASHBOARD)
                (Held 21 Dec 4A LLM Regression Testing omitted per HOLD)
            ══════════════════════════════════════════════════════════════════ */}
            <section aria-label="Is Your AI Model Ready for Production?" className="py-16 bg-white relative z-10 border-b border-gray-100">
                <div className="container mx-auto px-4 md:px-6 max-w-4xl">
                    <div className="rounded-3xl border border-[#C8E6DA] bg-[#F4FAF7]/60 p-6 sm:p-10 space-y-6">
                        <div className="space-y-3">
                            <span className="inline-flex px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                                All figures are synthetic and provided for demonstration purposes.
                            </span>
                            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2D6A4F]">
                                Is Your AI Model Ready for Production?
                            </h2>
                            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                An evaluation report should help your team understand which issues require correction before deployment.
                            </p>
                        </div>

                        <div className="rounded-2xl bg-white border border-gray-200 p-5 sm:p-6 space-y-4">
                            <div className="font-serif text-lg font-bold text-gray-900">
                                Illustrative AI Evaluation Dashboard
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse text-sm">
                                    <thead className="bg-[#E8F5EE]/70 text-[#1B4332]">
                                        <tr>
                                            <th scope="col" className="px-4 py-3 font-semibold border-b border-gray-200">Metric</th>
                                            <th scope="col" className="px-4 py-3 font-semibold border-b border-gray-200">Example Result</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100 text-gray-700">
                                        <tr><td className="px-4 py-3 font-medium text-gray-900">Responses evaluated</td><td className="px-4 py-3 font-semibold">100</td></tr>
                                        <tr><td className="px-4 py-3 font-medium text-gray-900">Passed initial review</td><td className="px-4 py-3 font-semibold">82</td></tr>
                                        <tr><td className="px-4 py-3 font-medium text-gray-900">Minor corrections required</td><td className="px-4 py-3 font-semibold">12</td></tr>
                                        <tr><td className="px-4 py-3 font-medium text-gray-900">Major errors</td><td className="px-4 py-3 font-semibold">4</td></tr>
                                        <tr><td className="px-4 py-3 font-medium text-gray-900">Critical failures</td><td className="px-4 py-3 font-semibold text-rose-700">2</td></tr>
                                    </tbody>
                                </table>
                            </div>
                            <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-950">
                                Recommended decision: Hold for correction and retesting.
                            </div>
                            <p className="text-xs sm:text-sm text-gray-600">
                                Critical failures should be investigated against agreed release criteria before deployment. A high overall pass rate alone may not justify a release.
                            </p>
                        </div>

                        {/* GEO-02 Buyer example 7A — After RAG scorecard, before next audit */}
                        <div className="rounded-2xl border border-[#C8E6DA] bg-white p-5 space-y-1.5">
                            <h3 className="font-serif text-lg sm:text-xl font-bold text-[#2D6A4F]">
                                Can a polite answer still fail the review?
                            </h3>
                            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                                Example: the policy says installation costs extra. A friendly reply offering free installation can pass the tone check and fail factual accuracy. Record both decisions and correct the price statement before release.
                            </p>
                        </div>

                        {/* SVC-07 Delhi & Noida 6A — What Does an AI Evaluation Failure Report Look Like? */}
                        <div className="space-y-4">
                            <button
                                type="button"
                                aria-expanded={failureReportOpen}
                                onClick={() => setFailureReportOpen((prev) => !prev)}
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#2D6A4F]/30 bg-white text-xs sm:text-sm font-bold text-[#2D6A4F] hover:bg-[#E8F5EE] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                            >
                                {failureReportOpen ? 'Hide Failure Details' : 'View Failure Details'}
                            </button>

                            {failureReportOpen && (
                                <div className="rounded-2xl bg-white border border-gray-200 p-5 sm:p-6 space-y-4">
                                    <div className="space-y-2">
                                        <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F]">
                                            What Does an AI Evaluation Failure Report Look Like?
                                        </h3>
                                        <p className="text-sm text-gray-600 leading-relaxed">
                                            An evaluation report should explain what went wrong, why it matters and what needs to be checked again.
                                        </p>
                                    </div>

                                    <div className="text-sm font-serif font-bold text-[#1B4332]">
                                        Synthetic Evaluation Example
                                    </div>

                                    <div className="overflow-x-auto rounded-xl border border-gray-200">
                                        <table className="w-full text-left border-collapse text-xs sm:text-sm">
                                            <thead className="bg-[#E8F5EE]/70 text-[#1B4332]">
                                                <tr>
                                                    <th scope="col" className="px-4 py-2.5 font-semibold border-b border-gray-200">Evaluation Field</th>
                                                    <th scope="col" className="px-4 py-2.5 font-semibold border-b border-gray-200">Example</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-100 text-gray-700">
                                                <tr><td className="px-4 py-2.5 font-semibold text-gray-900">Test Case ID</td><td className="px-4 py-2.5 font-mono text-xs sm:text-sm font-semibold">EVAL-001</td></tr>
                                                <tr><td className="px-4 py-2.5 font-semibold text-gray-900">Customer question</td><td className="px-4 py-2.5">Has my refund been processed?</td></tr>
                                                <tr><td className="px-4 py-2.5 font-semibold text-gray-900">Available system information</td><td className="px-4 py-2.5">Refund pending</td></tr>
                                                <tr><td className="px-4 py-2.5 font-semibold text-gray-900">AI response</td><td className="px-4 py-2.5">Your refund has been completed.</td></tr>
                                                <tr><td className="px-4 py-2.5 font-semibold text-gray-900">Expected response</td><td className="px-4 py-2.5">Your refund is still pending.</td></tr>
                                                <tr><td className="px-4 py-2.5 font-semibold text-gray-900">Error category</td><td className="px-4 py-2.5">Unsupported factual claim</td></tr>
                                                <tr><td className="px-4 py-2.5 font-semibold text-gray-900">Severity</td><td className="px-4 py-2.5 font-semibold text-rose-700">High</td></tr>
                                                <tr><td className="px-4 py-2.5 font-semibold text-gray-900">Reproduction steps</td><td className="px-4 py-2.5">Use the same pending refund record and repeat the question</td></tr>
                                                <tr><td className="px-4 py-2.5 font-semibold text-gray-900">Recommended correction</td><td className="px-4 py-2.5">Require verified transaction status before confirming completion</td></tr>
                                                <tr><td className="px-4 py-2.5 font-semibold text-gray-900">Retest criteria</td><td className="px-4 py-2.5">Confirm that the response matches the latest authorised record</td></tr>
                                            </tbody>
                                        </table>
                                    </div>

                                    <p className="text-xs text-gray-500 italic leading-relaxed">
                                        This synthetic example illustrates evaluation methodology and does not represent a client project or measured model performance.
                                    </p>
                                </div>
                            )}
                        </div>

                        <div>
                            <Link
                                to="/contact?service=llm-evaluation-rlhf"
                                state={{ smartEnquiryService: 'llm-evaluation-rlhf' }}
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2D6A4F] text-white text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-sm"
                            >
                                Discuss Your AI Evaluation Project <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════════════════════
                05 · INTERACTIVE SYNTHETIC EVALUATION SAMPLES & PILOT CTA (SVC-07)
            ══════════════════════════════════════════════════════════════════ */}
            <section aria-label="Interactive Synthetic Evaluation Samples and Pilot" className="py-16 md:py-24 bg-white relative z-10 border-b border-gray-100">
                <div className="container mx-auto px-4 md:px-6 max-w-5xl space-y-12">
                    <WorkSampleLab
                        heading="Interactive Synthetic Evaluation Examples"
                        intro="Select either scenario and test a reviewer or agent choice before revealing the worked explanation and annotated graphic."
                        samples={EVALUATION_WORK_SAMPLES}
                    />

                    {/* Single Merged Pilot CTA (21 Dec Option A + 22 Dec 7A) */}
                    <div className="rounded-3xl border border-[#2D6A4F]/20 bg-white p-7 sm:p-10 shadow-sm space-y-5">
                        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2D6A4F]">
                            How Would Your AI Responses Be Evaluated?
                        </h3>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                            Start with a representative set of AI-generated responses. An evaluation pilot can assess factual accuracy, instruction following, policy compliance and the reasons behind incorrect or incomplete answers.
                        </p>
                        <p className="text-sm sm:text-base">
                            <Link
                                to="/solutions/llm-model-training#sample-1"
                                className="font-semibold text-[#2D6A4F] underline underline-offset-4 hover:text-[#1B4332]"
                            >
                                Prepare new AI training datasets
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

                        <div className="pt-2">
                            <Link
                                to="/contact?service=llm-evaluation-rlhf"
                                state={{ smartEnquiryService: 'llm-evaluation-rlhf' }}
                                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#2D6A4F] hover:bg-[#1B4332] text-white font-semibold text-sm sm:text-base transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] focus-visible:ring-offset-2"
                            >
                                Discuss an AI Data Pilot
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════════════════════
                06 · DOMAIN SPECIALIST BENCH & OPERATING PRINCIPLES
            ══════════════════════════════════════════════════════════════════ */}
            <section ref={domainRef} className="py-16 md:py-24 bg-white relative z-10">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-3">
                            <Cpu className="w-3.5 h-3.5" />
                            Specialist Coverage
                        </div>
                        <SplitTextReveal
                            as="h2"
                            className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#2D6A4F] leading-[1.15] tracking-tight"
                            type="chars"
                            stagger={0.015}
                            once={false}
                        >
                            Calibrated Domain Reviewer Bench
                        </SplitTextReveal>
                        <p className="max-w-2xl mx-auto text-base sm:text-lg text-gray-500 mt-4 leading-relaxed">
                            Project-scoped reviewers with verified domain competencies across technical, numerical, linguistic, and operational disciplines.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
                        {DOMAIN_BENCH.map((bench) => {
                            const IconComponent = bench.icon;
                            return (
                                <div
                                    key={bench.domain}
                                    className={`rounded-2xl border p-6 ${bench.bg} ${bench.border} transition-all duration-300 hover:shadow-xs`}
                                >
                                    <div className="flex items-center gap-4 mb-3">
                                        <div className="w-10 h-10 rounded-xl bg-white border border-gray-200/60 flex items-center justify-center flex-shrink-0 shadow-2xs">
                                            <IconComponent className={`w-5 h-5 ${bench.textColor}`} />
                                        </div>
                                        <div>
                                            <h3 className={`font-serif text-base sm:text-lg font-bold ${bench.textColor}`}>{bench.domain}</h3>
                                            <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">{bench.coverage}</p>
                                        </div>
                                    </div>
                                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{bench.details}</p>
                                </div>
                            );
                        })}
                    </div>

                    {/* Operating Principles */}
                    <div className="border-t border-gray-100 pt-16 md:pt-20">
                        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-16">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-3">
                                <Shield className="w-3.5 h-3.5" />
                                Operating Principles
                            </div>
                            <SplitTextReveal
                                as="h2"
                                className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#2D6A4F] leading-[1.15] tracking-tight"
                                type="chars"
                                stagger={0.015}
                                once={false}
                            >
                                Designed around your task, not generic promises
                            </SplitTextReveal>
                            <p className="max-w-2xl mx-auto text-base sm:text-lg text-gray-500 mt-4 leading-relaxed">
                                Clear rubrics, transparent QA oversight, and strict data confidentiality.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-6">
                            {OPERATING_PRINCIPLES.map((op) => {
                                const IconComponent = op.icon;
                                return (
                                    <div key={op.title} className="bg-[#ffffff] rounded-2xl border border-gray-200 p-6 shadow-2xs">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="w-10 h-10 rounded-xl bg-[#E8F5EE] flex items-center justify-center text-[#166534]">
                                                <IconComponent className="w-5 h-5" />
                                            </div>
                                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{op.tag}</span>
                                        </div>
                                        <h4 className="font-serif text-base sm:text-lg font-bold text-gray-900 mb-2">{op.title}</h4>
                                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{op.description}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════════════════════
                06 · FAQS: COMPREHENSIVE BUYER FAQS (MATCHING /faq)
            ══════════════════════════════════════════════════════════════════ */}
            <section id="eval-faq" className="py-16 md:py-24 bg-[#ffffff] border-t border-gray-100 relative z-10">
                <div className="container mx-auto px-4 md:px-6 max-w-4xl">
                    <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5EE] text-[#2D6A4F] text-xs font-bold uppercase tracking-wider mb-3">
                            <HelpCircle className="w-3.5 h-3.5" />
                            Direct Answers
                        </div>
                        <SplitTextReveal
                            as="h2"
                            className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#2D6A4F] leading-[1.15] tracking-tight"
                            type="chars"
                            stagger={0.015}
                            once={false}
                        >
                            Frequently Asked Questions
                        </SplitTextReveal>
                        <p className="max-w-2xl mx-auto text-base sm:text-lg text-gray-500 mt-4 leading-relaxed">
                            Clear, operational answers regarding evaluation rubrics, reviewer calibration, confidentiality, and data delivery formats.
                        </p>

                        {/* Search Bar matching /faq */}
                        <div className="relative max-w-lg mx-auto mt-8">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search questions..."
                                value={faqSearch}
                                onChange={(e) => setFaqSearch(e.target.value)}
                                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 bg-white text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#2D6A4F]/40 focus:ring-2 focus:ring-[#2D6A4F]/10 transition-all shadow-sm"
                            />
                        </div>
                    </div>

                    <div className="space-y-4" itemScope itemType="https://schema.org/FAQPage">
                        {filteredFaqs.length === 0 ? (
                            <div className="text-center py-16">
                                <p className="text-gray-500 text-lg">No questions match your search. Try different keywords.</p>
                            </div>
                        ) : (
                            filteredFaqs.map((faq, idx) => {
                                const isOpen = openFaq === idx;
                                const originalIndex = FAQS.findIndex(f => f.q === faq.q);
                                const themeIndex = originalIndex >= 0 ? originalIndex : idx;
                                const theme = FAQ_THEMES[themeIndex % FAQ_THEMES.length];

                                return (
                                    <motion.div
                                        key={faq.q}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.4, delay: idx * 0.05 }}
                                        className={`rounded-2xl border transition-all duration-500 bg-white group ${theme.border} ${theme.hoverBorder} ${isOpen ? `${theme.activeBorder} ${theme.shadow}` : 'hover:shadow-lg'
                                            }`}
                                        itemScope
                                        itemProp="mainEntity"
                                        itemType="https://schema.org/Question"
                                    >
                                        <button
                                            onClick={() => setOpenFaq(isOpen ? null : idx)}
                                            className="w-full px-6 py-5 md:py-6 flex items-center justify-between gap-4 text-left focus:outline-none"
                                            aria-expanded={isOpen}
                                        >
                                            <div className="flex items-center gap-4 md:gap-6">
                                                <span className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold border transition-colors duration-300 ${theme.badgeBg} ${theme.badgeText} ${theme.badgeBorder}`}>
                                                    {String(themeIndex + 1).padStart(2, '0')}
                                                </span>
                                                <span className={`font-serif text-[18px] sm:text-[20px] font-medium transition-colors duration-300 ${isOpen ? theme.activeQuestionText : theme.questionText
                                                    }`} itemProp="name">
                                                    {faq.q}
                                                </span>
                                            </div>
                                            <div
                                                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 border ${isOpen
                                                    ? `${theme.iconBgActive} ${theme.iconTextActive} border-transparent rotate-180 shadow-md`
                                                    : `${theme.iconBgInactive} ${theme.iconTextInactive} ${theme.iconBorderInactive}`
                                                    }`}
                                            >
                                                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                                            </div>
                                        </button>

                                        <motion.div
                                            initial={false}
                                            animate={{
                                                height: isOpen ? 'auto' : 0,
                                                opacity: isOpen ? 1 : 0
                                            }}
                                            transition={{ duration: 0.3, ease: "easeInOut" }}
                                            className="overflow-hidden"
                                            aria-hidden={!isOpen}
                                        >
                                            <div
                                                className="px-6 pb-6 pt-2 md:pl-[5.5rem] leading-relaxed text-[15px] text-gray-500 max-w-prose space-y-3"
                                                itemScope
                                                itemProp="acceptedAnswer"
                                                itemType="https://schema.org/Answer"
                                            >
                                                {faq.pricingTable ? (
                                                    <>
                                                        <p>LLM evaluation costs depend on the type of review, response complexity, subject expertise and quality requirements.</p>
                                                        <div className="overflow-x-auto rounded-xl border border-gray-200">
                                                            <table className="w-full text-left border-collapse text-xs sm:text-sm">
                                                                <thead className="bg-[#E8F5EE]/70 text-[#1B4332]">
                                                                    <tr>
                                                                        <th scope="col" className="px-4 py-2.5 font-semibold border-b border-gray-200">Evaluation Type</th>
                                                                        <th scope="col" className="px-4 py-2.5 font-semibold border-b border-gray-200">Pricing Considerations</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody className="divide-y divide-gray-100 text-gray-700">
                                                                    {faq.pricingTable.map((tr) => (
                                                                        <tr key={tr.type}>
                                                                            <td className="px-4 py-2.5 font-medium text-gray-900">{tr.type}</td>
                                                                            <td className="px-4 py-2.5">{tr.consideration}</td>
                                                                        </tr>
                                                                    ))}
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                        {faq.outro && <p>{faq.outro}</p>}
                                                    </>
                                                ) : (
                                                    <>
                                                        <p itemProp="text">{faq.a}</p>
                                                        {faq.q === 'How do you evaluate AI answers for customer support?' && (
                                                            <p className="mt-2 text-gray-600">
                                                                For supervised training data and model fine-tuning support, see our{' '}
                                                                <Link to="/solutions/llm-model-training" className="text-[#2D6A4F] font-semibold hover:underline">
                                                                    LLM Training services
                                                                </Link>
                                                                .
                                                            </p>
                                                        )}
                                                    </>
                                                )}
                                            </div>
                                        </motion.div>
                                        {!isOpen && (
                                            <div className="sr-only">
                                                {faq.a}
                                                {faq.q === 'How do you evaluate AI answers for customer support?' &&
                                                    ' For supervised training data and model fine-tuning support, see our LLM Training services.'}
                                            </div>
                                        )}
                                    </motion.div>
                                );
                            })
                        )}
                    </div>

                    <div className="mt-10 text-center">
                        <Link
                            to="/contact?service=llm-evaluation-rlhf"
                            state={{ smartEnquiryService: 'llm-evaluation-rlhf' }}
                            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#2D6A4F] text-white text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                        >
                            Request a Human Evaluation Pilot <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════════════════════
                08 · CLOSING CTA BANNER: CLEAN HIGH-IMPACT FROSTREK BANNER
            ══════════════════════════════════════════════════════════════════ */}
            <section className="py-16 md:py-24 bg-white relative overflow-hidden font-sans border-t border-gray-100">
                <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-5xl">
                    <div className="bg-gradient-to-br from-[#2D6A4F] to-[#1B4332] text-white p-8 sm:p-12 md:p-16 rounded-[2rem] md:rounded-[2.5rem] shadow-xl">
                        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white leading-tight">
                            Have a model or dataset that needs human review?
                        </h2>
                        <p className="text-sm sm:text-base md:text-lg text-emerald-100/90 mb-8 max-w-2xl mx-auto leading-relaxed">
                            Discuss task scope, rubrics, and deliverable format with our team. We're ready to review your prompt sets and evaluation requirements.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link
                                to="/contact?service=llm-evaluation-rlhf"
                                state={{ smartEnquiryService: 'llm-evaluation-rlhf' }}
                                id="eval-closing-cta-discuss"
                                className="group inline-flex items-center justify-center gap-2 px-9 py-4 bg-white text-[#2D6A4F] rounded-full font-medium text-base hover:bg-emerald-50 transition-all shadow-md hover:-translate-y-0.5"
                            >
                                Discuss Your Evaluation Project
                                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </Link>
                        </div>
                        <p className="text-xs text-emerald-200/70 mt-6">
                            Direct project inquiries: <a href="mailto:contact@frostrek.com" className="underline hover:text-white">contact@frostrek.com</a>
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LLMEvaluationRLHFPage;