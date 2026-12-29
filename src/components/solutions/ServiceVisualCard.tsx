import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Maximize2, X } from 'lucide-react';

export interface ServiceVisualCardProps {
    src: string;
    alt: string;
    caption: string;
    exampleText: string;
    badgeLabel?: string;
}

/**
 * Responsive illustrative diagram block with accessible full-size view
 * and expanded-by-default mobile-readable example explanation (WEB-06).
 */
export default function ServiceVisualCard({
    src,
    alt,
    caption,
    exampleText,
    badgeLabel = 'Illustrative example · Sample data',
}: ServiceVisualCardProps) {
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [zoomFull, setZoomFull] = useState(false);
    const triggerBtnRef = useRef<HTMLButtonElement | null>(null);
    const closeBtnRef = useRef<HTMLButtonElement>(null);
    const wasOpenRef = useRef(false);
    const headingId = useId();

    const openLightboxFrom = (btn: HTMLButtonElement) => {
        triggerBtnRef.current = btn;
        setZoomFull(false);
        setLightboxOpen(true);
    };

    useEffect(() => {
        if (lightboxOpen) {
            wasOpenRef.current = true;
            const prevOverflow = document.body.style.overflow;
            document.body.style.overflow = 'hidden';
            closeBtnRef.current?.focus();
            const handleKeyDown = (e: KeyboardEvent) => {
                if (e.key === 'Escape') {
                    setLightboxOpen(false);
                }
            };
            window.addEventListener('keydown', handleKeyDown);
            return () => {
                document.body.style.overflow = prevOverflow;
                window.removeEventListener('keydown', handleKeyDown);
            };
        }
        if (wasOpenRef.current) {
            wasOpenRef.current = false;
            const target = triggerBtnRef.current;
            window.requestAnimationFrame(() => target?.focus());
        }
        return undefined;
    }, [lightboxOpen]);

    return (
        <div className="rounded-2xl border border-[#C8E6DA] bg-[#F4FAF7]/65 p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                    {badgeLabel}
                </span>
            </div>

            <figure className="space-y-2.5">
                <button
                    type="button"
                    onClick={(e) => openLightboxFrom(e.currentTarget)}
                    aria-label={`Open full-size image: ${alt}`}
                    className="group relative block w-full overflow-hidden rounded-xl border border-gray-200 bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] focus-visible:ring-offset-2 cursor-zoom-in"
                >
                    <img
                        src={src}
                        alt={alt}
                        loading="lazy"
                        className="w-full h-auto object-contain block"
                    />
                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-lg bg-[#103F35]/90 px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm opacity-90 group-hover:opacity-100">
                        <Maximize2 className="w-3 h-3" />
                        Full size
                    </span>
                </button>

                <figcaption className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-gray-700 font-medium">
                    <span>{caption}</span>
                    <button
                        type="button"
                        onClick={(e) => openLightboxFrom(e.currentTarget)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2D6A4F] underline underline-offset-4 hover:text-[#1B4332] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] rounded"
                    >
                        <Maximize2 className="w-3.5 h-3.5" />
                        View full-size image
                    </button>
                </figcaption>
            </figure>

            <details open className="rounded-xl border border-gray-200 bg-white p-3.5 sm:p-4">
                <summary className="cursor-pointer text-sm font-bold text-[#1B4332] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] rounded">
                    Read the example
                </summary>
                <p className="mt-2 text-[16px] leading-[1.5] text-gray-800 select-text">
                    {exampleText}
                </p>
            </details>

            {lightboxOpen && typeof document !== 'undefined' && createPortal(
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby={headingId}
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 p-3 sm:p-6"
                    onClick={(e) => {
                        if (e.target === e.currentTarget) setLightboxOpen(false);
                    }}
                >
                    <div className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto overflow-x-hidden rounded-2xl bg-white p-4 sm:p-6 shadow-2xl space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                            <div id={headingId} className="min-w-0 flex-1 text-sm sm:text-base font-bold text-[#1B4332] break-words">
                                {caption}
                            </div>
                            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto sm:shrink-0">
                                <button
                                    type="button"
                                    aria-pressed={zoomFull}
                                    onClick={() => setZoomFull((z) => !z)}
                                    className="px-3 py-1.5 rounded-lg border border-gray-300 bg-[#FAFCFB] text-xs font-semibold text-[#2D6A4F] hover:bg-[#E8F5EE] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    {zoomFull ? 'Fit to screen' : 'Zoom 100%'}
                                </button>
                                <a
                                    href={src}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-3 py-1.5 rounded-lg border border-gray-300 bg-[#FAFCFB] text-xs font-semibold text-[#2D6A4F] hover:bg-[#E8F5EE] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    Open raw PNG ↗
                                </a>
                                <button
                                    ref={closeBtnRef}
                                    type="button"
                                    onClick={() => setLightboxOpen(false)}
                                    aria-label="Close full-size image view"
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#2D6A4F] text-white text-xs font-semibold hover:bg-[#1B4332] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                                >
                                    <X className="w-4 h-4" />
                                    Close
                                </button>
                            </div>
                        </div>
                        <div className="rounded-xl border border-gray-200 bg-[#FAFCFB] p-2 overflow-auto touch-pinch-zoom">
                            <img
                                src={src}
                                alt={alt}
                                className={
                                    zoomFull
                                        ? 'w-[960px] sm:w-[1400px] max-w-none h-auto block'
                                        : 'w-auto max-w-full max-h-[72vh] object-contain mx-auto block'
                                }
                            />
                        </div>
                    </div>
                </div>,
                document.body
            )}
        </div>
    );
}
