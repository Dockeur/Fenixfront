
"use client"

import Image from 'next/image'


import { Swiper, SwiperSlide } from 'swiper/react';

// 2. Importez les modules nécessaires (comme Autoplay, Pagination, Navigation)
import { Autoplay, Pagination, Navigation } from 'swiper/modules'

const Choice: React.FC = () => {
    return (
        <div className="w-full h-auto">
            <div className="w-full h-auto container flex flex-col items-center justify-center pt-20 ">
                <h2 className="font-[600] lg:text-[40px] text-[24px] font-bold lg:w-1/2 text-center">Ils nous ont choisir pour éditer
                    leurs livres</h2>
            </div>
            <div className="py-20 w-full">

                <Swiper
                    // 3. Ajoutez les modules que vous souhaitez utiliser
                    modules={[Autoplay, Pagination, Navigation]}

                    // 4. Configurez le module Autoplay
                    autoplay={{
                        delay: 1500, // Le temps entre chaque slide (en millisecondes)
                        disableOnInteraction: false, // Continue le défilement après une interaction utilisateur
                    }}

                    // 1. Définir une configuration par défaut (pour les écrans larges)
                    slidesPerView={40}
                    spaceBetween={30}

                    // 2. Définir les points d'arrêt (Breakpoints)
                    breakpoints={{
                        // Lorsque la largeur de l'écran est >= 0px (mobile par défaut)
                        0: {
                            slidesPerView: 1, // Une seule slide visible
                            spaceBetween: 10,
                        },
                        // Lorsque la largeur de l'écran est >= 768px (tablette)
                        768: {
                            slidesPerView: 2, // Deux slides visibles
                            spaceBetween: 20,
                        },
                        // Lorsque la largeur de l'écran est >= 1024px (desktop)
                        1024: {
                            slidesPerView: 4, // Trois slides visibles (reprend la valeur par défaut si non spécifié)
                            spaceBetween: 30,
                        },
                    }}
                    navigation={false} // Affiche les flèches de navigation
                    // pagination={{ clickable: false }} // Affiche la pagination (les petits points)
                    loop={true} // Permet de boucler le carrousel (revient au début après la dernière slide)

                    style={{ width: '100%', display: "flex", justifyItems: "center", alignItems: "center" }}
                >
                    {/* Les composants SwiperSlide sont les éléments du carrousel */}
                    <SwiperSlide >
                        <div className="w-[369px] h-[231px] rounded-[10px] border border-gray-300 px-6 py-10 flex flex-col justify-between">
                            <div className="text-[13px] font-[500]">
                                Les cours sur le développement web sont clairs et pratiques. Ce que j’ai appris m’a permis de créer mon tout premier site web professionnel.
                            </div>
                            <div className="flex flex-row gap-5 items-center">
                                <div className="w-[61px] h-[61px] bg_orange rounded-full relative">
                                    <Image
                                        src="/assets/partner.png"
                                        alt="Image de fond pour l'en-tête"
                                        priority // Pour les images de l'en-tête, c'est souvent une bonne idée
                                        fill // L'image prend 100% de la hauteur et de la largeur du parent relatif
                                        className="object-cover" // S'assure que l'image couvre sans être déformée
                                    />
                                </div>
                                <div className="text-[13px] flex flex-col gap-1">
                                    <p className="font-bold"> Junior Mbappe</p>
                                    <p>Étudiant en informatique</p>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide >
                        <div className="w-[369px] h-[231px] rounded-[10px] border border-gray-300 px-6 py-10 flex flex-col justify-between">
                            <div className="text-[13px] font-[500]">
                                Les cours sur le développement web sont clairs et pratiques. Ce que j’ai appris m’a permis de créer mon tout premier site web professionnel.
                            </div>
                            <div className="flex flex-row gap-5 items-center">
                                <div className="w-[61px] h-[61px] bg_orange rounded-full relative">
                                    <Image
                                        src="/assets/partner.png"
                                        alt="Image de fond pour l'en-tête"
                                        priority // Pour les images de l'en-tête, c'est souvent une bonne idée
                                        fill // L'image prend 100% de la hauteur et de la largeur du parent relatif
                                        className="object-cover" // S'assure que l'image couvre sans être déformée
                                    />
                                </div>
                                <div className="text-[13px] flex flex-col gap-1">
                                    <p className="font-bold"> Junior Mbappe</p>
                                    <p>Étudiant en informatique</p>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide >
                        <div className="w-[369px] h-[231px] rounded-[10px] border border-gray-300 px-6 py-10 flex flex-col justify-between">
                            <div className="text-[13px] font-[500]">
                                Les cours sur le développement web sont clairs et pratiques. Ce que j’ai appris m’a permis de créer mon tout premier site web professionnel.
                            </div>
                            <div className="flex flex-row gap-5 items-center">
                                <div className="w-[61px] h-[61px] bg_orange rounded-full relative">
                                    <Image
                                        src="/assets/partner.png"
                                        alt="Image de fond pour l'en-tête"
                                        priority // Pour les images de l'en-tête, c'est souvent une bonne idée
                                        fill // L'image prend 100% de la hauteur et de la largeur du parent relatif
                                        className="object-cover" // S'assure que l'image couvre sans être déformée
                                    />
                                </div>
                                <div className="text-[13px] flex flex-col gap-1">
                                    <p className="font-bold"> Junior Mbappe</p>
                                    <p>Étudiant en informatique</p>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide >
                        <div className="w-[369px] h-[231px] rounded-[10px] border border-gray-300 px-6 py-10 flex flex-col justify-between">
                            <div className="text-[13px] font-[500]">
                                Les cours sur le développement web sont clairs et pratiques. Ce que j’ai appris m’a permis de créer mon tout premier site web professionnel.
                            </div>
                            <div className="flex flex-row gap-5 items-center">
                                <div className="w-[61px] h-[61px] bg_orange rounded-full relative">
                                    <Image
                                        src="/assets/partner.png"
                                        alt="Image de fond pour l'en-tête"
                                        priority // Pour les images de l'en-tête, c'est souvent une bonne idée
                                        fill // L'image prend 100% de la hauteur et de la largeur du parent relatif
                                        className="object-cover" // S'assure que l'image couvre sans être déformée
                                    />
                                </div>
                                <div className="text-[13px] flex flex-col gap-1">
                                    <p className="font-bold"> Junior Mbappe</p>
                                    <p>Étudiant en informatique</p>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide >
                        <div className="w-[369px] h-[231px] rounded-[10px] border border-gray-300 px-6 py-10 flex flex-col justify-between">
                            <div className="text-[13px] font-[500]">
                                Les cours sur le développement web sont clairs et pratiques. Ce que j’ai appris m’a permis de créer mon tout premier site web professionnel.
                            </div>
                            <div className="flex flex-row gap-5 items-center">
                                <div className="w-[61px] h-[61px] bg_orange rounded-full relative">
                                    <Image
                                        src="/assets/partner.png"
                                        alt="Image de fond pour l'en-tête"
                                        priority // Pour les images de l'en-tête, c'est souvent une bonne idée
                                        fill // L'image prend 100% de la hauteur et de la largeur du parent relatif
                                        className="object-cover" // S'assure que l'image couvre sans être déformée
                                    />
                                </div>
                                <div className="text-[13px] flex flex-col gap-1">
                                    <p className="font-bold"> Junior Mbappe</p>
                                    <p>Étudiant en informatique</p>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                </Swiper>


            </div>
        </div>
    )
}

export default Choice