"use client";
import Image from 'next/image'


const QuestionOrProject: React.FC = () => {
    return (
        <div className="w-full h-[576px] relative flex items-center justify-center">

            <div className="w-full h-full absolute">
                <Image
                    src="/assets/pro.png"
                    alt="Image de fond pour l'en-tête"
                    priority // Pour les images de l'en-tête, c'est souvent une bonne idée
                    fill // L'image prend 100% de la hauteur et de la largeur du parent relatif
                    className="object-cover" // S'assure que l'image couvre sans être déformée
                />
            </div>
            <div className="w-full h-full  container absolute  flex items-center ">
                <div className='w-[467px] h-[363px] bg-white rounded-[5px] py-14 px-8 flex flex-col justify-between'>
                    <h3 className='text-[33px] font-bold'>Une question ou un projet en tête ?</h3>
                    <p className='text-[13px] font-[400]'>Contactez-nous dès maintenant pour en savoir plus
                        ou collaborer avec nous !</p>
                    <button className='w-[181px] px-[25px] py-[12px] bg_orange rounded-[5px] text-white font-bold'>Nous Contacter</button>
                </div>
            </div>
        </div>
    )
}

export default QuestionOrProject