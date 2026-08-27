import Image from 'next/image'
import { FaArrowRight } from 'react-icons/fa'

const Foundation: React.FC = () => {
    const collect = [
        { id: 1, label: "Enfance et jeunesse", description: "La collection « Enfance et jeunesse » regroupe les livres pour enfants, adolescents et jeunes qui disent l'univers psychologique de cette cible et l'univers culturel de ceux qui écrivent." },
        { id: 2, label: "Imaginaires Pluriels", description: "La collection « Imaginaires Pluriels » accueille des récits, des romans, des nouvelles, des recueils de poèmes, des bandes dessinées et toutes œuvres de fiction au caractère original." },
        { id: 3, label: "Paroles libres", description: "La collection « Paroles libres » est réservée aux écrits sous forme de pensées, d'aphorismes, de mémoires, de correspondance, de témoignage et d'essais littéraires." },
        { id: 4, label: "Droit et sciences politiques", description: "La collection « Droit et sciences politiques » s'ouvre à tous les ouvrages de droit et de science politique, de même qu'aux codes et documents législatifs." },
        { id: 5, label: "Homo academicus", description: "La collection « Homo academicus », inspirée de Pierre Bourdieu, est dédiée aux travaux universitaires comme les thèses remaniées, études, actes de colloque et articles de revue." },
        { id: 6, label: "Sciences et culture", description: "La collection « Sciences et culture » est ouverte aux problématiques transdisciplinaires sous-tendues par des enjeux technologiques, éthiques, artistiques et socioculturels." },
    ]

    const valeur = [
        { id: 1, text: "Professionnalisme" },
        { id: 2, text: "Rigueur" },
        { id: 3, text: "Objectivité" },
        { id: 4, text: "Patience" },
        { id: 5, text: "Efficacité" },
    ]

    const objectif = [
        { id: 1, text: "Éditer les ouvrages présentant un réel intérêt du point de vue littéraire, scientifique et éthique" },
        { id: 2, text: "Maîtriser les besoins des auteurs et produire des textes agréables à lire" },
        { id: 3, text: "Toucher les lecteurs et lectrices dans les quatre coins du monde par un réseau de distribution fiable et efficace" },
    ]

    return (
        <div className="w-full">
            {/* Histoire */}
            <div className="w-full bg-white py-20 lg:py-28">
                <div className="container mx-auto px-6 flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
                    <div className="flex-1 space-y-8">
                        <div className="inline-flex items-center gap-2 bg-[var(--fenix-orange)]/10 text-[var(--fenix-orange)] rounded-full px-5 py-2 text-sm font-semibold">
                            Notre histoire
                        </div>
                        <h2 className="text-3xl lg:text-5xl font-extrabold text-[var(--fenix-text)] leading-tight">
                            Histoire de la création de la <span className="color_gray">Maison d&apos;Édition Fénix</span>
                        </h2>
                        <div className="space-y-5 text-[var(--fenix-muted)] leading-relaxed text-base">
                            <p>
                                En 2020, compte tenu du besoin de plus en plus croissant d&apos;écrire et de lire
                                qu&apos;imposait le confinement en temps de Covid-19, les écrivains de divers horizons
                                ont eu l&apos;idée de s&apos;associer pour créer les Éditions Fénix destinées à publier leurs œuvres.
                            </p>
                            <p>
                                Profitant de cette atmosphère de silence et de retrait, ces auteurs originaires
                                d&apos;Afrique, des USA, d&apos;Europe et d&apos;Asie ont mis à contribution leurs savoir-faire
                                et leurs talents pour écrire des ouvrages collectifs et organiser des concours littéraires.
                            </p>
                            <p>
                                La réponse a été explosive et les premiers textes ont été publiés : <em>Nouvelles covidées</em>,
                                <em> Vers covidés</em> et <em>Correspondances d&apos;écrivains et chroniques pandémiques</em>.
                                La maison s&apos;est quickly imposée grâce à sa ligne éditoriale fédératrice, novatrice et atypique.
                            </p>
                        </div>
                    </div>
                    <div className="flex-1 w-full">
                        <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                            <Image
                                src="/assets/hearderback.jpg"
                                alt="Fenix Editions"
                                fill
                                unoptimized
                                priority
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Mission & Objectifs */}
            <div className="w-full bg-[var(--fenix-sand)] py-20 lg:py-28">
                <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 lg:gap-20">
                    <div className="space-y-6">
                        <div className="w-14 h-14 bg-[var(--fenix-blue)]/10 rounded-2xl flex items-center justify-center">
                            <svg className="w-7 h-7 text-[var(--fenix-blue)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl lg:text-4xl font-extrabold text-[var(--fenix-text)]">
                            Notre mission
                        </h2>
                        <p className="text-[var(--fenix-muted)] leading-relaxed">
                            Promouvoir le savoir-faire littéraire et académique pour contribuer à l&apos;émergence
                            et la vulgarisation d&apos;une philosophie et d&apos;une éthique de l&apos;universel qui
                            incluraient toutes les diversités avec leurs spécificités.
                        </p>
                    </div>
                    <div className="space-y-6">
                        <div className="w-14 h-14 bg-[var(--fenix-orange)]/10 rounded-2xl flex items-center justify-center">
                            <svg className="w-7 h-7 text-[var(--fenix-orange)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl lg:text-4xl font-extrabold text-[var(--fenix-text)]">
                            Nos objectifs
                        </h2>
                        <div className="space-y-3">
                            {objectif.map((item) => (
                                <div key={item.id} className="flex items-start gap-3">
                                    <FaArrowRight className="text-[var(--fenix-orange)] mt-1 shrink-0" />
                                    <span className="text-[var(--fenix-muted)] leading-relaxed">{item.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Valeurs & Collections */}
            <div className="w-full bg-white py-20 lg:py-28">
                <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 lg:gap-20">
                    <div className="space-y-6">
                        <div className="w-14 h-14 bg-[var(--fenix-blue)]/10 rounded-2xl flex items-center justify-center">
                            <svg className="w-7 h-7 text-[var(--fenix-blue)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl lg:text-4xl font-extrabold text-[var(--fenix-text)]">
                            Nos valeurs
                        </h2>
                        <div className="flex flex-wrap gap-3">
                            {valeur.map((item) => (
                                <span key={item.id}
                                    className="bg-[var(--fenix-blue)]/5 text-[var(--fenix-blue)] font-semibold px-5 py-2.5 rounded-xl text-sm border border-[var(--fenix-border)]">
                                    {item.text}
                                </span>
                            ))}
                        </div>
                    </div>
                    <div className="space-y-6">
                        <div className="w-14 h-14 bg-[var(--fenix-orange)]/10 rounded-2xl flex items-center justify-center">
                            <svg className="w-7 h-7 text-[var(--fenix-orange)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                        </div>
                        <h2 className="text-2xl lg:text-4xl font-extrabold text-[var(--fenix-text)]">
                            Nos collections
                        </h2>
                        <div className="space-y-3">
                            {collect.map((item) => (
                                <div key={item.id} className="card-surface p-4 space-y-1">
                                    <div className="font-semibold text-sm text-[var(--fenix-blue)]">{item.label}</div>
                                    <p className="text-xs text-[var(--fenix-muted)] leading-relaxed">{item.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Foundation
