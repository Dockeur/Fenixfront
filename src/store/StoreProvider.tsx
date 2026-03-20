// AJOUTEZ CETTE LIGNE
'use client'; 

import { Provider } from 'react-redux';
import { store } from './store'; // Assurez-vous que le chemin est correct

// Le composant Provider doit être un Client Component
export function StoreProvider({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      {children}
    </Provider>
  );
}