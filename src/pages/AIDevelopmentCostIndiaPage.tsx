import { useState, useEffect } from 'react';
import SEO from '../components/seo/SEO';

interface Preset {
    name: string;
    hours: number;
    launch: number;
    fixed: number;
    units: number;
    unitCost: number;
    unitLabel: string;
    note: string;
}

const PRESETS: Preset[] = [
    {
        name: 'AI support agent',
        hours: 160,
        launch: 100000,
        fixed: 15000,
        units: 5000,
        unitCost: 3,
        unitLabel: 'support conversations',
        note: 'One store, one CRM and a staff handoff. Refund approvals stay with people.',
    },
    {
        name: 'AI consulting',
        hours: 80,
        launch: 0,
        fixed: 0,
        units: 0,
        unitCost: 0,
        unitLabel: 'monthly units',
        note: 'One workflow assessment, a risk review and a pilot plan. No software deployment.',
    },
    {
        name: 'Document processing',
        hours: 120,
        launch: 60000,
        fixed: 10000,
        units: 3000,
        unitCost: 2,
        unitLabel: 'invoices',
        note: 'One invoice format, extraction and an exception queue. Check page counts and review time.',
    },
    {
        name: 'CRM automation',
        hours: 200,
        launch: 120000,
        fixed: 18000,
        units: 4000,
        unitCost: 2.5,
        unitLabel: 'enquiries',
        note: 'One CRM, one inbox and duplicate checks. Includes a staff approval step.',
    },
    {
        name: 'LLM training data',
        hours: 60,
        launch: 0,
        fixed: 0,
        units: 1500,
        unitCost: 120,
        unitLabel: 'accepted examples',
        note: 'Initial rubric and batch setup. Recurring batches use a blended cost per accepted example. Model training compute excluded.',
    },
    {
        name: 'LLM evaluation',
        hours: 48,
        launch: 0,
        fixed: 0,
        units: 500,
        unitCost: 200,
        unitLabel: 'reviewed response pairs',
        note: 'Initial rubric and reviewer calibration. Recurring evaluation is priced per reviewed pair, including reviewer time in this example.',
    },
];

const FIELD_META = [
    { label: 'Build or setup hours', max: 1000000, min: 0, integer: false },
    { label: 'Blended rate (₹/hour)', max: 1000000, min: 0, integer: false },
    { label: 'One-time rollout (₹)', max: 10000000000, min: 0, integer: false },
    { label: 'Fixed monthly costs (₹)', max: 10000000000, min: 0, integer: false },
    { label: 'Monthly volume', max: 100000000, min: 0, integer: true },
    { label: 'Variable cost per unit (₹)', max: 1000000, min: 0, integer: false },
    { label: 'Operating months', max: 120, min: 1, integer: true },
];

const formatINR = (n: number) =>
    new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
    }).format(n);

const AIDevelopmentCostIndiaPage = () => {
    const [presetIdx, setPresetIdx] = useState(0);
    const [values, setValues] = useState<string[]>(() => {
        const p = PRESETS[0];
        return [
            String(p.hours),
            '2500',
            String(p.launch),
            String(p.fixed),
            String(p.units),
            String(p.unitCost),
            '12',
        ];
    });

    useEffect(() => {
        if (window.location.hash) {
            const target = document.getElementById(window.location.hash.slice(1));
            if (target) {
                setTimeout(() => target.scrollIntoView({ behavior: 'auto', block: 'start' }), 60);
                return;
            }
        }
        window.scrollTo(0, 0);
    }, []);

    const loadExample = (idx: number) => {
        const p = PRESETS[idx];
        setPresetIdx(idx);
        setValues([
            String(p.hours),
            '2500',
            String(p.launch),
            String(p.fixed),
            String(p.units),
            String(p.unitCost),
            '12',
        ]);
    };

    const getFieldLabel = (idx: number) =>
        idx === 4 ? `Monthly ${PRESETS[presetIdx].unitLabel}` : FIELD_META[idx].label;

    const validityFlags = values.map((raw, idx) => {
        if (raw.trim() === '') return false;
        const num = Number(raw);
        const meta = FIELD_META[idx];
        if (!Number.isFinite(num) || num < meta.min || num > meta.max) return false;
        if (meta.integer && !Number.isInteger(num)) return false;
        return true;
    });

    const invalidIdx = validityFlags.findIndex((valid) => !valid);
    const nums = values.map((v) => Number(v));
    const [hours, rate, launch, fixed, units, unitCost, months] = nums;
    const build = hours * rate;
    const usage = units * unitCost;
    const monthly = fixed + usage;
    const once = build + launch;
    const running = monthly * months;
    const all = once + running;

    const tooBig = Number.isFinite(all) && all > Number.MAX_SAFE_INTEGER / 100;
    const bad = invalidIdx >= 0 || tooBig;
    const pct = bad || !all ? 0 : Math.round((once / all) * 100);

    const warningText =
        invalidIdx >= 0
            ? `${getFieldLabel(invalidIdx)}: enter ${FIELD_META[invalidIdx].integer ? 'a whole number' : 'a value'} from ${FIELD_META[invalidIdx].min} to ${FIELD_META[invalidIdx].max}.`
            : tooBig
            ? 'Reduce the estimate to fit the calculator range.'
            : '';

    const handleDownloadCSV = () => {
        if (bad) return;
        const rows: [string, string | number][] = [
            ['Service', PRESETS[presetIdx].name],
            ...FIELD_META.map((_, i): [string, number] => [getFieldLabel(i), nums[i]]),
            ['Build INR', build],
            ['One-time INR', once],
            ['Monthly INR', monthly],
            ['Operating subtotal INR', running],
            ['Total INR before tax', all],
            ['Basis', 'Illustrative only'],
        ];
        const csv = rows
            .map((row) =>
                row
                    .map((c) => `"${typeof c === 'number' ? Math.round(c * 10000) / 10000 : c}"`)
                    .join(',')
            )
            .join('\r\n');
        const link = document.createElement('a');
        const url = URL.createObjectURL(new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' }));
        link.href = url;
        link.download = 'AI-budget-INR.csv';
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    };

    return (
        <div className="ai-cost-india-page bg-white min-h-screen pt-20">
            <SEO
                title="AI Development Cost in India | INR Calculator & Examples"
                description="Compare AI consulting, agents, document processing and LLM data costs in India. Estimate setup, rollout and monthly costs with six editable examples."
                path="/resources/blog/ai-development-cost-in-india"
                type="article"
                noindex={true}
            />

            <style>{`
                .ai-cost-india-page { background:#ffffff; color:#123839; font:18px/1.65 Georgia,serif; }
                .ai-cost-india-page main { max-width:1040px; margin:auto; padding:24px clamp(14px,4vw,60px) 70px; background:#ffffff; }
                .ai-cost-india-page main > * { max-width:760px; margin:0 auto 22px; }
                .ai-cost-india-page aside { font:700 11px/1.5 Arial,sans-serif; letter-spacing:1.6px; color:#116b61; text-transform:uppercase; padding-top:18px; }
                .ai-cost-india-page h1, .ai-cost-india-page h2 { font:700 clamp(34px,5vw,59px)/1.06 Arial,sans-serif; letter-spacing:-.04em; color:#123839; }
                .ai-cost-india-page h1 { margin-top:8px; }
                .ai-cost-india-page h2 { font-size:clamp(25px,3vw,32px); margin-top:46px; scroll-margin-top:96px; }
                .ai-cost-india-page a { color:#00665c; text-underline-offset:3px; }
                .ai-cost-india-page a:focus-visible, .ai-cost-india-page button:focus-visible, .ai-cost-india-page input:focus-visible, .ai-cost-india-page select:focus-visible { outline:3px solid #1393cd; outline-offset:2px; }
                .ai-cost-india-page h1 + p { font:20px/1.5 Arial,sans-serif; color:#456363; }
                .ai-cost-india-page ul { box-sizing:border-box; padding-left:25px; list-style:disc; }
                .ai-cost-india-page li { margin-bottom:14px; }
                .ai-cost-india-page .action { display:inline-block; background:#124845; color:#ffffff; text-decoration:none; border-radius:10px; font:700 16px/1.4 Arial,sans-serif; padding:14px 18px; box-sizing:border-box; max-width:100%; }
                .ai-cost-india-page .action:hover { background:#0c3432; }
                .ai-cost-india-page .table-wrap { max-width:1040px; overflow:auto; margin:24px auto; }
                .ai-cost-india-page table { width:100%; border-collapse:collapse; font:16px/1.45 Arial,sans-serif; background:#ffffff; }
                .ai-cost-india-page td, .ai-cost-india-page th { padding:15px; text-align:left; border:1px solid #d6e3df; }
                .ai-cost-india-page th { background:#113d3e; color:#ffffff; }
                .ai-cost-india-page td:nth-child(2) { font-weight:bold; color:#076b5b; }
                .ai-cost-india-page #calculator { max-width:1040px; margin:28px auto; scroll-margin-top:96px; font:16px/1.45 "Segoe UI",Arial,sans-serif; color:#102a40; container-type:inline-size; }
                .ai-cost-india-page .calc-shell { border:1px solid #c9dce2; background:#ffffff; border-radius:24px; overflow:hidden; box-shadow:0 4px 20px rgba(16,42,64,0.04); }
                .ai-cost-india-page .calc-top { padding:24px 5% 18px; display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; }
                .ai-cost-india-page .calc-tag { color:#00655d; font-size:12px; letter-spacing:1.6px; font-weight:750; }
                .ai-cost-india-page .calc-top h2 { font-size:clamp(23px,3.6cqw,36px); letter-spacing:-.03em; line-height:1.14; margin:8px 0 0; }
                .ai-cost-india-page .calc-work { display:grid; grid-template-columns:1.2fr 1fr; align-items:start; gap:4%; padding:0 5% 24px; }
                .ai-cost-india-page .calc-fields { display:grid; grid-template-columns:1fr 1fr; gap:14px 12px; }
                .ai-cost-india-page #calculator label { font-size:14px; font-weight:600; display:flex; flex-direction:column; justify-content:space-between; gap:5px; min-width:0; }
                .ai-cost-india-page #calculator input, .ai-cost-india-page #calculator select { width:100%; font-size:16px; min-height:45px; background:#f6fafb; color:#102a40; border:1px solid #afc6ce; padding:9px; border-radius:9px; box-sizing:border-box; }
                .ai-cost-india-page #calculator select { font-weight:bold; }
                .ai-cost-india-page #calculator button { min-height:44px; cursor:pointer; background:#ffffff; color:#075450; border:1px solid #b0c9ce; border-radius:10px; padding:8px 15px; font-weight:650; font-size:14px; }
                .ai-cost-india-page #calculator button:hover { background:#ecfcf9; }
                .ai-cost-india-page .calc-scope, .ai-cost-india-page .calc-help { color:#476171; font-size:14px; margin:10px 0 18px; }
                .ai-cost-india-page .calc-dark { border-radius:17px; background:#102f43; color:#ffffff; padding:22px; min-width:0; }
                .ai-cost-india-page .calc-dark .calc-tag { color:#8ce9d9; }
                .ai-cost-india-page .calc-sum { font-size:clamp(25px,4.4cqw,44px); letter-spacing:-.035em; font-weight:710; overflow-wrap:anywhere; line-height:1.25; margin:8px 0; }
                .ai-cost-india-page .calc-bar { display:flex; height:12px; border-radius:12px; overflow:hidden; background:#37556a; margin:22px 0 14px; }
                .ai-cost-india-page .calc-bar-a { background:#72dfca; transition:width 0.2s ease; }
                .ai-cost-india-page .calc-bar-b { background:#a2bdff; transition:width 0.2s ease; }
                .ai-cost-india-page .calc-legend { font-size:13px; color:#e3f1fb; margin-bottom:16px; }
                .ai-cost-india-page .calc-line { display:flex; justify-content:space-between; gap:8px; padding:10px 0; border-top:1px solid #375567; font-size:14px; }
                .ai-cost-india-page .calc-line b { overflow-wrap:anywhere; text-align:right; }
                .ai-cost-india-page .calc-dark button { width:100%; margin:15px 0 0; border:none; background:#a4f6e3; color:#075450; }
                .ai-cost-india-page .calc-dark button:hover { background:#8ce9d9; }
                .ai-cost-india-page .calc-dark button:disabled { opacity:.55; cursor:default; }
                .ai-cost-india-page .calc-foot { background:#eef7f7; padding:18px 5%; font-size:14px; color:#102a40; }
                .ai-cost-india-page #calculator [aria-invalid="true"] { border:2px solid #ac3822; }
                .ai-cost-india-page .calc-warning { color:#ffdfba; margin-top:10px; font-size:14px; }
                @container (max-width:730px) {
                    .ai-cost-india-page .calc-work { grid-template-columns:1fr; gap:14px; }
                    .ai-cost-india-page .calc-dark { padding:18px; }
                    .ai-cost-india-page .calc-fields { gap:12px; }
                    .ai-cost-india-page .calc-top { padding-top:18px; }
                }
                @container (max-width:380px) {
                    .ai-cost-india-page .calc-fields { grid-template-columns:1fr; }
                    .ai-cost-india-page .calc-line { flex-wrap:wrap; }
                }
                @media (max-width:600px) {
                    .ai-cost-india-page .table-wrap tr { display:grid; margin-bottom:12px; }
                    .ai-cost-india-page .table-wrap thead { display:none; }
                    .ai-cost-india-page .table-wrap td { font-size:16px; padding:12px; overflow-wrap:anywhere; }
                    .ai-cost-india-page .table-wrap td:first-child { background:#10383e; color:#ffffff; font-weight:bold; }
                    .ai-cost-india-page .table-wrap td:first-child a { color:#a4f6e3; }
                    .ai-cost-india-page .table-wrap td:nth-child(2)::before { content:"Published indication · "; }
                    .ai-cost-india-page .table-wrap td:last-child::before { content:"Ask for · "; font-weight:bold; }
                }
            `}</style>

            <main>
                <aside>Buyer guide / India · 17 December 2026</aside>
                <h1>How Much Does AI Development Cost in India?</h1>
                <p>
                    <em>
                        A buyer’s guide to comparing pilot quotes, integration work and the first year of operating an
                        AI system.
                    </em>
                </p>
                <p>
                    One vendor quotes ₹2 lakh for an AI support assistant. Another quotes ₹6 lakh. Both proposals say
                    the assistant will “handle returns.” What does that actually buy?
                </p>
                <p>
                    The first assistant reads a policy and drafts a reply for a member of staff. The second checks an
                    order, looks for an open ticket, creates one if needed and hands exceptions to the right team. If a
                    buyer presses the button twice, the second system also needs to recognise the repeat request.
                </p>
                <p>These are fictional quotes. The useful comparison is the work each vendor has agreed to deliver.</p>
                <p>
                    For a support agent that checks orders and routes enquiries, the example below comes to{' '}
                    <strong>₹4 lakh for a pilot and ₹8.6 lakh including rollout and twelve months of operation.</strong>{' '}
                    Your costs depend on the systems involved and how often people need to step in.
                </p>
                <p>
                    <a className="action" href="#calculator">
                        Estimate your AI project cost in rupees
                    </a>
                </p>

                <h2>A worked example in rupees</h2>
                <p>
                    Suppose an Indian retailer wants an <a href="/solutions/ai-agents">AI support agent</a> that reads
                    order data and routes enquiries to staff. Refunds stay with the support team. The pilot covers
                    one store, one language, one CRM and a test environment.
                </p>
                <p>
                    Assume a blended rate of ₹2,500 per hour for this example. A blended rate is one planning rate
                    across the people involved. Frostrek’s actual quote would depend on the agreed scope.
                </p>
                <ul>
                    <li>Process mapping and acceptance criteria — 16 hours, ₹40,000.</li>
                    <li>Preparing policy content and test records — 24 hours, ₹60,000.</li>
                    <li>Building the agent and its review flow — 48 hours, ₹1,20,000.</li>
                    <li>Connecting the order system and CRM — 40 hours, ₹1,00,000.</li>
                    <li>Testing duplicate requests, permissions and failures — 24 hours, ₹60,000.</li>
                    <li>Documentation and pilot handover — 8 hours, ₹20,000.</li>
                </ul>
                <p>
                    <strong>Illustrative pilot total — 160 hours × ₹2,500 = ₹4,00,000.</strong>
                </p>
                <p>
                    This budget assumes the retailer already has usable APIs, a test account and an agreed policy. It
                    excludes a production rollout, taxes, new software licences, migration, translation and ongoing
                    support. Ask the vendor to identify who pays for each of those.
                </p>

                <h2>How does that compare with published rates?</h2>
                <p>
                    <a href="https://clutch.co/developers/artificial-intelligence/pricing" target="_blank" rel="noopener noreferrer">
                        Clutch’s AI pricing guide
                    </a>{' '}
                    lists India at US$25–49 per hour in its country comparison. At 160 hours, that is US$4,000–7,840 for
                    labour if the quoted rate applies to every hour.
                </p>
                <p>
                    That calculation uses the published dollar range. The rupee example above uses a separate
                    assumption. Before comparing a dollar quote with a rupee quote, use the same conversion date, scope
                    and tax treatment.
                </p>

                <h2>What different AI services cost in India</h2>
                <p>
                    An <a href="/solutions/ai-consulting">AI consulting</a> workshop can help you decide which workflow
                    to test first. A prototype ends with something you can test. A production rollout adds
                    responsibilities that last long after the demo. Match each quote to the milestone you need.
                </p>
                <div className="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>Service and location</th>
                                <th>Published indication</th>
                                <th>Ask for this in the quote</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    Strategy and discovery ·{' '}
                                    <a href="https://clutch.co/in/consulting/ai/jaipur" target="_blank" rel="noopener noreferrer">
                                        Jaipur
                                    </a>
                                </td>
                                <td>₹2–8 lakh</td>
                                <td>A workflow map, data gaps and a decision on whether to proceed</td>
                            </tr>
                            <tr>
                                <td>
                                    Generative AI prototype ·{' '}
                                    <a href="https://clutch.co/in/consulting/ai/bengaluru?page=3" target="_blank" rel="noopener noreferrer">
                                        Bengaluru
                                    </a>
                                </td>
                                <td>₹8–25 lakh for 4–8 weeks</td>
                                <td>A working demo, named data sources and a test set</td>
                            </tr>
                            <tr>
                                <td>
                                    Feasibility study or proof of concept ·{' '}
                                    <a href="https://clutch.co/in/consulting/ai/mumbai?page=2" target="_blank" rel="noopener noreferrer">
                                        Mumbai
                                    </a>
                                </td>
                                <td>₹8–30 lakh</td>
                                <td>Evidence that the approach works on representative records</td>
                            </tr>
                            <tr>
                                <td>
                                    Pilot to production ·{' '}
                                    <a href="https://clutch.co/in/consulting/ai/mumbai?page=2" target="_blank" rel="noopener noreferrer">
                                        Mumbai
                                    </a>
                                </td>
                                <td>₹30 lakh–₹2 crore</td>
                                <td>Access controls, integration tests, rollback and support ownership</td>
                            </tr>
                            <tr>
                                <td>
                                    Ongoing model operations ·{' '}
                                    <a href="https://clutch.co/in/consulting/ai/delhi?page=4" target="_blank" rel="noopener noreferrer">
                                        Delhi
                                    </a>
                                </td>
                                <td>₹3–10 lakh per month</td>
                                <td>Monitoring coverage, incident response and model maintenance</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p>
                    These regional examples come from one publisher, Clutch. They describe different scopes and may
                    overlap. Treat them as questions to raise with a supplier. Adding the rows together would overstate
                    the budget. The narrow ₹4 lakh pilot above is an independent planning exercise.
                </p>

                <h2>How much does each transaction cost?</h2>
                <p>
                    Consider a retailer processing 1,000 invoices a month. A supplier quotes a price per document. Does
                    that include a person checking an unclear tax ID? Ask for separate lines for software usage and
                    exceptions.
                </p>
                <ul>
                    <li>
                        <strong>Support agents.</strong> The{' '}
                        <a href="https://aws.amazon.com/lex/pricing/" target="_blank" rel="noopener noreferrer">
                            Amazon Lex pricing example
                        </a>{' '}
                        charges US$0.00075 per text request in request-response mode. Ten thousand requests cost
                        US$7.50. One conversation can contain many requests. Generative responses, CRM integration and
                        staff time can add further costs.
                    </li>
                    <li>
                        <strong>Invoice extraction.</strong>{' '}
                        <a href="https://cloud.google.com/products/document-ai/pricing" target="_blank" rel="noopener noreferrer">
                            Google Document AI
                        </a>{' '}
                        lists US$0.10 per block of up to ten pages for its invoice parser. Processing 1,000 separate
                        one-page invoices costs US$100 at that rate. Each document starts its own block.
                    </li>
                    <li>
                        <strong>LLM evaluation.</strong>{' '}
                        <a href="https://aws.amazon.com/bedrock/pricing/" target="_blank" rel="noopener noreferrer">
                            Amazon Bedrock
                        </a>{' '}
                        lists a US$0.21 fee per completed human evaluation task with your own workforce. At 500 tasks that
                        is US$105, before reviewer pay and model inference.
                    </li>
                    <li>
                        <strong>Training data.</strong> Ask for the cost per accepted example. If a hypothetical batch
                        costs ₹1,80,000 and 1,500 items pass review, the effective cost is ₹120 each. Agree who pays for
                        rejected items, rewrites and a second review.
                    </li>
                    <li>
                        <strong>CRM automation.</strong> Price the first integration separately. At 4,000 enquiries a
                        month, a hypothetical 5% exception rate sends 200 enquiries to people. At six minutes each, that
                        takes 20 staff hours. Include those hours once, either in a blended unit cost or as a separate
                        monthly allowance.
                    </li>
                </ul>
                <p>
                    Vendor examples are in US dollars. Check region, tiers and billing terms before budgeting. The
                    calculator uses editable rupee assumptions and does not convert or import vendor prices.
                </p>

                <h2>What will the first year cost?</h2>
                <p>
                    Assume the pilot costs ₹4 lakh, the production rollout costs another ₹1 lakh, and monthly
                    operations cost ₹30,000. That monthly figure could include model usage, hosting, monitoring and
                    scheduled support. These numbers are deliberately hypothetical.
                </p>
                <p>
                    For the build plus twelve months of operation, the total is ₹4 lakh + ₹1 lakh + ₹3.6 lakh ={' '}
                    <strong>₹8.6 lakh</strong> before taxes and excluded items. If ongoing costs double, the same
                    calculation rises to <strong>₹12.2 lakh</strong>.
                </p>
                <p>
                    Ask for a breakdown of the monthly estimate.{' '}
                    <a href="https://cloud.google.com/vertex-ai/generative-ai/pricing" target="_blank" rel="noopener noreferrer">
                        Google Cloud’s model pricing
                    </a>{' '}
                    illustrates why the model and billing unit matter. One customer conversation can involve several
                    model calls. A monthly estimate should account for the calls, the size of the inputs and outputs,
                    any tools used and the volume of work sent to human reviewers.
                </p>

                <h2>Try the AI development cost calculator</h2>
                <p>
                    Start with the support example. The fixed allowance is ₹15,000 per month. Another 5,000
                    conversations at ₹3 each bring the monthly total to ₹30,000. Change the volume to 10,000 and keep
                    everything else unchanged. Monthly costs rise to ₹45,000 and the first year reaches ₹10.4 lakh.
                </p>
                <p>
                    Switch services to load a different example. Replace the sample figures with a supplier’s breakdown.
                    For a one-off assessment, leave monthly costs at zero. For training data, enter the number of
                    accepted examples you expect each month.
                </p>

                <div className="widget" id="calculator" aria-label="Plan your AI project budget">
                    <div className="calc-shell">
                        <div className="calc-top">
                            <div>
                                <div className="calc-tag">FROSTREK AI / INDIA</div>
                                <h2>Plan your AI project budget</h2>
                            </div>
                            <button type="button" onClick={() => loadExample(presetIdx)}>
                                Reset example
                            </button>
                        </div>

                        <div className="calc-work">
                            <div>
                                <label>
                                    Service example
                                    <select
                                        value={presetIdx}
                                        onChange={(e) => loadExample(Number(e.target.value))}
                                    >
                                        {PRESETS.map((p, idx) => (
                                            <option key={p.name} value={idx}>
                                                {p.name}
                                            </option>
                                        ))}
                                    </select>
                                </label>
                                <p className="calc-scope">{PRESETS[presetIdx].note}</p>

                                <div className="calc-fields">
                                    {FIELD_META.map((meta, idx) => (
                                        <label key={meta.label}>
                                            <span>{getFieldLabel(idx)}</span>
                                            <input
                                                type="number"
                                                value={values[idx]}
                                                required
                                                min={meta.min}
                                                max={meta.max}
                                                step={meta.integer ? '1' : 'any'}
                                                aria-invalid={!validityFlags[idx]}
                                                onChange={(e) => {
                                                    const next = [...values];
                                                    next[idx] = e.target.value;
                                                    setValues(next);
                                                }}
                                            />
                                        </label>
                                    ))}
                                </div>

                                <p className="calc-help">
                                    Changing service loads a new example. Replace the inputs with your estimates. Enter
                                    zero for costs already covered elsewhere.
                                </p>
                            </div>

                            <div className="calc-dark">
                                <div aria-live="polite" aria-atomic="true">
                                    <div className="calc-tag">
                                        {bad ? 'TOTAL' : `BUILD + ${months} MONTH${months === 1 ? '' : 'S'}`}
                                    </div>
                                    <div className="calc-sum">{bad ? '—' : formatINR(all)}</div>
                                    {warningText && <div className="calc-warning">{warningText}</div>}
                                </div>

                                <div className="calc-bar" aria-hidden="true">
                                    <div className="calc-bar-a" style={{ width: `${pct}%` }} />
                                    <div
                                        className="calc-bar-b"
                                        style={{ width: `${bad || !all ? 0 : 100 - pct}%` }}
                                    />
                                </div>
                                <p className="calc-legend">
                                    {bad || !all ? '' : `${pct}% one-time · ${100 - pct}% operating`}
                                </p>

                                {[
                                    ['Build / setup', build],
                                    ['Rollout', launch],
                                    ['One-time subtotal', once],
                                    ['Usage per month', usage],
                                    ['Total per month', monthly],
                                    ['Operating subtotal', running],
                                ].map(([label, val]) => (
                                    <div className="calc-line" key={String(label)}>
                                        <span>{label}</span>
                                        <b>{bad ? '—' : formatINR(Number(val))}</b>
                                    </div>
                                ))}

                                <button type="button" disabled={bad} onClick={handleDownloadCSV}>
                                    Download estimate · CSV
                                </button>
                            </div>
                        </div>

                        <div className="calc-foot">
                            <b>Planning example only.</b> Build hours × rate + rollout + months × (fixed costs + volume
                            × cost per unit). Excludes taxes and any items you have not entered. No quote, signup or
                            data collection.
                        </div>
                    </div>
                </div>

                <h2>One question that makes two quotes easier to compare</h2>
                <p>
                    Give both vendors the same test order and ask them to demonstrate a repeated return request. Which
                    proposal includes the integration, the duplicate check, the evidence that the refund stayed with
                    staff and the cost of fixing a failed test?
                </p>
                <p>
                    If the cheaper proposal covers only the draft reply, it may be exactly what your team needs. If
                    you need the software to change a business record, get the missing work priced before signing.
                </p>
                <p>
                    Already have two quotes?{' '}
                    <a href="/resources/blog/how-to-choose-ai-development-company-india#compare">
                        Compare their first-year costs
                    </a>{' '}
                    using each provider’s setup fee and monthly charges.
                </p>

                <h2>Want a quote for your workflow?</h2>
                <p>
                    Share the task, the systems it touches and your expected monthly volume. Ask for setup, rollout and
                    ongoing costs as separate line items.
                </p>
                <p>
                    <a className="action" href="/contact">
                        Get a custom AI project estimate
                    </a>
                </p>
                <p>
                    <em>
                        Research snapshot · 17 December 2026. All calculator examples are illustrative. Confirm current
                        supplier prices before contracting.
                    </em>
                </p>
            </main>
        </div>
    );
};

export default AIDevelopmentCostIndiaPage;
