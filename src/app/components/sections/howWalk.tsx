import CustomButton from "../button"
import CommunityCard from "../communityCard"

const HowWalk: React.FC = () => {

    const elementcommunity = [
        {
            id: 1,
            border: "border-white",
            bg: "",
            textColor: "text-white",
            title: "Soumets ton manuscrit",
            img: "com1 (1).png",
            description: "Partage ton histoire avec nous. Envoie ton manuscrit via notre plateforme en ligne. Notre équipe lit chaque œuvre avec attention et te fait un retour personnalisé.",
        },
        {
            id: 2,
            border: "border-white",
            bg: "",
            textColor: "text-white",
            title: "Lis autrement.",
            img: "com3 (3).png",
            description: "Perfectionne ton livre. Nos éditeurs, correcteurs et graphistes t’accompagnent pour améliorer ton texte, ton style et la mise en forme de ton ouvrage.",
        },
        {
            id: 3,
            border: "border-white",
            bg: "",
            textColor: "text-white",
            title: "Partage, échange, grandis.",
            img: "com2 (2).png",
            description: "Fais découvrir ton œuvre au monde. Ton livre est publié sur notre boutique en ligne et nos canaux partenaires, prêt à toucher des lecteurs partout.",
        },

    ]
    return (
        <div className="w-full lg:h-[710px] bg_gray">
            <div className="w-full h-full container flex flex-col gap-5 lg:gap-0 items-center justify-between py-16">
                <h2 className="font-[600] text-[40px] text-center text-white">Comment ça marche ?</h2>
                <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-10">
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

                    <p className="text-[13px] font-[400] text-white lg:w-[954] text-center">Chez Fénix, tout commence avec ta passion pour les mots. Notre processus simple et humain te guide pas à pas  de la création à la publication  pour que ton œuvre voie le jour dans les meilleures conditions.</p>
                    <CustomButton
                        backgroundColor="bg_orange"
                        borderColor="border-[#357E96]"
                        textColor="text-white"
                        hoverBgColor=""
                        hoverTextColor=""
                        buttonText='Soumettre un manuscrit'
                    />
            </div>
        </div>
    )
}

export default HowWalk