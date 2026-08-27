"use client";

import { Carousel } from "flowbite-react";
import 'primereact/resources/themes/saga-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';

import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Image from 'next/image';

const slides = [
  {
    src: '/assets/head.png',
    alt: 'Éditions Fenix Book',
    title: 'Écrire pour panser le monde, renaître à travers les pages.',
    subtitle: 'Des histoires fortes, des voix singulières, des livres qui inspirent.',
  },
  {
    src: '/assets/young.png',
    alt: 'Communauté littéraire',
    title: 'Une maison d’édition pensée pour les auteurs et les lecteurs.',
    subtitle: 'Découvrir, soutenir et célébrer les talents du livre au Cameroun.',
  },
];

const Header: React.FC = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
    });
  }, []);

  return (
    <div className='relative w-full h-[500px] overflow-hidden md:h-[700px]'>
      <Carousel
        indicators={true}
        slideInterval={5000}
        className='h-full w-full'
        leftControl={
          <span className='z-50 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition hover:bg-white/40'>
            <svg className='h-4 w-4 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 19l-7-7 7-7' />
            </svg>
          </span>
        }
        rightControl={
          <span className='z-50 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition hover:bg-white/40'>
            <svg className='h-4 w-4 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 5l7 7-7 7' />
            </svg>
          </span>
        }
      >
        {slides.map((slide) => (
          <div key={slide.title} className='relative h-full w-full'>
            <Image
              src={slide.src}
              alt={slide.alt}
              priority
              fill
              className='object-cover'
            />
            <div className='absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-black/30' />
          </div>
        ))}
      </Carousel>

      <div className='pointer-events-none absolute inset-0 z-30 flex items-center justify-center'>
        <div className='container mx-auto px-4 text-center'>
          <div className='mx-auto max-w-4xl rounded-[24px] border border-white/15 bg-white/8 px-4 py-6 backdrop-blur-sm md:px-10 md:py-8'>
            <p className='mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-orange-200 md:text-sm'>Maison d’édition Fénix</p>
            <h1
              className='text-3xl font-black leading-tight text-white md:text-5xl lg:text-6xl'
              data-aos='fade-down'
            >
              {slides[0].title}
            </h1>
            <p className='mx-auto mt-4 max-w-2xl text-sm text-white/80 md:text-base'>
              {slides[0].subtitle}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;