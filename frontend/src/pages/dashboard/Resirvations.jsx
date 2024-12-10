import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { setTitle } from '../../redux/slices/titleSlice';
import axiosInstance from '../../axiosConfig';
import LoadingSpinner from '../../components/dashboard/LoadingSpinner';
import Cookies from 'js-cookie';

export default function Resirvations() {
    const [resirvations, setResirvations] = useState([]);
    const [selectedReservation, setSelectedReservation] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [loadingActions, setLoadingActions] = useState({}); 
    const dispatch = useDispatch();

   
    useEffect(() => {
        dispatch(setTitle("Liste des réservations"));

        const getResirvations = async () => {
            try {
                const response = await axiosInstance.get('/resirvations');
                setResirvations(response.data.resirvations);
                setIsLoading(false);
            } catch (error) {
                console.log(error);
                setIsLoading(false);
            }
        };

        getResirvations();
    }, [dispatch]);

    const handleRowClick = (reservation) => {
        if (selectedReservation && selectedReservation.id === reservation.id) {
            setSelectedReservation(null); 
        } else {
            setSelectedReservation(reservation); 
        }
    };

   
    const handleUpdateStatut = async (reservationId, newStatut) => {
        setLoadingActions(prev => ({ ...prev, [reservationId]: true })); 

        try {
            const csrfToken = Cookies.get('XSRF-TOKEN');
            const response = await axiosInstance.put(`/resirvations/change_statut/${reservationId}`, { statut: newStatut }, {
                headers: {
                    'X-XSRF-TOKEN': csrfToken,
                },
            });
            if (response.data.success) {
                setResirvations(resirvations.map(reservation =>
                    reservation.id === reservationId ? { ...reservation, statut: newStatut } : reservation
                ));
            }
        } catch (error) {
            console.log('Error updating statut:', error);
        } finally {
            setLoadingActions(prev => ({ ...prev, [reservationId]: false })); 
        }
    };

    const handleButtonClick = (e, reservation, statut) => {
        e.stopPropagation(); 
        handleUpdateStatut(reservation.id, statut);
    };

    if (isLoading) {
        return <LoadingSpinner />; 
    }

    const getStatutClass = (statut) => {
        switch (statut) {
            case 'Confirmer':
                return 'bg-success text-white'; 
                return 'bg-danger text-white'; 
            case 'En attente':
                return 'bg-primary text-white'; 
            default:
                return ''; 
        }
    };

    return (
        <div className="container mt-4">
            <div className="table-responsive">
                <table className="table table-striped table-bordered table-hover">
                    <thead className="thead-dark">
                        <tr>
                            <th>ID</th>
                            <th>Prix</th>
                            <th>Statut</th>
                            <th>Nom Client</th>
                            <th>Prénom Client</th>
                            <th>Voiture</th>
                            <th>Date Début</th>
                            <th>Date Fin</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {resirvations.map((reservation) => (
                            <React.Fragment key={reservation.id}>
                                <tr onClick={() => handleRowClick(reservation)} style={{ cursor: 'pointer' }}>
                                    <td>{reservation.id}</td>
                                    <td>{reservation.prix}</td>
                                    <td className={`statut-column ${getStatutClass(reservation.statut)}`}>
                                        {reservation.statut}
                                    </td>
                                    <td>{reservation.client.user.nom}</td>
                                    <td>{reservation.client.user.prenom}</td>
                                    <td>{reservation.voiture.modele}</td>
                                    <td>{reservation.date_debut}</td>
                                    <td>{reservation.date_fin}</td>
                                    <td>
                                        <button
                                            className="btn btn-success btn-sm m-1 action-btn"
                                            disabled={reservation.statut === 'Confirmer' || reservation.statut === 'Rejeter' || loadingActions[reservation.id]}
                                            onClick={(e) => handleButtonClick(e, reservation, 'Confirmer')}
                                        >
                                            {loadingActions[reservation.id] ? 'Confirmer...' : 'Confirmer'}
                                        </button>
                                        <button
                                            className="btn btn-danger btn-sm m-1 action-btn"
                                            disabled={reservation.statut === 'Confirmer' || reservation.statut === 'Rejeter' || loadingActions[reservation.id]}
                                            onClick={(e) => handleButtonClick(e, reservation, 'Rejeter')}
                                        >
                                            {loadingActions[reservation.id] ? 'Rejeter...' : 'Rejeter'}
                                        </button>
                                    </td>
                                </tr>

                                {/* Reservation Details */}
                                {selectedReservation && selectedReservation.id === reservation.id && (
                                    <tr>
                                        <td colSpan="9">
                                            <div className="card mt-2">
                                                <div className="card-body">
                                                    <h5 className="card-title">Voiture: {reservation.voiture.modele}</h5>
                                                    <p><strong>Date Début:</strong> {reservation.date_debut}</p>
                                                    <p><strong>Date Fin:</strong> {reservation.date_fin}</p>
                                                    <p><strong>Lieu Prise:</strong> {reservation.lieu_prise.nom}</p>
                                                    <p><strong>Lieu Retour:</strong> {reservation.lieu_retour.nom}</p>
                                                    <h5>Options:</h5>
                                                    <ul className="list-group">
                                                        {reservation.options_reservation.map((option) => (
                                                            <li key={option.id} className="list-group-item">
                                                                {option.option_supplementaire.nom} - Quantité: {option.quantite}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </React.Fragment>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
