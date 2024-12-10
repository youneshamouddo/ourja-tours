import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import axiosInstance from '../../axiosConfig';
import Cookies from 'js-cookie'; // Ensure you have js-cookie installed
import LoadingSpinner from '../../components/clients/LoadingSpinner';
import SwipeableAlert from '../../components/clients/SwipeableAlert';
import { fetchUser } from '../../redux/slices/userSlice';

export default function Compte() {
  const { user } = useSelector((state) => state.user);  // Get the user data from Redux store
  const [reservations, setReservations] = useState([]);  // State to store the reservations
  const [loading, setLoading] = useState(true);  // State for loading spinner
  const [showModal, setShowModal] = useState(false);  // State for delete account modal visibility
  const [showUpdateModal, setShowUpdateModal] = useState(false);  // State for update modal visibility
  const [updatedUser, setUpdatedUser] = useState({  // State for the user info to update
    nom: user?.nom || '',
    prenom: user?.prenom || '',
    password: '',
    password_confirmation: ''
  });
  const [errorMessages, setErrorMessages] = useState([]);
  const dispatch = useDispatch();  // State for storing validation errors

  // Fetch reservations on mount
  useEffect(() => {
    const fetchReservations = async () => {
      try {
        const response = await axiosInstance.get('/resirvations/client');
        setReservations(response.data.resirvations);
      } catch (error) {
        console.error('There was an error fetching the reservations:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchReservations();
  }, []);  // Empty dependency array means this runs once when the component mounts

  // Handle account deletion
  const handleDeleteAccount = async () => {
    try {
      const csrfToken = Cookies.get('XSRF-TOKEN');
      await axiosInstance.delete('/clients', {
        headers: {
          'X-XSRF-TOKEN': csrfToken,
        },
      });
    } catch (error) {
      console.error('There was an error deleting the account:', error);
    }
  };

  // Handle updating user information
  const handleUpdateUser = async () => {
    const { nom, prenom, password, password_confirmation } = updatedUser;
    const errors = [];

    // Validate fields
    if (!nom || !prenom) {
      errors.push('Tous les champs doivent être remplis.');
    }

    // Password validation (only if password is provided)
    if (password && password.length < 6) {
      errors.push('Le mot de passe doit comporter au moins 6 caractères.');
    }

    if (password && password !== password_confirmation) {
      errors.push('Les mots de passe ne correspondent pas.');
    }

    if (errors.length > 0) {
      setErrorMessages(errors);
      return;
    }

    // Prepare the data to be sent in the update request
    const dataToUpdate = { nom, prenom };
    
    // Only add password fields if they are not empty
    if (password) {
      dataToUpdate.password = password;
      dataToUpdate.password_confirmation = password_confirmation;
    }

    try {
      const csrfToken = Cookies.get('XSRF-TOKEN');
      const response = await axiosInstance.put('/clients', dataToUpdate, {
        headers: {
          'X-XSRF-TOKEN': csrfToken,
        },
      });

      if (response.status === 200) {
        setShowUpdateModal(false);
        dispatch(fetchUser());
      }
    } catch (error) {
      console.error('There was an error updating the user:', error);
    }
  };

  // Update user info in state
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUpdatedUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="container-fluid pt-5 vh-100 d-flex justify-content-center align-items-center bg-light">
      <div className="card shadow-lg border-danger" style={{ width: '28rem', borderRadius: '12px' }}>

        {/* Card Header */}
        <div className="card-header bg-danger text-white text-center" style={{ borderTopLeftRadius: '12px', borderTopRightRadius: '12px' }}>
          <h5 className="mb-0">Compte Utilisateur</h5>
        </div>

        {/* User Information */}
        <div className="card-body">
          <div className="text-center mb-4">
            <i className="fas fa-user-circle fa-4x text-danger"></i>
          </div>
          <p className="card-text">
            <strong>Nom:</strong> {user?.nom || ''}
          </p>
          <p className="card-text">
            <strong>Prénom:</strong> {user?.prenom || ''}
          </p>
          <p className="card-text">
            <strong>Email:</strong> {user?.email || ''}
          </p>
          <div className="d-flex justify-content-between">
            <button className="btn btn-outline-danger btn-sm" onClick={() => setShowUpdateModal(true)}>Modifier les informations</button>
            <button className="btn btn-danger btn-sm" onClick={() => setShowModal(true)}>Supprimer le compte</button>
          </div>
        </div>

        {/* Reservations Table */}
        <div className="card-body">
          <h5 className="card-title text-danger">Réservations</h5>

          {loading ? <LoadingSpinner /> : (
            <table className="table table-bordered">
              <thead className="bg-danger text-white">
                <tr>
                  <th>ID</th>
                  <th>Voiture</th>
                  <th>Prix</th>
                  <th>Statut</th>
                </tr>
              </thead>
              <tbody>
                {reservations.map((res) => (
                  <tr key={res.id}>
                    <td>{res.id}</td>
                    <td>{res.voiture?.modele}</td>
                    <td>{res.prix}MAD</td>
                    <td>{res.statut}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Modal for Deleting Account */}
      {showModal && (
        <div className="modal fade show" style={{ display: 'block' }} tabIndex="-1" aria-labelledby="deleteAccountModal" aria-hidden="true">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title text-danger" id="deleteAccountModal">Confirmer la Suppression</h5>
                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body">
                <p>Êtes-vous sûr de vouloir supprimer votre compte ? Cette action est irréversible.</p>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Annuler</button>
                <button type="button" className="btn btn-danger" onClick={handleDeleteAccount}>Supprimer le compte</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal for Updating User Information */}
      {showUpdateModal && (
        <div className="modal fade show" style={{ display: 'block' }} tabIndex="-1" aria-labelledby="updateUserModal" aria-hidden="true">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title text-danger" id="updateUserModal">Modifier les informations</h5>
                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" onClick={() => setShowUpdateModal(false)}></button>
              </div>
              <div className="modal-body">
                <form>
                  <div className="mb-3">
                    <label htmlFor="nom" className="form-label">Nom</label>
                    <input
                      type="text"
                      className="form-control"
                      id="nom"
                      name="nom"
                      value={updatedUser.nom}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="prenom" className="form-label">Prénom</label>
                    <input
                      type="text"
                      className="form-control"
                      id="prenom"
                      name="prenom"
                      value={updatedUser.prenom}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="password" className="form-label">Mot de passe</label>
                    <input
                      type="password"
                      className="form-control"
                      id="password"
                      name="password"
                      value={updatedUser.password}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="password_confirmation" className="form-label">Confirmer le mot de passe</label>
                    <input
                      type="password"
                      className="form-control"
                      id="password_confirmation"
                      name="password_confirmation"
                      value={updatedUser.password_confirmation}
                      onChange={handleChange}
                    />
                  </div>
                </form>

                {errorMessages.length > 0 && (
                  <SwipeableAlert messages={errorMessages} onClose={() => setErrorMessages([])} />
                )}
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowUpdateModal(false)}>Annuler</button>
                <button type="button" className="btn btn-danger" onClick={handleUpdateUser}>Sauvegarder</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
