import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, X } from 'lucide-react';
import {
    applyConsentChoice,
    getStoredConsent,
    OPEN_CONSENT_EVENT,
    type ConsentChoice,
    type ConsentState,
} from '../../utils/consent';

/**
 * Minimal Frostrek-themed Cookie & Analytics Consent Banner (GA4-04).
 * Anchored bottom-left on desktop and safely cleared from the bottom-right Frosty chat button on mobile.
 */
export default function ConsentBanner() {
    const [storedState, setStoredState] = useState<ConsentState>('granted');
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const current = getStoredConsent();
        setStoredState(current);
        if (current === 'unset') {
            setIsOpen(true);
        }

        const handleOpen = () => {
            setStoredState(getStoredConsent());
            setIsOpen(true);
        };

        window.addEventListener(OPEN_CONSENT_EVENT, handleOpen);
        return () => window.removeEventListener(OPEN_CONSENT_EVENT, handleOpen);
    }, []);

    if (!isOpen) return null;

    const handleChoice = (choice: ConsentChoice) => {
        applyConsentChoice(choice);
        setStoredState(choice);
        setIsOpen(false);
    };

    return (
        <aside
            role="dialog"
            aria-label="Cookie and analytics preferences"
            className="fixed bottom-3 left-3 right-20 sm:bottom-5 sm:left-5 sm:right-auto sm:max-w-[370px] z-40 rounded-2xl border border-[#2D6A4F]/20 bg-white/95 backdrop-blur-md p-4 shadow-[0_14px_38px_-12px_rgba(27,67,50,0.22)] font-body text-gray-800"
        >
            <div className="flex items-start justify-between gap-2 mb-1.5">
                <div className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#2D6A4F] shrink-0" aria-hidden="true" />
                    <span className="font-serif font-bold text-[13px] sm:text-sm text-[#1B4332]">
                        Privacy &amp; Analytics
                    </span>
                    {storedState !== 'unset' && (
                        <span className="ml-1 inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#E8F5EE] text-[#2D6A4F]">
                            {storedState === 'granted' ? 'Active' : 'Declined'}
                        </span>
                    )}
                </div>

                {storedState !== 'unset' && (
                    <button
                        type="button"
                        onClick={() => setIsOpen(false)}
                        aria-label="Close cookie preferences"
                        className="p-1 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]"
                    >
                        <X className="w-3.5 h-3.5" />
                    </button>
                )}
            </div>

            <p className="text-[11.5px] sm:text-xs text-gray-600 leading-relaxed mb-3">
                We use essential cookies for security and optional analytics to measure site performance.{' '}
                <Link
                    to="/privacy-policy"
                    className="font-semibold text-[#2D6A4F] underline underline-offset-2 hover:text-[#1B4332] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] rounded"
                >
                    Privacy Policy
                </Link>
            </p>

            <div className="flex flex-wrap items-center gap-2">
                <button
                    type="button"
                    onClick={() => handleChoice('granted')}
                    className="flex-1 min-w-[110px] px-3.5 py-2 rounded-xl bg-[#2D6A4F] hover:bg-[#1B4332] text-white text-xs font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] focus-visible:ring-offset-1"
                >
                    Accept analytics
                </button>
                <button
                    type="button"
                    onClick={() => handleChoice('denied')}
                    className="px-3.5 py-2 rounded-xl border border-gray-300 bg-white hover:bg-[#FAFCFB] text-gray-700 text-xs font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F] focus-visible:ring-offset-1"
                >
                    Decline
                </button>
            </div>
        </aside>
    );
}
