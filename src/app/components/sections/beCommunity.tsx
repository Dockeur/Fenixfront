import Image from 'next/image'
import CommunityCard from '../communityCard'


const BeCommunity: React.FC = () => {

  const elementcommunity = [
    {
      id: 1,
      border: "border-gray-300",
      bg: "",
      textColor: "",
      title: "Fais entendre ta voix.",
      img: "Group.png",
      description: "Notre plateforme te permet de publier facilement tes œuvres et d’atteindre des lecteurs passionnés partout dans le monde.",
    },
    {
      id: 2,
      border: "border-gray-300",
      bg: "bg_gray",
      textColor: "text-white",
      title: "Lis autrement.",
      img: "Group2.png.png",
      description: "Accède à une bibliothèque riche en œuvres originales, africaines et universelles, pensées pour inspirer et nourrir ton esprit.",
    },
    {
      id: 3,
      border: "border-gray-300",
      bg: "bg_orange",
      textColor: "text-white",
      title: "Partage, échange, grandis.",
      img: "Groupe3.png",
      description: "Intègre un réseau bienveillant où les écrivains, lecteurs et éditeurs s’entraident pour progresser ensemble.",
    },
    {
      id: 4,
      border: "border-gray-300",
      bg: "",
      textColor: "",
      title: "Sois vu, sois lu.",
      img: "Groupe4.png",
      description: "Nous t’aidons à promouvoir ton livre grâce à nos outils de visibilité, de communication et de distribution digitale.",
    },
  ]
  return (
    <div className="w-full h-auto">
      <div className="w-full h-auto container py-20 flex flex-col justify-center items-center gap-10">
        <h2 className="md:text-[40px] text-[30px] font-bold text-center font-semibold lg:w-[954px]">Fais partie d’une communauté qui écrit, partage et évolue ensemble</h2>

        <div className="w-full h-auto flex md:flex-row flex-col gap-10">
          <div className="md:w-[40%] h-[584px] relative">
            <Image
              src="/assets/im1.png"
              alt="Image de fond pour l'en-tête"
              priority // Pour les images de l'en-tête, c'est souvent une bonne idée
              fill // L'image prend 100% de la hauteur et de la largeur du parent relatif
              className="object-cover rounded-[10px]" // S'assure que l'image couvre sans être déformée
            />
          </div>
          <div className="md:w-[60%] md:h-[584px] grid md:grid-cols-2 gap-5">
            {
              elementcommunity.map((item) => {
                return (
                  <CommunityCard
                    border={item.border}
                    bg={item.bg}
                    textColor={item.textColor}
                    title={item.title}
                    img={item.img}
                    description={item.description}
                    key={item.id}
                  />
                )
              })
            }


          </div>
        </div>
      </div>
    </div>
  )
}

export default BeCommunity