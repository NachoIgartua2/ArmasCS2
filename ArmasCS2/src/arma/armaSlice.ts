import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export type EstadoArma =
  | 'Recién fabricado'
  | 'Casi nuevo'
  | 'Algo desgastado'
  | 'Bastante desgastado'
  | 'Deplorable';

export interface Arma {
  id: string;
  nombre: string;
  descripcion: string;
  estado: EstadoArma;
}

export interface ArmaState {
  armas: Arma[];
}

const initialState: ArmaState = {
  armas: [],
};

const armaSlice = createSlice({
  name: 'arma',
  initialState,
  reducers: {
    agregarArma: (state: ArmaState, action: PayloadAction<Omit<Arma, 'id'>>) => {
      const nuevaArma: Arma = {
        ...action.payload,
        id: crypto.randomUUID(),
      };
      state.armas.push(nuevaArma);
    },
    editarArma: (state: ArmaState, action: PayloadAction<Arma>) => {
      const idx = state.armas.findIndex((a: Arma) => a.id === action.payload.id);
      if (idx !== -1) {
        state.armas[idx] = action.payload;
      }
    },
    eliminarArma: (state: ArmaState, action: PayloadAction<string>) => {
      state.armas = state.armas.filter((a: Arma) => a.id !== action.payload);
    },
    setArmas: (state: ArmaState, action: PayloadAction<Arma[]>) => {
      state.armas = action.payload;
    },
  },
});

export const { agregarArma, editarArma, eliminarArma, setArmas } = armaSlice.actions;
export default armaSlice.reducer;
