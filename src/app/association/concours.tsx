'use client'
import Image from 'next/image'

const Concours: React.FC = () => {
    return (
        <div className="w-full h-auto bg-gray-200 flex items-center justify-center">
            <div className="container w-full  py-20 flex flex-col  items-center">
                <p className="text-[11px] font-bold color_orange">Actualités et Projets en Cours</p>
                <h2 className="text-[40px] font-bold">Actualités de l'Association</h2>
                <div className='w-full h-auto'>


                    <div className='flex'>
                        <div className="w-[467px] h-[371px] rounded-[5px] relative">
                            <Image
                                src="/assets/react.png"
                                alt="Image de fond pour l'en-tête"
                                priority // Pour les images de l'en-tête, c'est souvent une bonne idée
                                fill // L'image prend 100% de la hauteur et de la largeur du parent relatif
                                className="object-cover rounded-[5px]" // S'assure que l'image couvre sans être déformée
                            />
                        </div>
                        <div className="w-[467px] h-[371px] bg-white shadow-md rounded-[5px] transform -translate-x-[170px] translate-y-[170px]"></div>
                    </div>
                     <div className='flex'>
                        <div className="w-[467px] h-[371px] rounded-[5px] relative">
                            <Image
                                src="/assets/react.png"
                                alt="Image de fond pour l'en-tête"
                                priority // Pour les images de l'en-tête, c'est souvent une bonne idée
                                fill // L'image prend 100% de la hauteur et de la largeur du parent relatif
                                className="object-cover rounded-[5px]" // S'assure que l'image couvre sans être déformée
                            />
                        </div>
                        <div className="w-[467px] h-[371px] bg-white shadow-md rounded-[5px] transform -translate-x-[170px] translate-y-[170px]"></div>
                    </div>


                </div>
            </div>
        </div>
    )
}
export default Concours