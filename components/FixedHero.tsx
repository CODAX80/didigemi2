import React from 'react';

const FixedHero: React.FC = () => {
    return (
        <div className="fixed top-0 left-0 w-screen h-screen z-0 flex items-center justify-center pointer-events-none">
            
            {/* Typography Layer */}
            <div className="relative z-10 text-center flex flex-col items-center mix-blend-normal w-full">
                
                {/* ORGANIC SCRIBBLE LOOP (Hand Drawn Feel) */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vh] h-[60vh] opacity-30 pointer-events-none">
                    <svg viewBox="0 0 200 200" className="w-full h-full animate-[slow-spin_60s_linear_infinite]">
                        <path 
                            d="M93.9,46.4c9.3,9.5,13.8,17.9,23.5,17.9s17.8-7.8,17.9-19.1c0.1-11.3-8.5-24.5-18.8-31.5
                            c-12-8.2-27.6-6.4-40.3,0.3c-15,7.9-27.3,21.8-35.3,37.3C32.3,68.4,28,88.4,29.9,106c1.7,15.6,8.7,30.3,20.4,41.2
                            c11.3,10.5,26.4,17.1,41.9,18.4c18,1.5,36.5-4.1,49.8-15.4c12.7-10.8,20.9-26.6,23.5-43.2c2.9-18.3-1.6-37.5-12.2-52.6
                            c-9.2-13.1-22.3-23.3-37.5-28.7c-14.8-5.3-31.4-5.7-46.3-0.5c-15,5.2-28.2,15.2-37.5,28.2c-9.3,13-13.9,29.1-13.2,45.1
                            c0.7,16.5,7,32.4,18.5,44.7s27.4,20.8,44.2,22.8c19.3,2.3,39.6-3.7,55.1-15.9" 
                            fill="none" 
                            stroke="url(#pearlGradient)" 
                            strokeWidth="0.5"
                            strokeDasharray="4 6"
                        />
                         <defs>
                            <linearGradient id="pearlGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#5D7553" />
                                <stop offset="50%" stopColor="#E8E6D9" />
                                <stop offset="100%" stopColor="#D4AF37" />
                            </linearGradient>
                        </defs>
                    </svg>
                </div>

                <div className="font-sans text-brand-gold text-[10px] md:text-[11px] uppercase tracking-[0.4em] mb-8 animate-fade-in z-20">
                    Est. 2024
                </div>
                
                <div className="relative">
                    {/* Shadow Layer */}
                    <h1 className="font-serif italic text-[18vw] leading-[0.8] text-[#1a201c] tracking-tighter absolute top-2 left-2 blur-sm">
                        Pearl
                    </h1>
                    {/* LUSTRE LAYER - The Sexy Pearl Effect */}
                    <h1 className="font-serif italic text-[18vw] leading-[0.8] text-lustre opacity-90 tracking-tighter relative z-10">
                        Pearl
                    </h1>
                </div>

                <div className="relative -mt-2 md:-mt-8">
                     <h1 className="font-serif text-[18vw] leading-[0.8] text-brand-cream opacity-80 tracking-tighter relative z-20 mix-blend-overlay">
                        Collection
                    </h1>
                </div>
                
                <div className="relative mt-12 flex flex-col items-center gap-4 z-30">
                    <div className="flex items-center gap-4 text-[10px] md:text-xs font-bold uppercase tracking-[0.25em] text-brand-cream/60">
                        <span>Hand-Knotted Silk</span>
                        <span className="text-brand-gold animate-pulse">//</span>
                        <span>AAA Grade Luster</span>
                    </div>
                    {/* Scribbled Underline */}
                    <div className="w-32 h-4 mt-2 opacity-50">
                        <svg viewBox="0 0 100 10" preserveAspectRatio="none" className="w-full h-full stroke-brand-gold fill-none">
                            <path d="M0 5 Q 50 10 100 5" strokeWidth="0.5" />
                        </svg>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FixedHero;