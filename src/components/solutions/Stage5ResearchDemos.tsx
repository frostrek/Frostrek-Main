import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * Stage 5 — 30 Dec Research & Standalone Demos
 * Scoped React components matching Frostrek UI palette, accessibility, and responsive rules.
 * Illustrative examples only: zero network requests, CRM writes, or live device/file scans.
 */

const OCR_REF_VALUES = ['INV-042', '₹1,800', '₹11,800'] as const;
const OCR_ROW_LABELS = ['Invoice number', 'Tax', 'Final total'] as const;
const OCR_ERROR_NOTES = [
    'Invoice number differs. Check the original before matching the order.',
    'Tax is unreadable. Check the original before recording it.',
    'The subtotal was used as the total. The amount is ₹1,800 short.',
] as const;

export function InvoiceOcrNewSupplierDemo() {
    const [modeIdx, setModeIdx] = useState(0);

    const readingValues: string[] = [...OCR_REF_VALUES];
    if (modeIdx === 0) readingValues[2] = '₹10,000';
    if (modeIdx === 2) readingValues[1] = 'Unreadable';
    if (modeIdx === 3) readingValues[0] = 'INV-024';

    const mismatchIdx = readingValues.findIndex((val, i) => val !== OCR_REF_VALUES[i]);
    const isPass = mismatchIdx < 0;

    return (
        <div
            id="svc04-invoice-ocr-demo"
            className="pt-5 border-t border-gray-200 space-y-4"
        >
            <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="space-y-1 max-w-2xl">
                    <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                        Illustrative example · Fictional data and simulated OCR readings
                    </span>
                    <h4 className="font-serif text-lg sm:text-xl font-bold text-[#2D6A4F]">
                        Can your OCR read a new supplier’s invoice?
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        A Noida manufacturer receives an invoice from a new supplier. The tax appears below the subtotal. Can you spot which amount the OCR picked up? Compare the invoice number, tax and total against the checked copy.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={() => setModeIdx(0)}
                    className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                >
                    Reset
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-gray-200 bg-[#FAFCFB] p-4 sm:p-5 space-y-2.5 min-w-0">
                    <div className="font-serif text-base font-bold text-gray-900">
                        Checked copy · New layout
                    </div>
                    <div className="divide-y divide-gray-200 text-xs sm:text-sm">
                        <div className="py-2 flex justify-between gap-2">
                            <span className="text-gray-600">Invoice number</span>
                            <strong className="text-gray-900">INV-042</strong>
                        </div>
                        <div className="py-2 flex justify-between gap-2">
                            <span className="text-gray-600">Subtotal</span>
                            <strong className="text-gray-900">₹10,000</strong>
                        </div>
                        <div className="py-2 flex justify-between gap-2">
                            <span className="text-gray-600">Tax</span>
                            <strong className="text-gray-900">₹1,800</strong>
                        </div>
                        <div className="py-2 flex justify-between gap-2">
                            <span className="text-gray-600 font-semibold">Final total</span>
                            <strong className="text-[#2D6A4F] font-bold">₹11,800</strong>
                        </div>
                    </div>
                </div>

                <div className="rounded-2xl bg-[#103F35] text-white p-4 sm:p-5 space-y-3 min-w-0 shadow-sm">
                    <label className="block space-y-1.5 text-xs font-semibold text-emerald-100">
                        <span>Choose an OCR reading</span>
                        <select
                            value={modeIdx}
                            onChange={(e) => setModeIdx(Number(e.target.value))}
                            className="w-full rounded-xl border border-emerald-700 bg-white px-3 py-2 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8FD87]"
                        >
                            <option value={0}>Subtotal as total</option>
                            <option value={1}>All fields correct</option>
                            <option value={2}>Tax unreadable</option>
                            <option value={3}>Wrong invoice number</option>
                        </select>
                    </label>

                    <div className="divide-y divide-white/15 text-xs sm:text-sm">
                        {OCR_ROW_LABELS.map((label, i) => {
                            const matched = readingValues[i] === OCR_REF_VALUES[i];
                            return (
                                <div key={label} className="py-2 flex justify-between gap-2">
                                    <span className="text-emerald-100/85">{label}</span>
                                    <strong className={matched ? 'text-[#D8FD87]' : 'text-amber-200'}>
                                        {matched ? '✓ ' : '! '}
                                        {readingValues[i]}
                                    </strong>
                                </div>
                            );
                        })}
                    </div>

                    <output
                        aria-live="polite"
                        className={`block rounded-xl p-3 text-xs sm:text-sm font-semibold ${
                            isPass
                                ? 'bg-[#D8FD87] text-[#103F35]'
                                : 'bg-amber-100 text-amber-950'
                        }`}
                    >
                        {isPass
                            ? 'Pass · All three fields match this checked copy.'
                            : `Manual review · ${OCR_ERROR_NOTES[mismatchIdx]}`}
                    </output>
                </div>
            </div>

            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Keep the new layout out of training. Report errors on familiar and new layouts separately, so a good result on familiar invoices doesn’t hide mistakes on new ones.
            </p>
        </div>
    );
}

function decideShadowAi(accountIdx: number, dataIdx: number): [string, string, string] {
    if (dataIdx === 2) {
        return [
            'Hold confidential files',
            'Keep the document out of the tool. Confirm that both the account and this specific use are approved before sharing anything.',
            'Data owner and IT lead',
        ];
    }
    if (accountIdx === 0) {
        return [
            'Pause and review',
            'Do not enter tickets in a personal account. Ask for an approved workspace and start with fictional examples.',
            'Support lead',
        ];
    }
    if (accountIdx === 2) {
        return [
            'Verify permissions',
            'Confirm who manages the account and which data types are allowed before using it.',
            'IT lead',
        ];
    }
    if (dataIdx === 0) {
        return [
            'Check customer data permissions',
            'Account approval alone does not cover every use. Confirm this workflow with the data owner. Use fictional tickets in the meantime.',
            'Data owner',
        ];
    }
    return [
        'Try a limited pilot',
        'Draft replies to fictional tickets only. Have a support lead check the drafts before expanding the trial.',
        'Support lead',
    ];
}

export function ShadowAiAssessmentDemo() {
    const [accountIdx, setAccountIdx] = useState(0);
    const [dataIdx, setDataIdx] = useState(0);

    const [decision, why, owner] = decideShadowAi(accountIdx, dataIdx);

    return (
        <div
            id="svc05-shadow-ai"
            className="pt-5 border-t border-gray-200 space-y-4"
        >
            <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="space-y-1.5 max-w-3xl">
                    <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                        Illustrative example · No data collected
                    </span>
                    <h4 className="font-serif text-lg sm:text-xl font-bold text-[#2D6A4F]">
                        What if employees already use AI tools without approval?
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        A Gurugram support team uses a personal AI account to draft replies. Before the next ticket goes in, record which tool the team uses, who owns the account and what information the team plans to share.
                    </p>
                    <p className="text-xs sm:text-sm text-gray-700 font-medium">
                        Choose an account and a data type to see what to do next.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={() => {
                        setAccountIdx(0);
                        setDataIdx(0);
                    }}
                    className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                >
                    Reset
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
                <div className="rounded-2xl border border-gray-200 bg-[#FAFCFB] p-4 sm:p-5 space-y-4 min-w-0">
                    <label className="block space-y-1 text-xs font-semibold text-gray-700">
                        <span>AI account</span>
                        <select
                            value={accountIdx}
                            onChange={(e) => setAccountIdx(Number(e.target.value))}
                            className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                        >
                            <option value={0}>Personal account</option>
                            <option value={1}>Company-approved account</option>
                            <option value={2}>Approval unknown</option>
                        </select>
                    </label>

                    <label className="block space-y-1 text-xs font-semibold text-gray-700">
                        <span>Ticket content</span>
                        <select
                            value={dataIdx}
                            onChange={(e) => setDataIdx(Number(e.target.value))}
                            className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                        >
                            <option value={0}>Customer records</option>
                            <option value={1}>Fictional tickets</option>
                            <option value={2}>Confidential documents</option>
                        </select>
                    </label>
                </div>

                <aside
                    aria-live="polite"
                    aria-atomic="true"
                    className="rounded-2xl bg-[#103F35] text-white p-5 space-y-2.5 min-w-0 shadow-sm flex flex-col justify-between"
                >
                    <div className="space-y-1.5">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-200/90">
                            SHADOW AI · NEXT STEP
                        </div>
                        <div className="font-serif text-lg sm:text-xl font-bold text-[#D8FD87]">
                            {decision}
                        </div>
                        <p className="text-xs sm:text-sm text-emerald-50/90 leading-relaxed">
                            {why}
                        </p>
                    </div>
                    <div className="border-t border-white/15 pt-2.5 text-xs font-medium text-emerald-100">
                        Review owner · {owner}
                    </div>
                </aside>
            </div>

            <p className="text-xs text-gray-500">
                Illustrative example only. This exercise does not scan devices, inspect files or certify compliance.
            </p>
        </div>
    );
}

const CATALOGUE_PARTS = [
    ['HF-12', 'G 1/2', 'Brass', 'Cooling water'],
    ['HF-18', 'G 1/2', 'Steel', 'Hydraulics'],
    ['HF-24', 'G 3/4', 'Steel', 'Cooling water'],
] as const;

const DISCONTINUED_CASES = [
    [
        'HF-10 · Discontinued',
        'No replacement confirmed. Ask the supplier to check the drawing and intended use before quoting.',
    ],
    [
        'HF-10 · Discontinued',
        'The sample manufacturer bulletin lists HF-10R. Check the replacement record below.',
    ],
    [
        'HF-99 · Code not found',
        'Check the label or drawing. An unknown code does not establish that a part is discontinued.',
    ],
] as const;

export function CatalogueSeoExamplesDemo() {
    // HF-12 part finder state
    const [thread, setThread] = useState<'G 1/2' | 'G 3/4'>('G 1/2');
    const [material, setMaterial] = useState<'Brass' | 'Steel'>('Brass');
    const [application, setApplication] = useState<'Cooling water' | 'Hydraulics'>('Cooling water');
    const [qtyInput, setQtyInput] = useState('25');

    // HF-10 discontinued product state
    const [discontinuedIdx, setDiscontinuedIdx] = useState(0);

    const parsedQty = Number(qtyInput);
    const qtyValid =
        qtyInput.trim() !== '' &&
        Number.isFinite(parsedQty) &&
        Number.isInteger(parsedQty) &&
        parsedQty >= 1 &&
        parsedQty <= 1000000;

    const matchedPart = CATALOGUE_PARTS.find(
        ([, t, m, a]) => t === thread && m === material && a === application
    );

    const [discTitle, discDetail] = DISCONTINUED_CASES[discontinuedIdx];

    const resetFinder = () => {
        setThread('G 1/2');
        setMaterial('Brass');
        setApplication('Cooling water');
        setQtyInput('25');
    };

    const resetDiscontinued = () => {
        setDiscontinuedIdx(0);
    };

    return (
        <div
            id="svc02-catalogue-seo"
            className="mt-8 rounded-3xl border border-[#C8E6DA] bg-[#F4FAF7]/65 p-6 sm:p-8 shadow-xs space-y-6"
        >
            {/* Part 1: HF-12 Approved Catalogue Part Finder */}
            <div className="space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1.5 max-w-3xl">
                        <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                            Faridabad · Illustrative scenario
                        </span>
                        <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F]">
                            Can buyers find a part without knowing its code?
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                            A Faridabad fittings supplier might call a part HF-12 while a buyer searches by thread size and material. Put the verified code, specification and application together on the product family page. Link to the drawing and ask for the quantity in the quote form.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={resetFinder}
                        className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                    >
                        Reset
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
                    <div className="md:col-span-7 rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 space-y-4 min-w-0">
                        <div className="font-serif text-base font-bold text-gray-900">
                            Find a fitting
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            <label className="block space-y-1 text-xs font-semibold text-gray-700">
                                <span>Thread</span>
                                <select
                                    value={thread}
                                    onChange={(e) => setThread(e.target.value as 'G 1/2' | 'G 3/4')}
                                    className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    <option value="G 1/2">G 1/2</option>
                                    <option value="G 3/4">G 3/4</option>
                                </select>
                            </label>

                            <label className="block space-y-1 text-xs font-semibold text-gray-700">
                                <span>Material</span>
                                <select
                                    value={material}
                                    onChange={(e) => setMaterial(e.target.value as 'Brass' | 'Steel')}
                                    className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    <option value="Brass">Brass</option>
                                    <option value="Steel">Steel</option>
                                </select>
                            </label>

                            <label className="block space-y-1 text-xs font-semibold text-gray-700">
                                <span>Application</span>
                                <select
                                    value={application}
                                    onChange={(e) => setApplication(e.target.value as 'Cooling water' | 'Hydraulics')}
                                    className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    <option value="Cooling water">Cooling water</option>
                                    <option value="Hydraulics">Hydraulics</option>
                                </select>
                            </label>

                            <label className="block space-y-1 text-xs font-semibold text-gray-700">
                                <span>Quote quantity</span>
                                <input
                                    type="number"
                                    min={1}
                                    max={1000000}
                                    step={1}
                                    value={qtyInput}
                                    aria-invalid={!qtyValid}
                                    onChange={(e) => setQtyInput(e.target.value)}
                                    className={`w-full rounded-xl border px-3 py-2 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                        qtyValid ? 'border-gray-300 bg-white' : 'border-rose-400 bg-rose-50'
                                    }`}
                                />
                            </label>
                        </div>

                        <details className="rounded-xl border border-gray-200 bg-[#FAFCFB] p-3 text-xs text-gray-700">
                            <summary className="font-semibold text-[#2D6A4F] cursor-pointer">
                                View sample catalogue
                            </summary>
                            <div className="mt-2 space-y-1">
                                {CATALOGUE_PARTS.map((p) => (
                                    <div key={p[0]}>{p.join(' · ')}</div>
                                ))}
                            </div>
                        </details>

                        <p className="text-xs text-gray-500">
                            Fictional specifications. Verify the drawing with your supplier before ordering.
                        </p>
                    </div>

                    <aside className="md:col-span-5 rounded-2xl bg-[#103F35] text-white p-5 space-y-2.5 min-w-0 shadow-sm flex flex-col justify-between">
                        <output aria-live="polite" className="block space-y-2">
                            <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-200/90">
                                Catalogue match
                            </div>
                            {!qtyValid ? (
                                <>
                                    <strong className="block font-serif text-xl sm:text-2xl text-amber-200">
                                        Check input
                                    </strong>
                                    <p className="text-xs sm:text-sm text-emerald-50/90">
                                        Fill all fields within their limits. Use whole quantities.
                                    </p>
                                </>
                            ) : !matchedPart ? (
                                <>
                                    <strong className="block font-serif text-xl sm:text-2xl text-amber-200">
                                        No exact match
                                    </strong>
                                    <p className="text-xs sm:text-sm text-emerald-50/90">
                                        No part in this sample matches all three specifications. Check the catalogue before requesting a quote.
                                    </p>
                                </>
                            ) : (
                                <>
                                    <strong className="block font-serif text-2xl sm:text-3xl text-[#D8FD87]">
                                        {matchedPart[0]}
                                    </strong>
                                    <p className="text-xs sm:text-sm text-emerald-50/95">
                                        {thread} · {material} · {application}
                                        <br />
                                        Quantity requested: {parsedQty}
                                    </p>
                                    <details className="pt-1 text-xs text-emerald-100">
                                        <summary className="cursor-pointer font-semibold underline underline-offset-4">
                                            View sample drawing
                                        </summary>
                                        <div className="mt-2 rounded-xl bg-white/5 p-3">
                                            <svg
                                                viewBox="0 0 250 88"
                                                aria-label="Illustrative fitting, not to scale"
                                                role="img"
                                                className="w-full max-w-[230px]"
                                            >
                                                <g stroke="#c7fb76" fill="none" strokeWidth="2">
                                                    <path d="M25 32H86V16H154V32H220V64H154V79H86V64H25Z M86 32V65M154 32V65 M25 41H220M25 55H220" />
                                                    <path d="M38 32v9m9-9v9m9-9v9m9-9v9m9-9v9" />
                                                </g>
                                                <text x="165" y="24" fill="white" fontSize="12">
                                                    {thread}
                                                </text>
                                            </svg>
                                            <div className="text-[11px] text-emerald-200/80">Not to scale</div>
                                        </div>
                                    </details>
                                </>
                            )}
                        </output>
                    </aside>
                </div>
            </div>

            {/* Part 2: HF-10 Discontinued Product Example (after HF-12 result, before single CTA) */}
            <div
                id="svc02-discontinued-part"
                className="rounded-2xl border border-[#C8E6DA] bg-white p-5 sm:p-6 space-y-4"
            >
                <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1.5 max-w-3xl">
                        <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                            Faridabad · Illustrative example
                        </span>
                        <h4 className="font-serif text-lg sm:text-xl font-bold text-[#2D6A4F]">
                            What if a buyer searches for a discontinued part number?
                        </h4>
                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                            A Faridabad buyer needs a fitting marked HF-10. Keep the old code visible and mark it as discontinued. Link to a replacement only when the manufacturer confirms it. Otherwise, ask for the drawing and intended use so the supplier can check compatibility before quoting.
                        </p>
                        <p className="text-xs sm:text-sm font-medium text-gray-700">
                            Choose a sample catalogue record to see what the buyer should see next.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={resetDiscontinued}
                        className="px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                    >
                        Reset example
                    </button>
                </div>

                <label className="block space-y-1 text-xs font-semibold text-gray-700 max-w-md">
                    <span>Sample record</span>
                    <select
                        value={discontinuedIdx}
                        onChange={(e) => setDiscontinuedIdx(Number(e.target.value))}
                        className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                    >
                        <option value={0}>HF-10 · No confirmed replacement</option>
                        <option value={1}>HF-10 · Manufacturer confirms HF-10R</option>
                        <option value={2}>HF-99 · Code not found</option>
                    </select>
                </label>

                <div
                    aria-live="polite"
                    className="rounded-2xl bg-[#103F35] text-white p-5 space-y-1.5 shadow-sm"
                >
                    <strong className="block font-serif text-lg sm:text-xl text-[#D8FD87]">
                        {discTitle}
                    </strong>
                    <p className="text-xs sm:text-sm text-emerald-50/90 leading-relaxed">
                        {discDetail}
                    </p>
                </div>

                {discontinuedIdx === 1 && (
                    <details className="rounded-xl border border-[#C8E6DA] bg-[#F4FAF7] p-4 text-xs sm:text-sm text-gray-700">
                        <summary className="font-semibold text-[#2D6A4F] cursor-pointer">
                            HF-10R · View sample replacement record
                        </summary>
                        <p className="mt-2 text-gray-700 leading-relaxed">
                            Fictional manufacturer bulletin MB-04 lists HF-10R for HF-10. Confirm the drawing and application with the supplier before ordering.
                        </p>
                    </details>
                )}

                <p className="text-xs text-gray-500">
                    All part numbers and records are fictional. HF-12 is a separate example.
                </p>

                <div>
                    <Link
                        to="/contact?service=ai-visibility"
                        state={{
                            smartEnquiryService: 'ai-visibility',
                            smartEnquiryPrompt: 'Review a product family page for industrial catalogue and discontinued part SEO',
                        }}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                    >
                        Review a product family page <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                </div>
            </div>
        </div>
    );
}

const CARTON_CONDITIONS = [
    {
        label: 'Crease only',
        markPath: 'M95 58L119 73L144 79',
        markFill: 'none',
        expected: 'Not damaged',
        decisionText: 'Not damaged. Only a crease is visible.',
    },
    {
        label: 'Visible tear',
        markPath: 'M95 51L127 62L114 66L150 85L112 77L119 68L95 62Z',
        markFill: '#432c1c',
        expected: 'Damaged',
        decisionText: 'Damaged. A tear is visible.',
    },
    {
        label: 'Obstructed view',
        markPath: 'M82 42H200V97H82Z',
        markFill: '#577065',
        expected: '',
        decisionText: 'Hold for another view. No final label.',
    },
] as const;

/** SVC-04 (31 Dec ZIP) — Image Annotation Quality Review */
export function ImageAnnotationQualityDemo() {
    const [conditionIdx, setConditionIdx] = useState(0);
    const [reviewerA, setReviewerA] = useState<'Damaged' | 'Not damaged'>('Damaged');
    const [reviewerB, setReviewerB] = useState<'Not damaged' | 'Damaged'>('Not damaged');

    const cond = CARTON_CONDITIONS[conditionIdx];
    const agree = reviewerA === reviewerB;
    const prefix = agree ? 'Reviewers agree. ' : 'Reviewers disagree. ';
    const resultText =
        conditionIdx === 2
            ? `${prefix}${cond.decisionText}`
            : `${prefix}${agree && reviewerA !== cond.expected ? 'Escalate the rule conflict. ' : ''}Sample decision: ${cond.decisionText}`;

    const handleReset = () => {
        setConditionIdx(0);
        setReviewerA('Damaged');
        setReviewerB('Not damaged');
    };

    return (
        <div
            id="svc04-image-annotation-review"
            className="pt-5 border-t border-gray-200 space-y-4"
        >
            <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="space-y-1.5 max-w-3xl">
                    <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                        Illustrative example · Sample rule, not a measured accuracy rate
                    </span>
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#2D6A4F]">
                        What happens when two image labels disagree?
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        Before the first batch, agree on what qualifies for each label. Here, a carton counts as damaged only when a tear is visible. A crease alone does not qualify.
                    </p>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        When reviewers disagree, keep both labels and record the final decision with the rule that resolved it. If the image is unclear, flag it for another review.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={handleReset}
                    className="min-h-[44px] px-3.5 py-2 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                >
                    Reset
                </button>
            </div>

            <div className="rounded-2xl border border-[#C8E6DA] bg-white p-4 sm:p-5 space-y-4">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                    <div className="lg:col-span-5 space-y-2 min-w-0">
                        <div className="font-serif text-base font-bold text-gray-900">
                            Review a sample image
                        </div>
                        <svg
                            viewBox="0 0 320 106"
                            role="img"
                            aria-label={`Carton illustration: ${cond.label}`}
                            className="w-full rounded-xl border border-gray-200 block"
                        >
                            <rect width="320" height="106" fill="#d5e4da" />
                            <rect x="94" y="15" width="132" height="78" rx="4" fill="#c69664" stroke="#633d20" />
                            <path d="M94 34H226M160 15V34" stroke="#704428" />
                            <rect x="149" y="15" width="22" height="37" fill="#efd09d" />
                            <path
                                d={cond.markPath}
                                stroke="#895832"
                                strokeWidth="2"
                                fill={cond.markFill}
                            />
                        </svg>
                    </div>

                    <div className="lg:col-span-7 space-y-3 min-w-0">
                        <label className="block space-y-1 text-xs font-semibold text-gray-700">
                            <span>Image condition</span>
                            <select
                                value={conditionIdx}
                                onChange={(e) => setConditionIdx(Number(e.target.value))}
                                className="w-full min-h-[44px] rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                            >
                                {CARTON_CONDITIONS.map((item, idx) => (
                                    <option key={item.label} value={idx}>
                                        {item.label}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <label className="block space-y-1 text-xs font-semibold text-gray-700">
                                <span>Reviewer A</span>
                                <select
                                    value={reviewerA}
                                    onChange={(e) => setReviewerA(e.target.value as 'Damaged' | 'Not damaged')}
                                    className="w-full min-h-[44px] rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    <option value="Damaged">Damaged</option>
                                    <option value="Not damaged">Not damaged</option>
                                </select>
                            </label>

                            <label className="block space-y-1 text-xs font-semibold text-gray-700">
                                <span>Reviewer B</span>
                                <select
                                    value={reviewerB}
                                    onChange={(e) => setReviewerB(e.target.value as 'Not damaged' | 'Damaged')}
                                    className="w-full min-h-[44px] rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    <option value="Not damaged">Not damaged</option>
                                    <option value="Damaged">Damaged</option>
                                </select>
                            </label>
                        </div>

                        <output
                            aria-live="polite"
                            className="block rounded-xl bg-[#103F35] text-white p-4 text-xs sm:text-sm font-semibold leading-relaxed"
                        >
                            {resultText}
                        </output>
                    </div>
                </div>
            </div>
        </div>
    );
}

const PILOT_ACCESS_DECISIONS = [
    'CRM · Enquiry type and region. ',
    'ERP · Invoice reference and total. ',
    'Helpdesk · Topic and urgency. ',
] as const;

/** SVC-05 (31 Dec ZIP) — AI Pilot Access Assessment */
export function PilotAccessAssessmentDemo() {
    const [decisionIdx, setDecisionIdx] = useState(0);
    const [dataSourceIdx, setDataSourceIdx] = useState(0);
    const [approvalIdx, setApprovalIdx] = useState(0);

    const outcomeText =
        PILOT_ACCESS_DECISIONS[decisionIdx] +
        (dataSourceIdx === 0
            ? 'Dry run only. No business data required.'
            : approvalIdx === 0
                ? 'Hold. Request written scope from the system owner.'
                : `${dataSourceIdx === 1 ? 'Check redaction and deletion date.' : 'Verify read-only permissions and logging.'} Confirm retention before testing.`);

    const handleReset = () => {
        setDecisionIdx(0);
        setDataSourceIdx(0);
        setApprovalIdx(0);
    };

    return (
        <div
            id="svc05-pilot-access"
            className="rounded-3xl border border-[#C8E6DA] bg-white p-5 sm:p-7 shadow-xs space-y-5 min-w-0"
        >
            <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="space-y-1.5 max-w-2xl">
                    <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                        Illustrative example · This brief grants no access
                    </span>
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#2D6A4F]">
                        What access does your AI pilot actually need?
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        Start with one decision the pilot should help someone make. Identify the system that holds the data, the smallest useful sample and the person who can approve access.
                    </p>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        Use fictional records for a dry run. Before introducing business data, confirm the permitted fields, retention period and owner in writing.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={handleReset}
                    className="min-h-[44px] px-3.5 py-2 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                >
                    Reset
                </button>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-[#F4FAF7]/65 p-4 sm:p-5 space-y-3.5">
                <div className="font-serif text-base font-bold text-gray-900">
                    Build a pilot access brief
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <label className="block space-y-1 text-xs font-semibold text-gray-700">
                        <span>Decision</span>
                        <select
                            value={decisionIdx}
                            onChange={(e) => setDecisionIdx(Number(e.target.value))}
                            className="w-full min-h-[44px] rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                        >
                            <option value={0}>Route a sales enquiry</option>
                            <option value={1}>Check an invoice</option>
                            <option value={2}>Prioritise a ticket</option>
                        </select>
                    </label>

                    <label className="block space-y-1 text-xs font-semibold text-gray-700">
                        <span>Data source</span>
                        <select
                            value={dataSourceIdx}
                            onChange={(e) => setDataSourceIdx(Number(e.target.value))}
                            className="w-full min-h-[44px] rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                        >
                            <option value={0}>Fictional records</option>
                            <option value={1}>Redacted export</option>
                            <option value={2}>Read-only connection</option>
                        </select>
                    </label>

                    <label className="block space-y-1 text-xs font-semibold text-gray-700">
                        <span>Owner approval</span>
                        <select
                            value={approvalIdx}
                            onChange={(e) => setApprovalIdx(Number(e.target.value))}
                            className="w-full min-h-[44px] rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                        >
                            <option value={0}>Pending</option>
                            <option value={1}>Documented for this scope</option>
                        </select>
                    </label>
                </div>

                <output
                    aria-live="polite"
                    className="block rounded-xl bg-[#103F35] text-white p-4 text-xs sm:text-sm font-semibold leading-relaxed"
                >
                    {outcomeText}
                </output>
            </div>

            <div>
                <Link
                    to="/contact?service=ai-consulting"
                    state={{
                        smartEnquiryService: 'ai-consulting',
                        smartEnquiryPrompt: 'What access does an AI pilot actually need?',
                        originPage: '/solutions/ai-consulting',
                        originButton: 'Plan my AI pilot',
                    }}
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#2D6A4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                >
                    Plan my AI pilot <ArrowRight className="w-3.5 h-3.5" />
                </Link>
            </div>
        </div>
    );
}

const CHAT_CRM_NOTES = [
    'Keep answers in the chat. ',
    'Check consent and duplicate email handling. ',
    'Verify the record ID and permitted status values. ',
] as const;

const CHAT_HANDOVER_NOTES = [
    'Route to the support queue on request.',
    'Send exceptions to sales without quoting.',
    'Pass the unresolved question to support.',
] as const;

/** SVC-06 (31 Dec ZIP) — Chatbot Integration Checklist */
export function ChatbotIntegrationChecklistDemo() {
    const [channelIdx, setChannelIdx] = useState(0);
    const [crmIdx, setCrmIdx] = useState(0);
    const [handoverIdx, setHandoverIdx] = useState(0);

    const checklistResult =
        (channelIdx === 1
            ? 'Verify messaging consent and channel access. '
            : 'Test the website widget on mobile. ') +
        CHAT_CRM_NOTES[crmIdx] +
        CHAT_HANDOVER_NOTES[handoverIdx];

    const handleReset = () => {
        setChannelIdx(0);
        setCrmIdx(0);
        setHandoverIdx(0);
    };

    return (
        <div
            id="svc06-chatbot-checklist"
            className="rounded-3xl border border-[#C8E6DA] bg-white p-6 sm:p-8 shadow-xs space-y-5 text-left"
        >
            <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="space-y-2 max-w-3xl">
                    <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                        Illustrative example · No messages, CRM writes or delivery promises
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2D6A4F]">
                        What determines a chatbot integration timeline?
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        Pick the first channel, the CRM fields the bot may update and the point where a person takes over. A website FAQ and a WhatsApp enquiry that updates an existing customer record need different checks.
                    </p>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        Use the checklist below to scope a delivery estimate with your team.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={handleReset}
                    className="min-h-[44px] px-3.5 py-2 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                >
                    Reset
                </button>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-[#F4FAF7]/65 p-4 sm:p-5 space-y-4">
                <div className="font-serif text-base font-bold text-gray-900">
                    Prepare a handover checklist
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                    <label className="block space-y-1 text-xs font-semibold text-gray-700">
                        <span>First channel</span>
                        <select
                            value={channelIdx}
                            onChange={(e) => setChannelIdx(Number(e.target.value))}
                            className="w-full min-h-[44px] rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                        >
                            <option value={0}>Website</option>
                            <option value={1}>WhatsApp</option>
                        </select>
                    </label>

                    <label className="block space-y-1 text-xs font-semibold text-gray-700">
                        <span>CRM action</span>
                        <select
                            value={crmIdx}
                            onChange={(e) => setCrmIdx(Number(e.target.value))}
                            className="w-full min-h-[44px] rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                        >
                            <option value={0}>No CRM update</option>
                            <option value={1}>Create lead with name and email</option>
                            <option value={2}>Update an existing lead status</option>
                        </select>
                    </label>

                    <label className="block space-y-1 text-xs font-semibold text-gray-700">
                        <span>Human handover</span>
                        <select
                            value={handoverIdx}
                            onChange={(e) => setHandoverIdx(Number(e.target.value))}
                            className="w-full min-h-[44px] rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                        >
                            <option value={0}>Customer requests a person</option>
                            <option value={1}>Pricing exception</option>
                            <option value={2}>Unknown answer</option>
                        </select>
                    </label>
                </div>

                <output
                    aria-live="polite"
                    className="block rounded-xl bg-[#103F35] text-white p-4 text-xs sm:text-sm font-semibold leading-relaxed"
                >
                    {checklistResult}
                </output>
            </div>
        </div>
    );
}
