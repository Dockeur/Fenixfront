import React, { useState, useEffect, useRef } from 'react';

// --- Interfaces et Props ---

// Export de l'interface pour que le composant parent (AllAuthor) puisse l'utiliser
export interface FilterItem {
    id: string; // L'initiale (ex: 'A', 'B')
    label: string; // Le label (ex: 'A', 'B')
    count: number; // Le nombre d'auteurs commençant par cette lettre
}

// Interface pour les props que le composant attend
interface FilterDropdownProps {
    filtersData: FilterItem[]; // La liste des initiales et des comptes fournie par le parent
    onFilterChange: (selectedIds: string[]) => void; // Le callback pour renvoyer la sélection
}

// --- Composant Principal ---

// Le composant accepte maintenant les props typées
const FilterDropdown: React.FC<FilterDropdownProps> = ({ filtersData, onFilterChange }) => {
    
    const [isOpen, setIsOpen] = useState(false);
    const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Mettre à jour le parent chaque fois que la sélection locale change
    useEffect(() => {
        onFilterChange(selectedFilters);
    }, [selectedFilters, onFilterChange]);


    const toggleDropdown = () => setIsOpen(!isOpen);

    // Fonction pour gérer la sélection/désélection d'un filtre
    const handleCheckboxChange = (filterId: string) => { 
        setSelectedFilters(prevSelected => {
            if (prevSelected.includes(filterId)) {
                // Désélectionner
                return prevSelected.filter(id => id !== filterId);
            } else {
                // Sélectionner
                return [...prevSelected, filterId];
            }
        });
        // La fonction onFilterChange sera appelée via l'useEffect ci-dessus
    };

    // Fermer le menu si l'utilisateur clique en dehors
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []); 

    // Libellé du bouton: montre le nombre de filtres actifs ou le texte par défaut
    const buttonLabel = selectedFilters.length > 0
        ? `${selectedFilters.length} Lettre${selectedFilters.length > 1 ? 's' : ''} active${selectedFilters.length > 1 ? 's' : ''}`
        : 'Filtrer par initiale...';


    return (
        <div className="relative md:w-64 w-full font-sans" ref={dropdownRef}>
            
            {/* 1. Bouton de Sélection/Tri */}
            <button 
                type="button"
                // On utilise la largeur définie par l'utilisateur
                className="flex items-center justify-between md:w-[466px] w-full h-[56px] p-3 border border-gray-300 rounded-lg cursor-pointer bg-white shadow-sm hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-150"
                onClick={toggleDropdown}
            >
                <span className="text-sm font-medium text-gray-700">{buttonLabel}</span>
                <svg 
                    className={`w-4 h-4 ml-2 text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : 'rotate-0'}`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24" 
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
            </button>

            {/* 2. Liste Déroulante des options (Dropdown) */}
            {isOpen && (
                <div className="absolute z-10 mt-1 md:w-[466px] w-full bg-white rounded-lg shadow-xl border border-gray-200 max-h-80 overflow-y-auto transform origin-top animate-fadeIn">
                    
                    {filtersData.length === 0 && (
                        <div className="p-3 text-sm text-gray-500">Aucune initiale trouvée.</div>
                    )}
                    
                    {filtersData
                      .sort((a, b) => a.id.localeCompare(b.id)) // Tri alphabétique des initiales
                      .map((filter) => (
                        <label 
                            key={filter.id}
                            className="flex items-center justify-between p-3 cursor-pointer hover:bg-gray-50 transition duration-100"
                        >
                            <div className="flex items-center">
                                <input 
                                    type="checkbox" 
                                    name={`filter-${filter.id}`}
                                    checked={selectedFilters.includes(filter.id)}
                                    onChange={() => handleCheckboxChange(filter.id)}
                                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                                />
                                <span className="ml-3 text-sm font-medium text-gray-700 select-none">
                                    {filter.label}
                                </span>
                            </div>
                            <span className="text-xs text-gray-500">
                                {/* PadStart pour garantir '09' comme dans l'image pour l'option B */}
                                {filter.count.toString().padStart(2, '0')} 
                            </span>
                        </label>
                    ))}
                </div>
            )}
        </div>
    );
};

export default FilterDropdown;