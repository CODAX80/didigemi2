import React from 'react';

const Footer: React.FC = () => {
    return (
        <div className="w-[600px] h-full bg-[#030C09] shrink-0 p-20 flex flex-col justify-center relative border-l border-white/5">
            <div className="flex flex-col gap-16">
                <div>
                    <h4 className="font-serif italic text-3xl text-brand-text mb-10">Collections</h4>
                    <ul className="space-y-6">
                        {['Jardin de Chantilly', 'Torre del Greco', 'Di Dynasty', "Narmada's Gift"].map((item) => (
                            <li key={item}>
                                <a href="#" className="flex items-center gap-6 text-brand-text/50 hover:text-brand-text transition-all group">
                                    <span className="w-2 h-2 rounded-full bg-brand-red scale-0 group-hover:scale-100 transition-transform duration-300"></span>
                                    <span className="text-xl font-light tracking-wide group-hover:translate-x-2 transition-transform duration-300">{item}</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="grid grid-cols-2 gap-10">
                    <div>
                        <h4 className="text-brand-pink text-xs font-bold uppercase tracking-widest mb-6">Studio</h4>
                         <ul className="space-y-3">
                            <li><a href="#" className="text-brand-text/60 text-sm hover:text-brand-red transition-colors">Our Story</a></li>
                            <li><a href="#" className="text-brand-text/60 text-sm hover:text-brand-red transition-colors">Craftsmanship</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-brand-pink text-xs font-bold uppercase tracking-widest mb-6">Support</h4>
                         <ul className="space-y-3">
                            <li><a href="#" className="text-brand-text/60 text-sm hover:text-brand-red transition-colors">Contact</a></li>
                            <li><a href="#" className="text-brand-text/60 text-sm hover:text-brand-red transition-colors">Shipping</a></li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="mt-24 flex justify-between items-end border-t border-white/5 pt-10">
                <div className="opacity-40 text-[10px] uppercase tracking-widest text-brand-text">
                    © 2024 Didi Arba • London
                </div>
                <div className="flex gap-4">
                     {['Instagram', 'Facebook', 'Pinterest'].map(social => (
                        <a key={social} href="#" className="text-xs text-brand-text/40 hover:text-brand-red uppercase tracking-widest transition-colors">{social}</a>
                     ))}
                </div>
            </div>
        </div>
    );
};

export default Footer;