import Image from 'next/image'

const HeaderAbout: React.FC = () => {
    return (
        <div className="w-full bg_gray pt-[72px] lg:pt-[168px] relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-10 right-10 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-10 left-10 w-64 h-64 bg-[var(--fenix-orange)]/10 rounded-full blur-3xl"></div>
            </div>
            <div className="container mx-auto px-6 py-16 lg:py-20 relative z-10 space-y-12">
                <div className="max-w-2xl space-y-6">
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-5 py-2 text-sm font-medium text-white">
                        <span className="w-2 h-2 bg-[var(--fenix-orange)] rounded-full animate-pulse"></span>
                        Qui sommes-nous
                    </div>
                    <h1 className="text-4xl lg:text-6xl font-extrabold text-white leading-tight">
                        À Propos <span className="text-[var(--fenix-orange)]">de Nous</span>
                    </h1>
                    <p className="text-white/80 text-base lg:text-lg leading-relaxed">
                        Découvrez l&apos;histoire de notre maison d&apos;édition dédiée à la promotion des talents littéraires.
                        Nous allions tradition et innovation pour offrir une plateforme aux auteurs et faire découvrir
                        leurs œuvres au monde entier.
                    </p>
                </div>
            </div>
            <div className="w-full h-[350px] lg:h-[510px] relative">
                <Image
                    src="/assets/about.png"
                    alt="À propos de Fenix"
                    priority
                    fill
                    unoptimized
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--fenix-blue)]/30 to-transparent"></div>
            </div>
        </div>
    )
}

export default HeaderAbout
