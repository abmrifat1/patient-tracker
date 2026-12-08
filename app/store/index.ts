import { combineReducers, configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import patientReducer from './slices/patientSlice';

const loadMyLocalState = () => {
  try {
    const getStateValue = localStorage.getItem('patient_app_state');
    if (getStateValue === null) return undefined;
    return JSON.parse(getStateValue);
  } catch (err) {
    return undefined;
  }
};

const saveMyLocalState = (state: any) => {
  try {
    const setStateValue = JSON.stringify(state);
    localStorage.setItem('patient_app_state', setStateValue);
  } catch {
    // errors
  }
};

const rootReducer = combineReducers({
  auth: authReducer,
  patients: patientReducer,
});

export const store = configureStore({
  reducer: rootReducer,
  preloadedState: typeof window !== 'undefined' ? loadMyLocalState() : undefined,
});

store.subscribe(() => {
  if (typeof window !== 'undefined') {
    saveMyLocalState(store.getState());
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;