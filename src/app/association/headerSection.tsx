'use client'
import Image from 'next/image'


const HeaderSection: React.FC = () => {
    return (
        <div className="w-full md:h-[650px] ">
            <div className="w-full h-full flex md:flex-row flex-col  bg_gray gap-8 ">
                <div className="md:w-1/2 h-full flex flex-col lg:pl-[12%] md:pl-[7%] px-16 md:px-0  text-white gap-8 lg:py-24  md:py-8 py-16">
                    <h1 className='font-bold md:text-[48px] text-[35px] mt-20'>Découvrez l'âme de
                        notre association</h1>
                        <p className='font-[400] text-[13px]'>
                             Plongez au cœur de notre engagement ! Notre association œuvre sans relâche pour
  promouvoir la culture, l'éducation et l'épanouissement des talents littéraires. 
      À travers des projets innovants, des événements inspirants et des initiatives solidaires,
      nous nous efforçons de créer un impact réel et durable dans la communauté. 
               Explorez notre histoire, nos objectifs et les nombreuses activités qui font 
             de nous un acteur clé du développement culturel. Ensemble, écrivons l’avenir</p>
                            <button className='font-bold px-[10px] py-[12px] bg_orange w-[289px] rounded-full' >Contactez-nous dès maintenant</button>
                </div>
                <div className="md:w-1/2 px-16 md:px-0 h-full md:flex hidden relative ">
                    <Image
                        src="/assets/com.png"
                        alt="Image de fond pour l'en-tête"
                        priority // Pour les images de l'en-tête, c'est souvent une bonne idée
                        fill // L'image prend 100% de la hauteur et de la largeur du parent relatif
                        className="object-cover" // S'assure que l'image couvre sans être déformée
                    />
                </div>
            </div>
        </div>
    )
}

export default HeaderSection