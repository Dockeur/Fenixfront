import React from 'react'
import Image from 'next/image'
import { MonteCarlo } from 'next/font/google'


import { FaBook, FaBookOpen, FaGlobe, FaPenFancy } from 'react-icons/fa'

const montecarlo = MonteCarlo({
    subsets: ['latin'],
    weight: '400', // Montecarlo n'a souvent qu'un seul poids
    variable: '--font-montecarlo', // Ceci crée une variable CSS pour Tailwind
    preload: false
});

const OjectifAssoSection: React.FC = () => {

    const datas = [
        {
            id: 1,

            image: <FaBook size={40} />,
            description: "Promouvoir et vulgariser le livre , en particulier la production africaine et camerounaise "
        },
        {
            id: 2,
            image: <FaGlobe size={40} />,
            description: "Promouvoir la culture à travers la lecture des œuvres littéraires, par la mise en place des caravanes du livre "
        },
        {
            id: 3,
            image: <FaBookOpen size={40} />,
            description: "sensibiliser les populations, particulièrement les jeunes, sur l’importance de la lecture dans l’éducation et l’information par la création des espaces de lecture "
        },
        {
            id: 4,
            image: <FaPenFancy size={40} />,
            description: "promouvoir la production littéraire par l’organisation des foires du livre, des ateliers d’écriture et des concours de littérature pour jeunes"
        },
    ]
    return (
        <div className='h-auto w-full relative'>
            <div className='w-full md:h-[721px]  h-[910px] bg_gray  '>

                <div className=' w-full h-full   absolute'></div>
                <Image
                    src="/assets/assobook.png"
                    alt="Image de fond pour l'en-tête"
                    priority // Pour les images de l'en-tête, c'est souvent une bonne idée
                    fill // L'image prend 100% de la hauteur et de la largeur du parent relatif
                    className="object-cover" // S'assure que l'image couvre sans être déformée
                />
                <div className='text-white absolute w-full h-full  py-10 md:py-0 flex items-center mx-auto   '>
                    <div className='relative w-full h-full flex flex-col lg:gap-20 gap-10 justify-center container mx-auto  '>
                        <h2 className='md:text-[40px] text-[30px]  font-bold text-center'
                            data-aos="fade-right" data-aos-duration="1000"
                        >Objectifs de notre association</h2>

                        <div className='flex lg:flex-row  flex-col w-full gap-10 lg:gap-0'>

                            <div className=' lg:w-1/2 flex justify-start items-center '
                                data-aos="fade-right" data-aos-duration="1000"
                            >
                                <div className={`w-[466px] lg:h-[224px]  font-montecarlo md:text-[40px] text-[30px] ${montecarlo.variable}`}>
                                    <div className='md:w-[481px] md:h-[314px] relative'>
                                        <Image
                                            src="/assets/cita.png"
                                            alt="Image de fond pour l'en-tête"
                                            priority // Pour les images de l'en-tête, c'est souvent une bonne idée
                                            fill // L'image prend 100% de la hauteur et de la largeur du parent relatif
                                            className="object-cover" // S'assure que l'image couvre sans être déformée
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className='  lg:w-1/2 h-auto  grid md:grid-cols-2 grid-cols-1  md:gap-3 gap-[5%]'>
                                {
                                    datas.map((item) => {
                                        return (
                                            <div key={item.id} className=' lg:h-[230px] h-auto  flex flex-col gap-[7px] rounded-[22px] border-[1px] border-white md:p-3 px-3 py-3'
                                                data-aos="zoom-in" data-aos-duration="1000"
                                            >
                                                <div className='w-full md:h-2/5 '>
                                                    <span className='lg:w-[100px] w-[33px] lg:h-[100px] h-[33px] '>{item.image} </span>
                                                </div>
                                                <div className='w-full md:h-3/5 md:text-[14px] text-[12px] pt-[1%]'>
                                                    {item.description}
                                                </div>
                                            </div>
                                        )
                                    })
                                }
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default OjectifAssoSection
