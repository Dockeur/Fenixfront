import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// 1. Définir le type de l'état (State) de ce slice
interface CounterState {
  value: number;
}

const initialState: CounterState = {
  value: 0,
};

export const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: (state) => {
      // Les mutations (via Immer) sont sûres
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    // 2. Définir le type de l'action payload
    incrementByAmount: (state, action: PayloadAction<number>) => {
      state.value += action.payload;
    },
  },
});

export const { increment, decrement, incrementByAmount } = counterSlice.actions;

export default counterSlice.reducer;



// import { useAppSelector, useAppDispatch } from '../src/store/hooks'; // Importer les hooks typés
// import { increment, decrement } from '../src/store/features/counter/counterSlice';

// export default function Home() {
  // Le type de 'count' est déduit automatiquement comme 'number' (RootState)
//   const count = useAppSelector((state) => state.counter.value);
  
  // Le type de 'dispatch' est AppDispatch
//   const dispatch = useAppDispatch();

//   return (
    // <div>
    //   <h1>Redux Toolkit + Next.js (TypeScript)</h1>
    //   <p>Compteur : **{count}**</p>
    //   <button onClick={() => dispatch(increment())}>
        // Incrémenter (+)
    //   </button>
    //   <button onClick={() => dispatch(decrement())}>
        // Décrémenter (-)
    //   </button>
    // </div>
//   );
// }