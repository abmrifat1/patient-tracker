import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Patient } from '../../types';

interface PatientState {
  patients: Patient[];
}

const initialState: PatientState = {
  patients: [],
};

const patientSlice = createSlice({
  name: 'patients',
  initialState,
  reducers: {
    addPatient: (state, action: PayloadAction<Patient>) => {
      state.patients?.push(action?.payload);
    },
    deletePatient: (state, action: PayloadAction<string>) => {
      state.patients = state.patients?.filter(doc => doc?.id !== action?.payload);
    },
  },
});

export const { addPatient, deletePatient } = patientSlice.actions;
export default patientSlice.reducer;