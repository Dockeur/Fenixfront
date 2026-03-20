
"use client";
import { Accordion, AccordionTab } from 'primereact/accordion';
import { useState } from 'react';
import './bestbook.css'


const Question: React.FC = () => {

    const [activeIndex, setActiveIndex] = useState(null);
    const handleTabChange = (index: any) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    const toggleIcon = (index: any) => {
        return activeIndex === index ? 'icon-minus' : 'icon-plus';
    };

    const renderIcon = (index: any) => {
        return (
            <span className="text-3xl">
                {activeIndex === index ? '-' : '+'}
            </span>
        );
    };

    return (
        <div className='w-full  h-auto  md:pt-20   py-10 flex flex-col justify-center mx-auto items-center md:gap-20 gap-10'>

            <div id="questions" className='w-full flex flex-col justify-center items-center container'>
                <div className='text-center flex flex-col gap-4  w-full flex flex-col justify-center items-center'>
                    <p className='lg:text-[40px] text-[24px] font-bold lg:w-1/2' data-aos="zoom-in"
                    >Tout ce que tu dois savoir
                        avant de te lancer.</p>
                    <p className='text-[13px] font-[400] text-center '
                        data-aos="zoom-in"
                    >Nous avons rassemblé les réponses aux questions les plus fréquentes sur la publication, la lecture et le fonctionnement de notre plateforme.
                    </p>
                </div>
            </div>

            <div className='w-full  flex justify-center container ' >
               <div className='w-full '>
                 <Accordion activeIndex={activeIndex} onTabChange={(e) => handleTabChange(e.index)} className='lg:w-full w-full '>
                    <AccordionTab
                        header={
                            <div className=" py-4 border-black border-opacity-50  flex justify-between">
                                <span className="header-text lg:text-[16px] text-[13px] font-bold">
                                   Comment soumettre mon manuscrit à la maison d’édition ?
                                </span>
                                {renderIcon(0)}
                            </div>
                        }
                        className='w-full'
                    >
                        <p className="ml-2 text-justify py-3 lg:text-[16px] text-[13px]">
                           Vous pouvez soumettre votre manuscrit via notre page dédiée
                 "Soumettre un manuscrit". Remplissez le formulaire en ligne et téléchargez votre fichier.
                 Nous vous répondrons après une analyse approfondie.                     </p>

                    </AccordionTab>

                    <AccordionTab
                        header={
                            <div className="header-container py-4   flex justify-between">
                                <span className="header-text lg:text-[16px] text-[13px] font-bold">
                                    Où puis-je acheter les livres publiés par votre maison d’édition ?
                                </span>
                                <span className={`header-icon ${toggleIcon(1)}`}></span>
                                {renderIcon(1)}
                            </div>
                        }
                    >
                        <p className="ml-2 text-justify py-3 lg:text-[16px] text-[13px]">
                                     Nos livres sont disponibles sur notre boutique en ligne, accessibles depuis la section "livres". Vous pouvez également les trouver dans les librairies partenaires.
                       </p>
                    </AccordionTab>

                    <AccordionTab
                        header={
                            <div className="header-container  py-4 border-black  border-opacity-50 flex justify-between">
                                <span className="header-text lg:text-[16px] text-[13px] font-bold">
                                  Puis-je collaborer avec votre maison d’édition pour un projet particulier ?
                                </span>
                                <span className={`header-icon ${toggleIcon(2)}`}></span>
                                {renderIcon(2)}
                            </div>
                        }
                    >
                        <p className="ml-2 text-justify py-3 lg:text-[16px] text-[13px]">
                             Absolument ! Nous sommes toujours 
                ouverts à de nouvelles collaborations. 
                Contactez-nous via la page "Contact" pour discuter de votre projet.                    </p>
                    </AccordionTab>

                    <AccordionTab
                        header={
                            <div className="header-container  py-4 border-black  border-opacity-50 flex justify-between">
                                <span className="header-text lg:text-[16px] text-[13px] font-bold">
                                   Comment rester informé de vos nouveautés et événements ?
                                </span>
                                <span className={`header-icon ${toggleIcon(3)}`}></span>
                                {renderIcon(3)}
                            </div>
                        }
                    >
                        <p className="ml-2 text-justify py-3 lg:text-[16px] text-[13px]">
                            Inscrivez-vous à notre newsletter via le formulaire en bas 
                de la page d’accueil ou suivez-nous sur nos réseaux sociaux
                 pour ne rien manquer !                       </p>
                    </AccordionTab>
                   
                </Accordion>
               </div>
            </div>


        

        </div>
    )
}

export default Question