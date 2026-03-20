import { useDispatch, useSelector } from 'react-redux';
import type { TypedUseSelectorHook } from 'react-redux';
import type { RootState, AppDispatch } from './store';

// Utiliser ces hooks au lieu de 'useDispatch' et 'useSelector'
// dans tous vos composants.
// Ils sont pré-typés avec les types de votre Store.

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;