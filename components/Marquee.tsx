import React from 'react';

const Marquee: React.FC = () => {
    return (
        <div className="absolute top-10 left-0 w-full overflow-hidden bg-transparent pointer-events-none z-0 opacity-10">
            <div className="flex animate-marquee w-max">
                {Array(6).fill("").map((_, i) => (
                    <div key={i} className="flex items-center gap-12 px-6 whitespace-nowrap">
                        <span className="text-8xl font-serif italic text-brand-text">Exquisite</span>
                        <span className="text-8xl font-serif font-bold text-brand-accent mx-4">•</span>
                        <span className="text-8xl font-serif italic text-brand-text">Rare</span>
                        <span className="text-8xl font-serif font-bold text-brand-accent mx-4">•</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Marquee;