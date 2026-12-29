// Optimized pure CSS-animated background - minimal elements for smooth performance
// Uses GPU-accelerated transforms and reduced element count

const CuteBackground = () => {
    return (
        <div
            className="fixed inset-0 overflow-hidden pointer-events-none -z-10"
            style={{ contain: 'strict', transform: 'translate3d(0, 0, 0)' }}
        >
            {/* Base white background */}
            <div className="absolute inset-0 bg-white" />

            {/* Flowing Wave Layers - Static SVG gradients without per-frame texture repaints */}
            <div className="absolute inset-0">
                <svg
                    width="100%"
                    height="100%"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                >
                    <defs>
                        <linearGradient id="wave-gradient-1" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#2D6A4F" stopOpacity="0.08" />
                            <stop offset="100%" stopColor="#2D6A4F" stopOpacity="0.03" />
                        </linearGradient>
                        <linearGradient id="wave-gradient-2" x1="100%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#2D6A4F" stopOpacity="0.1" />
                            <stop offset="100%" stopColor="#2D6A4F" stopOpacity="0.03" />
                        </linearGradient>
                    </defs>

                    <path
                        d="M0,400 Q250,350 500,400 T1000,400 T1500,400 T2000,400 L2000,800 L0,800 Z"
                        fill="url(#wave-gradient-1)"
                    />

                    <path
                        d="M0,300 Q300,250 600,300 T1200,300 T1800,300 T2400,300 L2400,800 L0,800 Z"
                        fill="url(#wave-gradient-2)"
                    />
                </svg>
            </div>

            {/* Soft radial glows (zero CSS filter blur for smooth 60fps scrolling) */}
            <div className="absolute inset-0">
                <div
                    className="absolute top-[5%] left-[10%] w-[520px] h-[520px] rounded-full"
                    style={{ background: 'radial-gradient(circle, rgba(45,106,79,0.14) 0%, rgba(45,106,79,0) 70%)' }}
                />
                <div
                    className="absolute bottom-[8%] right-[6%] w-[560px] h-[560px] rounded-full"
                    style={{ background: 'radial-gradient(circle, rgba(45,106,79,0.18) 0%, rgba(45,106,79,0) 70%)' }}
                />
            </div>

            {/* Minimal static accents */}
            <div className="absolute inset-0">
                <div className="absolute top-[18%] left-[15%] w-1.5 h-1.5 rounded-full bg-[#2D6A4F]/35" />
                <div className="absolute top-[35%] right-[25%] w-1 h-1 rounded-full bg-[#2D6A4F]/30" />
                <div className="absolute bottom-[35%] left-[20%] w-1.5 h-1.5 rounded-full bg-[#2D6A4F]/30" />
                <div className="absolute bottom-[25%] right-[30%] w-1 h-1 rounded-full bg-[#2D6A4F]/20" />
            </div>
        </div>
    );
};

export default CuteBackground;
