import React, { useEffect, useState } from 'react';

const IntroOverlay: React.FC = () => {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setVisible(false);
        }, 2500);
        return () => clearTimeout(timer);
    }, []);

    if (!visible) return null;

    return (
        <div className="fixed inset-0 z-[100] pointer-events-none flex flex-col bg-brand-bg">
            <div className="flex-1 w-full animate-[slideUp_1s_ease-in-out_1.5s_forwards] origin-top flex items-end justify-center pb-10 border-b border-white/5">
                <h1 className="font-serif italic text-5xl md:text-7xl text-brand-text animate-pulse">Didi Arba</h1>
            </div>
            <div className="flex-1 w-full animate-[slideDown_1s_ease-in-out_1.5s_forwards] origin-bottom flex items-start justify-center pt-10 border-t border-white/5">
                <p className="font-sans text-brand-gold uppercase tracking-[0.4em] text-[10px]">The Journal</p>
            </div>
        </div>
    );
};

export default IntroOverlay;