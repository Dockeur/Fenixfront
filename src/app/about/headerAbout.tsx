import Image from 'next/image'

const HeaderAbout: React.FC = () => {
    return (
        <div className="w-full bg_gray lg:pt-28 pt-20 ">
            <div className="w-full h-[313px] container text-white flex flex-col justify-center gap-6">
                <h1 className="md:text-[48px] text-[30px] font-bold">À Propos de Nous</h1>
                <p className="md:w-[584px] text-[13px]">Découvrez l’histoire de notre maison d’édition dédiée à la promotion des talents littéraires. Nous allions tradition et innovation pour offrir une plateforme aux auteurs et faire découvrir leurs œuvres au monde entier.
                    Notre mission : publier des livres qui inspirent, éduquent, et divertissent.</p>
            </div>
            <div className="w-full h-[510px] relative">
                <Image
                    src="/assets/about.png"
                    alt="Image de fond pour l'en-tête"
                    priority // Pour les images de l'en-tête, c'est souvent une bonne idée
                    fill // L'image prend 100% de la hauteur et de la largeur du parent relatif
                    className="object-cover" // S'assure que l'image couvre sans être déformée
                />
            </div>
        </div>
    )
}

export default HeaderAbout