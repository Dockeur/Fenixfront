import React from 'react'
import Image from 'next/image'
import { FaBook, FaBookOpen, FaGlobe, FaPenFancy } from 'react-icons/fa'

const OjectifAssoSection: React.FC = () => {
    const datas = [
        {
            id: 1,
            icon: <FaBook size={28} />,
            title: "Production africaine",
            description: "Promouvoir et vulgariser le livre, en particulier la production africaine et camerounaise"
        },
        {
            id: 2,
            icon: <FaGlobe size={28} />,
            title: "Culture & Lecture",
            description: "Promouvoir la culture à travers la lecture des œuvres littéraires, par la mise en place des caravanes du livre"
        },
        {
            id: 3,
            icon: <FaBookOpen size={28} />,
            title: "Sensibilisation",
            description: "Sensibiliser les populations, particulièrement les jeunes, sur l'importance de la lecture dans l'éducation et l'information"
        },
        {
            id: 4,
            icon: <FaPenFancy size={28} />,
            title: "Production littéraire",
            description: "Promouvoir la production littéraire par l'organisation des foires du livre, des ateliers d'écriture et des concours"
        },
    ]

    return (
        <div className="w-full relative">
            <div className="w-full min-h-[700px] bg_gray relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[var(--fenix-orange)]/10 rounded-full blur-3xl"></div>
                </div>
                <div className="absolute inset-0">
                    <Image
                        src="/assets/assobook.png"
                        alt=""
                        priority
                        fill
                        unoptimized
                        className="object-cover opacity-20"
                    />
                </div>
                <div className="relative z-10 w-full h-full py-16 lg:py-24 flex items-center">
                    <div className="container mx-auto px-6 space-y-16">
                        <div className="text-center space-y-4">
                            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-5 py-2 text-sm font-medium text-white">
                                Nos objectifs
                            </div>
                            <h2 className="text-3xl lg:text-5xl font-extrabold text-white">
                                Objectifs de notre association
                            </h2>
                        </div>
                        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
                            <div className="flex-1 hidden lg:block">
                                <div className="relative w-full max-w-[420px] aspect-square rounded-2xl overflow-hidden shadow-2xl mx-auto">
                                    <Image
                                        src="/assets/cita.png"
                                        alt="Citation"
                                        fill
                                        unoptimized
                                        className="object-cover"
                                    />
                                </div>
                            </div>
                            <div className="flex-1 grid sm:grid-cols-2 gap-5">
                                {datas.map((item) => (
                                    <div key={item.id}
                                        className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 space-y-4 hover:bg-white/15 transition-all duration-300 hover:-translate-y-1">
                                        <div className="w-14 h-14 bg-[var(--fenix-orange)] rounded-xl flex items-center justify-center text-white shadow-lg shadow-[var(--fenix-orange)]/30">
                                            {item.icon}
                                        </div>
                                        <h3 className="text-white font-bold text-lg">{item.title}</h3>
                                        <p className="text-white/70 text-sm leading-relaxed">{item.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default OjectifAssoSection
