import React, { useState, MouseEvent, useEffect } from 'react';

interface RippleButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline';
    children: React.ReactNode;
}

const RippleButton: React.FC<RippleButtonProps> = ({ variant = 'primary', children, className, ...props }) => {
    const [coords, setCoords] = useState({ x: -1, y: -1 });
    const [isRippling, setIsRippling] = useState(false);

    useEffect(() => {
        if (coords.x !== -1 && coords.y !== -1) {
            setIsRippling(true);
            const timer = setTimeout(() => setIsRippling(false), 500);
            return () => clearTimeout(timer);
        } else {
            setIsRippling(false);
        }
    }, [coords]);

    useEffect(() => {
        if (!isRippling) setCoords({ x: -1, y: -1 });
    }, [isRippling]);

    const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setCoords({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
        if (props.onClick) props.onClick(e);
    };

    const baseStyles = "relative overflow-hidden transition-all duration-300 font-bold uppercase tracking-[0.2em] text-[10px] px-10 py-4 rounded-sm";
    
    const variants = {
        primary: "bg-white text-black hover:bg-brand-text/90 shadow-xl",
        secondary: "bg-transparent text-white border-b border-white hover:bg-white/10",
        outline: "border border-white/30 text-white hover:border-white hover:bg-white/5",
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${className}`}
            onClick={handleClick}
            {...props}
        >
            <span className="relative z-10">{children}</span>
            {isRippling && (
                <span 
                    className="absolute rounded-full bg-white/30 animate-ripple pointer-events-none"
                    style={{
                        left: coords.x,
                        top: coords.y,
                        width: 20,
                        height: 20,
                        marginLeft: -10,
                        marginTop: -10,
                    }}
                />
            )}
        </button>
    );
};

export default RippleButton;