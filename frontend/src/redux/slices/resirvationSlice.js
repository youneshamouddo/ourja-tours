import { createSlice } from '@reduxjs/toolkit';

const resirvationSlice = createSlice({
    name: 'resirvation',
  initialState: {
    voiture_id : null,
    lieu_prise : null,
    lieu_retour : null,
    date_debut : null,
    heure_debut : null,
    date_fin : null,
    heure_fin : null,
    options : [],
    

  },
  reducers: {
    clearUser: (state) => {
      state.user = null;
      state.error = null;
    },
  },
})