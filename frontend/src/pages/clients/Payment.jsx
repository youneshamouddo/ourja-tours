import React, { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useSelector } from 'react-redux';
import Cookies from 'js-cookie'; // Ensure this library is installed
import axiosInstance from '../../axiosConfig';
import SwipeableAlert from '../../components/clients/SwipeableAlert';
import { useNavigate } from 'react-router-dom';
import { HOME } from '../../routers';
export default function Payment() {
  const navigate = useNavigate()
  useEffect(()=>{
    if(lieu_prise == null){
      navigate(HOME)
    }
  },[])
  const {
    voiture_id,
    lieu_prise,
    lieu_retour,
    date_debut,
    heure_debut,
    date_fin,
    heure_fin,
    options,
  } = useSelector((state) => state.resirvation);

  const [loading, setLoading] = useState(false); // Loading state for button
  const [alertMessages, setAlertMessages] = useState([]); // Messages for the SwipeableAlert
  const [alertType, setAlertType] = useState('success'); // Type of alert ('success' or 'error')

  const handleClick = async () => {
    setLoading(true); // Start loading
    try {
      // Create JSON payload
      const payload = {
        voiture_id,
        lieu_prise,
        lieu_retour,
        date_debut,
        heure_debut,
        date_fin,
        heure_fin,
        options: Array.isArray(options)
          ? options.map((option) => ({
              option_id: option.option_id,
              quantity: option.quantity,
            }))
          : [], // Ensure options is an array of objects
      };

      // Get CSRF token
      const csrfToken = Cookies.get('XSRF-TOKEN');

      // Send the POST request with JSON payload
      const response = await axiosInstance.post('/resirvations', payload, {
        headers: {
          'Content-Type': 'application/json', // JSON content type
          'X-XSRF-TOKEN': csrfToken, // Include CSRF token in headers
        },
      });

      // Show success alert
      setAlertMessages([
        'Votre réservation a été effectuée avec succès.',
        'Un email vous sera envoyé une fois votre réservation confirmée.',
        'Vous pouvez vérifier le statut dans la section "Votre Compte".',
      ]);
      setAlertType('success');
    } catch (error) {
      // Show error alert
      setAlertMessages(['Une erreur s\'est produite. Veuillez réessayer.']);
      setAlertType('error');
    } finally {
      setLoading(false); // Stop loading
    }
  };

  return (
    <div className="container-fluid vh-100 d-flex justify-content-center align-items-center">
      <div className="row w-100">
        <div className="col-12 mb-4 text-center">
          <h2>Paiement</h2>
          <p>Choisissez votre méthode de paiement</p>
        </div>

        <div className="col-md-6 mb-4 d-flex justify-content-center">
          <div className="card border-danger w-75">
            <div className="card-body">
              <h5 className="card-title">
                <i className="fas fa-cash-register"></i> Paiement en espèces
              </h5>
              <p className="card-text">Sélectionnez cette option pour payer en espèces.</p>
              <button
                onClick={handleClick}
                className="btn btn-danger"
                disabled={loading} // Disable button while loading
              >
                {loading ? 'Payer en espèces...' : 'Payer en espèces'}
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-6 mb-4 d-flex justify-content-center">
          <div className="card border-secondary w-75" style={{ opacity: 0.6 }}>
            <div className="card-body">
              <h5 className="card-title">
                <i className="fas fa-credit-card"></i> Carte Débit
              </h5>
              <p className="card-text">Disponible bientôt</p>
              <button className="btn btn-secondary" disabled>
                Option non disponible
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Swipeable Alert */}
      <SwipeableAlert
        messages={alertMessages}
        type={alertType}
        duration={5000} // Alert duration in ms
        onClose={() => setAlertMessages([])} // Clear messages when alert closes
      />
    </div>
  );
}
