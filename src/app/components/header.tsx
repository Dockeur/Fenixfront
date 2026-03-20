import React from 'react';
import Image from 'next/image'
import CustomButton from './button';

const Hearder: React.FC = () => {
    return (
        <div className="relative h-[744px] w-full overflow-hidden">
            <Image
                src="/assets/hearderback.jpg"
                alt="Image de fond pour l'en-tête"
                priority // Pour les images de l'en-tête, c'est souvent une bonne idée
                fill // L'image prend 100% de la hauteur et de la largeur du parent relatif
                className="object-cover" // S'assure que l'image couvre sans être déformée
            />
            <div
                className="absolute inset-0 bg_orange opacity-[95%] flex items-center justify-center"
            />

            <div className="absolute inset-0 flex flex-col h-full items-center  justify-center  text-center text-white relative z-10 container ">
                <div className='lg:w-[954px] flex flex-col items-center gap-6'>
                    <div className='text-white border p-4 lg:w-[460px] flex items-center justify-between border-dotted rounded-full h-[35px]'>
                        <Image
                            src="/assets/Vector.png"
                            width={5}
                            height={5}
                            alt="Image de fond pour l'en-tête"
                            className="w-5 h-5 mr-2"
                        />
                        <span className='text-[11px] font-400' >La référence éditoriale pour auteurs et lecteurs africains.</span>
                        <Image
                            src="/assets/Vector.png"
                            width={5}
                            height={5}
                            alt="Image de fond pour l'en-tête"
                            className="w-5 h-5 mr-2"
                        />
                    </div>
                    <h1
                        className='font-bold text-white lg:text-[48px] md:text-[35px] text-[28px]'
                    >La maison d’édition qui t’inspire, te publie et te fait grandir à travers
                        les mots.</h1>
                    <p className='font-medium text-[13px]'>Rejoins Éditions Lumière, la maison d’édition qui révèle les talents et rend la lecture accessible à tous. Découvre, lis et publie tes œuvres sur une plateforme où chaque mot compte et chaque auteur trouve sa voix.</p>
                    
                        <div className='flex md:flex-row flex-col justify-center gap-4'>
                            <CustomButton
                                backgroundColor="bg_gray"
                                borderColor="border-[#357E96]"
                                textColor=""
                                hoverBgColor=""
                                hoverTextColor=""
                                buttonText='Découvrez nos livres'
                                lien="/livre"
                            />
                            <CustomButton
                                backgroundColor=""
                                borderColor=""
                                textColor=""
                                hoverBgColor=""
                                hoverTextColor=""
                                buttonText='Contactez-nous'
                                lien="/contact"
                            />
                        </div>
                        
                </div>
            </div>
        </div>  
    );  
};

export default Hearder;