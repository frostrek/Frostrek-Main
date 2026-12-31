import { useState } from 'react';

/**
 * Stage 4 — International SEO Interactive Widgets (Frostrek-International-Harshit-27Dec)
 * Scoped React components matching Frostrek UI palette & accessibility guidelines.
 * Local-only previews: never fire lead events, network requests, or external CRM writes.
 */

export function B2BJourneyDemo() {
    const [who, setWho] = useState(0);
    const [goal, setGoal] = useState(0);
    const [briefText, setBriefText] = useState('');

    const whoLabels = ['Distributor', 'Enterprise IT team', 'Service procurement team'];
    const goalLabels = ['Request a quote', 'Book a walkthrough', 'Review a project'];

    const flowParts = [
        'Product range → dealer terms → sample order',
        'Integration fit → security requirements → comparable migration',
        'Service scope → delivery process → relevant case study',
    ];
    const destParts = ['RFQ form', 'demo calendar', 'project library'];
    const askParts = [
        'product codes and quantities',
        'current systems and access constraints',
        'required deliverables and timeline',
    ];
    const followParts = [
        'Include a target delivery date.',
        'Offer time-zone choices.',
        'Show proof before asking for contact details.',
    ];

    const headline = `${whoLabels[who]} → ${goalLabels[goal]}`;
    const body = `${flowParts[who]} → ${destParts[goal]}`;
    const detail = `Ask for ${askParts[who]}. ${followParts[goal]}`;

    const [dealerService, setDealerService] = useState(2); // Default Repair (Dealer C · 6 km)
    const [dealerCUnavailable, setDealerCUnavailable] = useState(false);

    const dealerOptions = ['Sales', 'Installation', 'Repair'] as const;
    const selectedDealerName = `Dealer ${'ABC'[dealerService]}`;
    const selectedDealerDistance = `${(dealerService + 1) * 2} km`;
    const selectedDealerAvailable = dealerService !== 2 || !dealerCUnavailable;

    const handleReset = () => {
        setWho(0);
        setGoal(0);
        setBriefText('');
    };

    const handlePreview = () => {
        setBriefText(`Preview brief · ${whoLabels[who]} / ${goalLabels[goal]} · ${headline}. No data sent.`);
    };

    return (
        <div
            id="svc01-b2b-journey"
            className="rounded-3xl border border-[#BBF7D0] bg-[#F0FDF4]/60 p-6 sm:p-8 shadow-xs space-y-5 text-left"
        >
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-2 max-w-3xl">
                    <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                        Illustrative data only · Change inputs to update · Local brief preview
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F]">
                        Plan a B2B buyer journey
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        Choose a buyer and a goal to see which pages and fields belong in a brief.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={handleReset}
                    className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                >
                    Reset
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1 text-xs font-semibold text-gray-700">
                    <span>Buyer</span>
                    <select
                        value={who}
                        onChange={(e) => {
                            setWho(Number(e.target.value));
                            setBriefText('');
                        }}
                        className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                    >
                        {whoLabels.map((lbl, idx) => (
                            <option key={lbl} value={idx}>{lbl}</option>
                        ))}
                    </select>
                </label>

                <label className="block space-y-1 text-xs font-semibold text-gray-700">
                    <span>Goal</span>
                    <select
                        value={goal}
                        onChange={(e) => {
                            setGoal(Number(e.target.value));
                            setBriefText('');
                        }}
                        className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                    >
                        {goalLabels.map((lbl, idx) => (
                            <option key={lbl} value={idx}>{lbl}</option>
                        ))}
                    </select>
                </label>
            </div>

            <output aria-live="polite" className="block rounded-2xl bg-[#103F35] text-white p-5 space-y-1.5 shadow-sm">
                <strong className="block font-serif text-lg sm:text-xl text-[#D8FD87]">
                    {headline}
                </strong>
                <div className="text-xs sm:text-sm font-semibold text-emerald-100">
                    {body}
                </div>
                <p className="text-xs sm:text-sm text-emerald-50/90 leading-relaxed">
                    {detail}
                </p>
            </output>

            {/* SVC-01 Dealer Locator Demo (inserted after journey result, before CTA) */}
            <div
                id="svc01-dealer-locator"
                className="rounded-2xl border border-[#C8E6DA] bg-white p-5 sm:p-6 space-y-4"
            >
                <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1 max-w-2xl">
                        <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                            Illustrative example · Fictional dealers and distances
                        </span>
                        <h4 className="font-serif text-lg sm:text-xl font-bold text-[#2D6A4F]">
                            Which dealer can help with a repair?
                        </h4>
                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                            A manufacturer in Noida may have several dealers across Delhi NCR. The closest one might only sell products. Try this dealer locator to see which Gurugram outlet offers the service you need.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => {
                            setDealerService(2);
                            setDealerCUnavailable(false);
                        }}
                        className="px-3 py-1 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                    >
                        Reset
                    </button>
                </div>

                <div className="space-y-2.5">
                    <div className="text-xs font-bold text-gray-800">
                        Gurugram · Choose a service
                    </div>
                    <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a dealer service">
                        {dealerOptions.map((opt, idx) => (
                            <button
                                key={opt}
                                type="button"
                                aria-pressed={dealerService === idx}
                                onClick={() => setDealerService(idx)}
                                className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                    dealerService === idx
                                        ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                        : 'bg-[#FAFCFB] text-gray-800 border-gray-200 hover:border-[#2D6A4F]/50'
                                }`}
                            >
                                {opt}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="divide-y divide-gray-200 border-t border-b border-gray-200">
                    {dealerOptions.map((opt, idx) => {
                        const name = `Dealer ${'ABC'[idx]}`;
                        const distance = `${(idx + 1) * 2} km`;
                        const available = idx !== 2 || !dealerCUnavailable;
                        const active = dealerService === idx && available;
                        return (
                            <div
                                key={name}
                                className="py-2.5 flex items-center justify-between gap-2 text-xs sm:text-sm"
                            >
                                <strong className={active ? 'text-[#2D6A4F]' : 'text-gray-800'}>
                                    {active ? `✓ ${name}` : name}
                                </strong>
                                <span className="text-gray-600">
                                    {available ? opt : 'Unavailable'}
                                </span>
                                <span className="font-semibold text-gray-900">{distance}</span>
                            </div>
                        );
                    })}
                </div>

                <output aria-live="polite" className="block rounded-xl bg-[#103F35] text-white p-4 space-y-0.5">
                    <strong className="block font-serif text-base sm:text-lg text-[#D8FD87]">
                        {selectedDealerAvailable
                            ? `${selectedDealerName} · ${selectedDealerDistance}`
                            : 'No confirmed repair location'}
                    </strong>
                    <span className="text-xs sm:text-sm text-emerald-50/90">
                        {selectedDealerAvailable
                            ? `${dealerOptions[dealerService]} available in this example. Confirm before visiting.`
                            : 'Ask the manufacturer to confirm a repair centre before travelling.'}
                    </span>
                </output>

                <div className="flex flex-wrap items-center justify-between gap-3">
                    <label className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-gray-700 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={dealerCUnavailable}
                            onChange={(e) => setDealerCUnavailable(e.target.checked)}
                            className="w-4 h-4 accent-[#2D6A4F] rounded"
                        />
                        <span>Make Dealer C unavailable</span>
                    </label>
                    <small className="text-xs text-gray-500">
                        Illustrative example. All dealers and distances are fictional. No location access or live availability checks.
                    </small>
                </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
                <button
                    type="button"
                    onClick={handlePreview}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                >
                    Discuss a B2B redesign
                </button>
                <span className="text-xs text-gray-500">Preview only · Shows a local brief without sending data</span>
            </div>

            {briefText && (
                <p aria-live="polite" className="rounded-xl border border-[#C8E6DA] bg-white px-4 py-3 text-xs sm:text-sm font-medium text-[#1B4332]">
                    {briefText}
                </p>
            )}
        </div>
    );
}

export function CitationReviewDemo() {
    const [topic, setTopic] = useState(0);
    const [cite, setCite] = useState(0);
    const [proof, setProof] = useState(0);
    const [briefText, setBriefText] = useState('');

    const topicLabels = [
        'Who evaluates LLMs?',
        'Who builds CRM agents?',
        'Who offers AI readiness assessments?',
    ];
    const citeLabels = ['Competitor only', 'Our page', 'No source cited'];
    const proofLabels = ['No supporting example', 'Example only', 'Example with verifiable source'];

    const headline = ['Check the competing citation', 'Verify our citation', 'No attribution available'][cite];
    const line1 = ['Capture the cited URL and compare its evidence.', 'Check that the cited page supports the exact answer.', 'Save the wording and date. Do not assign source credit.'][cite];
    const line2 = ['Add ', 'Document the source behind ', 'Recheck the date and source for '][proof] +
        ['a scored response pair.', 'a CRM exception workflow.', 'a sample assessment decision.'][topic];

    const handleReset = () => {
        setTopic(0);
        setCite(0);
        setProof(0);
        setBriefText('');
    };

    const handlePreview = () => {
        setBriefText(
            `Preview brief · ${topicLabels[topic]} / ${citeLabels[cite]} / ${proofLabels[proof]} · ${headline}. No data sent.`
        );
    };

    return (
        <div
            id="svc02-citation-review"
            className="w-full max-w-4xl mx-auto mt-10 rounded-3xl border border-[#C8E6DA] bg-white p-6 sm:p-8 shadow-xs space-y-5 text-left"
        >
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-2 max-w-3xl">
                    <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                        Illustrative data only · Manual audit exercise · No AI engine queried
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F]">
                        Review an AI citation
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        Choose an illustrative question and record what an answer cited. This is a manual audit exercise. No AI engine is queried.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={handleReset}
                    className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                >
                    Reset
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="block space-y-1 text-xs font-semibold text-gray-700">
                    <span>Sample buyer question</span>
                    <select
                        value={topic}
                        onChange={(e) => {
                            setTopic(Number(e.target.value));
                            setBriefText('');
                        }}
                        className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                    >
                        {topicLabels.map((lbl, idx) => (
                            <option key={lbl} value={idx}>{lbl}</option>
                        ))}
                    </select>
                </label>

                <label className="block space-y-1 text-xs font-semibold text-gray-700">
                    <span>Observed source</span>
                    <select
                        value={cite}
                        onChange={(e) => {
                            setCite(Number(e.target.value));
                            setBriefText('');
                        }}
                        className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                    >
                        {citeLabels.map((lbl, idx) => (
                            <option key={lbl} value={idx}>{lbl}</option>
                        ))}
                    </select>
                </label>

                <label className="block space-y-1 text-xs font-semibold text-gray-700">
                    <span>Evidence on our page</span>
                    <select
                        value={proof}
                        onChange={(e) => {
                            setProof(Number(e.target.value));
                            setBriefText('');
                        }}
                        className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                    >
                        {proofLabels.map((lbl, idx) => (
                            <option key={lbl} value={idx}>{lbl}</option>
                        ))}
                    </select>
                </label>
            </div>

            <output aria-live="polite" className="block rounded-2xl bg-[#103F35] text-white p-5 space-y-1.5 shadow-sm">
                <strong className="block font-serif text-lg sm:text-xl text-[#D8FD87]">
                    {headline}
                </strong>
                <div className="text-xs sm:text-sm font-semibold text-emerald-100">
                    {topicLabels[topic]}
                </div>
                <p className="text-xs sm:text-sm text-emerald-50/90 leading-relaxed">
                    {line1} {line2}
                </p>
            </output>

            <div className="flex flex-wrap items-center gap-3">
                <button
                    type="button"
                    onClick={handlePreview}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                >
                    Request an AI visibility audit
                </button>
                <span className="text-xs text-gray-500">Preview only · Local summary without sending data</span>
            </div>

            {briefText && (
                <p aria-live="polite" className="rounded-xl border border-[#C8E6DA] bg-[#F4FAF7] px-4 py-3 text-xs sm:text-sm font-medium text-[#1B4332]">
                    {briefText}
                </p>
            )}
        </div>
    );
}

export function InventoryReconciliationDemo() {
    const [whStr, setWhStr] = useState('48');
    const [erpStr, setErpStr] = useState('52');
    const [direction, setDirection] = useState(0); // 0=Outbound, 1=Inbound
    const [qtyStr, setQtyStr] = useState('0');
    const [briefText, setBriefText] = useState('');

    const dirLabels = ['Outbound', 'Inbound'];
    const validPattern = /^\d{1,6}$/;
    const allWholeUnits =
        validPattern.test(whStr.trim()) &&
        validPattern.test(erpStr.trim()) &&
        validPattern.test(qtyStr.trim());

    const wh = Number(whStr);
    const erp = Number(erpStr);
    const qty = Number(qtyStr);
    const adjust = allWholeUnits ? erp + (direction === 1 ? qty : -qty) : 0;
    const gap = allWholeUnits ? wh - adjust : 0;

    let invalid = false;
    let headline = '';
    let metricsLine = '';
    let guidanceLine = '';

    if (!allWholeUnits) {
        invalid = true;
        headline = 'Check quantities';
        guidanceLine = 'Use whole units from 0 to 999999 in all three fields.';
    } else if (adjust < 0) {
        invalid = true;
        headline = 'Check quantities';
        guidanceLine = 'Outbound units exceed ERP stock. Verify the transfer first.';
    } else {
        headline =
            gap === 0
                ? 'Counts reconcile'
                : `${Math.abs(gap)}${Math.abs(gap) === 1 ? ' unit ' : ' units '}${gap < 0 ? 'short' : 'over'}`;
        metricsLine = `Adjusted ERP ${adjust} · Warehouse ${wh} · Difference ${gap > 0 ? '+' : ''}${gap}`;
        guidanceLine =
            gap === 0
                ? qty
                    ? 'Attach the transfer reference for approval before posting.'
                    : 'No correction required.'
                : 'Hold the stock adjustment. Request a recount and review transfer records.';
    }

    const handleReset = () => {
        setWhStr('48');
        setErpStr('52');
        setDirection(0);
        setQtyStr('0');
        setBriefText('');
    };

    const handlePreview = () => {
        if (invalid) return;
        setBriefText(
            `Preview brief · ${whStr.trim()} / ${erpStr.trim()} / ${dirLabels[direction]} / ${qtyStr.trim()} · ${headline}. No data sent.`
        );
    };

    return (
        <div
            id="svc03-reconcile-inventory"
            className="md:col-span-2 lg:col-span-3 rounded-3xl border border-[#C8E6DA] bg-[#F4FAF7]/65 p-6 sm:p-8 shadow-xs space-y-5 text-left"
        >
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-2 max-w-3xl">
                    <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                        Illustrative data only · Synthetic ERP reconciliation · No real accounts connected
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F]">
                        Reconcile inventory
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        Enter quantities for one SKU at one location. An incoming transfer is counted only when already received by the warehouse but missing from ERP. For outbound, enter units already shipped but still counted in ERP.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={handleReset}
                    className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                >
                    Reset
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <label className="block space-y-1 text-xs font-semibold text-gray-700">
                    <span>Warehouse count</span>
                    <input
                        type="number"
                        min={0}
                        max={999999}
                        step={1}
                        value={whStr}
                        onChange={(e) => {
                            setWhStr(e.target.value);
                            setBriefText('');
                        }}
                        className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                    />
                </label>

                <label className="block space-y-1 text-xs font-semibold text-gray-700">
                    <span>ERP stock</span>
                    <input
                        type="number"
                        min={0}
                        max={999999}
                        step={1}
                        value={erpStr}
                        onChange={(e) => {
                            setErpStr(e.target.value);
                            setBriefText('');
                        }}
                        className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                    />
                </label>

                <label className="block space-y-1 text-xs font-semibold text-gray-700">
                    <span>Transfer pending in ERP</span>
                    <select
                        value={direction}
                        onChange={(e) => {
                            setDirection(Number(e.target.value));
                            setBriefText('');
                        }}
                        className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                    >
                        <option value={0}>Outbound</option>
                        <option value={1}>Inbound</option>
                    </select>
                </label>

                <label className="block space-y-1 text-xs font-semibold text-gray-700">
                    <span>Confirmed transfer units</span>
                    <input
                        type="number"
                        min={0}
                        max={999999}
                        step={1}
                        value={qtyStr}
                        onChange={(e) => {
                            setQtyStr(e.target.value);
                            setBriefText('');
                        }}
                        className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                    />
                </label>
            </div>

            <output aria-live="polite" className="block rounded-2xl bg-[#103F35] text-white p-5 space-y-1.5 shadow-sm">
                <strong className="block font-serif text-lg sm:text-xl text-[#D8FD87]">
                    {headline}
                </strong>
                {metricsLine && (
                    <div className="text-xs sm:text-sm font-semibold text-emerald-100">
                        {metricsLine}
                    </div>
                )}
                <p className="text-xs sm:text-sm text-emerald-50/90 leading-relaxed">
                    {guidanceLine}
                </p>
            </output>

            <div className="flex flex-wrap items-center gap-3">
                <button
                    type="button"
                    disabled={invalid}
                    onClick={handlePreview}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] disabled:opacity-45 disabled:cursor-not-allowed transition-colors shadow-xs cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                >
                    Map my inventory workflow
                </button>
                <span className="text-xs text-gray-500">Preview only · Local summary without sending data</span>
            </div>

            {briefText && (
                <p aria-live="polite" className="rounded-xl border border-[#C8E6DA] bg-white px-4 py-3 text-xs sm:text-sm font-medium text-[#1B4332]">
                    {briefText}
                </p>
            )}
        </div>
    );
}

export function ResolveCrmMatchDemo() {
    const [record, setRecord] = useState(0); // 0=Same email diff co, 1=Exact match, 2=No match, 3=CRM unavailable
    const [decision, setDecision] = useState(0); // 0=Waiting, 1=Confirm same, 2=Confirm new, 3=Reject
    const [briefText, setBriefText] = useState('');

    const recordLabels = [
        'Same email, different company',
        'Exact match',
        'No match',
        'CRM unavailable',
    ];
    const decisionLabels = [
        'Waiting for review',
        'Confirm same account',
        'Confirm new account',
        'Reject request',
    ];

    // PUB-01 R44 Fix: Reject request MUST take precedence over CRM unavailable —
    // closes review with NO replay and NO queued write after connectivity returns.
    let headline = '';
    let guidance = '';
    if (decision === 3) {
        headline = 'Request rejected';
        guidance = 'Close the review without changing the account. No queued write or replay will occur.';
    } else if (record === 3) {
        headline = 'CRM unavailable';
        guidance = 'Queue for retry. Recheck for duplicates before taking action.';
    } else if ((record === 1 && decision === 2) || (record === 2 && decision === 1)) {
        headline = 'Conflicting decision';
        guidance = 'Recheck the record ID before creating or updating an account.';
    } else if (decision === 0) {
        headline = ['Possible duplicate', 'Matching account', 'No existing account'][record];
        guidance = [
            'Hold the update. Ask the account owner to confirm the company.',
            'Prepare an activity note for review. Do not create a duplicate.',
            'Prepare a new lead for review. Check again before saving.',
        ][record];
    } else if (decision === 1) {
        headline = 'Same account confirmed';
        guidance = 'Prepare a note on the existing account. Preserve the company name.';
    } else {
        headline = 'New account confirmed';
        guidance = 'Prepare a separate account after confirming its unique ID. Keep existing records unchanged.';
    }

    const handleReset = () => {
        setRecord(0);
        setDecision(0);
        setBriefText('');
    };

    const handlePreview = () => {
        setBriefText(
            `Preview brief · ${recordLabels[record]} / ${decisionLabels[decision]} · ${headline}. No data sent.`
        );
    };

    return (
        <div
            id="svc06-crm-match"
            className="max-w-3xl mx-auto mb-10 rounded-3xl border border-[#C8E6DA] bg-[#F4FAF7]/75 p-6 sm:p-8 shadow-xs space-y-5 text-left"
        >
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-2 max-w-2xl">
                    <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                        Illustrative data only · Synthetic CRM simulation · No real records read or saved
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F]">
                        Resolve a CRM match
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        Try an enquiry from Morgan at North Star Ltd. An existing CRM record may contain a different company. No real records are read or saved.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={handleReset}
                    className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                >
                    Reset
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1 text-xs font-semibold text-gray-700">
                    <span>CRM search result</span>
                    <select
                        value={record}
                        onChange={(e) => {
                            setRecord(Number(e.target.value));
                            setBriefText('');
                        }}
                        className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                    >
                        {recordLabels.map((lbl, idx) => (
                            <option key={lbl} value={idx}>{lbl}</option>
                        ))}
                    </select>
                </label>

                <label className="block space-y-1 text-xs font-semibold text-gray-700">
                    <span>Account owner decision</span>
                    <select
                        value={decision}
                        onChange={(e) => {
                            setDecision(Number(e.target.value));
                            setBriefText('');
                        }}
                        className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                    >
                        {decisionLabels.map((lbl, idx) => (
                            <option key={lbl} value={idx}>{lbl}</option>
                        ))}
                    </select>
                </label>
            </div>

            <output aria-live="polite" className="block rounded-2xl bg-[#103F35] text-white p-5 space-y-1.5 shadow-sm">
                <strong className="block font-serif text-lg sm:text-xl text-[#D8FD87]">
                    {headline}
                </strong>
                <p className="text-xs sm:text-sm text-emerald-50/90 leading-relaxed">
                    {guidance}
                </p>
            </output>

            <div className="flex flex-wrap items-center gap-3">
                <button
                    type="button"
                    onClick={handlePreview}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                >
                    Review my CRM workflow
                </button>
                <span className="text-xs text-gray-500">Preview only · Local summary without sending data</span>
            </div>

            {briefText && (
                <p aria-live="polite" className="rounded-xl border border-[#C8E6DA] bg-white px-4 py-3 text-xs sm:text-sm font-medium text-[#1B4332]">
                    {briefText}
                </p>
            )}
        </div>
    );
}
