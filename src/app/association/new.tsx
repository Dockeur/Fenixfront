"use client"

import Image from 'next/image'
import { useState, useEffect } from 'react'
// Import direct de Swiper (on gérera le rendu client via le useEffect)
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Navigation } from 'swiper/modules'

// Import des styles obligatoires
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
            image: "/assets/hearderback.jpg" // Assurez-vous que ce fichier existe dans /public/assets/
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

    // Empêche l'erreur d'hydratation en ne rendant rien côté serveur
    if (!mounted) return null

    return (
        <div className="w-full bg-gray-100 py-20 min-h-[600px]">
            <div className="w-full max-w-7xl mx-auto px-4">
                <div className="text-center mb-12">
                    <p className="text-xs font-bold text-orange-500 mb-2 uppercase tracking-widest">Actualités et Projets</p>
                    <h2 className="text-4xl font-bold text-gray-800">Actualités de l'Association</h2>
                </div>
                
                <div className='w-full relative px-10'>
                    <Swiper
                        modules={[Pagination, Navigation]}
                        slidesPerView={1}
                        spaceBetween={30}
                        loop={true}
                        grabCursor={true}
                        // navigation={true}
                        pagination={{ clickable: true }}
                        onSlideChange={(swiper) => setCurrentIndex(swiper.realIndex)}
                        className="mySwiper !pb-14"
                    >
                        {liste.map((item) => (
                            <SwiperSlide key={item.id}>
                                <div className='w-full flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-0 p-4 lg:p-8'>
                                    
                                    {/* Image */}
                                    <div className='relative lg:w-[450px] w-full h-[300px] lg:h-[400px] overflow-hidden rounded-xl shadow-2xl z-20'>
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            fill
                                            priority
                                            className="object-cover"
                                        />
                                        <div className='absolute inset-0 bg-gradient-to-t from-black/60 to-transparent'></div>
                                    </div>
                                    
                                    {/* Carte de contenu */}
                                    <div className='w-full lg:w-[550px]  bg-white rounded-xl shadow-xl lg:-ml-20 p-8 lg:pl-24 flex flex-col justify-center gap-5 z-10'>
                                        <span className='inline-block self-start text-xs font-bold bg-yellow-400 text-gray-900 px-4 py-1.5 rounded-full'>
                                            {item.category}
                                        </span>
                                        
                                        <h3 className='text-2xl lg:text-3xl font-bold text-gray-900 leading-tight'>
                                            {item.name}
                                        </h3>
                                        
                                        <p className='text-gray-600 leading-relaxed text-sm lg:text-base'>
                                            {item.description}
                                        </p>
                                        
                                        <div className='grid grid-cols-1 sm:grid-cols-2 gap-3 border-y py-4 my-2 text-xs lg:text-sm'>
                                            <p className='text-gray-800 font-medium'>
                                                📅 Début : <span className="text-gray-500 font-normal">{item.startDate}</span>
                                            </p>
                                            <p className='text-gray-800 font-medium'>
                                                📅 Fin : <span className="text-gray-500 font-normal">{item.endDate}</span>
                                            </p>
                                        </div>
                                        
                                        <button className='bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 self-start shadow-md'>
                                            En savoir plus
                                        </button>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>

                <div className="text-center mt-6">
                    <p className="text-sm font-medium text-gray-500">
                         {currentIndex + 1} / {liste.length}
                    </p>
                </div>
            </div>

            {/* Styles pour personnaliser Swiper */}
            <style jsx global>{`
                .swiper-button-next, .swiper-button-prev {
                    color: #f97316 !important;
                    background: white;
                    width: 50px !important;
                    height: 50px !important;
                    border-radius: 50%;
                    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
                }
                .swiper-button-next:after, .swiper-button-prev:after {
                    font-size: 10px !important;
                }
                .swiper-pagination-bullet-active {
                    background: #f97316 !important;
                }
            `}</style>
        </div>
    )
}

export default New