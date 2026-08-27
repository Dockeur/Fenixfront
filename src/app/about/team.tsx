import Image from 'next/image'
import team4 from "../../../public/assets/com.jpg"
import team3 from "../../../public/assets/graphiste.jpg"
import team2 from "../../../public/assets/resauteur.jpeg"
import team1 from "../../../public/assets/armel.png"
import team5 from "../../../public/assets/blanc.jpeg"

const Team: React.FC = () => {
    const team = [
        { id: 1, image: team5, title: "Liliana Fosalau", description: "Directrice éditoriale" },
        { id: 2, image: team1, title: "Jovensel Ngamaleu", description: "Directeur éditorial adjoint" },
        { id: 3, image: team2, title: "Manuella Weledjou", description: "Responsable des relations avec les auteurs" },
        { id: 4, image: team3, title: "Max Boumsong", description: "Graphiste et Maquettiste" },
        { id: 5, image: team4, title: "Amanda Ongbassilek", description: "Chargée de communication" },
    ]

    return (
        <div className="w-full bg-[var(--fenix-sand)] py-20 lg:py-28">
            <div className="container mx-auto px-6 space-y-16">
                <div className="text-center space-y-4">
                    <div className="inline-flex items-center gap-2 bg-[var(--fenix-blue)]/10 text-[var(--fenix-blue)] rounded-full px-5 py-2 text-sm font-semibold">
                        Notre équipe
                    </div>
                    <h2 className="text-3xl lg:text-5xl font-extrabold text-[var(--fenix-text)]">
                        Notre Équipe Passionnée
                    </h2>
                    <p className="text-[var(--fenix-muted)] max-w-2xl mx-auto">
                        Découvrez les visages qui, au quotidien, travaillent avec passion pour faire rayonner la littérature.
                    </p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8">
                    {team.map((item, index) => (
                        <div key={item.id}
                            className="flex flex-col items-center text-center group"
                            data-aos="zoom-in"
                            data-aos-delay={index * 150}
                            data-aos-duration="800">
                            <div className="relative w-32 h-32 lg:w-40 lg:h-40 rounded-full overflow-hidden shadow-lg border-4 border-white group-hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    unoptimized
                                    className="object-cover"
                                />
                            </div>
                            <div className="mt-4 space-y-1">
                                <h3 className="font-bold text-sm lg:text-base text-[var(--fenix-text)]">{item.title}</h3>
                                <p className="text-xs text-[var(--fenix-muted)]">{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Team
