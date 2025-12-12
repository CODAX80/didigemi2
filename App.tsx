import React, { useRef, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import FixedHero from './components/FixedHero';
import ProductSection from './components/ProductSection';
import ProductDetail from './components/ProductDetail';
import CustomCursor from './components/CustomCursor';
import IntroOverlay from './components/IntroOverlay';
import { products } from './constants';
import { Product } from './types';

// Linear interpolation helper
const lerp = (start: number, end: number, factor: number) => {
    return start + (end - start) * factor;
};

const App: React.FC = () => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const [progress, setProgress] = useState(0);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [isMobile, setIsMobile] = useState(false);

    // Scroll Physics State (Desktop only)
    const scrollState = useRef({
        target: 0,
        current: 0,
        limit: 0
    });

    // Detect Mobile
    useEffect(() => {
        const checkMobile = () => {
            const mobile = window.innerWidth < 768;
            setIsMobile(mobile);
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    // Initialize Desktop Scroll Limit
    useEffect(() => {
        if (isMobile) return;
        const calculateLimit = () => {
            if (scrollContainerRef.current && contentRef.current) {
                const totalWidth = contentRef.current.scrollWidth;
                scrollState.current.limit = totalWidth - window.innerWidth;
            }
        };

        // Recalculate on load and resize
        calculateLimit();
        setTimeout(calculateLimit, 500); 
        setTimeout(calculateLimit, 2000); // Safety check for image loads
        window.addEventListener('resize', calculateLimit);
        return () => window.removeEventListener('resize', calculateLimit);
    }, [isMobile, products]);

    // Desktop Animation Loop
    useEffect(() => {
        if (isMobile) return;

        let animationFrameId: number;
        const loop = () => {
            if (!contentRef.current) return;

            const state = scrollState.current;
            state.current = lerp(state.current, state.target, 0.08);
            const translate = Math.round(state.current * 100) / 100;

            contentRef.current.style.transform = `translate3d(${-translate}px, 0, 0)`;

            if (state.limit > 0) {
                const p = (state.current / state.limit) * 100;
                setProgress(Math.min(100, Math.max(0, p)));
            }

            animationFrameId = requestAnimationFrame(loop);
        };

        loop();
        return () => cancelAnimationFrame(animationFrameId);
    }, [isMobile]);

    // Desktop Wheel Handler
    useEffect(() => {
        if (isMobile) return;

        const handleWheel = (e: WheelEvent) => {
            if (selectedProduct) return;
            // Allow vertical scrolling if we are not moving horizontally much, 
            // but here we map vertical wheel to horizontal scroll
            e.preventDefault();
            
            const state = scrollState.current;
            state.target += e.deltaY;
            state.target = Math.max(0, Math.min(state.target, state.limit));
        };

        window.addEventListener('wheel', handleWheel, { passive: false });
        return () => window.removeEventListener('wheel', handleWheel);
    }, [selectedProduct, isMobile]);

    const handleOpenDetail = (product: Product) => {
        setSelectedProduct(product);
    };

    const handleCloseDetail = () => {
        setSelectedProduct(null);
    };

    return (
        <div className="relative bg-brand-bg min-h-screen text-brand-cream font-sans overflow-hidden selection:bg-brand-olive selection:text-white cursor-none md:cursor-auto">
            
            <IntroOverlay />
            <CustomCursor />
            <Navbar />

            {/* --- GLOBAL AMBIENT BACKGROUND (The "Oyster Shell" Atmosphere) --- */}
            <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#050605]">
                {/* Diagonal Scanlines */}
                <div className="absolute inset-0 bg-diagonal-lines opacity-20"></div>

                {/* Iridescent Blobs (Nacre Effect) */}
                <div className="absolute top-[-10%] right-[-10%] w-[80vw] h-[80vw] bg-nacre-green rounded-full blur-[150px] animate-breathe opacity-20 mix-blend-screen"></div>
                <div className="absolute bottom-[-20%] left-[-10%] w-[90vw] h-[90vw] bg-nacre-pink rounded-full blur-[180px] animate-breathe animation-delay-2000 opacity-20 mix-blend-screen"></div>
                <div className="absolute top-[30%] left-[30%] w-[50vw] h-[50vw] bg-nacre-purple rounded-full blur-[120px] animate-breathe animation-delay-4000 opacity-15 mix-blend-screen"></div>
            </div>
            
            {/* Minimal Progress Line */}
            <div className="fixed bottom-0 left-0 w-full h-[1px] z-50 bg-white/5 hidden md:block">
                <div 
                    className="h-full bg-brand-gold shadow-[0_0_15px_rgba(212,175,55,0.5)] transition-all duration-100 ease-out"
                    style={{ width: `${progress}%`, opacity: selectedProduct ? 0 : 1 }}
                />
            </div>

            {/* Detail Overlay - Renders on top of everything */}
            {selectedProduct && (
                <ProductDetail product={selectedProduct} onClose={handleCloseDetail} />
            )}

            <div className="relative w-screen h-screen overflow-hidden">
                <FixedHero />

                {/* SCROLL ENGINE CONTAINER */}
                {/* REMOVED pointer-events-none to ensure clicks register reliably */}
                {isMobile ? (
                    <div className="absolute inset-0 z-30 w-full h-full overflow-y-auto overflow-x-hidden">
                         <div className="w-full h-[80vh]" />
                         {products.map((product) => (
                            <ProductSection 
                                key={product.id} 
                                product={product} 
                                onOpenDetail={handleOpenDetail}
                            />
                        ))}
                        <div className="w-full py-20 bg-brand-bg/90 backdrop-blur-md text-center text-white/20 text-[10px] uppercase tracking-widest border-t border-white/5">
                            Didi Arba • Istanbul & Lisboa
                        </div>
                    </div>
                ) : (
                    <div ref={scrollContainerRef} className="absolute inset-0 z-30 h-full w-full">
                        <div ref={contentRef} className="flex h-full w-max will-change-transform">
                            {/* Spacer */}
                            <div className="w-[100vw] h-full shrink-0" />

                            {products.map((product) => (
                                <ProductSection 
                                    key={product.id} 
                                    product={product} 
                                    onOpenDetail={handleOpenDetail}
                                />
                            ))}

                            <div className="w-[50vw] h-full shrink-0 flex items-center justify-center bg-transparent">
                                <span className="font-script text-3xl text-brand-gold/30">Fin.</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default App;