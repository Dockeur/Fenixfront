import Image from 'next/image'
import Link from 'next/link'

const Footer: React.FC = () => {
    const company = [
        { id: 1, text: "Nos livres", url: "/livre" },
        { id: 2, text: "Actualités", url: "/new" },
        { id: 3, text: "Nos auteurs", url: "/author" },
        { id: 4, text: "Contact", url: "/contact" },
    ]
    const resouce = [
        { id: 1, text: "Formation", url: "#" },
        { id: 2, text: "Blog", url: "#" },
        { id: 3, text: "Webinaire", url: "#" },
    ]
    const social = [
        { id: 1, text: "Facebook", url: "https://web.facebook.com/profile.php?id=61584435946854" },
        { id: 2, text: "Instagram", url: "https://www.instagram.com/editions_fenix4/profilecard/?igsh=MTgzMWR6YWxwOTA0Ng==" },
        { id: 3, text: "LinkedIn", url: "#" },
    ]

    return (
        <footer className="w-full bg_gray">
            <div className="container mx-auto px-6 py-16 lg:py-20">
                {/* Top section */}
                <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-10 lg:gap-8 pb-12 border-b border-white/10">
                    {/* Logo & tagline */}
                    <div className="space-y-5">
                        <Image
                            src="/assets/logo.png"
                            alt="Fenix Editions"
                            width={100}
                            height={100}
                            className="object-cover"
                        />
                        <p className="text-white/60 text-sm leading-relaxed max-w-xs">
                            La maison d&apos;édition qui apprend, évolue et réussit ensemble.
                        </p>
                        <div className="flex gap-3">
                            {social.map((link) => (
                                <a key={link.id}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 bg-white/10 hover:bg-[var(--fenix-orange)] rounded-xl flex items-center justify-center text-white/70 hover:text-white transition-all duration-300">
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                        <circle cx="12" cy="12" r="4"/>
                                    </svg>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="space-y-5">
                        <h3 className="text-white font-bold text-sm uppercase tracking-wider">Navigation</h3>
                        <ul className="space-y-3">
                            {company.map((link) => (
                                <li key={link.id}>
                                    <Link href={link.url}
                                        className="text-white/60 hover:text-[var(--fenix-orange)] text-sm transition-colors duration-300">
                                        {link.text}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Ressources */}
                    <div className="space-y-5">
                        <h3 className="text-white font-bold text-sm uppercase tracking-wider">Ressources</h3>
                        <ul className="space-y-3">
                            {resouce.map((link) => (
                                <li key={link.id}>
                                    <Link href={link.url}
                                        className="text-white/60 hover:text-[var(--fenix-orange)] text-sm transition-colors duration-300">
                                        {link.text}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="space-y-5">
                        <h3 className="text-white font-bold text-sm uppercase tracking-wider">Contact</h3>
                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <svg className="w-5 h-5 text-[var(--fenix-orange)] mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                <span className="text-white/60 text-sm">+237 697 62 17 31 / +237 657 01 60 09</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <svg className="w-5 h-5 text-[var(--fenix-orange)] mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                <span className="text-white/60 text-sm">fenixeditions1@gmail.com</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <svg className="w-5 h-5 text-[var(--fenix-orange)] mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <span className="text-white/60 text-sm">Akwa-Derrière Hila Hôtel, Douala-Cameroun</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-white/40 text-xs">
                        © {new Date().getFullYear()} Éditions Fénix. Tous droits réservés.
                    </p>
                    <div className="flex items-center gap-1 text-white/40 text-xs">
                        <span>Solution développée par</span>
                        <span className="text-[var(--fenix-orange)] font-semibold">MAC INNOV AFRICA</span>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
