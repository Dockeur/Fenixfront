'use client'
import Image from 'next/image'

const History: React.FC = () => {
    return (
        <div className="w-full md:h-[583px] bg-gray-200 ">
            <div className="w-full h-full flex lg:flex-row flex-col gap-10 lg:gap-0 container  py-20 items-center justify-center">
                <div className="lg:w-1/2 h-full flex flex-col justify-center">
                    <div className="md:w-[565px] h-[324px] bg-white shadow-sm flex justify-center items-center">
                        <Image
                            src="/assets/alvi.png"
                            alt="Image de fond pour l'en-tête"
                            width={324}
                            height={324}
                            className="object-cover" // S'assure que l'image couvre sans être déformée
                        />
                    </div>
                </div>
                <div className="lg:w-1/2 h-full flex flex-col justify-center gap-8 ">
                    <h2 className="text-[40px] font-bold">Notre <span className="color_gray">Histoire</span> </h2>
                    <p className="text-[13px] font-[400]">
                        L’association Livre Voyageur est régie par la loi n° 90/053 du 19 décembre 1990 portant liberté d’association au Cameroun.
                        Son siège social est fixé à Douala-AKWA B.P 01 : Email : fenixeditions1@gmail.com il peut être transféré en tout autre endroit par décision de l’assemblée générale.
                        Le but de l’association est de vulgariser le livre et réinventer le plaisir de lire en Afrique en général et au Cameroun en particulier afin de susciter davantage un engouement effectif, massif et compétitif pour la lecture en milieu social, scolaire, universitaire, pénitentiaire, rural ou urbain, etc.

                    </p>
                </div>
            </div>
        </div>
    )
}

export default History