import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import { Expand, RotateCcw, X } from 'lucide-react';
import { scrollToFragment } from '../../utils/scrollToFragment';

export interface WorkSampleChoice {
    id: string;
    label: string;
    text: string;
    isCorrect: boolean;
    feedback: string;
}

export interface WorkSampleItem {
    id: string;
    title: string;
    category: string;
    promptTitle: string;
    promptRule: string;
    choices: WorkSampleChoice[];
    explanation: string;
    imageBase: string;
    imageAlt: string;
    showPythonBoundaries?: boolean;
}

interface WorkSampleLabProps {
    heading: string;
    intro: string;
    samples: WorkSampleItem[];
}

export default function WorkSampleLab({ heading, intro, samples }: WorkSampleLabProps) {
    const { hash } = useLocation();
    const [activeSampleId, setActiveSampleId] = useState<string>(samples[0]?.id ?? '');
    const [selectedChoices, setSelectedChoices] = useState<Record<string, string>>({});
    const [revealedSamples, setRevealedSamples] = useState<Record<string, boolean>>({});
    const [pythonRowsInput, setPythonRowsInput] = useState<string>('5000');
    const [lightboxSample, setLightboxSample] = useState<WorkSampleItem | null>(null);
    const [zoomFull, setZoomFull] = useState(false);
    const closeBtnRef = useRef<HTMLButtonElement>(null);
    const openerBtnRef = useRef<HTMLButtonElement | null>(null);
    const wasLightboxOpenRef = useRef(false);

    // Sync active sample with URL hash (#sample-1 .. #sample-6) without exposing answers
    useEffect(() => {
        const currentHash = (hash || window.location.hash).replace(/^#/, '');
        if (!currentHash) return;
        const match = samples.find((s) => s.id === currentHash);
        if (!match) return;
        const timerId = window.setTimeout(() => {
            setActiveSampleId(match.id);
            scrollToFragment(match.id);
        }, 60);
        return () => window.clearTimeout(timerId);
    }, [hash, samples]);

    useEffect(() => {
        if (lightboxSample) {
            wasLightboxOpenRef.current = true;
            const prevOverflow = document.body.style.overflow;
            document.body.style.overflow = 'hidden';
            closeBtnRef.current?.focus();
            const onKeyDown = (e: KeyboardEvent) => {
                if (e.key === 'Escape') {
                    setLightboxSample(null);
                }
            };
            window.addEventListener('keydown', onKeyDown);
            return () => {
                document.body.style.overflow = prevOverflow;
                window.removeEventListener('keydown', onKeyDown);
            };
        }
        if (wasLightboxOpenRef.current) {
            wasLightboxOpenRef.current = false;
            const opener = openerBtnRef.current;
            window.requestAnimationFrame(() => opener?.focus());
        }
        return undefined;
    }, [lightboxSample]);

    const handleSelectSample = (id: string) => {
        setActiveSampleId(id);
    };

    const handleChooseOption = (sampleId: string, choiceId: string) => {
        setActiveSampleId(sampleId);
        setSelectedChoices((prev) => ({ ...prev, [sampleId]: choiceId }));
        setRevealedSamples((prev) => ({ ...prev, [sampleId]: true }));
    };

    const handleResetSample = (sampleId: string) => {
        setSelectedChoices((prev) => {
            const next = { ...prev };
            delete next[sampleId];
            return next;
        });
        setRevealedSamples((prev) => ({ ...prev, [sampleId]: false }));
        if (sampleId === 'sample-3') {
            setPythonRowsInput('5000');
        }
    };

    const parsedRows = Number(pythonRowsInput);
    const validRows = Number.isInteger(parsedRows) && parsedRows > 0 && parsedRows <= 10000000;
    const originalFiles = validRows ? Math.floor(parsedRows / 5000) + 1 : null;
    const correctedFiles = validRows ? Math.floor((parsedRows + 4999) / 5000) : null;

    return (
        <div className="space-y-8">
            <div className="text-center max-w-3xl mx-auto space-y-3">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                    Synthetic example — blind review before worked answer
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-[#2D6A4F] font-bold">
                    {heading}
                </h2>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{intro}</p>
            </div>

            {/* Answer-free Sample Selector Tiles */}
            <div className="flex flex-wrap justify-center gap-2.5" role="navigation" aria-label="Sample scenarios">
                {samples.map((sample) => {
                    const isActive = activeSampleId === sample.id;
                    return (
                        <a
                            key={sample.id}
                            href={`#${sample.id}`}
                            onClick={() => handleSelectSample(sample.id)}
                            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                isActive
                                    ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                    : 'bg-white text-gray-700 border-gray-200 hover:border-[#2D6A4F]/50'
                            }`}
                        >
                            #{sample.id} — {sample.title}
                        </a>
                    );
                })}
            </div>

            {/* Interactive Sample Cards */}
            <div className="space-y-6">
                {samples.map((sample) => {
                    const selectedId = selectedChoices[sample.id];
                    const selectedChoice = sample.choices.find((c) => c.id === selectedId);
                    const isRevealed = Boolean(revealedSamples[sample.id]);
                    const isHighlighted = activeSampleId === sample.id;

                    return (
                        <article
                            key={sample.id}
                            id={sample.id}
                            tabIndex={-1}
                            className={`scroll-mt-24 rounded-3xl border bg-white p-6 sm:p-8 shadow-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                isHighlighted ? 'border-[#2D6A4F]/40' : 'border-gray-200'
                            }`}
                        >
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                                <span className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F]">
                                    #{sample.id} · {sample.category}
                                </span>
                                <span className="px-2.5 py-1 rounded-md bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                                    Synthetic example
                                </span>
                            </div>

                            <h3 className="font-serif text-xl sm:text-2xl font-bold text-gray-900 mb-3">
                                {sample.title}
                            </h3>

                            <div className="rounded-2xl bg-[#0b3040] text-white p-4 sm:p-5 mb-5 space-y-1.5">
                                <div className="text-xs font-semibold uppercase tracking-wider text-[#96f2d7]">
                                    {sample.promptTitle}
                                </div>
                                <p className="text-sm sm:text-base leading-relaxed">{sample.promptRule}</p>
                            </div>

                            {/* Python boundary test input for #sample-3 */}
                            {sample.showPythonBoundaries && (
                                <div className="rounded-2xl border border-gray-200 bg-[#FAFCFB] p-4 sm:p-5 mb-5 space-y-4">
                                    <div className="flex flex-wrap items-end justify-between gap-4">
                                        <div>
                                            <label
                                                htmlFor="python-boundary-rows"
                                                className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5"
                                            >
                                                Test data rows (5,000 rows max per file)
                                            </label>
                                            <input
                                                id="python-boundary-rows"
                                                type="number"
                                                min={1}
                                                max={10000000}
                                                step={1}
                                                value={pythonRowsInput}
                                                onChange={(e) => setPythonRowsInput(e.target.value)}
                                                className="w-44 rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-sm font-semibold text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                            />
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {['4999', '5000', '5001'].map((preset) => (
                                                <button
                                                    key={preset}
                                                    type="button"
                                                    onClick={() => setPythonRowsInput(preset)}
                                                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                                                        pythonRowsInput === preset
                                                            ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                            : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                                                    }`}
                                                >
                                                    {Number(preset).toLocaleString('en-IN')} rows
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div
                                        aria-live="polite"
                                        className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm"
                                    >
                                        <div className="rounded-xl border border-gray-200 bg-white p-3.5">
                                            <div className="text-xs font-bold uppercase text-gray-500 mb-1">
                                                Original: <code className="text-gray-900">n // 5000 + 1</code>
                                            </div>
                                            <div className="text-lg font-bold text-gray-900">
                                                {validRows ? `${originalFiles} file${originalFiles === 1 ? '' : 's'}` : 'Enter a positive whole number'}
                                            </div>
                                        </div>
                                        <div className="rounded-xl border border-[#2D6A4F]/30 bg-[#F4FAF7] p-3.5">
                                            <div className="text-xs font-bold uppercase text-[#2D6A4F] mb-1">
                                                Corrected: <code className="text-gray-900">(n + 4999) // 5000</code>
                                            </div>
                                            <div className="text-lg font-bold text-[#2D6A4F]">
                                                {validRows ? `${correctedFiles} file${correctedFiles === 1 ? '' : 's'}` : 'Enter a positive whole number'}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Answer-free Choice Controls */}
                            <div className="space-y-2.5 mb-5" role="group" aria-label={`Choices for ${sample.title}`}>
                                <div className="text-xs font-bold uppercase tracking-wider text-gray-500">
                                    Select a response to review
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {sample.choices.map((choice) => {
                                        const isChosen = selectedId === choice.id;
                                        return (
                                            <button
                                                key={choice.id}
                                                type="button"
                                                aria-pressed={isChosen}
                                                onClick={() => handleChooseOption(sample.id, choice.id)}
                                                className={`text-left rounded-2xl border p-4 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] ${
                                                    isChosen
                                                        ? 'border-[#2D6A4F] bg-[#F4FAF7] shadow-xs'
                                                        : 'border-gray-200 bg-[#FAFCFB] hover:border-[#2D6A4F]/50'
                                                }`}
                                            >
                                                <div className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F] mb-1">
                                                    {choice.label}
                                                </div>
                                                <p className="text-sm text-gray-800 leading-relaxed">{choice.text}</p>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <button
                                    type="button"
                                    onClick={() => handleResetSample(sample.id)}
                                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                    Reset
                                </button>
                                {!isRevealed && (
                                    <span className="text-xs text-gray-500">
                                        Choose an option above to inspect the worked example.
                                    </span>
                                )}
                            </div>

                            {/* Expanded Worked Example (hidden until interaction) */}
                            {isRevealed && (
                                <div
                                    aria-live="polite"
                                    className="mt-6 pt-6 border-t border-gray-200 space-y-5"
                                >
                                    {selectedChoice && (
                                        <div
                                            className={`rounded-xl border p-4 text-sm ${
                                                selectedChoice.isCorrect
                                                    ? 'border-[#2D6A4F]/30 bg-[#F4FAF7] text-[#1B4332]'
                                                    : 'border-amber-300 bg-amber-50 text-amber-950'
                                            }`}
                                        >
                                            <strong className="block mb-1">
                                                {selectedChoice.isCorrect ? 'Preferred review finding' : 'Needs correction'} ({selectedChoice.label}):
                                            </strong>
                                            {selectedChoice.feedback}
                                        </div>
                                    )}

                                    <div className="space-y-2">
                                        <div className="text-xs font-bold uppercase tracking-wider text-gray-500">
                                            Worked example explanation
                                        </div>
                                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed select-text">
                                            {sample.explanation}
                                        </p>
                                    </div>

                                    <figure className="space-y-3">
                                        <img
                                            src={`/${sample.imageBase}-500.png`}
                                            srcSet={`/${sample.imageBase}-500.png 500w, /${sample.imageBase}-1500.png 1500w`}
                                            sizes="(max-width: 640px) 100vw, 500px"
                                            width={500}
                                            height={350}
                                            loading="lazy"
                                            alt={sample.imageAlt}
                                            className="w-full max-w-[500px] h-auto rounded-2xl border border-gray-200 bg-white object-contain"
                                        />
                                        <figcaption className="text-xs text-gray-500 select-text">
                                            {sample.imageAlt}
                                        </figcaption>
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                openerBtnRef.current = e.currentTarget;
                                                setZoomFull(false);
                                                setLightboxSample(sample);
                                            }}
                                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#2D6A4F]/30 bg-[#F4FAF7] text-xs font-semibold text-[#2D6A4F] hover:bg-[#E8F5EE] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                        >
                                            <Expand className="w-3.5 h-3.5" />
                                            View full-size image
                                        </button>
                                    </figure>
                                </div>
                            )}
                        </article>
                    );
                })}
            </div>

            {/* Full-size keyboard-accessible image viewer */}
            {lightboxSample && typeof document !== 'undefined' && createPortal(
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={`${lightboxSample.title} full-size graphic`}
                    className="fixed inset-0 z-[9999] bg-black/75 p-3 sm:p-4 flex items-center justify-center"
                    onClick={() => setLightboxSample(null)}
                >
                    <div
                        className="relative max-w-4xl w-full max-h-[92vh] overflow-auto bg-white rounded-2xl p-4 sm:p-6 space-y-3"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-bold uppercase tracking-wider text-amber-900 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded">
                                Synthetic example
                            </span>
                            <div className="flex flex-wrap items-center gap-2">
                                <button
                                    type="button"
                                    aria-pressed={zoomFull}
                                    onClick={() => setZoomFull((z) => !z)}
                                    className="px-3 py-1.5 rounded-lg border border-gray-300 bg-[#FAFCFB] text-xs font-semibold text-[#2D6A4F] hover:bg-[#E8F5EE] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    {zoomFull ? 'Fit to screen' : 'Zoom 100%'}
                                </button>
                                <button
                                    ref={closeBtnRef}
                                    type="button"
                                    onClick={() => setLightboxSample(null)}
                                    aria-label="Close full-size image"
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-300 text-xs font-semibold text-gray-800 hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    <X className="w-4 h-4" />
                                    Close
                                </button>
                            </div>
                        </div>
                        <div className="rounded-xl border border-gray-200 overflow-auto touch-pinch-zoom">
                            <img
                                src={`/${lightboxSample.imageBase}-1500.png`}
                                alt={lightboxSample.imageAlt}
                                className={
                                    zoomFull
                                        ? 'w-[960px] sm:w-[1400px] max-w-none h-auto block'
                                        : 'w-full h-auto max-h-[75vh] object-contain block'
                                }
                            />
                        </div>
                        <p className="text-xs sm:text-sm text-gray-600">{lightboxSample.imageAlt}</p>
                    </div>
                </div>,
                document.body
            )}
        </div>
    );
}
