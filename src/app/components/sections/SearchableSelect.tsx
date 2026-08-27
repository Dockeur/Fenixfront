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
        <div className="relative z-20 cursor-pointer" ref={wrapperRef}>
            <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.18em] text-slate-600">{label}</label>
            <div
                className={`relative h-[60px] rounded-[14px] border bg-white shadow-[0_12px_25px_rgba(15,23,42,0.04)] transition-all duration-200 cursor-pointer ${
                    isOpen ? 'border-[#357E96] ring-4 ring-[#357E96]/10' : 'border-[#e8e0d7] hover:border-[#cfc1af]'
                }`}
                onClick={() => {
                    setIsOpen(prev => !prev);
                    if (!isOpen && value) {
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
                    className="h-full w-full rounded-[14px] bg-transparent px-4 pr-11 text-sm font-medium text-slate-700 outline-none placeholder:text-slate-400"
                />

                {value && !isOpen && (
                    <button
                        onClick={handleClear}
                        className="absolute right-10 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
                        aria-label={`Effacer le filtre ${label}`}
                    >
                        <X className="h-4 w-4" />
                    </button>
                )}

                <ChevronDown className={`absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : 'rotate-0'}`} />
            </div>

            {isOpen && (
                <div className="absolute z-50 mt-2 w-full max-h-72 overflow-y-auto rounded-[16px] border border-slate-200 bg-white shadow-[0_24px_50px_rgba(15,23,42,0.12)]">
                    <div
                        key="all"
                        onClick={() => handleSelect('')}
                        className={`cursor-pointer border-b border-slate-100 px-4 py-3 text-sm transition hover:bg-[#f7f3ee] ${
                            value === '' ? 'bg-[#f7f3ee] font-semibold text-[#357E96]' : 'text-slate-700'
                        }`}
                    >
                        {placeholder}
                    </div>

                    {filteredOptions.length > 0 ? (
                        filteredOptions.map(option => (
                            <div
                                key={option.value}
                                onClick={() => handleSelect(option.value)}
                                className={`cursor-pointer px-4 py-3 text-sm transition hover:bg-[#f7f3ee] ${
                                    value === option.value ? 'bg-[#f7f3ee] font-semibold text-[#357E96]' : 'text-slate-700'
                                }`}
                            >
                                {option.label}
                            </div>
                        ))
                    ) : (
                        <div className="px-4 py-3 text-sm text-slate-500">Aucun résultat trouvé.</div>
                    )}
                </div>
            )}
        </div>
    );
};


export default SearchableSelect