"use client";

import { Carousel } from "flowbite-react";
import 'primereact/resources/themes/saga-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';

import React, { useEffect } from 'react'
import AOS from 'aos';
import 'aos/dist/aos.css';
import Image from 'next/image'

const Header: React.FC = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
    });
  }, []);

  return (
    <div className='w-full md:h-[700px] h-[500px] relative overflow-hidden'>
      {/* Carousel */}
      <Carousel 
        indicators={true}
        leftControl={
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 hover:bg-white/50 z-50">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </span>
        }
        rightControl={
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 hover:bg-white/50 z-50">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </span>
        }
        className="w-full h-full"
        slideInterval={5000}
      >
        {/* 1ère diapositive */}
        <div className="relative w-full h-full">
          <Image
            src="/assets/head.png"
            alt="Image 1"
            priority
            fill
            className="object-cover"
          />
          {/* Overlay pour cette slide */}
          <div className="absolute inset-0 bg-black opacity-50"></div>
        </div>

     
      
      </Carousel>

      {/* Contenu du header - superposé */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
        <div className="container mx-auto px-4">
          <h1 
            className="md:text-[45px] text-[30px] text-center font-bold text-white"
            data-aos="fade-down"
          >
            Écrire pour panser le monde, renaître à travers les pages.
          </h1>
        </div>
      </div>
    </div>
  )
}

export default Header;