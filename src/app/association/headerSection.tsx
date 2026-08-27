'use client'
import Image from 'next/image'
import Link from 'next/link'

const HeaderSection: React.FC = () => {
    return (
        <div className="w-full min-h-[600px] lg:min-h-[700px] bg_gray pt-[72px] lg:pt-[168px] relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-[var(--fenix-orange)]/10 rounded-full blur-3xl"></div>
            </div>
            <div className="container mx-auto px-6 py-16 lg:py-20 relative z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                <div className="flex-1 text-white space-y-8">
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-5 py-2 text-sm font-medium">
                        <span className="w-2 h-2 bg-[var(--fenix-orange)] rounded-full animate-pulse"></span>
                        Association littéraire
                    </div>
                    <h1 className="text-4xl lg:text-6xl font-extrabold leading-tight">
                        Découvrez l&apos;âme de
                        <span className="block text-[var(--fenix-orange)]">notre association</span>
                    </h1>
                    <p className="text-white/80 text-base lg:text-lg leading-relaxed max-w-xl">
                        Plongez au cœur de notre engagement ! Notre association œuvre pour promouvoir la culture,
                        l&apos;éducation et l&apos;épanouissement des talents littéraires. À travers des projets innovants,
                        des événements inspirants et des initiatives solidaires, nous créons un impact réel et durable
                        dans la communauté.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Link href="/contact"
                            className="inline-flex items-center gap-2 bg-[var(--fenix-orange)] hover:bg-[#e66e00] text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg shadow-[var(--fenix-orange)]/30 hover:shadow-xl hover:shadow-[var(--fenix-orange)]/40 hover:-translate-y-0.5">
                            Contactez-nous
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                        </Link>
                        <a href="#histoire"
                            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 border border-white/20">
                            En savoir plus
                        </a>
                    </div>
                </div>
                <div className="flex-1 relative w-full h-[350px] lg:h-[480px] rounded-3xl overflow-hidden shadow-2xl">
                    <Image
                        src="/assets/com.png"
                        alt="Communauté Aliv"
                        priority
                        fill
                        unoptimized
                        className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--fenix-blue)]/40 to-transparent"></div>
                </div>
            </div>
        </div>
    )
}

export default HeaderSection
