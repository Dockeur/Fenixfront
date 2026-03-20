
import Image from 'next/image'
import BookComponent from '../components/bookComponenet';

const Biography: React.FC = () => {
    return (
        <div className="w-full h-auto bg-[#F4F4F4]">
            <div className="w-ful h-auto container py-14">
                <div className="w-full md:h-[348px] h-auto flex md:flex-row flex-col justify-between">
                    <div className="md:w-1/2 h-full ">
                        Hamed Abdel-Samad, essayiste, romancière,
                        femme de télévision et de radio, auteure primée de
                        nombreux ouvrages, nous a livré, avec La voyageuse de nuit, un grand récit personnel sur l’âge et le temps.
                        Derniers livres publiés : Agnès Varda (Gallimard) et Retenir la vie (Bouquins)
                    </div>
                    <div className='w-[100px] h-[100px] relative mb-10 mt-5 md:hidden'>
                        <Image
                            src="/assets/hearderback.jpg"
                            alt="Image de fond pour l'en-tête"
                            priority // Pour les images de l'en-tête, c'est souvent une bonne idée
                            fill // L'image prend 100% de la hauteur et de la largeur du parent relatif
                            className="object-cover rounded-[5px] " // S'assure que l'image couvre sans être déformée
                        />
                    </div>
                    <div className="md:w-1/2 h-full relative flex justify-end  ">
                        <div className="w-[292px] h-full relative md:transform md:-translate-y-[230px] md:flex  hidden">
                            <Image
                                src="/assets/hearderback.jpg"
                                alt="Image de fond pour l'en-tête"
                                priority // Pour les images de l'en-tête, c'est souvent une bonne idée
                                fill // L'image prend 100% de la hauteur et de la largeur du parent relatif
                                className="object-cover rounded-[5px] " // S'assure que l'image couvre sans être déformée
                            />
                        </div>
                    </div>
                </div>
                <div className='w-full h-auto flex flex-col gap-14'>
                    <h2 className='md:text-[40px] text-[30px] font-bold'>Bibliographie</h2>
                    <div className='w-full grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5'>
                        
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Biography