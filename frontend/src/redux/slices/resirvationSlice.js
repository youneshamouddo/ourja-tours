import { createSlice } from '@reduxjs/toolkit';

const resirvationSlice = createSlice({
    name: 'resirvation',
  initialState: {
    voiture_id : null,
    prix_lieu : null,
    voitureObject : {},
    lieu_prise : null,
    lieu_retour : null,
    date_debut : null,
    heure_debut : null,
    date_fin : null,
    heure_fin : null,
    options : [],
    step : 1,
    

  },
  reducers: {
    setDateAndPlace : (state,action)=>{
      state.date_debut = action.payload.date_debut
      state.heure_debut = action.payload.heure_debut
      state.date_fin = action.payload.date_fin
      state.heure_fin = action.payload.heure_fin
      state.lieu_prise = action.payload.lieu_prise
      state.lieu_retour = action.payload.lieu_retour
    },
    setVoiture : (state,action)=>{
      state.voiture_id = action.payload
    },
    setStep : (state,action)=>{
      state.step = action.payload
    },
    setResirvationOptions : (state,action) =>{
      state.options = action.payload
    },
    setVoitureObject : (state,action)=>{
      state.voitureObject = action.payload
    },
    setPrixLieu : (state,action)=>{
      state.prix_lieu = action.payload
    },
    
  },
})


export const {setDateAndPlace ,setPrixLieu,setVoiture ,setVoitureObject, setStep ,setResirvationOptions} = resirvationSlice.actions;  
export default resirvationSlice.reducer; 
