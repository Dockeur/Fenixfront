"use client"
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

const New: React.FC = () => {
    const [mounted, setMounted] = useState(false)
    const [currentIndex, setCurrentIndex] = useState(0)

    const liste = [
        {
            id: 1,
            name: "Concours Littéraire 2024",
            category: "Concours",
            description: "Participez à notre concours en soumettant une nouvelle originale sur le thème 'Histoires qui unissent'.",
            startDate: "1er décembre 2024",
            endDate: "31 janvier 2025",
            image: "/assets/hearderback.jpg"
        },
        {
            id: 2,
            name: "Atelier d'Écriture Créative",
            category: "Atelier",
            description: "Rejoignez nos ateliers d'écriture mensuels animés par des auteurs professionnels.",
            startDate: "15 janvier 2025",
            endDate: "15 juin 2025",
            image: "/assets/hearderback.jpg"
        },
        {
            id: 3,
            name: "Festival de la Lecture",
            category: "Événement",
            description: "Participez à notre festival annuel avec des lectures publiques et des dédicaces.",
            startDate: "10 mars 2025",
            endDate: "12 mars 2025",
            image: "/assets/hearderback.jpg"
        }
    ]

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) return null

    return (
        <div className="w-full bg-white py-20 lg:py-28">
            <div className="container mx-auto px-6 space-y-16">
                <div className="text-center space-y-4">
                    <div className="inline-flex items-center gap-2 bg-[var(--fenix-orange)]/10 text-[var(--fenix-orange)] rounded-full px-5 py-2 text-sm font-semibold">
                        Actualités et projets
                    </div>
                    <h2 className="text-3xl lg:text-5xl font-extrabold text-[var(--fenix-text)]">
                        Actualités de l&apos;Association
                    </h2>
                </div>

                <div className="w-full relative px-4 lg:px-12">
                    <Swiper
                        modules={[Pagination, Navigation]}
                        slidesPerView={1}
                        spaceBetween={30}
                        loop={true}
                        grabCursor={true}
                        pagination={{ clickable: true }}
                        onSlideChange={(swiper) => setCurrentIndex(swiper.realIndex)}
                        className="!pb-16"
                    >
                        {liste.map((item) => (
                            <SwiperSlide key={item.id}>
                                <div className="flex flex-col lg:flex-row items-center gap-0 lg:gap-0">
                                    <div className="relative lg:w-[450px] w-full h-[280px] lg:h-[380px] overflow-hidden rounded-2xl lg:rounded-r-none shadow-xl z-20">
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            fill
                                            priority
                                            unoptimized
                                            className="object-cover"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[var(--fenix-blue)]/60 to-transparent"></div>
                                        <div className="absolute bottom-6 left-6">
                                            <span className="bg-[var(--fenix-orange)] text-white text-xs font-bold px-4 py-1.5 rounded-full">
                                                {item.category}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="lg:w-[550px] w-full bg-white rounded-2xl lg:rounded-l-none lg:-ml-8 p-8 lg:p-10 flex flex-col justify-center gap-5 shadow-xl z-10 border border-[var(--fenix-border)]">
                                        <h3 className="text-2xl font-extrabold text-[var(--fenix-text)] leading-tight">
                                            {item.name}
                                        </h3>
                                        <p className="text-[var(--fenix-muted)] leading-relaxed text-sm">
                                            {item.description}
                                        </p>
                                        <div className="grid grid-cols-2 gap-4 border-y border-[var(--fenix-border)] py-4 text-sm">
                                            <div>
                                                <div className="text-xs text-[var(--fenix-muted)] mb-1">Début</div>
                                                <div className="font-semibold text-[var(--fenix-text)]">{item.startDate}</div>
                                            </div>
                                            <div>
                                                <div className="text-xs text-[var(--fenix-muted)] mb-1">Fin</div>
                                                <div className="font-semibold text-[var(--fenix-text)]">{item.endDate}</div>
                                            </div>
                                        </div>
                                        <button className="bg-[var(--fenix-blue)] hover:bg-[var(--fenix-blue-dark)] text-white font-bold py-3 px-8 rounded-xl transition-all duration-300 self-start shadow-md hover:shadow-lg hover:-translate-y-0.5">
                                            En savoir plus
                                        </button>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>

                <div className="text-center">
                    <p className="text-sm font-semibold text-[var(--fenix-muted)]">
                        {currentIndex + 1} / {liste.length}
                    </p>
                </div>
            </div>

            <style jsx global>{`
                .swiper-button-next, .swiper-button-prev {
                    color: var(--fenix-orange) !important;
                    background: white;
                    width: 48px !important;
                    height: 48px !important;
                    border-radius: 50%;
                    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
                    border: 2px solid var(--fenix-border);
                }
                .swiper-button-next:hover, .swiper-button-prev:hover {
                    background: var(--fenix-orange) !important;
                    color: white !important;
                }
                .swiper-button-next:after, .swiper-button-prev:after {
                    font-size: 12px !important;
                }
                .swiper-pagination-bullet-active {
                    background: var(--fenix-orange) !important;
                }
            `}</style>
        </div>
    )
}

export default New
