"use client"

import { Book, fetchBookDetails, fetchBooks } from "@/src/store/features/book/bookSlice";
import BookComponent from "../bookComponenet"
import CustomButton from "../button"
import React, { useEffect, useState, useMemo, useRef, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/src/store/store";
import { fetchAuthors } from "@/src/store/features/author/authorSlice";
import { X, Search, ChevronDown } from 'lucide-react'; 

// Interface pour les options de filtre
interface FilterOption {
    value: string;
    label: string;
}

// --- Nouveau Composant SearchableSelect ---

interface SearchableSelectProps {
    label: string;
    options: FilterOption[];
    value: string;
    onChange: (value: string) => void;
    placeholder: string;
}

const SearchableSelect: React.FC<SearchableSelectProps> = ({
    label,
    options,
    value,
    onChange,
    placeholder
}) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const wrapperRef = useRef<HTMLDivElement>(null);

    // Détermine le label affiché dans le champ de saisie
    const displayLabel = useMemo(() => {
        if (value === "") return "";
        const selectedOption = options.find(opt => opt.value === value);
        return selectedOption ? selectedOption.label : "";
    }, [value, options]);

    // Fermer le dropdown si on clique à l'extérieur
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [wrapperRef]);
    
    // Fermer le dropdown et réinitialiser le terme de recherche lors d'un changement de sélection
    const handleSelect = (optionValue: string) => {
        onChange(optionValue);
        setIsOpen(false);
        setSearchTerm('');
    };

    // Filtrage des options
    const filteredOptions = useMemo(() => {
        const lowerCaseSearchTerm = searchTerm.toLowerCase();
        return options.filter(option =>
            option.label.toLowerCase().includes(lowerCaseSearchTerm)
        );
    }, [options, searchTerm]);

    const handleClear = useCallback((e: React.MouseEvent) => {
        e.stopPropagation();
        setSearchTerm('');
        onChange('');
        setIsOpen(false);
    }, [onChange]);


    return (
        <div className="z-999 relative cursor-pointer " ref={wrapperRef}>
            <label className="sr-only">{label}</label>
            <div 
                className={`relative h-[56px] rounded-[8px] border ${isOpen ? 'border-blue-500 ring-2 ring-blue-500' : 'border-gray-300'} bg-white shadow-inner transition duration-150 cursor-pointer`}
                onClick={() => {
                    setIsOpen(prev => !prev);
                    // Si on ouvre, on remet le terme de recherche à vide si une valeur est déjà sélectionnée
                    if (!isOpen && value) {
                         // On met le label de la valeur sélectionnée comme terme de recherche
                         setSearchTerm(displayLabel);
                    } else if (!isOpen) {
                        setSearchTerm('');
                    }
                }}
            >
                <input
                    type="text"
                    value={isOpen ? searchTerm : displayLabel || ''}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onFocus={() => setIsOpen(true)}
                    placeholder={placeholder}
                    className="w-full h-full rounded-[8px] outline-none px-4 pr-10 text-gray-700 bg-transparent placeholder-gray-500"
                />
                
                {/* Icône X pour effacer le filtre */}
                {value && !isOpen && (
                    <button 
                        onClick={handleClear}
                        className="absolute right-8 top-1/2 transform -translate-y-1/2 p-1 text-gray-500 hover:text-gray-700 transition"
                        aria-label={`Effacer le filtre ${label}`}
                    >
                        <X className="w-4 h-4" />
                    </button>
                )}

                {/* Icône Chevron pour l'état ouvert/fermé */}
                <ChevronDown className={`absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : 'rotate-0'}`} />

            </div>

            {/* Dropdown Options */}
            {isOpen && (
                <div className=" absolute z-999 w-full mt-1 max-h-60 overflow-y-auto bg-white border border-gray-300 rounded-lg shadow-lg">
                    {/* Option par défaut (Tous) */}
                    <div
                        key="all"
                        onClick={() => handleSelect('')}
                        className={`p-3 text-sm cursor-pointer hover:bg-gray-100 ${value === '' ? 'bg-blue-50 font-semibold text-blue-700' : 'text-gray-700'}`}
                    >
                        {placeholder}
                    </div>

                    {/* Options filtrées */}
                    {filteredOptions.length > 0 ? (
                        filteredOptions.map(option => (
                            <div
                                key={option.value}
                                onClick={() => handleSelect(option.value)}
                                className={`p-3 text-sm cursor-pointer hover:bg-gray-100 ${value === option.value ? 'bg-blue-50 font-semibold text-blue-700' : 'text-gray-700'}`}
                            >
                                {option.label}
                            </div>
                        ))
                    ) : (
                        <div className="p-3 text-sm text-gray-500">
                            Aucun résultat trouvé.
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};


export default SearchableSelect