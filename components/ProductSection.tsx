import React from 'react';
import { Product } from '../types';
import RippleButton from './RippleButton';

interface ProductSectionProps {
    product: Product;
    onOpenDetail: (product: Product) => void;
}

const ProductSection: React.FC<ProductSectionProps> = ({ product, onOpenDetail }) => {
    const { name, image, lifestyleImage, gridVariant, description } = product;

    const handleInteraction = (e: React.MouseEvent) => {
        // Prevent event propagation issues
        e.stopPropagation();
        e.preventDefault();
        onOpenDetail(product);
    };

    // SCRIBBLE SVGS
    const ScribbleCircle = () => (
        <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full pointer-events-none scale-110 opacity-60">
             <path d="M100,20 C160,15 190,80 180,120 C170,170 120,190 80,180 C30,170 10,120 20,80 C30,30 80,10 100,20 Z M105,25 C150,30 185,90 175,125" 
                   fill="none" stroke="#E8E6D9" strokeWidth="0.8" strokeLinecap="round" />
        </svg>
    );

    const ScribbleRect = () => (
        <svg viewBox="0 0 300 400" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none scale-[1.02] opacity-50">
             <path d="M10,10 L290,15 L285,390 L15,385 Z M15,15 L285,20" 
                   fill="none" stroke="#E8E6D9" strokeWidth="1" strokeLinecap="round" strokeDasharray="10 5" />
        </svg>
    );

    // Desktop Layouts
    const DesktopLayout = () => {
        
        // Variant 1
        if (gridVariant === 'v1') {
            return (
                <div className="relative h-full shrink-0 w-[100vw] max-w-[1600px] flex items-center justify-center snap-center px-12 md:px-24">
                    <div className="relative w-full h-[85%] flex items-center justify-center">
                        
                        {/* Image Container - CLICKABLE */}
                        <div 
                            className="w-[45%] h-full relative z-20 overflow-hidden cursor-pointer group bg-[#151a17]"
                            style={{ borderRadius: '255px 15px 225px 15px / 15px 225px 15px 255px' }} 
                            onClick={handleInteraction}
                        >
                            <ScribbleRect />
                            <div className="wet-shine"></div>
                            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                            
                            {/* Reliable Image Rendering */}
                            <img 
                                src={lifestyleImage} 
                                className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-110 group-hover:rotate-1 bg-gray-800" 
                                alt={name}
                                loading="eager"
                            />
                            
                            <span className="absolute top-10 left-1/2 -translate-x-1/2 font-serif italic text-4xl text-white/60 z-20 mix-blend-overlay">0{product.id}</span>
                        </div>

                        {/* Text Content */}
                        <div className="absolute left-[5%] bottom-[15%] z-10 pointer-events-none mix-blend-difference">
                             <h2 className="font-serif text-[7vw] leading-[0.8] text-brand-cream tracking-tighter drop-shadow-lg opacity-90">
                                {name}
                             </h2>
                        </div>

                        {/* Description Box */}
                        <div className="absolute right-[10%] top-[30%] w-[25%] flex flex-col items-start z-30 pointer-events-auto">
                            <div className="w-full h-6 mb-4">
                                <svg viewBox="0 0 200 10" className="w-full h-full stroke-brand-gold fill-none opacity-60">
                                    <path d="M0 5 Q 20 0 40 5 T 80 5 T 120 5 T 160 5 T 200 5" strokeWidth="1" />
                                </svg>
                            </div>
                            <p className="font-serif text-brand-cream/80 text-lg leading-relaxed mb-10">
                                {description}
                            </p>
                            <div onClick={handleInteraction}>
                                <RippleButton variant="outline">Explore</RippleButton>
                            </div>
                        </div>
                    </div>
                </div>
            );
        }

        // Variant 2
        if (gridVariant === 'v2') {
            return (
                <div className="relative h-full shrink-0 w-[100vw] max-w-[1500px] flex items-center justify-center snap-center bg-transparent">
                    <div className="w-full max-w-[1200px] relative flex items-center justify-between px-20">
                        
                        {/* Left Image - CLICKABLE */}
                        <div 
                            className="w-[35%] aspect-[3/4] relative z-20 cursor-pointer overflow-hidden group bg-[#151a17]"
                            style={{ borderRadius: '48% 52% 57% 43% / 54% 39% 61% 46%' }} 
                            onClick={handleInteraction}
                        >
                             <ScribbleCircle />
                             <div className="wet-shine"></div>
                             <img 
                                src={lifestyleImage} 
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 bg-gray-800" 
                                alt={name}
                                loading="eager"
                             />
                        </div>

                        {/* Center Text */}
                        <div className="flex-1 px-12 text-center z-10">
                             <span className="font-script text-3xl text-brand-gold mb-4 block rotate-[-3deg]">Hand-Knotted</span>
                             <h2 className="font-serif text-6xl text-brand-cream mb-8">{name}</h2>
                             <p className="font-sans text-brand-cream/60 text-sm font-light leading-7 tracking-wide mb-8 max-w-xs mx-auto">
                                {description}
                             </p>
                             <button onClick={handleInteraction} className="text-xs uppercase tracking-[0.2em] text-brand-gold border-b border-brand-gold pb-1 hover:text-white transition-all cursor-pointer">
                                View Piece
                             </button>
                        </div>

                        {/* Right Detail */}
                        <div className="w-[25%] aspect-square overflow-hidden opacity-80 rotate-3 hover:rotate-0 transition-transform duration-700 bg-[#151a17]"
                             style={{ borderRadius: '10px 40px 15px 50px' }}>
                             <img src={image} className="w-full h-full object-cover bg-gray-800" alt="detail" loading="eager" />
                        </div>
                    </div>
                </div>
            );
        }

        // Variant 3
        return (
            <div className="relative h-full shrink-0 w-[100vw] max-w-[1600px] flex items-center justify-center snap-center px-20">
                <div className="w-full h-[80%] relative grid grid-cols-12 items-center">
                    
                    {/* Main Image Area - CLICKABLE */}
                    <div className="col-span-7 h-full relative p-8 z-20" onClick={handleInteraction}>
                        <div className="absolute inset-0 border-[0.5px] border-white/20 scale-[0.95] rotate-1 pointer-events-none" style={{ borderRadius: '2% 1% 3% 2%' }}></div>
                        
                        <div className="w-full h-full relative z-10 overflow-hidden shadow-2xl cursor-pointer group bg-[#151a17]" style={{ borderRadius: '5px 50px 5px 60px' }}>
                            <div className="wet-shine"></div>
                            <img src={lifestyleImage} className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-500 bg-gray-800" alt={name} loading="eager" />
                        </div>
                    </div>

                    {/* Text Area */}
                    <div className="col-span-5 relative z-30 -ml-12 mt-12">
                        <div className="bg-[#121613]/95 backdrop-blur-md p-16 shadow-2xl relative" style={{ borderRadius: '20% 5% 10% 5%' }}>
                            <span className="text-[10px] text-brand-gold uppercase tracking-[0.3em] block mb-6">Archive 0{product.id}</span>
                            <h2 className="font-serif italic text-5xl text-brand-cream mb-6 leading-none">{name}</h2>
                            <p className="font-serif text-brand-cream/70 text-lg leading-relaxed mb-10">
                                {description}
                            </p>
                            
                            <div className="flex gap-4">
                                <div onClick={handleInteraction}>
                                    <RippleButton variant="secondary">Inquire</RippleButton>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        );
    };

    const MobileLayout = () => (
        <div className="w-screen min-h-[100vh] flex flex-col relative py-0 overflow-hidden">
             {/* Diagonal Background Stripe */}
            <div className="absolute top-0 left-0 w-full h-full bg-diagonal-lines opacity-20 pointer-events-none"></div>

            {/* Organic Shape Container */}
            <div className="relative w-full h-[60vh] bg-brand-charcoal overflow-hidden z-10" style={{ borderRadius: '0% 0% 100% 20% / 0% 0% 20% 100%' }}>
                <img 
                    src={lifestyleImage} 
                    className="w-full h-full object-cover opacity-90 bg-gray-800" 
                    alt={name}
                    loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e120f] to-transparent opacity-60"></div>
                
                <div className="absolute bottom-10 left-6 pr-6">
                    <h2 className="font-serif text-5xl text-brand-cream leading-[0.9]">{name}</h2>
                </div>
            </div>

            <div className="px-6 py-10 flex flex-col gap-4 bg-brand-bg relative z-0">
                <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-[1px] bg-brand-gold"></div>
                    <p className="font-serif italic text-brand-cream/50 text-xs">Exquisite Jewellery</p>
                </div>
                
                <p className="font-sans text-brand-cream/80 text-sm leading-relaxed font-light mt-2">
                    {description}
                </p>
                
                <div className="mt-8 pt-6 border-t border-white/5">
                    <button 
                        onClick={handleInteraction}
                        className="text-[10px] uppercase tracking-[0.25em] text-brand-gold hover:text-white transition-colors flex items-center gap-2 group"
                    >
                        <span>View Collection</span>
                        <span className="text-lg group-hover:translate-x-1 transition-transform">→</span>
                    </button>
                </div>
            </div>
        </div>
    );

    return (
        <>
            <div className="block md:hidden h-full">
                <MobileLayout />
            </div>
            <div className="hidden md:block h-full">
                <DesktopLayout />
            </div>
        </>
    );
};

export default ProductSection;