import { configureStore } from '@reduxjs/toolkit';
import armaReducer from '../arma/armaSlice';

export const store = configureStore({
  reducer: {
    arma: armaReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
