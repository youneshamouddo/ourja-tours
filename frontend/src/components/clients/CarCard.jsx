import React from 'react';
import { API_BASE_URL } from '../../../config';
import { Link, useNavigate } from 'react-router-dom';
import { LOGIN_CLIENT, RESIRVATION_ClIENT } from '../../routers';
import { useDispatch, useSelector } from 'react-redux';
import { setVoiture } from '../../redux/slices/resirvationSlice';

const CarCard = ({ voiture }) => {
  const {user} = useSelector((state)=>state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  return (
    <div className="card mt-5" style={{ 
        width: '18rem', 
        borderRadius: '1rem', 
        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)', 
        overflow: 'hidden' 
      }}>
    
      <div className="card-img-wrapper" style={{ 
          width: '100%', 
          height: '200px', 
          overflow: 'hidden' 
        }}>
        <img
          src={API_BASE_URL + '/storage/' + voiture.img}
          className="card-img-top" 
          alt={voiture.modele}
          style={{ objectFit: 'cover', width: '100%', height: '100%' }}
        />
      </div>
      <div className="card-body p-3">
        <h5 className="card-title capitalize-first-letter" style={{ 
            fontSize: '1.2rem', 
            fontWeight: '600', 
            color: '#333', 
            lineHeight: '1.3' 
          }}>
          {voiture.marque.nom} {voiture.modele} 
        </h5>
        <div className="card-text" style={{ 
            color: '#555', 
            fontSize: '0.9rem', 
            lineHeight: '1.6', 
            marginBottom: '1.5rem' 
          }}>
          <div><i className="fas fa-cogs me-2"></i> <strong>Boite Vitesse:</strong> {voiture.boite_vitesse}</div>
          <div><i className="fas fa-users me-2"></i> <strong>Passagers:</strong> {voiture.passagers}</div>
          <div><i className="fas fa-gas-pump me-2"></i> <strong>Carburant:</strong> {voiture.carburant}</div>
          <div><i className="fas fa-suitcase me-2"></i> <strong>Bagages:</strong> {voiture.bagages}</div>
          <div><i className="fas fa-tag me-2"></i> <strong>Prix:</strong> {voiture.prix} MAD/JOUR</div>
          <div><i className="fas fa-road me-2"></i> <strong>Kilométrage:</strong> {voiture.klm} KM</div> {/* Add Kilométrage */}
          <div><i className="fas fa-palette me-2"></i> <strong>Couleur:</strong> {voiture.coleur}</div> {/* Add Couleur */}
        </div>
        <button 
          onClick={()=>{
            if(user == null){
              navigate(LOGIN_CLIENT);
            }else{
              navigate(RESIRVATION_ClIENT+'/1');
            }
            dispatch(setVoiture(voiture.id))
          }}
          className="btn btn-danger w-100"
          style={{
            padding: '8px 0',
            transition: 'all 0.3s ease',
            textTransform: 'uppercase',
          }}
        >
          Réserver
        </button>
      </div>
    </div>
  );
};

export default CarCard;
