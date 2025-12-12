import React, { useEffect, useState } from 'react';

const CustomCursor: React.FC = () => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [hidden, setHidden] = useState(false);
    const [clicking, setClicking] = useState(false);

    useEffect(() => {
        const addEventListeners = () => {
            document.addEventListener("mousemove", onMouseMove);
            document.addEventListener("mouseenter", onMouseEnter);
            document.addEventListener("mouseleave", onMouseLeave);
            document.addEventListener("mousedown", onMouseDown);
            document.addEventListener("mouseup", onMouseUp);
        };

        const removeEventListeners = () => {
            document.removeEventListener("mousemove", onMouseMove);
            document.removeEventListener("mouseenter", onMouseEnter);
            document.removeEventListener("mouseleave", onMouseLeave);
            document.removeEventListener("mousedown", onMouseDown);
            document.removeEventListener("mouseup", onMouseUp);
        };

        const onMouseMove = (e: MouseEvent) => {
            // Using requestAnimationFrame for smoother following if needed, but react state is okay for simple cursors
            setPosition({ x: e.clientX, y: e.clientY });
        };

        const onMouseEnter = () => setHidden(false);
        const onMouseLeave = () => setHidden(true);
        const onMouseDown = () => setClicking(true);
        const onMouseUp = () => setClicking(false);

        addEventListeners();
        return removeEventListeners;
    }, []);

    // Only render on desktop to avoid touch issues
    if (typeof navigator !== 'undefined' && /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
        return null;
    }

    return (
        <div 
            className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference hidden md:block"
            style={{ 
                transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
            }}
        >
            {/* The Pearl Core */}
            <div 
                className={`
                    w-4 h-4 bg-[#F9F7F0] rounded-full -ml-2 -mt-2 transition-transform duration-200 ease-out shadow-[0_0_10px_rgba(255,255,255,0.8)]
                    ${clicking ? 'scale-75' : 'scale-100'}
                    ${hidden ? 'opacity-0' : 'opacity-100'}
                `}
            />
            {/* The Glow / Aura */}
            <div 
                className={`
                    absolute top-0 left-0 w-12 h-12 bg-white/10 rounded-full -ml-6 -mt-6 blur-md transition-all duration-700 ease-out delay-75
                    ${clicking ? 'scale-50 opacity-20' : 'scale-100 opacity-100'}
                    ${hidden ? 'opacity-0' : 'opacity-100'}
                `}
            />
        </div>
    );
};

export default CustomCursor;