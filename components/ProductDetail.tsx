import React, { useEffect, useState } from 'react';
import { Product } from '../types';
import RippleButton from './RippleButton';

interface ProductDetailProps {
    product: Product;
    onClose: () => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onClose }) => {
    const [mount, setMount] = useState(false);

    useEffect(() => {
        // Trigger entrance animation
        // We use a slight delay to ensure the DOM is ready for the transition
        const timer = setTimeout(() => setMount(true), 10);
        return () => clearTimeout(timer);
    }, []);

    const handleClose = () => {
        setMount(false);
        setTimeout(onClose, 800); // Wait for luxuriously slow exit animation
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden">
            
            {/* 1. THE VEIL (Backdrop) */}
            {/* Smooth dissolve in/out with blur */}
            <div 
                className={`absolute inset-0 bg-[#0a0d0b]/95 backdrop-blur-md transition-all duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${mount ? 'opacity-100 backdrop-blur-xl' : 'opacity-0 backdrop-blur-none'}`}
                onClick={handleClose}
            ></div>

            {/* 2. MAIN MODAL CONTENT */}
            {/* Rises slowly like smoke, expands slightly */}
            <div className={`relative w-full h-full md:w-[95vw] md:h-[95vh] bg-[#0e120f] overflow-hidden shadow-2xl transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] transform ${mount ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-12 scale-[0.98] opacity-0'}`}
                 style={{ borderRadius: '20px 20px 0 0' }}>
                
                {/* Close Button - Minimalist */}
                <button 
                    onClick={handleClose}
                    className="absolute top-8 right-8 z-50 text-brand-cream/50 hover:text-brand-gold transition-colors duration-500 font-sans text-xs uppercase tracking-widest"
                >
                    Close [X]
                </button>

                <div className="w-full h-full overflow-y-auto no-scrollbar flex flex-col md:flex-row">
                    
                    {/* LEFT: Image Side - Ken Burns Effect */}
                    <div className="w-full md:w-[55%] h-[50vh] md:h-full relative overflow-hidden bg-[#151a17]">
                        <img 
                            src={product.lifestyleImage} 
                            alt={product.name} 
                            className={`w-full h-full object-cover transition-transform duration-[10s] ease-out ${mount ? 'scale-110' : 'scale-100'}`}
                        />
                        <div className="absolute inset-0 bg-black/10"></div>
                        
                        {/* Title Overlay on Image */}
                        <div className="absolute bottom-12 left-12 md:bottom-20 md:left-20 mix-blend-difference text-brand-cream">
                             <div className="overflow-hidden mb-2">
                                <span className={`block font-script text-3xl md:text-4xl transition-transform duration-[1000ms] delay-300 ${mount ? 'translate-y-0' : 'translate-y-full'}`}>
                                    Collection IV
                                </span>
                             </div>
                             <div className="overflow-hidden">
                                <h1 className={`block font-serif italic text-6xl md:text-[7rem] tracking-tighter leading-none transition-transform duration-[1000ms] delay-500 ${mount ? 'translate-y-0' : 'translate-y-full'}`}>
                                    {product.name}
                                </h1>
                             </div>
                        </div>
                    </div>

                    {/* RIGHT: Content Side - Staggered Fade Up */}
                    <div className="w-full md:w-[45%] p-10 md:p-24 pt-16 text-brand-cream flex flex-col bg-[#0e120f]">
                        <div className={`transition-all duration-[1000ms] delay-700 ease-out ${mount ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                            
                            <div className="mb-16">
                                <span className="block w-12 h-[1px] bg-brand-gold mb-8"></span>
                                <p className="font-serif text-2xl md:text-3xl leading-relaxed text-brand-cream/90 font-light">
                                    "{product.description}"
                                </p>
                            </div>

                            <div className="grid grid-cols-1 gap-12 mb-16">
                                <div>
                                    <h3 className="font-sans font-bold text-brand-gold/50 uppercase tracking-[0.2em] text-[10px] mb-6">The Story</h3>
                                    <p className="font-sans text-sm md:text-base leading-8 opacity-70 font-light text-justify">
                                        {product.story}
                                    </p>
                                </div>
                                <div className="border-t border-white/5 pt-8">
                                    <h3 className="font-sans font-bold text-brand-gold/50 uppercase tracking-[0.2em] text-[10px] mb-6">Composition</h3>
                                    <ul className="grid grid-cols-2 gap-y-4">
                                        {product.details.map((detail, idx) => (
                                            <li key={idx} className="flex items-center gap-3 text-xs md:text-sm font-light text-brand-cream/60">
                                                <span className="w-1 h-1 bg-white/30 rounded-full"></span>
                                                {detail}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            <div className="mt-auto flex flex-col gap-6 items-start">
                                <div className="flex items-baseline gap-4">
                                    <span className="text-[10px] uppercase tracking-widest text-white/30">Investment</span>
                                    <span className="font-serif text-xl text-brand-cream">{product.price}</span>
                                </div>
                                <RippleButton variant="primary" className="w-full md:w-auto">
                                    Request Private Viewing
                                </RippleButton>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ProductDetail;