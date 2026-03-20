"use client"
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import Image from 'next/image'

// Import des styles Swiper
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import './dream.css';

// Import des modules
import { EffectCoverflow, Pagination } from 'swiper/modules';

const DreamAssoSection: React.FC = () => {
    // Liste des images pour éviter la répétition manuelle
    const images = [
        "/assets/alvi.png",
        "/assets/alvi.png",
        "/assets/alvi.png",
        "/assets/alvi.png",
        "/assets/alvi.png",
        "/assets/alvi.png",
    ];

    

    return (
        <div className='w-full lg:h-[700px] h-[600px] bg_gray'>
            <div className='w-full h-full container mx-auto py-16 space-y-16'>
                <h2 className='text-[40px] text-white font-bold text-center'>
                    Nos souvenirs
                </h2>
                
                <div className='w-full h-[600px]'>
                    <Swiper
                        effect="coverflow"
                        grabCursor={true}
                        centeredSlides={true}
                        // Gestion du responsive sans utiliser l'objet 'window' directement
                        breakpoints={{
                            320: {
                                slidesPerView: 1,
                            },
                            528: {
                                slidesPerView: 2,
                            },
                            968: {
                                slidesPerView: 3,
                            }
                        }}
                        spaceBetween={20}
                        coverflowEffect={{
                            rotate: 50,
                            stretch: 0,
                            depth: 100,
                            modifier: 1,
                            slideShadows: false,
                        }}
                        style={{ height: '430px' } as React.CSSProperties}
                        pagination={{ clickable: true }}
                        modules={[EffectCoverflow, Pagination]}
                    >
                        {images.map((src, index) => (
                            <SwiperSlide key={index}>
                                <div className='bg-white rounded-lg overflow-hidden'>
                                    <Image
                                        src={src}
                                        alt={`Souvenir ${index + 1}`}
                                        width={297}
                                        height={345}
                                        className="w-[297px] h-[345px] object-cover rounded-lg shadow-md"
                                    />
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </div>
    )
}

export default DreamAssoSection;