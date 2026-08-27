'use client'
import React from 'react'
import {
    FaBook,
    FaComments,
    FaTv,
    FaUsers,
    FaCoffee,
    FaCalendarWeek,
    FaExchangeAlt,
    FaTrophy,
    FaSignature,
    FaPencilAlt,
    FaBuilding,
    FaBookReader
} from 'react-icons/fa'

const ActivityAssoSection = () => {
    const datas = [
        { id: 1, icon: <FaBook />, title: "Recenser et répertorier des éditeurs, des associations, des blogs littéraires ainsi que des libraires pour une synergie en faveur de la production, de la circulation et de la consommation du livre." },
        { id: 2, icon: <FaComments />, title: "Donner des conférences dans les établissements primaires, secondaires et universitaires" },
        { id: 3, icon: <FaTv />, title: "Organiser des passages dans des émissions littéraires" },
        { id: 4, icon: <FaUsers />, title: "Faire le lobbying auprès des pouvoirs publics et des structures privées" },
        { id: 5, icon: <FaCoffee />, title: "Développer des clubs de lecture en milieu scolaire" },
        { id: 6, icon: <FaTv />, title: "Organiser des passages dans des émissions littéraires" },
        { id: 7, icon: <FaCoffee />, title: "Créer et animer des cafés littéraires" },
        { id: 8, icon: <FaCalendarWeek />, title: "Organiser la semaine du livre et des concours littéraires" },
        { id: 9, icon: <FaExchangeAlt />, title: "Organiser des caravanes du livre (collecte et échange) : opération « Sauver le livre »" },
        { id: 10, icon: <FaTrophy />, title: "Concours de lecture dans les établissements primaires, secondaires et universitaires" },
        { id: 11, icon: <FaSignature />, title: "Organiser des séances de dédicace dans les librairies et autres milieux artistiques et culturels" },
        { id: 12, icon: <FaPencilAlt />, title: "Organiser des ateliers d'écriture et des séances de coaching littéraire" },
        { id: 13, icon: <FaBuilding />, title: "Création des centres de lecture dans les zones reculées, dans les prisons, dans les orphelinats, etc." },
        { id: 14, icon: <FaBookReader />, title: "Création ou documentation des bibliothèques des établissements primaires et secondaires en zones rurales" },
    ]

    return (
        <div className="w-full bg-[var(--fenix-sand)] py-20 lg:py-28">
            <div className="container mx-auto px-6 space-y-16">
                <div className="text-center space-y-4">
                    <div className="inline-flex items-center gap-2 bg-[var(--fenix-orange)]/10 text-[var(--fenix-orange)] rounded-full px-5 py-2 text-sm font-semibold">
                        Nous agissons
                    </div>
                    <h2 className="text-3xl lg:text-5xl font-extrabold text-[var(--fenix-text)]">
                        Nos activités
                    </h2>
                    <p className="text-[var(--fenix-muted)] max-w-2xl mx-auto">
                        Activités de l&apos;association pour promouvoir la lecture et la littérature
                    </p>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {datas.map((item) => (
                        <div key={item.id}
                            className="card-surface p-6 flex gap-4 items-start hover:-translate-y-1 transition-all duration-300">
                            <div className="w-12 h-12 bg-[var(--fenix-orange)]/10 rounded-xl flex items-center justify-center text-[var(--fenix-orange)] shrink-0">
                                {item.icon}
                            </div>
                            <p className="text-sm text-[var(--fenix-muted)] leading-relaxed">{item.title}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default ActivityAssoSection
