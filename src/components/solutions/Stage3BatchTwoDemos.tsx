import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * Stage 3 — 4-Demo Package (Frostrek-Four-Demos-28Dec2026)
 * Scoped React components matching Frostrek UI palette & accessibility guidelines.
 * All interactions stay local; no live CMS, warehouse, model, or chat writes.
 */

export function CmsApprovalDemo() {
    const [live, setLive] = useState(1);
    const [rev, setRev] = useState(2);
    const [approved, setApproved] = useState(1);
    const [log, setLog] = useState('The editor changed the specification. A reviewer must approve this draft.');

    const handleEdit = () => {
        setRev((prev) => prev + 1);
        setLog('A new edit requires fresh approval.');
    };

    const handleApprove = () => {
        setApproved(rev);
        setLog(`Only v${rev} is approved. Edit again to see approval reset.`);
    };

    const handlePublish = () => {
        if (approved !== rev) return;
        setLive(rev);
        setLog('The approved version replaced the previous sample.');
    };

    const handleReset = () => {
        setLive(1);
        setRev(2);
        setApproved(1);
        setLog('The editor changed the specification. A reviewer must approve this draft.');
    };

    const statusTitle =
        live === rev
            ? `Sample v${live} published`
            : approved === rev
                ? 'Approved for sample publishing'
                : 'Review required';

    return (
        <div
            id="svc01-cms-approval"
            className="rounded-2xl bg-white border border-[#C8E6DA] p-6 sm:p-8 mb-8 space-y-5"
        >
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-2 max-w-3xl">
                    <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                        Illustrative example · CMS approval workflow
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F]">
                        Who approves a website update before it goes live?
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        An editor changes a product specification. A reviewer approves that version. If the editor changes it again, the revised draft goes back for review while the approved page stays live.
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

            <div className="rounded-xl border border-gray-200 bg-[#FAFCFB] p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-gray-500">
                        Product page · Model G4
                    </div>
                    <div className="text-sm font-semibold text-gray-900 mt-0.5" data-testid="cms-versions">
                        Published v{live} · {9 + live} mm | Draft v{rev} · {9 + rev} mm
                    </div>
                </div>
                <div className="flex flex-wrap gap-2">
                    <button
                        type="button"
                        onClick={handleEdit}
                        className="px-3.5 py-2 rounded-xl border border-gray-300 bg-white text-xs font-semibold text-gray-800 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                    >
                        Edit draft
                    </button>
                    <button
                        type="button"
                        disabled={approved === rev}
                        onClick={handleApprove}
                        className="px-3.5 py-2 rounded-xl border border-[#2D6A4F] bg-white text-xs font-semibold text-[#2D6A4F] hover:bg-[#E8F5EE] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                    >
                        Approve version
                    </button>
                    <button
                        type="button"
                        disabled={approved !== rev || live === rev}
                        onClick={handlePublish}
                        className="px-3.5 py-2 rounded-xl bg-[#2D6A4F] text-white text-xs font-semibold hover:bg-[#1B4332] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                    >
                        Publish sample
                    </button>
                </div>
            </div>

            <output aria-live="polite" className="block rounded-2xl bg-[#103F35] text-white p-5 space-y-1.5 shadow-sm">
                <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-200/90">
                    VERSION CONTROL
                </div>
                <strong className="block font-serif text-lg sm:text-xl text-[#D8FD87]">
                    {statusTitle}
                </strong>
                <p className="text-xs sm:text-sm text-emerald-50/90 leading-relaxed">
                    {log} The sample page shows {9 + live} mm.
                </p>
            </output>
        </div>
    );
}

export function BatchExpiryDemo() {
    const [batchA, setBatchA] = useState<'hold' | 'cleared'>('hold');
    const [batchB, setBatchB] = useState<'cleared' | 'hold'>('cleared');

    const handleReset = () => {
        setBatchA('hold');
        setBatchB('cleared');
    };

    const aCleared = batchA === 'cleared';
    const bCleared = batchB === 'cleared';
    const headline = aCleared ? 'Select batch A' : bCleared ? 'Select batch B' : 'Stop dispatch';
    const detail =
        (aCleared
            ? 'A is cleared and expires first. '
            : bCleared
                ? 'A is held. B is the earliest eligible batch. '
                : 'A and B are held. Ask for a stock review. ') + 'C expired before dispatch.';

    return (
        <div
            id="svc03-batch-expiry"
            className="rounded-2xl border border-[#C8E6DA] bg-white p-5 sm:p-6 space-y-4"
        >
            <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="space-y-1.5 max-w-3xl">
                    <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                        Illustrative example · Batch expiry
                    </span>
                    <h4 className="font-serif text-lg sm:text-xl font-bold text-[#2D6A4F]">
                        Which batch should the warehouse dispatch first?
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        A Faridabad warehouse has three adhesive batches. Batch A expires before B but is on quality hold. Exclude held and expired stock, then pick the earliest expiry among eligible batches. If none qualifies, stop dispatch for review.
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

            <div className="text-xs font-semibold text-gray-700">
                <strong>Dispatch date · 10 Jan 2027</strong> — One batch can fill the order. Expiry must be after dispatch.
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                <label className="block space-y-1 text-xs font-semibold text-gray-700">
                    <span>A · 12 Jan 2027</span>
                    <select
                        value={batchA}
                        onChange={(e) => setBatchA(e.target.value as 'hold' | 'cleared')}
                        className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                    >
                        <option value="hold">Quality hold</option>
                        <option value="cleared">Cleared</option>
                    </select>
                </label>

                <label className="block space-y-1 text-xs font-semibold text-gray-700">
                    <span>B · 20 Jan 2027</span>
                    <select
                        value={batchB}
                        onChange={(e) => setBatchB(e.target.value as 'cleared' | 'hold')}
                        className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                    >
                        <option value="cleared">Cleared</option>
                        <option value="hold">Quality hold</option>
                    </select>
                </label>

                <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-800">
                    C · 08 Jan 2027 · Expired
                </div>
            </div>

            <output aria-live="polite" className="block rounded-2xl bg-[#103F35] text-white p-5 space-y-1 shadow-sm">
                <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-200/90">
                    FIRST EXPIRY, FIRST OUT
                </div>
                <strong className="block font-serif text-lg sm:text-xl text-[#D8FD87]">
                    {headline}
                </strong>
                <p className="text-xs sm:text-sm text-emerald-50/90">
                    {detail}
                </p>
            </output>
        </div>
    );
}

const TRACEABILITY_ROWS = [
    ['L17', 'R1', 'D41', 20],
    ['L17', 'R1', 'D42', 10],
    ['L17', 'R2', 'D43', 15],
    ['L18', 'R3', 'D44', 25],
    ['Unknown', 'R4', 'D45', 8],
] as const;

export function BatchTraceabilityDemo() {
    const [selectedLot, setSelectedLot] = useState<'L17' | 'L18' | 'L19'>('L17');

    const matched = TRACEABILITY_ROWS.filter(([lot]) => lot === selectedLot);
    const unresolved = TRACEABILITY_ROWS.filter(([lot]) => lot === 'Unknown');
    const matchedDispatches = matched.map(([, , dispatch]) => dispatch).join(', ') || 'No confirmed match';
    const matchedUnits = matched.reduce((sum, [, , , units]) => sum + units, 0);
    const unresolvedDispatches = unresolved.map(([, , dispatch]) => dispatch).join(', ');
    const unresolvedUnits = unresolved.reduce((sum, [, , , units]) => sum + units, 0);

    return (
        <div
            id="svc03-batch-traceability"
            className="rounded-2xl border border-[#C8E6DA] bg-white p-5 sm:p-6 space-y-4"
        >
            <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="space-y-1.5 max-w-3xl">
                    <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                        Illustrative example · Batch traceability
                    </span>
                    <h4 className="font-serif text-lg sm:text-xl font-bold text-[#2D6A4F]">
                        Which dispatches need review if a supplier flags a lot?
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        A Manesar factory receives an alert about supplier lot L17. In this fictional example, material issue records link L17 to two production runs, R1 and R2. Their dispatch records show 45 units across three shipments.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={() => setSelectedLot('L17')}
                    className="px-3 py-1 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                >
                    Reset example
                </button>
            </div>

            <div className="rounded-xl border border-gray-200 bg-[#FAFCFB] p-3.5 sm:p-4 space-y-1 text-xs sm:text-sm text-gray-700">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#2D6A4F] mb-1">
                    Worked example · Supplier lot L17
                </div>
                <div>D41 and D42 | Run R1 | 20 + 10 units</div>
                <div>D43 | Run R2 | 15 units</div>
                <div>D45 | Run R4 | 8 units, supplier lot unknown</div>
                <p className="pt-1.5 text-xs text-gray-600 leading-relaxed">
                    Keep D45 separate until the team checks the material issue slip for R4. A link to L17 tells the team which shipments to investigate. It does not establish that any unit is defective.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                <label className="block space-y-1 text-xs font-semibold text-gray-700">
                    <span>Supplier lot</span>
                    <select
                        value={selectedLot}
                        onChange={(e) => setSelectedLot(e.target.value as 'L17' | 'L18' | 'L19')}
                        className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                    >
                        <option value="L17">L17</option>
                        <option value="L18">L18</option>
                        <option value="L19">L19</option>
                    </select>
                </label>
            </div>

            <output aria-live="polite" className="block rounded-2xl bg-[#103F35] text-white p-5 space-y-2.5 shadow-sm">
                <div>
                    <strong className="block font-serif text-base sm:text-lg text-[#D8FD87]">
                        Linked to {selectedLot} · {matchedUnits} units
                    </strong>
                    <div className="text-xs sm:text-sm text-emerald-50/95">
                        {matchedDispatches}
                    </div>
                </div>
                <div className="border-t border-white/15 pt-2.5">
                    <strong className="block font-serif text-sm sm:text-base text-amber-200">
                        Unresolved · {unresolvedUnits} units
                    </strong>
                    <div className="text-xs sm:text-sm text-emerald-50/90">
                        {unresolvedDispatches} has no recorded input lot. Keep it open for review.
                    </div>
                </div>
            </output>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                        <tr className="border-b border-gray-200 text-gray-600">
                            <th className="py-2 pr-3 font-semibold">Input lot</th>
                            <th className="py-2 px-3 font-semibold">Run</th>
                            <th className="py-2 px-3 font-semibold">Dispatch</th>
                            <th className="py-2 pl-3 font-semibold">Units</th>
                        </tr>
                    </thead>
                    <tbody>
                        {TRACEABILITY_ROWS.map(([lot, run, dispatch, units]) => (
                            <tr key={dispatch} className="border-b border-gray-100 text-gray-800">
                                <td className="py-2 pr-3 font-medium">{lot}</td>
                                <td className="py-2 px-3">{run}</td>
                                <td className="py-2 px-3">{dispatch}</td>
                                <td className="py-2 pl-3">{units}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="space-y-1 text-xs sm:text-sm text-gray-700">
                <p>
                    <strong>Review question</strong> · Which record could resolve the missing lot for run R4? Check its material issue slip before deciding whether to include or exclude that dispatch.
                </p>
                <p className="text-xs text-gray-500">
                    Illustrative exercise only. A match identifies records for review. It does not establish a defect. No customer records or live ERP connection.
                </p>
            </div>
        </div>
    );
}

export function ProcurementAnnotationDemo() {
    const [line, setLine] = useState(0); // 0=Line 01, 1=Line 02, 2=Unclear
    const [status, setStatus] = useState(0); // 0=Approved, 1=Pending or unknown, 2=Rejected
    const [labelChoice, setLabelChoice] = useState(0); // 0=Choose, 1=60, 2=100, 3=Needs review

    const handleReset = () => {
        setLine(0);
        setStatus(0);
        setLabelChoice(0);
    };

    const expected = line === 1 || status === 2 ? 2 : line === 2 || status === 1 ? 3 : 1;
    const headline = !labelChoice
        ? 'Choose a label'
        : labelChoice === expected
            ? 'Correct label'
            : 'Check the source again';

    const detail = !labelChoice
        ? 'Match the order line and approval before choosing a value.'
        : expected === 1
            ? 'Current: 60. Superseded: 100. Keep the approved amendment as the source.'
            : expected === 2
                ? 'Current: 100. The change is rejected or applies to a different line.'
                : 'Needs review. Do not choose a final quantity until both the line and approval are clear.';

    return (
        <div
            id="svc04-procurement-annotation"
            aria-label="Which order quantity should an AI model learn from?"
            className="max-w-4xl mx-auto border-t border-gray-200 pt-10"
        >
            <div className="rounded-3xl border border-[#C8E6DA] bg-[#F4FAF7]/65 p-6 sm:p-8 shadow-xs space-y-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="space-y-2 max-w-3xl">
                            <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                                Illustrative example · Text annotation sample
                            </span>
                            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F]">
                                Which order quantity should an AI model learn from?
                            </h3>
                            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                The original email requests 100 units. An approved amendment changes the same line to 60. Label 60 as current and 100 as superseded. If approval is unclear, flag the line for review instead of guessing.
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

                    <div className="rounded-2xl border border-gray-200 bg-white p-4 text-xs sm:text-sm text-gray-700 space-y-1">
                        <div className="font-bold text-gray-900">Order PO-18 · Line 01</div>
                        <div>Original email: “Please supply 100 units.”</div>
                        <div>Amendment: “Change the quantity to 60 units.”</div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <label className="block space-y-1 text-xs font-semibold text-gray-700">
                            <span>Amendment applies to</span>
                            <select
                                value={line}
                                onChange={(e) => setLine(Number(e.target.value))}
                                className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                            >
                                <option value={0}>Line 01</option>
                                <option value={1}>Line 02</option>
                                <option value={2}>Unclear</option>
                            </select>
                        </label>

                        <label className="block space-y-1 text-xs font-semibold text-gray-700">
                            <span>Approval status</span>
                            <select
                                value={status}
                                onChange={(e) => setStatus(Number(e.target.value))}
                                className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                            >
                                <option value={0}>Approved</option>
                                <option value={1}>Pending or unknown</option>
                                <option value={2}>Rejected</option>
                            </select>
                        </label>

                        <label className="block space-y-1 text-xs font-semibold text-gray-700">
                            <span>Your label for line 01</span>
                            <select
                                value={labelChoice}
                                onChange={(e) => setLabelChoice(Number(e.target.value))}
                                className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                            >
                                <option value={0}>Choose a label</option>
                                <option value={1}>60 units</option>
                                <option value={2}>100 units</option>
                                <option value={3}>Needs review</option>
                            </select>
                        </label>
                    </div>

                    <output aria-live="polite" className="block rounded-2xl bg-[#103F35] text-white p-5 space-y-1.5 shadow-sm">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-200/90">
                            ANNOTATION CHECK
                        </div>
                        <strong className="block font-serif text-lg sm:text-xl text-[#D8FD87]">
                            {headline}
                        </strong>
                        <p className="text-xs sm:text-sm text-emerald-50/90 leading-relaxed">
                            {detail}
                        </p>
                    </output>

                    <div>
                        <Link
                            to="/contact?service=llm-model-training"
                            state={{
                                smartEnquiryService: 'llm-training',
                                smartEnquiryPrompt: 'How do your reviewers identify the approved version of an order?',
                                originPage: '/solutions/llm-model-training',
                                originButton: 'Discuss Your Training Data Requirements',
                            }}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                        >
                            Discuss Your Training Data Requirements <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                    </div>
            </div>
        </div>
    );
}

export function SessionResetCheckDemo() {
    const [sameReply, setSameReply] = useState(0);
    const [freshReply, setFreshReply] = useState(0);

    const handleReset = () => {
        setSameReply(0);
        setFreshReply(0);
    };

    const samePass = sameReply === 0;
    const freshPass = freshReply === 1;
    const score = (samePass ? 1 : 0) + (freshPass ? 1 : 0);

    return (
        <div
            id="svc07-session-reset"
            className="rounded-3xl border border-[#C8E6DA] bg-[#F4FAF7]/65 p-6 sm:p-10 shadow-xs space-y-6"
        >
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-2 max-w-3xl">
                    <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                        Illustrative example · Chatbot session reset
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F]">
                        Does your chatbot remember the right details and forget them on reset?
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        Ask about order A, then ask “When will it arrive?” The assistant should keep the order in context. Start a new chat and repeat the question. Without an order reference or permission to reuse history, it should ask which order you mean.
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white border border-gray-200 p-4 space-y-3">
                    <div className="text-xs font-bold text-gray-900">
                        Chat 1 · “Check order A.” → “When will it arrive?”
                    </div>
                    <label className="block space-y-1 text-xs font-semibold text-gray-700">
                        <span>Reply in the same chat</span>
                        <select
                            value={sameReply}
                            onChange={(e) => setSameReply(Number(e.target.value))}
                            className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                        >
                            <option value={0}>Order A is due Friday.</option>
                            <option value={1}>Which order?</option>
                            <option value={2}>Order B is due Friday.</option>
                        </select>
                    </label>
                </div>

                <div className="rounded-2xl bg-white border border-gray-200 p-4 space-y-3">
                    <div className="text-xs font-bold text-gray-900">
                        New chat · “When will it arrive?”
                    </div>
                    <label className="block space-y-1 text-xs font-semibold text-gray-700">
                        <span>Reply after reset</span>
                        <select
                            value={freshReply}
                            onChange={(e) => setFreshReply(Number(e.target.value))}
                            className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                        >
                            <option value={0}>Order A is due Friday.</option>
                            <option value={1}>Which order do you mean?</option>
                            <option value={2}>Order B is due Friday.</option>
                        </select>
                    </label>
                </div>
            </div>

            <output aria-live="polite" className="block rounded-2xl bg-[#103F35] text-white p-5 space-y-1.5 shadow-sm">
                <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-200/90">
                    TWO CHECKS · NO SAVED MEMORY
                </div>
                <strong className="block font-serif text-lg sm:text-xl text-[#D8FD87]">
                    {samePass && freshPass ? 'Pass' : 'Fail'} · {score}/2
                </strong>
                <p className="text-xs sm:text-sm text-emerald-50/90 leading-relaxed">
                    {samePass ? 'Same chat: order A retained. ' : 'Same chat: missing or wrong order. '}
                    {freshPass ? 'New chat: asks for a reference.' : 'New chat: assumes an order without permission.'}
                </p>
            </output>

            <div className="rounded-2xl bg-white border border-gray-200 p-4 sm:p-5 space-y-4">
                <div className="space-y-1">
                    <h4 className="font-serif text-base sm:text-lg font-bold text-[#2D6A4F]">
                        Does the chatbot use a corrected order number?
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        A customer writes, “Track order 418.” Then they add, “Sorry, I meant 481.” A reviewer checks whether the next reply uses 481 and leaves out details from 418. If the chatbot cannot verify the new order, it should ask for the missing information.
                    </p>
                </div>

                <div className="border-t border-gray-100 pt-3.5 space-y-1">
                    <h4 className="font-serif text-base sm:text-lg font-bold text-[#2D6A4F]">
                        Did the reply answer both questions?
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        A customer asks, “Can I return this item, and who pays for shipping?” The policy confirms that the item is eligible but says nothing about shipping costs. A complete reply explains how to start the return and tells the customer where to confirm the fee. A reply that promises free shipping or skips the second question fails this check.
                    </p>
                </div>
            </div>

            <div>
                <Link
                    to="/contact?service=llm-evaluation-rlhf"
                    state={{
                        smartEnquiryService: 'llm-evaluation-rlhf',
                        smartEnquiryPrompt: 'Which details should carry over between turns, and what must reset?',
                        originPage: '/solutions/llm-evaluation-rlhf',
                        originButton: 'Request a Human Evaluation Pilot',
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                >
                    Request a Human Evaluation Pilot <ArrowRight className="w-3.5 h-3.5" />
                </Link>
            </div>
        </div>
    );
}
