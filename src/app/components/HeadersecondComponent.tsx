'use client';

import React, { useEffect } from 'react'

interface headersecondProps {
    title: string;
    subtitle?: string;
}

const HeadersecondComponent: React.FC<headersecondProps> = ({ title, subtitle }) => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);
    return (
        <div className='w-full bg-gradient-to-r from-[#1a2d36] to-[var(--fenix-blue-dark)] pt-[72px] lg:pt-[168px] pb-16'>
            <div className='w-full container mx-auto px-4 text-center'>
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[var(--fenix-orange-soft)]">Fenix Book</p>
                <h1 className='mt-3 text-3xl font-black text-white md:text-5xl'>{title}</h1>
                {subtitle && (
                    <p className="mx-auto mt-3 max-w-2xl text-sm text-white/70 md:text-base">{subtitle}</p>
                )}
            </div>
        </div>
    )
}

export default HeadersecondComponent
