import { useState, useEffect } from 'react';
import SEO from '../components/seo/SEO';

const fmt = (n: number) => n.toLocaleString('en-IN', { maximumFractionDigits: 2 });
const money = (n: number) => (n < 0 ? '−' : '') + '₹' + fmt(Math.abs(n));

const INITIAL_SCORECARD = [
    { criterion: 'Business understanding', weight: 15, a: 3, b: 5, c: 4 },
    { criterion: 'AI engineering', weight: 15, a: 4, b: 5, c: 4 },
    { criterion: 'System integration', weight: 15, a: 2, b: 5, c: 4 },
    { criterion: 'Project evidence', weight: 10, a: 3, b: 5, c: 3 },
    { criterion: 'AI testing and QA', weight: 10, a: 2, b: 5, c: 4 },
    { criterion: 'Data security and permissions', weight: 10, a: 3, b: 4, c: 4 },
    { criterion: 'Pricing transparency', weight: 10, a: 5, b: 4, c: 4 },
    { criterion: 'Post-launch support', weight: 5, a: 3, b: 4, c: 3 },
    { criterion: 'Ownership and documentation', weight: 5, a: 3, b: 4, c: 3 },
    { criterion: 'Communication and project management', weight: 5, a: 4, b: 4, c: 3 },
];

const HowToChooseAICompanyIndiaPage = () => {
    // 01 / Cost Comparison
    const [sa, setSa] = useState('200000');
    const [sb, setSb] = useState('400000');
    const [ma, setMa] = useState('40000');
    const [mb, setMb] = useState('15000');

    // 02 / ROI Calculator
    const [vol, setVol] = useState('6000');
    const [mins, setMins] = useState('6');
    const [share, setShare] = useState('40');
    const [hour, setHour] = useState('250');
    const [setup, setSetup] = useState('300000');
    const [monthly, setMonthly] = useState('25000');

    // 03 / Vendor Scorecard
    const [rows, setRows] = useState(() => INITIAL_SCORECARD.map((r) => ({ ...r })));

    useEffect(() => {
        if (window.location.hash) {
            const target = document.getElementById(window.location.hash.slice(1));
            if (target) {
                setTimeout(() => target.scrollIntoView({ behavior: 'auto', block: 'start' }), 50);
                return;
            }
        }
        window.scrollTo(0, 0);
    }, []);

    const isValidNum = (v: string, max: number, integer = false) => {
        if (v.trim() === '') return false;
        const n = Number(v);
        if (!Number.isFinite(n) || n < 0 || n > max) return false;
        if (integer && !Number.isInteger(n)) return false;
        return true;
    };

    // Compare calc
    const compareValid =
        isValidNum(sa, 1000000000, true) &&
        isValidNum(sb, 1000000000, true) &&
        isValidNum(ma, 1000000000, true) &&
        isValidNum(mb, 1000000000, true);
    const nSa = Number(sa), nSb = Number(sb), nMa = Number(ma), nMb = Number(mb);
    const costA = nSa + 12 * nMa;
    const costB = nSb + 12 * nMb;
    const maxCost = Math.max(1, costA, costB);

    // ROI calc
    const roiValid =
        isValidNum(vol, 10000000, true) &&
        isValidNum(mins, 1440) &&
        isValidNum(share, 100) &&
        isValidNum(hour, 1000000) &&
        isValidNum(setup, 1000000000, true) &&
        isValidNum(monthly, 1000000000, true);
    const nVol = Number(vol), nMins = Number(mins), nShare = Number(share), nHour = Number(hour), nSetup = Number(setup), nMonthly = Number(monthly);
    const time = (nVol * nMins) / 60;
    const frac = nShare / 100;
    const gross = time * frac * nHour;
    const net = gross - nMonthly;
    const expense = nSetup + 12 * nMonthly;
    const year = 12 * gross - expense;

    // Scorecard calc
    const weightSum = rows.reduce((acc, r) => acc + (Number.isFinite(r.weight) ? r.weight : 0), 0);
    const scores = [0, 1, 2].map((j) =>
        rows.reduce((sum, r) => {
            const rating = j === 0 ? r.a : j === 1 ? r.b : r.c;
            return sum + r.weight * rating;
        }, 0) / 5
    );
    const topScore = Math.max(...scores);

    return (
        <div className="choose-ai-page bg-white min-h-screen pt-20">
            <SEO
                title="How to Choose an AI Development Company in India | Frostrek AI"
                description="Compare AI development companies in India, understand project costs, evaluate AI solutions and choose the right development partner for your business."
                path="/resources/blog/how-to-choose-ai-development-company-india"
                type="article"
                noindex={true}
            />

            <style>{`
                .choose-ai-page { color:#142f3b; font:18px/1.65 Arial,sans-serif; }
                .choose-ai-page a { color:#006860; text-underline-offset:4px; }
                .choose-ai-page a:hover { text-decoration-thickness:2px; }
                .choose-ai-page .cai-hero, .choose-ai-page .cai-footer { background:#ffffff; color:#142f3b; border-bottom:1px solid #e5e7eb; }
                .choose-ai-page .cai-wide, .choose-ai-page .cai-main, .choose-ai-page .cai-footer > div { width:min(1160px,90%); margin:auto; }
                .choose-ai-page .cai-between { display:flex; justify-content:space-between; align-items:center; gap:16px; }
                .choose-ai-page .cai-mini, .choose-ai-page figcaption, .choose-ai-page aside, .choose-ai-page small, .choose-ai-page button, .choose-ai-page label, .choose-ai-page th { font:600 13px/1.5 Arial,sans-serif; }
                .choose-ai-page .cai-mini, .choose-ai-page figcaption, .choose-ai-page th { letter-spacing:1.3px; text-transform:uppercase; }
                .choose-ai-page .cai-hero .cai-wide { display:grid; grid-template-columns:1.25fr 1fr; align-items:center; gap:5%; padding:54px 0; }
                .choose-ai-page .cai-hero .cai-wide > * { min-width:0; }
                .choose-ai-page .cai-hero .cai-mini, .choose-ai-page .cai-footer .cai-mini { color:#2D6A4F; letter-spacing:2px; }
                .choose-ai-page h1, .choose-ai-page h2, .choose-ai-page h3 { line-height:1.12; letter-spacing:-.035em; text-wrap:balance; }
                .choose-ai-page h1 { font-size:clamp(39px,4.3vw,64px); margin:20px 0 26px; color:#142f3b; }
                .choose-ai-page h2 { font-size:clamp(30px,3.1vw,43px); margin:64px 0 21px; scroll-margin-top:96px; color:#142f3b; }
                .choose-ai-page h3 { font-size:24px; margin:34px 0 14px; color:#142f3b; }
                .choose-ai-page .cai-dek { color:#46616b; font-size:19px; line-height:1.5; max-width:530px; }
                .choose-ai-page .cai-by { font-size:15px; margin-top:30px; color:#46616b; }
                .choose-ai-page .cai-by b { color:#142f3b; }
                .choose-ai-page svg { width:100%; height:auto; display:block; }
                .choose-ai-page .cai-quick { display:flex; gap:10px; flex-wrap:wrap; margin-top:25px; }
                .choose-ai-page .cai-quick a { font-size:14px; line-height:1.4; border:1px solid #2D6A4F; border-radius:6px; padding:9px 13px; color:#2D6A4F; text-decoration:none; }
                .choose-ai-page .cai-quick a:first-child { color:#ffffff; background:#2D6A4F; }
                .choose-ai-page .cai-quick a::after { content:" ↓"; }
                .choose-ai-page .cai-main { display:grid; grid-template-columns:218px minmax(0,766px); gap:7%; padding:56px 0 68px; }
                .choose-ai-page aside { align-self:start; position:sticky; top:96px; max-height:85vh; overflow:auto; }
                .choose-ai-page aside a { display:block; border-bottom:1px solid #d5e3e1; padding:10px 0; text-decoration:none; color:#345060; }
                .choose-ai-page aside .cai-mini, .choose-ai-page figcaption { color:#006860; }
                .choose-ai-page article { min-width:0; }
                .choose-ai-page p { margin:0 0 18px; }
                .choose-ai-page article > p:first-child { font:28px/1.45 Georgia,serif; }
                .choose-ai-page blockquote { font:23px/1.48 Georgia,serif; margin:26px 0; padding:14px 24px; border-left:4px solid #078875; background:#eef7f4; }
                .choose-ai-page li { padding:4px 0; }
                .choose-ai-page ul { list-style:disc; padding-left:26px; margin-bottom:18px; }
                .choose-ai-page ol { list-style:decimal; padding-left:26px; margin-bottom:18px; }
                .choose-ai-page li::marker { color:#00786b; font-weight:bold; }
                .choose-ai-page table { border-collapse:collapse; width:100%; font-size:16px; line-height:1.5; margin:22px 0 28px; }
                .choose-ai-page td, .choose-ai-page th { text-align:left; padding:13px; vertical-align:top; border-bottom:1px solid #d0dfdf; }
                .choose-ai-page th { background:#123744; color:white; font-size:12px; letter-spacing:.7px; }
                .choose-ai-page td:first-child { width:40%; font-weight:bold; }
                .choose-ai-page tr:nth-child(odd) { background:#f0f6f4; }
                .choose-ai-page figure { margin:32px 0; padding:26px; background:#edf6f3; border-radius:14px; }
                .choose-ai-page figcaption { margin-bottom:20px; }
                .choose-ai-page .cai-process { display:flex; align-items:center; justify-content:center; gap:4px; }
                .choose-ai-page .cai-process b { flex:1; text-align:center; font-size:14px; line-height:1.35; padding:16px 5px; background:#fff; border-radius:7px; border:1px solid #bed9d4; overflow-wrap:anywhere; min-width:0; }
                .choose-ai-page .cai-process i { color:#00665b; font-style:normal; }
                .choose-ai-page .cai-tool { background:#ecf5f2; padding:26px; border:1px solid #c8e0d9; border-radius:16px; margin:32px 0; scroll-margin-top:96px; }
                .choose-ai-page .cai-tool h3 { font-size:28px; margin:12px 0; }
                .choose-ai-page .cai-tool .cai-mini { color:#00665b; }
                .choose-ai-page .cai-tool p { font-size:15px; line-height:1.5; }
                .choose-ai-page .cai-tool button { background:#fff; color:#15453f; border:1px solid #91bcb4; border-radius:6px; padding:8px 12px; cursor:pointer; }
                .choose-ai-page .cai-tool button:hover { background:#ceeee4; }
                .choose-ai-page .cai-fields { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:16px; }
                .choose-ai-page .cai-fields label { display:flex; flex-direction:column; justify-content:space-between; gap:5px; }
                .choose-ai-page .cai-tool input, .choose-ai-page .cai-tool select { font:16px Arial; color:#123141; width:100%; padding:11px 8px; border:1px solid #93b5ad; background:white; border-radius:6px; min-width:0; }
                .choose-ai-page .cai-answer { background:#0b3040; color:white; padding:21px; border-radius:10px; margin-top:22px; font-variant-numeric:tabular-nums; overflow-wrap:anywhere; }
                .choose-ai-page .cai-answer strong { color:#96f2d7; display:block; font-size:23px; line-height:1.3; margin-top:10px; }
                .choose-ai-page .cai-answer p { margin:10px 0 0; }
                .choose-ai-page .cai-line { display:flex; justify-content:space-between; align-items:flex-start; gap:12px; padding:5px 0; font-size:15px; }
                .choose-ai-page .cai-line span { min-width:0; }
                .choose-ai-page .cai-line b { text-align:right; white-space:nowrap; flex-shrink:0; }
                .choose-ai-page .cai-track { height:8px; border-radius:6px; background:#315464; overflow:hidden; margin-bottom:9px; }
                .choose-ai-page .cai-track div { background:#80d8c8; height:100%; }
                .choose-ai-page .cai-track .best { background:#ffbf73; }
                .choose-ai-page .cai-score { table-layout:fixed; }
                .choose-ai-page .cai-score td, .choose-ai-page .cai-score th { font-size:14px; padding:7px 4px; text-align:center; }
                .choose-ai-page .cai-score td:first-child, .choose-ai-page .cai-score th:first-child { text-align:left; width:42%; padding-left:10px; }
                .choose-ai-page .cai-score td:first-child { font-weight:500; }
                .choose-ai-page .cai-score th { letter-spacing:0; text-transform:none; }
                .choose-ai-page .cai-score select { text-align:center; }
                .choose-ai-page .cai-score input { padding:11px 4px; }
                .choose-ai-page .cai-tool small { display:block; margin-top:15px; font-weight:400; }
                .choose-ai-page .cai-offers { table-layout:fixed; }
                .choose-ai-page .cai-offers td:first-child, .choose-ai-page .cai-offers th:first-child { width:31%; }
                .choose-ai-page .cai-offers td, .choose-ai-page .cai-offers th { padding:10px 8px; overflow-wrap:anywhere; }
                .choose-ai-page .cai-offers td { font-size:15px; }
                .choose-ai-page details { border-bottom:1px solid #cbdedb; padding:16px 0; }
                .choose-ai-page summary { font-weight:bold; cursor:pointer; }
                .choose-ai-page details p { margin:14px 0 0; }
                .choose-ai-page .cai-bio { border-top:1px solid #c1d0d1; margin-top:42px; font-size:16px; }
                .choose-ai-page .cai-bio p:last-child { font-size:14px; color:#46616b; }
                .choose-ai-page .cai-footer { padding:52px 0; border-top:1px solid #e5e7eb; border-bottom:0; }
                .choose-ai-page .cai-footer h2 { margin:16px 0 26px; color:#142f3b; }
                .choose-ai-page .cai-cta { display:inline-block; background:#2D6A4F; color:#ffffff; padding:15px 22px; border-radius:7px; font-weight:700; font-size:16px; text-decoration:none; }
                .choose-ai-page .cai-secondary { color:#2D6A4F; background:transparent; border:1px solid #2D6A4F; margin-left:12px; }
                .choose-ai-page .cai-footer p { margin:18px 0 0; font-size:15px; color:#46616b; }
                @media(max-width:1000px) {
                    .choose-ai-page .cai-process { flex-direction:column; }
                    .choose-ai-page .cai-process b { width:100%; }
                    .choose-ai-page .cai-process i { transform:rotate(90deg); line-height:1; }
                }
                @media(max-width:840px) {
                    .choose-ai-page .cai-main { display:block; padding-top:32px; }
                    .choose-ai-page aside { display:none; }
                    .choose-ai-page .cai-hero .cai-wide { display:block; padding:34px 0; }
                    .choose-ai-page .cai-hero svg { max-width:450px; margin:28px auto 0; }
                    .choose-ai-page { font-size:17px; }
                    .choose-ai-page h2 { margin-top:45px; }
                    .choose-ai-page article > p:first-child { font-size:24px; }
                }
                @media(max-width:690px) {
                    .choose-ai-page .cai-tool { padding:14px; }
                    .choose-ai-page .cai-fields { gap:10px; }
                    .choose-ai-page .cai-fields label { font-size:13px; }
                    .choose-ai-page .cai-answer { padding:14px; }
                    .choose-ai-page .cai-answer strong { font-size:20px; }
                    .choose-ai-page .cai-score td:first-child, .choose-ai-page .cai-score th:first-child { width:36%; padding-left:4px; }
                    .choose-ai-page .cai-score input, .choose-ai-page .cai-score select { padding:11px 1px; font-size:16px; }
                    .choose-ai-page .cai-score td, .choose-ai-page .cai-score th { font-size:12px; padding:7px 2px; }
                    .choose-ai-page .cai-offers, .choose-ai-page .cai-offers tbody, .choose-ai-page .cai-offers tr, .choose-ai-page .cai-offers td { display:block; }
                    .choose-ai-page .cai-offers thead { position:absolute; clip-path:inset(50%); width:1px; overflow:hidden; }
                    .choose-ai-page .cai-offers td:first-child { background:#103645; color:white; width:100%; }
                    .choose-ai-page .cai-offers td:not(:first-child) { display:grid; grid-template-columns:95px 1fr; gap:6px; }
                    .choose-ai-page .cai-offers td:not(:first-child)::before { content:attr(data-company); font-weight:600; color:#07584e; }
                    .choose-ai-page .cai-secondary { margin:12px 0 0; }
                    .choose-ai-page .cai-cta { display:block; text-align:center; }
                }
                @media(max-width:640px) {
                    .choose-ai-page .cai-tool { margin-right:72px; scroll-margin-top:78px; padding:14px 12px; }
                    .choose-ai-page .cai-tool h3 { font-size:22px; margin:8px 0; }
                    .choose-ai-page .cai-line { font-size:13.5px; gap:8px; align-items:flex-start; }
                    .choose-ai-page .cai-line b { white-space:nowrap; flex-shrink:0; }
                    .choose-ai-page .cai-answer { padding:12px; margin-top:14px; }
                    .choose-ai-page .cai-answer strong { font-size:18px; }
                }
            `}</style>

            <section className="cai-hero">
                <div className="cai-wide">
                    <div>
                        <div className="cai-mini">India &nbsp; / &nbsp; Business owner’s guide</div>
                        <h1>How to Choose an AI Development Company in India: A Business Owner’s Guide</h1>
                        <p className="cai-dek">Three proposals. Three very different prices. Find out what each quote covers and which provider can prove it works.</p>
                        <div className="cai-by"><b>Rashmi Mittal</b> &nbsp;·&nbsp; Co-Founder, Frostrek AI</div>
                        <nav className="cai-quick" aria-label="Jump to a calculator">
                            <a href="#compare">Compare costs</a>
                            <a href="#roi">AI ROI</a>
                            <a href="#score">Score vendors</a>
                        </nav>
                    </div>
                    <svg viewBox="0 0 476 382" role="img" aria-label="Illustrative setup quotes range from ₹50,000 for a chatbot to ₹12 lakh for enterprise automation.">
                        <g fontFamily="Arial" fill="#b3d8dc">
                            <rect x="6" y="5" width="464" height="372" rx="22" fill="#103747" stroke="#376072" />
                            <text x="34" y="47" fontSize="15" fontWeight="bold" letterSpacing="1.7">ILLUSTRATIVE SETUP QUOTES</text>
                            <g transform="translate(34 93)">
                                <text fill="#fff" fontSize="19">Website chatbot</text>
                                <text x="404" textAnchor="end" fontSize="22" fill="#fff" fontWeight="bold">₹50,000</text>
                                <rect y="17" width="404" height="12" rx="6" fill="#2a5060" />
                                <rect y="17" width="17" height="12" rx="6" fill="#7ee5cc" />
                            </g>
                            <g transform="translate(34 178)">
                                <text fill="#fff" fontSize="19">Custom AI agent</text>
                                <text x="404" textAnchor="end" fontSize="22" fill="#fff" fontWeight="bold">₹3 lakh</text>
                                <rect y="17" width="404" height="12" rx="6" fill="#2a5060" />
                                <rect y="17" width="101" height="12" rx="6" fill="#7ee5cc" />
                            </g>
                            <g transform="translate(34 263)">
                                <text fill="#fff" fontSize="19">Enterprise automation</text>
                                <text x="404" textAnchor="end" fontSize="22" fill="#fff" fontWeight="bold">₹12 lakh</text>
                                <rect y="17" width="404" height="12" rx="6" fill="#2a5060" />
                                <rect y="17" width="404" height="12" rx="6" fill="#ffbc75" />
                            </g>
                            <path d="M34 316H438" stroke="#476b77" />
                            <text x="34" y="349" fontSize="16">Different scopes. Operating costs excluded.</text>
                        </g>
                    </svg>
                </div>
            </section>

            <main className="cai-main">
                <aside>
                    <div className="cai-mini">Buyer tools &amp; guide</div>
                    <a href="#compare">01 / Compare costs</a>
                    <a href="#roi">02 / Estimate ROI</a>
                    <a href="#score">03 / Rate providers</a>
                    <a href="#problem">Business requirements</a>
                    <a href="#solution">AI solutions</a>
                    <a href="#examples">Five business examples</a>
                    <a href="#integration">Integrations</a>
                    <a href="#demo">Demo checklist</a>
                    <a href="#cost">Development costs</a>
                    <a href="#security">Security and QA</a>
                    <a href="#proof">Evidence and ownership</a>
                    <a href="#support">Support</a>
                    <a href="#warning">Warning signs</a>
                    <a href="#pilot">Pilot scope</a>
                    <a href="#faq">FAQs</a>
                </aside>

                <article>
                    <p>Imagine you receive three proposals for implementing artificial intelligence in your business.</p>
                    <p>The first company offers an AI chatbot for ₹50,000. The second proposes a customised AI agent for ₹3 lakh. The third recommends an enterprise AI automation system costing ₹12 lakh.</p>
                    <p>All three companies promise to automate customer enquiries, reduce operational workload and improve customer experience.</p>
                    <blockquote>Which one should you choose?</blockquote>
                    <p>The answer depends on what each company is actually building, how it connects with your existing business systems and what happens after implementation.</p>
                    <p>For business owners, evaluating an AI development company can be difficult because similar terminology is often used to describe very different solutions.</p>
                    <p>A chatbot, an AI agent, a workflow automation system and a custom AI application can serve entirely different business requirements.</p>
                    <p>This guide explains how to evaluate AI development companies in India, compare their proposals, understand implementation costs and choose a technology partner suited to your business.</p>
                    <p><i>The proposal amounts above are fictional examples created to illustrate differences in project scope.</i></p>

                    <h2 id="problem">1. Start With Your Business Problem</h2>
                    <p>Before approaching an AI development company, identify the business problem you want to solve.</p>
                    <p>Many businesses begin with a broad requirement.</p>
                    <blockquote>“We want to introduce AI into our company.”</blockquote>
                    <p>A more useful starting point would be the following.</p>
                    <blockquote>“Our sales team receives 300 enquiries every day across WhatsApp, email and our website. We need a system that qualifies these enquiries, updates our CRM and assigns interested customers to the right salesperson.”</blockquote>
                    <p>The second requirement gives an AI development company a measurable problem to investigate.</p>
                    <h3>Common business problems that AI can help address</h3>
                    <table>
                        <thead><tr><th>Business problem</th><th>Potential AI solution</th></tr></thead>
                        <tbody>
                            <tr><td>Customer enquiries remain unanswered</td><td>AI customer support agent</td></tr>
                            <tr><td>Sales leads are missed</td><td>AI lead qualification and CRM automation</td></tr>
                            <tr><td>Employees spend hours searching documents</td><td>Internal AI knowledge assistant</td></tr>
                            <tr><td>Manual order processing</td><td>Order management automation</td></tr>
                            <tr><td>Repetitive customer calls</td><td>AI voice agent with human escalation</td></tr>
                            <tr><td>Slow quotation preparation</td><td>AI-assisted quotation generation</td></tr>
                            <tr><td>Inconsistent customer responses</td><td>AI response evaluation and quality monitoring</td></tr>
                            <tr><td>Disconnected business applications</td><td>Custom software and AI integration</td></tr>
                            <tr><td>Large volumes of invoices</td><td>Document extraction and validation</td></tr>
                            <tr><td>Customers struggle to find relevant products</td><td>AI-powered product discovery</td></tr>
                        </tbody>
                    </table>
                    <p>A capable AI development partner should understand your current workflow, identify where delays occur and recommend an appropriate solution.</p>
                    <p>In some situations, conventional software automation may be sufficient. In others, AI can help interpret unstructured information, understand customer requests and support more complex decisions.</p>

                    <h2 id="solution">2. Understand What Type of AI Solution You Actually Need</h2>
                    <p>Different AI solutions serve different purposes. Understanding the distinction can prevent unnecessary investment.</p>
                    <h3>AI Chatbot Development</h3>
                    <p>An AI chatbot can answer customer questions using information from approved sources such as product catalogues, company policies and knowledge bases.</p>
                    <p>It may be suitable for businesses that receive repetitive enquiries about the following topics.</p>
                    <ul>
                        <li>Products and services.</li>
                        <li>Working hours.</li>
                        <li>Delivery policies.</li>
                        <li>Pricing information.</li>
                        <li>Appointment availability.</li>
                        <li>Frequently asked questions.</li>
                    </ul>
                    <p>A chatbot can be a useful starting point when customers primarily need information.</p>

                    <h3>AI Agent Development</h3>
                    <p>An <a href="/solutions/ai-agents">AI agent</a> can interact with connected applications and perform authorised business actions.</p>
                    <p>Depending on its implementation, an AI agent may perform the following tasks.</p>
                    <ul>
                        <li>Check product availability.</li>
                        <li>Create a sales opportunity.</li>
                        <li>Schedule appointments.</li>
                        <li>Retrieve order information.</li>
                        <li>Update customer records.</li>
                        <li>Generate support tickets.</li>
                        <li>Transfer complex requests to employees.</li>
                    </ul>
                    <p>Its effectiveness depends on the quality of its integrations, permissions, business rules and testing.</p>

                    <h3>AI Workflow Automation</h3>
                    <p>Workflow automation connects multiple steps across business applications.</p>
                    <p>For example, a manufacturing company could automate its enquiry management process.</p>
                    <figure>
                        <figcaption>From enquiry to follow-up</figcaption>
                        <div className="cai-process">
                            <b>Customer enquiry</b><i>→</i>
                            <b>Requirement extraction</b><i>→</i>
                            <b>Product matching</b><i>→</i>
                            <b>CRM entry</b><i>→</i>
                            <b>Sales assignment</b><i>→</i>
                            <b>Follow-up reminder</b>
                        </div>
                    </figure>
                    <p>AI can interpret the customer’s request, while software rules control how information moves between departments.</p>

                    <h3>Custom AI Software Development</h3>
                    <p>Some businesses require a dedicated application designed around their existing operations.</p>
                    <ul>
                        <li>AI-enabled manufacturing dashboards.</li>
                        <li>Procurement and supplier management systems.</li>
                        <li>Customer relationship management platforms.</li>
                        <li>Intelligent inventory management.</li>
                        <li>Enterprise document management.</li>
                        <li>Industry-specific AI assistants.</li>
                        <li>B2B ordering platforms.</li>
                    </ul>
                    <p>These projects may involve <a href="/solutions/custom-software-ai-integration">custom application development and AI integration</a>, database engineering, user interfaces and AI models.</p>

                    <h3>AI Consulting</h3>
                    <p>A business may know that its operations need improvement without knowing where AI should be introduced.</p>
                    <p><a href="/solutions/ai-consulting">AI consulting</a> can help identify suitable use cases, assess data availability, estimate implementation requirements and prioritise potential projects.</p>
                    <p>A useful consulting engagement should produce a clear recommendation about what to build, what to postpone and how to measure the results.</p>

                    <h3>LLM Training and AI Evaluation</h3>
                    <p>Businesses operating specialised AI applications may require <a href="/solutions/llm-model-training">domain-specific training examples</a>, human feedback, response evaluation or model improvement.</p>
                    <p>For example, a technical support assistant may need to understand industry-specific terminology and distinguish between several similar product configurations.</p>
                    <p><a href="/solutions/llm-evaluation-rlhf">Human evaluation of AI responses</a> can help identify incorrect responses, unsupported claims and inconsistent reasoning.</p>
                    <p>The development company should establish whether the problem requires better training data, improved information retrieval, clearer instructions or changes to the underlying software.</p>

                    <h2 id="examples">3. Look for Experience Relevant to Your Industry</h2>
                    <p>An AI development company may have strong technical capabilities while having limited experience with your particular business processes.</p>
                    <p>Ask how the company would approach a realistic situation from your industry. The five examples below are fictional.</p>

                    <h3>Example 1. A textile wholesaler in Surat</h3>
                    <p>A textile supplier receives enquiries through WhatsApp, email and its website. Customers frequently ask about the following details.</p>
                    <ul>
                        <li>Fabric composition.</li>
                        <li>Available colours.</li>
                        <li>Minimum order quantities.</li>
                        <li>Wholesale pricing.</li>
                        <li>Dispatch timelines.</li>
                        <li>Custom manufacturing requirements.</li>
                    </ul>
                    <p>A basic chatbot could answer general product questions.</p>
                    <p>A more advanced solution could retrieve approved catalogue information, collect order requirements, identify the customer’s wholesale category and prepare a structured enquiry for the sales team.</p>
                    <p>Before confirming pricing or delivery commitments, the system should check the applicable business rules and obtain approval where required.</p>
                    <blockquote>Can the proposed AI solution handle different prices for different buyers, changing stock availability and customised order requirements?</blockquote>

                    <h3>Example 2. A jewellery and handicrafts exporter in Jaipur</h3>
                    <p>An exporter receives international enquiries from buyers interested in customised products.</p>
                    <p>A buyer requests 500 units with specific packaging, branding and delivery requirements.</p>
                    <p>The AI system could help with the following tasks.</p>
                    <ul>
                        <li>Extract product specifications.</li>
                        <li>Identify missing information.</li>
                        <li>Retrieve relevant catalogue items.</li>
                        <li>Prepare a draft quotation.</li>
                        <li>Forward the requirement to the appropriate manager.</li>
                        <li>Record the enquiry in the CRM.</li>
                    </ul>
                    <p>Final commercial commitments should remain subject to authorised review.</p>
                    <blockquote>Can the system distinguish between an indicative quotation and an approved commercial offer?</blockquote>

                    <h3>Example 3. A manufacturing company in Faridabad</h3>
                    <p>A manufacturer maintains production schedules, inventory records and supplier information across multiple applications.</p>
                    <p>Employees frequently contact different departments to determine whether a particular order can be completed on time.</p>
                    <p>An internal AI assistant could help authorised employees retrieve relevant information from connected systems. For example, a sales manager could ask the following question.</p>
                    <blockquote>Can we supply 2,000 additional units of Product A within the next 15 days?</blockquote>
                    <p>The assistant could retrieve available inventory, existing production commitments, material availability and pending purchase orders.</p>
                    <p>The final delivery commitment could then be reviewed by the production manager.</p>
                    <blockquote>Can the AI company integrate with our existing ERP and production systems while respecting department-level permissions?</blockquote>

                    <h3>Example 4. An e-commerce business in Mumbai</h3>
                    <p>An online retailer receives thousands of monthly customer enquiries about orders, returns, exchanges and refunds.</p>
                    <p>An AI customer support agent could help customers track orders, understand return eligibility and initiate permitted requests.</p>
                    <p>However, the development company must demonstrate how the agent handles difficult situations.</p>
                    <ul>
                        <li>A payment has been deducted but the order is missing.</li>
                        <li>A customer requests a refund outside the return period.</li>
                        <li>An item becomes unavailable during checkout.</li>
                        <li>A customer requests an address change after dispatch.</li>
                        <li>A refund request has already been created through another channel.</li>
                    </ul>
                    <p>These scenarios reveal how well the proposed solution handles actual business operations.</p>

                    <h3>Example 5. A service company in Gurugram</h3>
                    <p>A growing B2B service company generates leads through its website, LinkedIn, digital advertising and referral channels.</p>
                    <p>Its sales team spends several hours reviewing enquiries and scheduling introductory calls.</p>
                    <p>An AI sales assistant could collect requirements, identify relevant services, check calendar availability and update the CRM.</p>
                    <p>The business should be able to track the entire journey from an initial enquiry to a qualified opportunity and a confirmed meeting.</p>
                    <blockquote>Can the company demonstrate how each enquiry reaches the sales team and how unsuccessful transfers are recovered?</blockquote>

                    <h2 id="integration">4. Check Whether the Company Can Integrate With Your Existing Software</h2>
                    <p>A successful AI implementation often depends on how effectively it connects with the systems your business already uses.</p>
                    <p>You may have invested in software such as the following.</p>
                    <ul>
                        <li>Salesforce, HubSpot or Zoho CRM.</li>
                        <li>Shopify or WooCommerce.</li>
                        <li>SAP, Microsoft Dynamics or other ERP platforms.</li>
                        <li>WhatsApp Business Platform.</li>
                        <li>Accounting and inventory management software.</li>
                        <li>Google Workspace or Microsoft 365.</li>
                        <li>Internal databases and custom applications.</li>
                        <li>Appointment and scheduling platforms.</li>
                    </ul>
                    <p>Before selecting an AI development company, ask for an integration assessment.</p>
                    <h3>What an integration assessment should cover</h3>
                    <table>
                        <thead><tr><th>Area</th><th>What the provider should establish</th></tr></thead>
                        <tbody>
                            <tr><td>Existing applications</td><td>Which systems need to communicate with the AI solution?</td></tr>
                            <tr><td>Data access</td><td>What information can the AI retrieve?</td></tr>
                            <tr><td>Write permissions</td><td>Which records can it create or update?</td></tr>
                            <tr><td>Data freshness</td><td>How frequently must information be refreshed?</td></tr>
                            <tr><td>API availability</td><td>Which supported connections are available?</td></tr>
                            <tr><td>Error handling</td><td>What happens when a connected system fails?</td></tr>
                            <tr><td>Duplicate prevention</td><td>How will repeated requests be managed?</td></tr>
                            <tr><td>Human approval</td><td>Which actions require employee authorisation?</td></tr>
                            <tr><td>Monitoring</td><td>How will unsuccessful operations be identified?</td></tr>
                            <tr><td>Additional costs</td><td>What licences, API charges or middleware are required?</td></tr>
                        </tbody>
                    </table>
                    <p>An AI solution that works independently from your business applications may still require employees to manually transfer information between systems.</p>
                    <p>These additional manual steps should be considered when estimating the value of automation.</p>

                    <h2 id="demo">5. Ask for a Practical Demonstration</h2>
                    <p>A presentation can explain what an AI company intends to build. A practical demonstration can show how the proposed solution behaves.</p>
                    <p>Consider asking the development company to demonstrate a complete customer enquiry workflow.</p>
                    <h3>Suggested demonstration</h3>
                    <p>A customer submits the following request.</p>
                    <blockquote>“We are looking for a supplier who can deliver 1,000 customised products every month. We need pricing, delivery timelines and a meeting with your sales team.”</blockquote>
                    <p>A proposed AI system should be able to demonstrate the following sequence within an agreed test environment.</p>
                    <table>
                        <thead><tr><th>Step</th><th>Expected result</th></tr></thead>
                        <tbody>
                            <tr><td>Understand the enquiry</td><td>Identify the product, quantity and recurring requirement</td></tr>
                            <tr><td>Collect missing details</td><td>Ask relevant clarification questions</td></tr>
                            <tr><td>Identify the customer</td><td>Check for an existing CRM record</td></tr>
                            <tr><td>Create an opportunity</td><td>Save the verified requirement</td></tr>
                            <tr><td>Assign a salesperson</td><td>Apply the company’s routing rules</td></tr>
                            <tr><td>Schedule a meeting</td><td>Check actual calendar availability</td></tr>
                            <tr><td>Confirm the booking</td><td>Retrieve the booking confirmation</td></tr>
                            <tr><td>Update the dashboard</td><td>Display the verified enquiry and booking status</td></tr>
                        </tbody>
                    </table>
                    <p><strong>Then introduce a failure.</strong></p>
                    <p>Ask the company to demonstrate what happens when the CRM connection becomes unavailable.</p>
                    <p>Does the enquiry disappear? Does the AI incorrectly promise a callback? Is the request retained for follow-up?</p>
                    <p>A company that can demonstrate how it manages these situations gives you more useful evidence for your purchasing decision.</p>

                    <h2 id="cost">6. Understand AI Development Costs in India</h2>
                    <p>One of the first questions business owners ask is how much it costs to develop an AI solution in India.</p>
                    <p>The answer depends on the scope, complexity, integrations, usage levels, security requirements and ongoing support.</p>
                    <p>
                        Still planning your budget? Use the{' '}
                        <a href="/resources/blog/ai-development-cost-in-india#calculator">AI development cost calculator</a>{' '}
                        to estimate setup, rollout and monthly costs before you request quotes.
                    </p>
                    <p>Consider three illustrative proposals for a customer service business.</p>
                    <table className="cai-offers">
                        <thead><tr><th>Requirement</th><th>Proposal A</th><th>Proposal B</th><th>Proposal C</th></tr></thead>
                        <tbody>
                            <tr><td data-company="Proposal">Illustrative setup cost</td><td data-company="Proposal A">₹50,000</td><td data-company="Proposal B">₹3,00,000</td><td data-company="Proposal C">₹12,00,000</td></tr>
                            <tr><td data-company="Proposal">Website chatbot</td><td data-company="Proposal A">Included</td><td data-company="Proposal B">Included</td><td data-company="Proposal C">Included</td></tr>
                            <tr><td data-company="Proposal">Approved knowledge base</td><td data-company="Proposal A">Basic</td><td data-company="Proposal B">Included</td><td data-company="Proposal C">Included</td></tr>
                            <tr><td data-company="Proposal">CRM integration</td><td data-company="Proposal A">Excluded</td><td data-company="Proposal B">Included</td><td data-company="Proposal C">Included</td></tr>
                            <tr><td data-company="Proposal">Order management integration</td><td data-company="Proposal A">Excluded</td><td data-company="Proposal B">Limited</td><td data-company="Proposal C">Included</td></tr>
                            <tr><td data-company="Proposal">Multiple channels</td><td data-company="Proposal A">Excluded</td><td data-company="Proposal B">Selected channels</td><td data-company="Proposal C">Agreed channels</td></tr>
                            <tr><td data-company="Proposal">Custom dashboard</td><td data-company="Proposal A">Excluded</td><td data-company="Proposal B">Basic</td><td data-company="Proposal C">Included</td></tr>
                            <tr><td data-company="Proposal">Business-specific permissions</td><td data-company="Proposal A">Limited</td><td data-company="Proposal B">Configurable</td><td data-company="Proposal C">Role-based</td></tr>
                            <tr><td data-company="Proposal">Evaluation and monitoring</td><td data-company="Proposal A">Limited</td><td data-company="Proposal B">Defined scope</td><td data-company="Proposal C">Ongoing programme</td></tr>
                        </tbody>
                    </table>
                    <p><i>These examples illustrate how different project scopes can affect proposals. They are not market averages, standard industry rates or Frostrek pricing.</i></p>

                    <h3>Initial development costs</h3>
                    <p>A development proposal may include the following items.</p>
                    <ul>
                        <li>Business requirement analysis.</li>
                        <li>Solution architecture.</li>
                        <li>UI/UX design.</li>
                        <li>Application development.</li>
                        <li>AI model integration.</li>
                        <li>Database development.</li>
                        <li>Business application integrations.</li>
                        <li>Testing and deployment.</li>
                        <li>Employee training.</li>
                    </ul>

                    <h3>Ongoing operational costs</h3>
                    <p>Businesses should also understand the recurring costs associated with running an AI application.</p>
                    <ul>
                        <li>AI model usage.</li>
                        <li>Cloud infrastructure.</li>
                        <li>Database storage.</li>
                        <li>Messaging platform charges.</li>
                        <li>Voice and telephony services.</li>
                        <li>Monitoring and maintenance.</li>
                        <li>Human evaluation.</li>
                        <li>Technical support.</li>
                        <li>Future changes and upgrades.</li>
                    </ul>

                    <h3>Compare the total cost of ownership</h3>
                    <p>Suppose one provider charges ₹2 lakh for implementation and ₹40,000 per month for operation. Another provider charges ₹4 lakh for implementation and ₹15,000 per month.</p>

                    <section className="cai-tool" id="compare" aria-label="AI Development Cost Comparison">
                        <div className="cai-between">
                            <span className="cai-mini">01 / Interactive</span>
                            <button type="button" onClick={() => { setSa('200000'); setSb('400000'); setMa('40000'); setMb('15000'); }}>Reset</button>
                        </div>
                        <h3>AI Development Cost Comparison</h3>
                        <p>Enter two quotes in Indian rupees. Year one includes setup plus 12 monthly payments.</p>
                        <div className="cai-fields">
                            <label>A · Setup (₹)<input type="number" inputMode="numeric" step="1" min="0" max="1000000000" value={sa} onChange={(e) => setSa(e.target.value)} /></label>
                            <label>B · Setup (₹)<input type="number" inputMode="numeric" step="1" min="0" max="1000000000" value={sb} onChange={(e) => setSb(e.target.value)} /></label>
                            <label>A · Monthly (₹)<input type="number" inputMode="numeric" step="1" min="0" max="1000000000" value={ma} onChange={(e) => setMa(e.target.value)} /></label>
                            <label>B · Monthly (₹)<input type="number" inputMode="numeric" step="1" min="0" max="1000000000" value={mb} onChange={(e) => setMb(e.target.value)} /></label>
                        </div>
                        <div className="cai-answer" aria-live="polite">
                            {!compareValid ? (
                                'Check your entries. Enter whole numbers from 0 to 1,00,00,00,000.'
                            ) : (
                                <>
                                    <div className="cai-line"><span>A · 12 months of operation</span><b>{money(12 * nMa)}</b></div>
                                    <div className="cai-line"><span>A · Year one</span><b>{money(costA)}</b></div>
                                    <div className="cai-track"><div style={{ width: `${(100 * costA) / maxCost}%` }} /></div>
                                    <div className="cai-line"><span>B · 12 months of operation</span><b>{money(12 * nMb)}</b></div>
                                    <div className="cai-line"><span>B · Year one</span><b>{money(costB)}</b></div>
                                    <div className="cai-track"><div style={{ width: `${(100 * costB) / maxCost}%` }} /></div>
                                    <strong>{costA === costB ? 'Equal first-year cost' : `Provider ${costA < costB ? 'A' : 'B'} costs ${money(Math.abs(costA - costB))} less in year one.`}</strong>
                                </>
                            )}
                        </div>
                        <small>Illustrative defaults. Your entries stay in this page and clear on reload.</small>
                    </section>

                    <p>Provider B costs ₹1 lakh less over the first year under the original assumptions.</p>
                    <p>Before making a decision, confirm that both proposals cover comparable functionality, usage, support and service levels.</p>

                    <h2 id="returns">7. Calculate Whether AI Will Deliver a Financial Return</h2>
                    <p>AI development should have a business justification.</p>
                    <p>Consider a company processing 6,000 customer enquiries each month. Employees currently spend an average of six minutes handling each enquiry.</p>
                    <p>That represents 600 hours of work every month.</p>
                    <p>Suppose an AI implementation can fully resolve 40% of these enquiries without additional employee intervention.</p>

                    <section className="cai-tool" id="roi" aria-label="AI ROI Calculator">
                        <div className="cai-between">
                            <span className="cai-mini">02 / Interactive</span>
                            <button type="button" onClick={() => { setVol('6000'); setMins('6'); setShare('40'); setHour('250'); setSetup('300000'); setMonthly('25000'); }}>Reset</button>
                        </div>
                        <h3>AI ROI Calculator</h3>
                        <p>Estimate the value of released staff time. First-year ROI uses net value after all first-year costs divided by all first-year costs. Payback assumes the same net value every month.</p>
                        <div className="cai-fields">
                            <label>Monthly enquiries<input type="number" inputMode="numeric" step="1" min="0" max="10000000" value={vol} onChange={(e) => setVol(e.target.value)} /></label>
                            <label>Minutes per enquiry<input type="number" inputMode="decimal" step="any" min="0" max="1440" value={mins} onChange={(e) => setMins(e.target.value)} /></label>
                            <label>Fully automated (%)<input type="number" inputMode="decimal" step="any" min="0" max="100" value={share} onChange={(e) => setShare(e.target.value)} /></label>
                            <label>Staff cost per hour (₹)<input type="number" inputMode="decimal" step="any" min="0" max="1000000" value={hour} onChange={(e) => setHour(e.target.value)} /></label>
                            <label>Setup cost (₹)<input type="number" inputMode="numeric" step="1" min="0" max="1000000000" value={setup} onChange={(e) => setSetup(e.target.value)} /></label>
                            <label>Monthly AI cost (₹)<input type="number" inputMode="numeric" step="1" min="0" max="1000000000" value={monthly} onChange={(e) => setMonthly(e.target.value)} /></label>
                        </div>
                        <div className="cai-answer" aria-live="polite">
                            {!roiValid ? (
                                'Check your entries. Enter valid non-negative numbers within the allowed range.'
                            ) : (
                                <>
                                    <div className="cai-line"><span>Current hours / month</span><b>{fmt(time)}</b></div>
                                    <div className="cai-line"><span>Enquiries automated / month</span><b>{fmt(nVol * frac)}</b></div>
                                    <div className="cai-line"><span>Hours released / month</span><b>{fmt(time * frac)}</b></div>
                                    <div className="cai-line"><span>Monthly capacity value</span><b>{money(gross)}</b></div>
                                    <div className="cai-line"><span>Monthly net value</span><b>{money(net)}</b></div>
                                    <div className="cai-line"><span>Year-one net value</span><b>{money(year)}</b></div>
                                    <div className="cai-line"><span>Estimated year-one ROI</span><b>{expense ? `${fmt((100 * year) / expense)}%` : 'Undefined at zero cost'}</b></div>
                                    <strong>
                                        {nSetup === 0
                                            ? 'No setup cost to recover'
                                            : net <= 0
                                                ? 'No payback at this rate'
                                                : `Estimated payback ≈ ${nSetup / net < 0.05 ? 'under 0.1' : (nSetup / net).toFixed(1)} months`}
                                    </strong>
                                    <p>These figures assume all released time creates equivalent financial value. Actual cash savings may be lower.</p>
                                </>
                            )}
                        </div>
                        <small>Illustrative defaults. Your entries stay in this page and clear on reload.</small>
                    </section>

                    <p>If the initial implementation costs ₹3 lakh, the estimated payback period in this example would be approximately 8.6 months, assuming the released capacity produces equivalent financial value.</p>
                    <p>This example simplifies several real-world factors. Employee supervision, repeat enquiries, unsuccessful automation, additional implementation expenses and changes in customer behaviour can affect the result.</p>
                    <p>Released employee time also becomes a financial benefit only when the business can use that capacity productively or reduce an actual expense.</p>
                    <p>A reliable AI development partner should help you establish a measurable baseline and define how the financial assumptions will be tested.</p>

                    <h2 id="security">8. Evaluate Data Security and Business Permissions</h2>
                    <p>AI applications may interact with sensitive business information. Depending on the project, this could include the following.</p>
                    <ul>
                        <li>Customer contact information.</li>
                        <li>Purchase history.</li>
                        <li>Commercial quotations.</li>
                        <li>Supplier pricing.</li>
                        <li>Internal documents.</li>
                        <li>Employee information.</li>
                        <li>Financial records.</li>
                        <li>Product development information.</li>
                    </ul>
                    <p>Ask the AI development company to explain how your information will be handled throughout the application lifecycle.</p>
                    <h3>Important questions about data handling</h3>
                    <ol>
                        <li>Where will our business data be stored?</li>
                        <li>Which external AI providers will process our information?</li>
                        <li>Will our data be used to train third-party models?</li>
                        <li>Who can access customer conversations?</li>
                        <li>Can access be restricted by department and employee role?</li>
                        <li>How long will information be retained?</li>
                        <li>How can we request deletion or export of our data?</li>
                        <li>What happens if an employee leaves the organisation?</li>
                        <li>How are business actions recorded and reviewed?</li>
                        <li>What is the process for responding to a data incident?</li>
                    </ol>
                    <p>Request supporting documentation for relevant security and compliance claims.</p>
                    <p>Specific legal and regulatory requirements should be assessed according to the business, industry and jurisdictions involved.</p>

                    <h2 id="testing">9. Check the Company’s AI Testing and Quality Assurance Process</h2>
                    <p>Traditional software testing verifies whether an application behaves according to its specification.</p>
                    <p>AI applications also require evaluation of generated answers, decision quality, context interpretation and interactions with connected tools.</p>
                    <p>A business owner should understand how the development company plans to test these behaviours.</p>
                    <h3>AI testing areas to include</h3>
                    <table>
                        <thead><tr><th>Testing area</th><th>Example</th></tr></thead>
                        <tbody>
                            <tr><td>Factual accuracy</td><td>Does the agent provide correct product information?</td></tr>
                            <tr><td>Policy compliance</td><td>Does it follow the applicable refund policy?</td></tr>
                            <tr><td>Task completion</td><td>Was the requested action successfully completed?</td></tr>
                            <tr><td>Human escalation</td><td>Did the request reach the right employee?</td></tr>
                            <tr><td>Multilingual understanding</td><td>Can it correctly interpret supported customer languages?</td></tr>
                            <tr><td>Context retention</td><td>Does it remember relevant information across the conversation?</td></tr>
                            <tr><td>Integration reliability</td><td>What happens when a connected application fails?</td></tr>
                            <tr><td>Permission enforcement</td><td>Does it prevent unauthorised business actions?</td></tr>
                            <tr><td>Response quality</td><td>Is the answer clear, relevant and useful?</td></tr>
                            <tr><td>Performance</td><td>Does it remain usable during expected traffic peaks?</td></tr>
                        </tbody>
                    </table>
                    <p>Ask the company to share a sample quality report containing test cases, expected behaviour, actual results, outstanding issues and corrective actions.</p>
                    <p>A business should be able to understand what has been tested before approving a production launch.</p>
                    <p>
                        For a closer look at how to test real business workflows, explore these <a href="/resources/blog/why-ai-agents-fail-in-real-businesses#tests">practical AI agent failure scenarios and testing checklist</a>.
                    </p>

                    <h2 id="proof">10. Review Previous Projects and Client Evidence</h2>
                    <p>A portfolio can help you understand the industries and projects a development company has worked on.</p>
                    <p>However, a screenshot alone may tell you very little about the company’s actual contribution.</p>
                    <p>When reviewing a case study, ask for information about the following.</p>
                    <ul>
                        <li>The original business problem.</li>
                        <li>The company’s specific responsibility.</li>
                        <li>The workflow that was implemented.</li>
                        <li>The systems that were integrated.</li>
                        <li>The testing process.</li>
                        <li>The measurable outcome.</li>
                        <li>The period over which results were measured.</li>
                        <li>The ongoing support provided.</li>
                    </ul>
                    <p>Some AI development companies work under confidentiality agreements and cannot disclose client identities or internal project information.</p>
                    <p>In such situations, request an appropriately authorised demonstration, an anonymised reference where permitted, or a synthetic example that explains the methodology.</p>
                    <p>Keep demonstrations and verified client results clearly distinguished.</p>

                    <h2 id="ownership">11. Clarify Who Owns the AI Solution</h2>
                    <p>Before signing a development agreement, establish what your business will own and control.</p>
                    <p>Ask about the following items.</p>
                    <ul>
                        <li>Application source code.</li>
                        <li>Custom business logic.</li>
                        <li>AI instructions and configuration.</li>
                        <li>Training and evaluation datasets.</li>
                        <li>Customer records.</li>
                        <li>Cloud infrastructure accounts.</li>
                        <li>Integration credentials.</li>
                        <li>Technical documentation.</li>
                        <li>Dashboard access.</li>
                        <li>Data export functionality.</li>
                    </ul>
                    <p>Some solutions operate through subscription platforms. Others involve custom software developed specifically for the customer.</p>
                    <p>The appropriate model depends on your budget, technical capabilities and long-term requirements.</p>
                    <p>Ownership, licensing, portability and exit arrangements should be documented in the agreement.</p>

                    <h2 id="support">12. Understand What Happens After Launch</h2>
                    <p>AI applications require ongoing attention as products, company policies, customer expectations and external software change.</p>
                    <p>For example, a retailer may introduce a new return policy. A manufacturer may change its minimum order quantities. A service company may introduce new pricing packages. A customer support team may change its escalation process.</p>
                    <p>Your AI solution must remain aligned with these changes.</p>
                    <h3>A practical post-launch support plan</h3>
                    <table>
                        <thead><tr><th>Frequency</th><th>Suggested activity</th></tr></thead>
                        <tbody>
                            <tr><td>Daily</td><td>Review failed integrations and important unresolved requests</td></tr>
                            <tr><td>Weekly</td><td>Examine incorrect responses and customer escalations</td></tr>
                            <tr><td>Monthly</td><td>Review task completion, operating costs and business outcomes</td></tr>
                            <tr><td>Quarterly</td><td>Assess workflow improvements and new automation opportunities</td></tr>
                            <tr><td>After major changes</td><td>Repeat affected tests and confirm updated behaviour</td></tr>
                        </tbody>
                    </table>
                    <p>The appropriate frequency depends on the scale and risk of the business process.</p>
                    <p>Before selecting a provider, establish who will be responsible for each activity and how additional work will be charged.</p>

                    <h2 id="vendors">13. Compare AI Development Companies Using a Scorecard</h2>
                    <p>A structured comparison helps business owners evaluate competing proposals consistently.</p>
                    <p>The following scorecard provides an illustrative starting point. Rate each provider from one to five against every criterion.</p>
                    <p>A score of one indicates insufficient evidence. A score of five indicates that the provider has demonstrated the required capability with relevant supporting evidence.</p>
                    <p>Multiply each rating by its weight and divide by five. Add the results for a score out of 100.</p>

                    <section className="cai-tool" id="score" aria-label="AI Vendor Selection Scorecard">
                        <div className="cai-between">
                            <span className="cai-mini">03 / Interactive</span>
                            <button type="button" onClick={() => setRows(INITIAL_SCORECARD.map((r) => ({ ...r })))}>Reset</button>
                        </div>
                        <h3>AI Vendor Selection Scorecard</h3>
                        <p>Enter weights totalling 100%. Rate companies A, B and C from 1 to 5. Treat any unmet mandatory requirement as a separate decision.</p>
                        <table className="cai-score">
                            <thead><tr><th>Criterion</th><th>Wt. %</th><th>A</th><th>B</th><th>C</th></tr></thead>
                            <tbody>
                                {rows.map((r, idx) => (
                                    <tr key={r.criterion}>
                                        <td>{r.criterion}</td>
                                        <td>
                                            <input
                                                aria-label={`${r.criterion} weight`}
                                                type="number"
                                                inputMode="numeric"
                                                min={0}
                                                max={100}
                                                value={r.weight}
                                                onChange={(e) => {
                                                    const val = Number(e.target.value);
                                                    setRows((prev) => prev.map((item, i) => (i === idx ? { ...item, weight: val } : item)));
                                                }}
                                            />
                                        </td>
                                        <td>
                                            <select
                                                aria-label={`A ${r.criterion}`}
                                                value={r.a}
                                                onChange={(e) => {
                                                    const val = Number(e.target.value);
                                                    setRows((prev) => prev.map((item, i) => (i === idx ? { ...item, a: val } : item)));
                                                }}
                                            >
                                                {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}</option>)}
                                            </select>
                                        </td>
                                        <td>
                                            <select
                                                aria-label={`B ${r.criterion}`}
                                                value={r.b}
                                                onChange={(e) => {
                                                    const val = Number(e.target.value);
                                                    setRows((prev) => prev.map((item, i) => (i === idx ? { ...item, b: val } : item)));
                                                }}
                                            >
                                                {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}</option>)}
                                            </select>
                                        </td>
                                        <td>
                                            <select
                                                aria-label={`C ${r.criterion}`}
                                                value={r.c}
                                                onChange={(e) => {
                                                    const val = Number(e.target.value);
                                                    setRows((prev) => prev.map((item, i) => (i === idx ? { ...item, c: val } : item)));
                                                }}
                                            >
                                                {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}</option>)}
                                            </select>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <div className="cai-answer" aria-live="polite">
                            {weightSum !== 100 ? (
                                `Weights total ${weightSum}%. Adjust them to 100% to calculate scores.`
                            ) : (
                                <>
                                    <div>Total weight 100%</div>
                                    {scores.map((v, i) => (
                                        <div key={i}>
                                            <div className="cai-line"><span>Company {'ABC'[i]}</span><b>{fmt(v)} / 100</b></div>
                                            <div className="cai-track"><div className={v === topScore ? 'best' : ''} style={{ width: `${v}%` }} /></div>
                                        </div>
                                    ))}
                                    <strong>
                                        Highest score · {scores.map((v, i) => (v === topScore ? 'ABC'[i] : '')).filter(Boolean).join(' and ')}
                                    </strong>
                                </>
                            )}
                        </div>
                        <small>Illustrative defaults. Your entries stay in this page and clear on reload.</small>
                    </section>

                    <p>These are fictional companies and illustrative ratings.</p>
                    <p>Businesses should adjust the weights according to their priorities. A critical security, compliance or data ownership requirement should be treated as a mandatory condition regardless of the overall score.</p>

                    <h2 id="warning">14. Warning Signs When Hiring an AI Development Company</h2>
                    <p>Take additional care when a provider does any of the following.</p>
                    <ul>
                        <li>Guarantees 100% accurate AI responses.</li>
                        <li>Promises complete automation without reviewing your existing processes.</li>
                        <li>Provides a fixed quotation without understanding the required integrations.</li>
                        <li>Cannot explain how customer information will be handled.</li>
                        <li>Demonstrates only successful conversations.</li>
                        <li>Cannot provide a clear testing methodology.</li>
                        <li>Avoids discussing recurring operational costs.</li>
                        <li>Makes unsupported claims about revenue improvements.</li>
                        <li>Cannot explain how you will retrieve your data when the contract ends.</li>
                        <li>Has no defined process for handling failed AI actions.</li>
                    </ul>
                    <p>A responsible development partner should be comfortable discussing the limitations of the proposed system and explaining how those limitations will be managed.</p>

                    <h2 id="pilot">15. Start With a Pilot Before Committing to a Large AI Project</h2>
                    <p>For many businesses, a controlled pilot is a practical way to evaluate an AI development company.</p>
                    <p>A pilot allows the business to test a specific workflow, understand implementation challenges and measure initial outcomes.</p>
                    <h3>Example pilot for a B2B company</h3>
                    <p><b>Business objective</b></p>
                    <p>Improve the handling of website sales enquiries.</p>
                    <h3>Pilot scope</h3>
                    <ul>
                        <li>One website enquiry channel.</li>
                        <li>One CRM integration.</li>
                        <li>Defined lead qualification questions.</li>
                        <li>Automated sales assignment.</li>
                        <li>Human handoff.</li>
                        <li>Basic reporting dashboard.</li>
                    </ul>
                    <h3>Suggested acceptance criteria</h3>
                    <ul>
                        <li>Eligible enquiries are recorded accurately.</li>
                        <li>Required customer information is captured.</li>
                        <li>Duplicate lead creation is controlled.</li>
                        <li>Unsuccessful transfers are visible.</li>
                        <li>Sales representatives receive assigned enquiries.</li>
                        <li>The AI avoids unsupported commitments.</li>
                        <li>Customer information is handled according to approved access rules.</li>
                    </ul>
                    <p>After the pilot, review performance against the original business process.</p>
                    <p>Decide whether to expand, revise or discontinue the implementation based on the evidence.</p>

                    <h2 id="faq">Frequently Asked Questions</h2>
                    <details><summary>How do I choose the best AI development company in India?</summary><p>Identify your business requirements, compare relevant technical experience, review project evidence, request a practical demonstration and evaluate the complete cost of implementation and ongoing operation.</p></details>
                    <details><summary>How much does AI development cost in India?</summary><p>Costs vary according to application complexity, transaction volumes, integrations, infrastructure and support requirements. Request an itemised quotation covering setup fees, expected recurring costs and additional usage charges.</p></details>
                    <details><summary>Should I choose a custom AI solution or a ready-made AI platform?</summary><p>A ready-made platform may be suitable for standard business requirements. Custom AI development may be appropriate when your company has specialised workflows, multiple integrations, unique approval requirements or specific ownership needs.</p></details>
                    <details><summary>Can AI agents integrate with my existing CRM and ERP?</summary><p>Integration is possible when the existing applications provide appropriate access through supported APIs, connectors or other authorised methods. A technical assessment should confirm compatibility before development begins.</p></details>
                    <details><summary>How long does it take to develop an AI application?</summary><p>The timeline depends on the agreed scope, data readiness, integration complexity, testing requirements and approval process. Ask the development company for a milestone-based implementation plan.</p></details>
                    <details><summary>Can small and medium-sized businesses benefit from AI automation?</summary><p>Yes. A small business can begin with a focused requirement such as customer enquiry management, appointment scheduling, document processing or product recommendations. The expected benefits should justify the implementation and operating costs.</p></details>
                    <details><summary>Can an AI development company build multilingual AI agents?</summary><p>AI agents can be developed to support multiple languages depending on the selected technology and available data. Each required language should be evaluated using realistic customer conversations, including mixed-language requests where relevant.</p></details>
                    <details><summary>How can I check whether an AI agent is reliable?</summary><p>Test factual accuracy, business rules, integration failures, human escalation, permissions and verified task completion. Compare the AI’s responses with actual records in the connected business systems.</p></details>
                    <details><summary>Do I need to train my own AI model?</summary><p>Many business applications can use existing models combined with approved business information, retrieval systems and software integrations. Custom model training should be considered when testing identifies a specific requirement that other approaches cannot adequately address.</p></details>
                    <details><summary>What documents should I receive after AI development?</summary><p>Depending on your agreement, request technical documentation, system architecture, integration details, testing reports, operating instructions, access information, maintenance procedures and an agreed handover package.</p></details>

                    <h2 id="end">Final Thoughts</h2>
                    <p>Choosing an AI development company is a business decision with long-term operational consequences.</p>
                    <p>The provider you select may influence how your company communicates with customers, manages information, processes transactions and makes decisions.</p>
                    <p>Start by identifying a business problem that is worth solving.</p>
                    <p>Ask the development company to demonstrate how its solution works, how it handles failures and how your employees remain in control.</p>
                    <p>Compare proposals using measurable requirements and verified evidence.</p>
                    <p>Before committing to a large implementation, ask one final question.</p>
                    <blockquote>“Can you demonstrate how your AI solution will improve our actual business process and show us how we will measure that improvement?”</blockquote>
                    <p>The quality of the answer can tell you more than a list of technologies or an impressive sales presentation.</p>

                    <div className="cai-bio">
                        <h3>About the Author</h3>
                        <p>Rashmi Mittal is the Co-Founder of Frostrek AI, an enterprise AI engineering company based in Gurugram, India. Frostrek AI works across AI consulting, AI agent development, custom software engineering, enterprise automation, AI training data and human-led model evaluation.</p>
                        <p><b>Editorial disclosure.</b> The business scenarios, company comparisons, financial calculations and project proposals in this article are illustrative. They do not represent actual client results, market pricing research or guaranteed financial returns. AI tools assisted in preparing this manuscript.</p>
                    </div>
                </article>
            </main>

            <section className="cai-footer">
                <div>
                    <span className="cai-mini">Frostrek AI / Next steps</span>
                    <h2>Which business process do you want to improve?</h2>
                    <a className="cai-cta" href="/contact">Discuss Your AI Project ↗</a>
                    <a className="cai-cta cai-secondary" href="/contact?interest=ai-readiness-assessment">Request an AI Readiness Assessment ↗</a>
                    <p>Both options open our contact form. For an assessment, mention “AI readiness” and describe one workflow you’d like to evaluate.</p>
                </div>
            </section>
        </div>
    );
};

export default HowToChooseAICompanyIndiaPage;
