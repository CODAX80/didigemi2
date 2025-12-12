import React from 'react';

const Navbar: React.FC = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-[60] py-8 px-8 md:px-12 flex justify-between items-start pointer-events-none text-brand-cream">
            {/* Logo */}
            <div className="pointer-events-auto flex flex-col items-center">
                {/* Didi Arba Icon (Interlocking Arcs) */}
                <div className="w-16 h-16 md:w-20 md:h-20 bg-brand-olive rounded-full flex items-center justify-center mb-3 shadow-2xl border border-white/10 group cursor-pointer hover:bg-brand-moss transition-colors duration-500">
                    <svg viewBox="0 0 100 100" className="w-10 h-10 md:w-12 md:h-12 text-white fill-none stroke-current stroke-[4]">
                         {/* Left Arc */}
                         <path d="M 30 65 C 30 25, 60 25, 60 55 C 60 75, 80 85, 85 90" strokeLinecap="round" />
                         {/* Right Arc */}
                         <path d="M 70 65 C 70 25, 40 25, 40 55 C 40 75, 20 85, 15 90" strokeLinecap="round" />
                    </svg>
                </div>
                
                <div className="flex flex-col items-center">
                    <span className="font-serif tracking-[0.2em] text-sm md:text-base text-brand-cream leading-none uppercase">DIDI ARBA</span>
                    <span className="font-script text-brand-gold text-sm md:text-lg mt-1 opacity-80">Pearl Jewellery</span>
                    <span className="font-sans text-[8px] tracking-[0.1em] text-brand-cream/50 mt-1 uppercase">Istanbul & Lisboa</span>
                </div>
            </div>

            {/* Menu */}
            <div className="hidden md:flex flex-col items-end gap-2 pointer-events-auto mt-4">
                <button className="text-[10px] font-sans uppercase tracking-[0.2em] text-brand-cream/70 hover:text-brand-gold transition-colors">Index</button>
                <div className="w-8 h-[1px] bg-brand-olive opacity-50 my-1"></div>
                <button className="text-[10px] font-sans uppercase tracking-[0.2em] text-brand-cream/70 hover:text-brand-gold transition-colors">Atelier</button>
            </div>
            
            {/* Mobile Menu Icon */}
            <div className="md:hidden pointer-events-auto mt-6">
                <div className="space-y-1.5 cursor-pointer">
                    <div className="w-6 h-[1px] bg-brand-cream"></div>
                    <div className="w-4 h-[1px] bg-brand-cream ml-auto"></div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;