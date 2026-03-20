

"use client";

import { Carousel } from "flowbite-react";
import 'primereact/resources/themes/saga-blue/theme.css'; // Choisissez le thème que vous préférez
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import Image from 'next/image'
import book2Image from '../../../public/assets/book2.png';
import book3Image from '../../../public/assets/book3.png';
import book4Image from '../../../public/assets/book4.png'
import './sections/bestbook.css'
// import 'flowbite/dist/flowbite.css';


const CustomSlider = () => {
    const books = [
        {
            id: 1,
            src: book2Image,
            title: 'RECUEIL DES TEXTES RELATIFS AUX CENTRES DE GESTION AGRÉÉS DU CAMEROUN DE 1996 À 2023',
            description: 'Le présent ouvrage met en lumière une compilation de lois, textes, décrets,circulaires, décisions et autres textes relatifs aux centres de gestion agréés (CGA), car nul n’est censé ignorer la loi. Ces recherches seront utiles aux promoteurs des CGA, à leurs employés, à leurs adhérents, aux porteurs de projets, aux opérateurs économiques, aux chercheurs, etc., dans un contexte où beaucoup estiment que la fiscalité est le premier frein à l’entreprenariat au Cameroun.'
        },
        {
            id: 2,
            src: book3Image,
            title: 'Tout ça pour quelques bonbons',
            description: 'Découvrez les mésaventures de Lollipop, le joli petit papillon attiré par des bonbons,qui manque de se faire avaler par un python après avoir échappé à l’acharnement du moustique et à la rage du chien. '
        },
        {
            id: 3,
            src: book4Image,
            title: 'Vers covidées',
            description: "La présente anthologie est constituée de poèmes lauréats du concours lancé en mai 2020 par l’association internationale Livre Vedette (ALIV). Ce concours a été organisé sous le thème « Écrire sous la dictée du coronavirus». Il s’agissait, pour les candidats de tous bords, écrivains débutants et même confirmés, de participer dans les deux catégories retenues par les organisateurs : la poésie et la nouvelle. Ce recueil comporte vingt-huit poèmes pour un total de seize auteurs de cinq nationalités différentes : France, Irsaël, Cameroun, République démocratique du Congo, Algérie, Maroc, Côte d’Ivoire, Madagascar. Chaque poème, au moyen des techniques de versification classique ou moderne, constitue ainsi un cri de révolte, un chant de consolation ou un moyen de résilience face à la situation pandémique critique."
        },
    ];


    return (


        <div className='w-full h-auto relative graybackcolor'>
            <div className='container h-full flex flex-col pt-0 mx-auto relative'>

                {/* <div className='lg:block hidden'>
                    <h2 className='text-[40px] font-bold text-white'
                        data-aos="fade-right"
                    >05 top meilleur livre</h2>
                </div> */}
                <div className="h-[700px]  xl:h-[600px] h-[400px] relative flex flex-col items-center justify-center py-20">
                    <Carousel
                        indicators={false}
                        className="w-full"
                    >
                        {books.map((book) => (
                            <div key={book.id} className="w-full h-auto flex md:flex-row flex-col items-center justify-center gap-6 lg:gap-0">
                                <div className='md:w-[40%] h-full'>
                                    <Image
                                        src={book.src}
                                        alt="Image de fond pour l'en-tête"
                                        priority // Pour les images de l'en-tête, c'est souvent une bonne idée
                                        fill // L'image prend 100% de la hauteur et de la largeur du parent relatif
                                        className="lg:w-[309px]  xl:h-full h-[350px] object-cover" // S'assure que l'image couvre sans être déformée
                                    />
                                    {/* <img src={book.src} alt={book.title} className="lg:w-[309px]  xl:h-full h-[350px] object-cover" /> */}
                                </div>
                                <div className="flex flex-col gap-5 h-[212px] md:w-[60%]">
                                    <h2 className="md:text-[23px] text-[16px] text-white font-bold">{book.title}</h2>
                                    <p className="text-white md:text-[13px] text-[10px]">{book.description}</p>
                                    {/* <button className="px-[12px] py-[10px] yellowbackcolor rounded-[5px] w-[134px] h-[42px]">
                                    En savoir plus
                                </button> */}
                                </div>
                            </div>
                        ))}
                    </Carousel>
                </div>

            </div>

        </div>





    );
};

export default CustomSlider;