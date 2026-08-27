'use client'
import Image from 'next/image'

const History: React.FC = () => {
    return (
        <div id="histoire" className="w-full bg-white py-20 lg:py-28">
            <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                <div className="flex-1 w-full">
                    <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-square max-w-[480px] mx-auto">
                        <Image
                            src="/assets/alvi.png"
                            alt="Histoire de l'association"
                            width={480}
                            height={480}
                            unoptimized
                            className="object-cover w-full h-full"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[var(--fenix-blue)]/20 to-transparent"></div>
                    </div>
                </div>
                <div className="flex-1 space-y-6">
                    <div className="inline-flex items-center gap-2 bg-[var(--fenix-orange)]/10 text-[var(--fenix-orange)] rounded-full px-5 py-2 text-sm font-semibold">
                        Notre histoire
                    </div>
                    <h2 className="text-3xl lg:text-5xl font-extrabold text-[var(--fenix-text)] leading-tight">
                        L&apos;association <span className="color_gray">Livre Voyageur</span>
                    </h2>
                    <p className="text-[var(--fenix-muted)] leading-relaxed text-base">
                        L&apos;association Livre Voyageur est régie par la loi n° 90/053 du 19 décembre 1990
                        portant liberté d&apos;association au Cameroun. Son siège social est fixé à Douala-AKWA B.P 01.
                    </p>
                    <p className="text-[var(--fenix-muted)] leading-relaxed text-base">
                        Le but de l&apos;association est de vulgariser le livre et réinventer le plaisir de lire en Afrique
                        en général et au Cameroun en particulier afin de susciter davantage un engouement effectif,
                        massif et compétitif pour la lecture en milieu social, scolaire, universitaire, pénitentiaire,
                        rural ou urbain.
                    </p>
                    <div className="flex gap-8 pt-4">
                        <div className="text-center">
                            <div className="text-3xl font-extrabold color_gray">2020</div>
                            <div className="text-sm text-[var(--fenix-muted)]">Création</div>
                        </div>
                        <div className="w-px bg-[var(--fenix-border)]"></div>
                        <div className="text-center">
                            <div className="text-3xl font-extrabold color_gray">14+</div>
                            <div className="text-sm text-[var(--fenix-muted)]">Activités</div>
                        </div>
                        <div className="w-px bg-[var(--fenix-border)]"></div>
                        <div className="text-center">
                            <div className="text-3xl font-extrabold color_gray">100+</div>
                            <div className="text-sm text-[var(--fenix-muted)]">Membres</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default History
