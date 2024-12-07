import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axiosInstance from '../../axiosConfig'; 
import LoadingSpinner from '../../components/dashboard/LoadingSpinner';
import { API_BASE_URL } from '../../../config';
import { useDispatch } from 'react-redux';
import { setTitle } from '../../redux/slices/titleSlice';


const VoitureInfo = () => {
  const { id } = useParams(); 
  const [voiture, setVoiture] = useState(null);
  const [loading, setLoading] = useState(true); 
  const dsipatch = useDispatch();

  useEffect(() => {
    
    axiosInstance.get(`/voitures/${id}`)
      .then((response) => {
        setVoiture(response.data.voiture);
        setLoading(false);
        
        dsipatch(setTitle(response.data.voiture.marque.nom))
        
        
      })
      .catch((error) => {
        console.error('Error fetching voiture data:', error);
        setLoading(false);
      });
  }, [id]);

  
  if (loading) {
   
    return <LoadingSpinner/>;
  }

  
  
  return (
    <div className="container py-5">
      <div className="card shadow-lg p-4">
        <div className="row">
          <div className="col-md-4">
            <img src={API_BASE_URL + "/storage/" + voiture.img} alt={voiture.modele} className="img-fluid rounded" />
          </div>
          <div className="col-md-8">
            <h2 className="mb-3">{voiture.modele}</h2>
            <p className="mb-1"><strong>Immatriculation:</strong> {voiture.immatriculation}</p>
            <p className="mb-1"><strong>Couleur:</strong> {voiture.coleur}</p>
            <p className="mb-1"><strong>Prix:</strong> {voiture.prix}</p>
            <p className="mb-1"><strong>Kilométrage:</strong> {voiture.klm} km</p>
            <p className="mb-1"><strong>Passagers:</strong> {voiture.passagers}</p>
            <p className="mb-1"><strong>Bagages:</strong> {voiture.bagages}</p>
            <p className="mb-1"><strong>Boîte de Vitesse:</strong> {voiture.boite_vitesse}</p>
            <p className="mb-1"><strong>Carburant:</strong> {voiture.carburant}</p>
            <p className="mb-1"><strong>Taxe ({voiture.taxe_period}):</strong> {new Date(voiture.taxe).toLocaleDateString()}</p>
            <p className="mb-1"><strong>Visite Technique ({voiture.visite_technique_period}):</strong> {new Date(voiture.visite_technique).toLocaleDateString()}</p>
            <p className="mb-1"><strong>Assurance  ({voiture.assurance_period}):</strong> {new Date(voiture.assurance).toLocaleDateString()}</p>
            <p className="mb-1"><strong>Réparation:</strong> {voiture.reparation}</p>
            <p className="mb-1"><strong>Pénalité:</strong> {voiture.penalite}</p>
            <p className="mb-1"><strong>Gamme:</strong> {voiture.gamme.nom}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoitureInfo;
