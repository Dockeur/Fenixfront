"use client"
import Image from 'next/image'
import Link from 'next/link'

const QuestionOrProject: React.FC = () => {
    return (
        <div className="w-full relative min-h-[500px] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0">
                <Image
                    src="/assets/pro.png"
                    alt=""
                    priority
                    fill
                    unoptimized
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-[var(--fenix-blue)]/70 backdrop-blur-sm"></div>
            </div>
            <div className="relative z-10 container mx-auto px-6 py-20 flex justify-center">
                <div className="bg-white/95 backdrop-blur-md rounded-3xl p-10 lg:p-14 max-w-xl w-full shadow-2xl space-y-6 text-center">
                    <div className="w-16 h-16 bg-[var(--fenix-orange)]/10 rounded-2xl flex items-center justify-center mx-auto">
                        <svg className="w-8 h-8 text-[var(--fenix-orange)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-extrabold text-[var(--fenix-text)]">
                        Une question ou un projet en tête ?
                    </h3>
                    <p className="text-[var(--fenix-muted)] leading-relaxed">
                        Contactez-nous dès maintenant pour en savoir plus ou collaborer avec nous !
                    </p>
                    <Link href="/contact"
                        className="inline-flex items-center gap-2 bg-[var(--fenix-orange)] hover:bg-[#e66e00] text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg shadow-[var(--fenix-orange)]/30 hover:shadow-xl hover:-translate-y-0.5">
                        Nous contacter
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default QuestionOrProject
