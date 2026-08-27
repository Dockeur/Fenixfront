"use client"
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import Image from 'next/image'
import 'swiper/css'
import 'swiper/css/effect-coverflow'
import 'swiper/css/pagination'
import './dream.css'
import { EffectCoverflow, Pagination } from 'swiper/modules'

const DreamAssoSection: React.FC = () => {
    const images = [
        "/assets/alvi.png",
        "/assets/alvi.png",
        "/assets/alvi.png",
        "/assets/alvi.png",
        "/assets/alvi.png",
        "/assets/alvi.png",
    ]

    return (
        <div className="w-full bg_gray py-20 lg:py-28 overflow-hidden">
            <div className="container mx-auto px-6 space-y-16">
                <div className="text-center space-y-4">
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-5 py-2 text-sm font-medium text-white">
                        Galerie
                    </div>
                    <h2 className="text-3xl lg:text-5xl font-extrabold text-white">
                        Nos souvenirs
                    </h2>
                </div>
                <div className="w-full">
                    <Swiper
                        effect="coverflow"
                        grabCursor={true}
                        centeredSlides={true}
                        breakpoints={{
                            320: { slidesPerView: 1 },
                            528: { slidesPerView: 2 },
                            968: { slidesPerView: 3 }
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
                                <div className="bg-white rounded-2xl overflow-hidden shadow-xl h-full">
                                    <Image
                                        src={src}
                                        alt={`Souvenir ${index + 1}`}
                                        width={297}
                                        height={345}
                                        unoptimized
                                        className="w-full h-full object-cover"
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

export default DreamAssoSection
