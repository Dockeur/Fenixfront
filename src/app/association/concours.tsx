'use client'

const Concours: React.FC = () => {
    return (
        <div className="w-full bg-[var(--fenix-sand)] py-20 lg:py-28">
            <div className="container mx-auto px-6 space-y-12">
                <div className="text-center space-y-4">
                    <div className="inline-flex items-center gap-2 bg-[var(--fenix-orange)]/10 text-[var(--fenix-orange)] rounded-full px-5 py-2 text-sm font-semibold">
                        Actualités et Projets en Cours
                    </div>
                    <h2 className="text-3xl lg:text-5xl font-extrabold text-[var(--fenix-text)]">
                        Actualités de l&apos;Association
                    </h2>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="card-surface overflow-hidden group">
                        <div className="aspect-video bg-gray-200 relative">
                            <div className="absolute inset-0 flex items-center justify-center text-[var(--fenix-muted)] text-sm">
                                Image à venir
                            </div>
                        </div>
                        <div className="p-6 space-y-3">
                            <span className="inline-block bg-[var(--fenix-orange)]/10 text-[var(--fenix-orange)] text-xs font-bold px-3 py-1 rounded-full">
                                Concours
                            </span>
                            <h3 className="font-bold text-lg text-[var(--fenix-text)]">Prochain concours littéraire</h3>
                            <p className="text-sm text-[var(--fenix-muted)]">Restez à l&apos;affût de nos prochains événements et concours littéraires.</p>
                        </div>
                    </div>
                    <div className="card-surface overflow-hidden group">
                        <div className="aspect-video bg-gray-200 relative">
                            <div className="absolute inset-0 flex items-center justify-center text-[var(--fenix-muted)] text-sm">
                                Image à venir
                            </div>
                        </div>
                        <div className="p-6 space-y-3">
                            <span className="inline-block bg-[var(--fenix-blue)]/10 text-[var(--fenix-blue)] text-xs font-bold px-3 py-1 rounded-full">
                                Événement
                            </span>
                            <h3 className="font-bold text-lg text-[var(--fenix-text)]">Atelier d&apos;écriture</h3>
                            <p className="text-sm text-[var(--fenix-muted)]">Découvrez nos ateliers d&apos;écriture créative animés par des professionnels.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Concours
