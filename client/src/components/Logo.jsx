import React from 'react';

const Logo = ({ className = "" }) => {
    return (
        <div className={`flex flex-col items-center leading-none select-none ${className}`} style={{ fontFamily: "'Playfair Display', serif" }}>
            <div className="flex items-end">
                <span className="text-red-600 font-black relative top-[0.05em]">J</span>
                <span className="text-black font-medium ml-[-0.05em] tracking-tighter">aa</span>
            </div>
            <span className="text-black text-[0.4em] font-medium tracking-[0.2em] mt-[-0.2em] uppercase" style={{ fontFamily: "'Inter', sans-serif" }}>
                pizzeria
            </span>
        </div>
    );
};

export default Logo;
