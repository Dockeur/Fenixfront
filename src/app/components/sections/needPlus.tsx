import CustomButton from "../button";
import Image from 'next/image'


const NeedPlus: React.FC = () => {
    return (
        <div className="w-full h-auto">
            <div className="w-full h-auto container flex items-center justify-center py-20 ">
                <div className="w-[954px] md:h-[338px] h-auto md:py-0 py-10 rounded-[10px] shadow-sm border border-gray-300 flex flex-col items-center justify-center gap-5 ">
                    <div className="flex items-center">
                        <div className="w-[57px] h-[57px] rounded-full border-2 transform translate-x-2 border-[#FF7B00] relative">
                            <Image
                                src="/assets/Ellipse2.png"
                                alt="Image de fond pour l'en-tête"
                                priority // Pour les images de l'en-tête, c'est souvent une bonne idée
                                fill // L'image prend 100% de la hauteur et de la largeur du parent relatif
                                className="object-cover" // S'assure que l'image couvre sans être déformée
                            />
                        </div>
                        <div className="w-[88px] h-[88px] rounded-full border-2 border-[#FF7B00] relative">
                            <Image
                                src="/assets/Ellipse1.png"
                                alt="Image de fond pour l'en-tête"
                                priority // Pour les images de l'en-tête, c'est souvent une bonne idée
                                fill // L'image prend 100% de la hauteur et de la largeur du parent relatif
                                className="object-cover" // S'assure que l'image couvre sans être déformée
                            />
                        </div>
                    </div>
                    <div className="text-center flex flex-col gap-5 items-center justify-center">
                        <p className="text-[28px] font-[600]">Besoin d'aide supplémentaire ?</p>
                        <p className="text-[13px] font-[400]">Si vous avez encore des questions ou ne trouvez pas la réponse dans notre FAQ, n'hésitez pas à nous contacter.</p>
                    </div>
                    <div>
                        <CustomButton
                            backgroundColor="bg_orange"
                            borderColor="border-[#FF7B00]"
                            textColor="text-white"
                            hoverBgColor=""
                            hoverTextColor=""
                            buttonText='Contactez-nous'
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default NeedPlus