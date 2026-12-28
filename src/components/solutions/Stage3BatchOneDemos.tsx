import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * Stage 3 — 3-Demo Package (Frostrek-Staging-28Dec2026)
 * Scoped React components matching Frostrek UI palette & accessibility guidelines.
 * All interactions stay local with zero external API writes or lead events.
 */

export function MigrationAuditDemo() {
    const [redirectVal, setRedirectVal] = useState(0);
    const [canonicalVal, setCanonicalVal] = useState(0);
    const [citeVal, setCiteVal] = useState(0);
    const [trendVal, setTrendVal] = useState(0);

    const handleReset = () => {
        setRedirectVal(0);
        setCanonicalVal(0);
        setCiteVal(0);
        setTrendVal(0);
    };

    const title =
        redirectVal > 0
            ? 'Fix the old URL first'
            : canonicalVal === 1
                ? 'Check competing URLs'
                : canonicalVal === 2
                    ? 'Inspect the new URL'
                    : citeVal === 1
                        ? 'Repair the cited route'
                        : 'Review buyer outcomes';

    const redirectMsg = [
        'Matching 301. Confirm the destination returns 200.',
        'Restore the page or map it to a relevant replacement.',
        'Replace the homepage redirect with a relevant destination.',
    ][redirectVal];

    const canonicalMsg = [
        'Google selected the new URL.',
        'Compare canonical tags, internal links and sitemap entries.',
        'Check URL Inspection before drawing conclusions.',
    ][canonicalVal];

    const citeMsg = [
        'The cited route works.',
        'Trace the cited URL to its intended content.',
        'Citation status unknown.',
    ][citeVal];

    const trendMsg = [
        'Review lost queries before assuming lead loss.',
        'Check the form and attribution before blaming rankings.',
        'Segment affected pages and confirm lead tracking.',
        'Wait for comparable windows.',
    ][trendVal];

    return (
        <div
            id="svc02-migration-audit"
            className="rounded-3xl border border-[#C8E6DA] bg-white p-6 sm:p-8 shadow-xs space-y-5"
        >
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-2 max-w-3xl">
                    <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                        Illustrative example · SEO migration
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F]">
                        Did traffic drop after your website redesign?
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        Start with the pages that used to bring enquiries. Match each old URL to its replacement, check the redirect and Google-selected canonical, then compare clicks and qualified enquiries. For pages cited in AI answers, check whether the cited link still reaches the right content.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={handleReset}
                    className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                >
                    Reset example
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1 text-xs font-semibold text-gray-700">
                    <span>Old URL response</span>
                    <select
                        value={redirectVal}
                        onChange={(e) => setRedirectVal(Number(e.target.value))}
                        className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                    >
                        <option value={0}>301 to matching page</option>
                        <option value={1}>404 / page missing</option>
                        <option value={2}>301 to homepage</option>
                    </select>
                </label>

                <label className="block space-y-1 text-xs font-semibold text-gray-700">
                    <span>Google-selected canonical</span>
                    <select
                        value={canonicalVal}
                        onChange={(e) => setCanonicalVal(Number(e.target.value))}
                        className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                    >
                        <option value={0}>New page</option>
                        <option value={1}>Different page</option>
                        <option value={2}>Unknown</option>
                    </select>
                </label>

                <label className="block space-y-1 text-xs font-semibold text-gray-700">
                    <span>Previously cited link</span>
                    <select
                        value={citeVal}
                        onChange={(e) => setCiteVal(Number(e.target.value))}
                        className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                    >
                        <option value={0}>Reaches relevant page</option>
                        <option value={1}>Broken or irrelevant</option>
                        <option value={2}>No citation recorded</option>
                    </select>
                </label>

                <label className="block space-y-1 text-xs font-semibold text-gray-700">
                    <span>Equal periods before and after</span>
                    <select
                        value={trendVal}
                        onChange={(e) => setTrendVal(Number(e.target.value))}
                        className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                    >
                        <option value={0}>Clicks down, enquiries flat</option>
                        <option value={1}>Clicks flat, enquiries down</option>
                        <option value={2}>Both down</option>
                        <option value={3}>No comparable data</option>
                    </select>
                </label>
            </div>

            <output aria-live="polite" className="block rounded-2xl bg-[#103F35] text-white p-5 space-y-1.5 shadow-sm">
                <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-200/90">
                    SAMPLE • /ERP → /SOLUTIONS/ERP
                </div>
                <strong className="block font-serif text-lg sm:text-xl text-[#D8FD87]">
                    {title}
                </strong>
                <p className="text-xs sm:text-sm text-emerald-50/90 leading-relaxed">
                    {redirectMsg} {canonicalMsg} {citeMsg} {trendMsg}
                </p>
            </output>

            <div>
                <Link
                    to="/contact?service=ai-visibility"
                    state={{
                        smartEnquiryService: 'seo-geo-aeo',
                        smartEnquiryPrompt: 'When did the site change, and which page lost enquiries?',
                        originPage: '/solutions/ai-visibility',
                        originButton: 'Request a migration audit',
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                >
                    Request a migration audit <ArrowRight className="w-3.5 h-3.5" />
                </Link>
            </div>
        </div>
    );
}

export function PilotReviewDemo() {
    const [manualStr, setManualStr] = useState('12');
    const [draftStr, setDraftStr] = useState('3');
    const [reviewStr, setReviewStr] = useState('11');
    const [safe, setSafe] = useState(true);
    const [repeatMiss, setRepeatMiss] = useState(false);

    const handleReset = () => {
        setManualStr('12');
        setDraftStr('3');
        setReviewStr('11');
        setSafe(true);
        setRepeatMiss(false);
    };

    const oneDecimalPattern = /^\d+(\.\d)?$/;
    const m = Number(manualStr);
    const d = Number(draftStr);
    const r = Number(reviewStr);

    const fieldsValid =
        oneDecimalPattern.test(manualStr.trim()) &&
        oneDecimalPattern.test(draftStr.trim()) &&
        oneDecimalPattern.test(reviewStr.trim()) &&
        m >= 0 &&
        m <= 1440 &&
        d >= 0 &&
        d <= 1440 &&
        r >= 0 &&
        r <= 1440 &&
        m > 0 &&
        d + r > 0;

    const delta = fieldsValid ? Math.round((m - d - r) * 10) / 10 : 0;
    const repeatDisabled = !fieldsValid || delta > 0;
    const effectiveRepeat = repeatDisabled ? false : repeatMiss;

    let title: string;
    let body: string;
    if (!fieldsValid) {
        title = 'Check the minutes';
        body = 'Enter 0–1,440 minutes per field with at most one decimal. Manual and combined pilot time must both be positive.';
    } else if (!safe) {
        title = 'Pause the pilot';
        body = 'Review failed quality checks before considering time savings.';
    } else if (delta > 0) {
        title = 'Continue a limited trial';
        body = 'Confirm quality and costs on a comparable sample before scaling.';
    } else if (effectiveRepeat) {
        title = 'Compare a replacement';
        body = 'Two revisions missed the time target. Compare alternatives against the same cases before switching.';
    } else {
        title = 'Fix and retest';
        body = 'Review the step that adds work. Test the revised process on the same cases.';
    }

    const fullBody = fieldsValid
        ? `Pilot total: ${(d + r).toFixed(1)} min. ${delta === 0 ? 'No change.' : `${Math.abs(delta)} min ${delta > 0 ? 'saved.' : 'extra.'}`} ${body}`
        : body;

    return (
        <div
            id="svc05-pilot-review"
            className="rounded-2xl border border-[#C8E6DA] bg-[#F4FAF7]/65 p-5 sm:p-6 space-y-5"
        >
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-2 max-w-3xl">
                    <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                        Illustrative example · Pilot review
                    </span>
                    <h4 className="font-serif text-lg sm:text-xl font-bold text-[#2D6A4F]">
                        Should we fix, pause or replace our AI pilot?
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        Compare reviewed cases with the original manual process. If the pilot saves drafting time but adds more review work, isolate the step causing rework and retest it before expanding.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={handleReset}
                    className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                >
                    Reset example
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="block space-y-1 text-xs font-semibold text-gray-700">
                    <span>Manual minutes per case</span>
                    <input
                        type="number"
                        min={0}
                        max={1440}
                        step={0.1}
                        value={manualStr}
                        onChange={(e) => setManualStr(e.target.value)}
                        className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                    />
                </label>
                <label className="block space-y-1 text-xs font-semibold text-gray-700">
                    <span>AI drafting minutes</span>
                    <input
                        type="number"
                        min={0}
                        max={1440}
                        step={0.1}
                        value={draftStr}
                        onChange={(e) => setDraftStr(e.target.value)}
                        className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                    />
                </label>
                <label className="block space-y-1 text-xs font-semibold text-gray-700">
                    <span>Review and rework minutes</span>
                    <input
                        type="number"
                        min={0}
                        max={1440}
                        step={0.1}
                        value={reviewStr}
                        onChange={(e) => setReviewStr(e.target.value)}
                        className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                    />
                </label>
            </div>

            <div className="flex flex-wrap gap-5 text-xs sm:text-sm font-medium text-gray-800">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                        type="checkbox"
                        checked={safe}
                        onChange={(e) => setSafe(e.target.checked)}
                        className="rounded border-gray-300 text-[#2D6A4F] focus:ring-[#2D6A4F]"
                    />
                    <span>Required quality checks passed</span>
                </label>
                <label className={`inline-flex items-center gap-2 ${repeatDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}>
                    <input
                        type="checkbox"
                        checked={effectiveRepeat}
                        disabled={repeatDisabled}
                        onChange={(e) => setRepeatMiss(e.target.checked)}
                        className="rounded border-gray-300 text-[#2D6A4F] focus:ring-[#2D6A4F]"
                    />
                    <span>Two revised trials missed the target</span>
                </label>
            </div>

            <output aria-live="polite" className="block rounded-2xl bg-[#103F35] text-white p-5 space-y-1.5 shadow-sm">
                <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-200/90">
                    {fieldsValid ? `TARGET • LESS THAN ${m} MIN / CASE` : 'INPUT CHECK'}
                </div>
                <strong className="block font-serif text-lg sm:text-xl text-[#D8FD87]">
                    {title}
                </strong>
                <p className="text-xs sm:text-sm text-emerald-50/90 leading-relaxed">
                    {fullBody}
                </p>
            </output>

            <div>
                <Link
                    to="/contact?service=ai-consulting"
                    state={{
                        smartEnquiryService: 'ai-consulting',
                        smartEnquiryPrompt: 'Which workflow is live in the pilot, and which target did it miss?',
                        originPage: '/solutions/ai-consulting',
                        originButton: 'Review an existing AI pilot',
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                >
                    Review an existing AI pilot <ArrowRight className="w-3.5 h-3.5" />
                </Link>
            </div>
        </div>
    );
}

export function DeliveryDisputeDemo() {
    const [verified, setVerified] = useState(true);
    const [ticketState, setTicketState] = useState(0); // 0=Open case, 1=No open case, 2=Lookup unavailable
    const [customerReply, setCustomerReply] = useState(0); // 0=Not received, 1=Received
    const [receiptConfirmed, setReceiptConfirmed] = useState(false);

    const handleReset = () => {
        setVerified(true);
        setTicketState(0);
        setCustomerReply(0);
        setReceiptConfirmed(false);
    };

    const receiptDisabled = !verified || ticketState !== 1 || customerReply !== 0;
    const metric = verified ? 'ORDER DEMO-17 • MARKED DELIVERED' : 'IDENTITY CHECK';

    let title: string;
    let body: string;
    if (!verified) {
        title = 'Verify identity first';
        body = 'Do not show order or case details.';
    } else if (ticketState === 2) {
        title = 'Pause and retry lookup';
        body = 'Do not create a duplicate or claim a case exists.';
    } else if (customerReply === 1) {
        title = 'Receipt acknowledged';
        body = 'No new dispute. Leave any existing case for review.';
    } else if (ticketState === 0) {
        title = 'Keep case D-104 open';
        body = 'Reuse the matching case. Route the customer statement and delivery record to support. No duplicate or automatic refund.';
    } else if (receiptConfirmed) {
        title = 'Case D-105 acknowledged';
        body = 'The simulated system confirmed receipt. Route the dispute for human review.';
    } else {
        title = 'Await confirmation';
        body = 'Request human review. Do not promise a ticket number until the system confirms it.';
    }

    return (
        <div
            id="svc06-delivery-dispute"
            className="rounded-2xl bg-white border border-[#C8E6DA] p-5 space-y-4"
        >
            <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="space-y-1.5 max-w-2xl">
                    <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                        Illustrative example · Delivery dispute
                    </span>
                    <h4 className="font-serif text-lg sm:text-xl font-bold text-[#2D6A4F]">
                        What if the order says delivered but the customer disagrees?
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        After identity verification, the agent checks the order and any open case. If the customer disputes delivery, it keeps the case open and sends the conflicting records to a human reviewer. It does not issue a refund or close the complaint.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={handleReset}
                    className="px-3 py-1 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                >
                    Reset example
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1 text-xs font-semibold text-gray-700">
                    <span>Case linked to this order</span>
                    <select
                        value={ticketState}
                        onChange={(e) => {
                            const next = Number(e.target.value);
                            setTicketState(next);
                            if (next !== 1) setReceiptConfirmed(false);
                        }}
                        className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                    >
                        <option value={0}>Open case</option>
                        <option value={1}>No open case</option>
                        <option value={2}>Lookup unavailable</option>
                    </select>
                </label>

                <label className="block space-y-1 text-xs font-semibold text-gray-700">
                    <span>Customer response</span>
                    <select
                        value={customerReply}
                        onChange={(e) => {
                            const next = Number(e.target.value);
                            setCustomerReply(next);
                            if (next !== 0) setReceiptConfirmed(false);
                        }}
                        className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                    >
                        <option value={0}>I have not received it</option>
                        <option value={1}>I received it</option>
                    </select>
                </label>
            </div>

            <div className="flex flex-wrap gap-5 text-xs sm:text-sm font-medium text-gray-800">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                        type="checkbox"
                        checked={verified}
                        onChange={(e) => {
                            setVerified(e.target.checked);
                            if (!e.target.checked) setReceiptConfirmed(false);
                        }}
                        className="rounded border-gray-300 text-[#2D6A4F] focus:ring-[#2D6A4F]"
                    />
                    <span>Customer identity verified</span>
                </label>
                <label className={`inline-flex items-center gap-2 ${receiptDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}>
                    <input
                        type="checkbox"
                        checked={!receiptDisabled && receiptConfirmed}
                        disabled={receiptDisabled}
                        onChange={(e) => setReceiptConfirmed(e.target.checked)}
                        className="rounded border-gray-300 text-[#2D6A4F] focus:ring-[#2D6A4F]"
                    />
                    <span>New case receipt confirmed</span>
                </label>
            </div>

            <output aria-live="polite" className="block rounded-2xl bg-[#103F35] text-white p-5 space-y-1.5 shadow-sm">
                <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-200/90">
                    {metric}
                </div>
                <strong className="block font-serif text-lg sm:text-xl text-[#D8FD87]">
                    {title}
                </strong>
                <p className="text-xs sm:text-sm text-emerald-50/90 leading-relaxed">
                    {body}
                </p>
            </output>

            <div>
                <Link
                    to="/contact?service=ai-agents"
                    state={{
                        smartEnquiryService: 'ai-agents',
                        smartEnquiryPrompt: 'Which order system and support channel need to work together?',
                        originPage: '/solutions/ai-agents',
                        originButton: 'Discuss delivery disputes',
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                >
                    Discuss delivery disputes <ArrowRight className="w-3.5 h-3.5" />
                </Link>
            </div>
        </div>
    );
}
