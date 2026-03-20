
import Image from 'next/image'
import team4 from "../../../public/assets/com.jpg"
import team3 from "../../../public/assets/graphiste.jpg"
import team2 from "../../../public/assets/resauteur.jpeg"
import team1 from "../../../public/assets/armel.png"
import team5 from "../../../public/assets/blanc.jpeg"

const Team: React.FC = () => {

       const team = [
        {
            id: 1,
            image: team5,
            title: " Liliana Fosalau",
            description: "Directrice éditoriale"
        },
        {
            id: 2,
            image: team1,
            title: " Jovensel Ngamaleu",
            description: "Directeur éditorial adjoint"
        },
       
        {
            id: 3,
            image: team2,
            title: " Manuella Weledjou",
            description: "Responsable des relations avec les auteurs"
        },
        {
            id: 4,
            image: team3,
            title: "Max Boumsong",
            description: "Graphiste et Maquettiste"
        },
        {
            id: 5,
            image: team4,
            title: "Amanda Ongbassilek",
            description: "Chargée de communication"
        },
    ]

    return (
        <div className="w-full h-auto py-20 bg-white">
            <div className="w-full h-auto container flex flex-col items-center justify-center gap-3">
                <h2 className="text-[33px] font-bold text-center">Notre Équipe Passionnée</h2>
                <p className="text-[13px]  text-center">Découvrez les visages qui, au quotidien, travaillent avec passion pour faire rayonner la littérature.</p>
               
               
   <div className='w-full h-auto flex flex-wrap gap-5 pb-10 container justify-center mx-auto'>
                            {
                                team.map((item, index) => {
                                    return (
                                        <div className='h-[258px] md:w-[150px] w-[130px]  cursor-pointer  flex flex-col justify-center items-center transform transition-transform duration-300 hover:scale-105' key={item.id}
                                            data-aos="zoom-in" // Animation de zoom
                                            data-aos-delay={index * 200}
                                            data-aos-duration="1000"
                                        >
                                            <div className=' md:h-[120px]  h-[120px] w-[120px]   rounded-full relative'>
                                                     <Image
                                    src={item.image}
                                    alt="Image de fond pour l'en-tête"
                                    priority // Pour les images de l'en-tête, c'est souvent une bonne idée
                                    fill // L'image prend 100% de la hauteur et de la largeur du parent relatif
                                    className="object-cover rounded-full" // S'assure que l'image couvre sans être déformée
                                />
                                                
                                            </div>
                                            <div className='flex flex-col items-center justify-center'>
                                                <p className='font-bold text-center text-[14px]'>{item.title}</p>
                                                <p className='text-center text-[11px]'>{item.description}</p>
                                            </div>
                                        </div>
                                    )
                                })
                            }
                        </div>

            </div>
        </div>
    )
}

export default Team