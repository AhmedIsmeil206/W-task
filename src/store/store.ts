import { configureStore } from '@reduxjs/toolkit';
import searchSlice from './slices/searchSlice';
import jobsSlice from './slices/jobsSlice';
import skillsSlice from './slices/skillsSlice';

export const store = configureStore({
  reducer: {
    search: searchSlice,
    jobs: jobsSlice,
    skills: skillsSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
  devTools: import.meta.env.DEV,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;