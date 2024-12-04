import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import axiosInstance from '../../axiosConfig';
import Cookies from 'js-cookie';
import LoadingSpinner from './LoadingSpinner';
import { fetchUser } from '../../redux/slices/userSlice';
export default function UpdateProfileModal({ user, showModal, closeModal }) {
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    nom: user.nom || '',
    prenom: user.prenom || '',
    email: user.email || '',
    password: '',
    password_confirmation: '', 
  });
  const [isLoading, setIsLoading] = useState(false);
  const [confirmMessage, setConfirmMessage] = useState('');
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setConfirmMessage('');

    try {
      const csrfToken = Cookies.get('XSRF-TOKEN');
      
      const response = await axiosInstance.put(`/admin/update`, formData, {
        headers: {
          'X-XSRF-TOKEN': csrfToken,
        },
      });

      if (response.data.success) {
        setConfirmMessage('Informations mises à jour avec succès');
        
        dispatch(fetchUser());
        
        closeModal();
      }
    } catch (error) {
      setError('Erreur lors de la mise à jour des informations.');
      console.log(error.response?.data || error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className={`modal fade ${showModal ? 'show d-block' : ''}`}
      tabIndex="-1"
      role="dialog"
      aria-labelledby="updateProfileModalLabel"
      aria-hidden={!showModal}
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
    >
      <div className="modal-dialog" role="document">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title" id="updateProfileModalLabel">Mettre à jour vos informations</h5>
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={closeModal}
            ></button>
          </div>
          <div className="modal-body">
            {isLoading ? (
              <LoadingSpinner />
            ) : (
              <form onSubmit={handleSubmit}>
                {confirmMessage && <div className="alert alert-success">{confirmMessage}</div>}
                {error && <div className="alert alert-danger">{error}</div>}
                <div className="mb-3">
                  <label htmlFor="nom" className="form-label">Nom</label>
                  <input
                    type="text"
                    className="form-control"
                    id="nom"
                    name="nom"
                    value={formData.nom}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="prenom" className="form-label">Prénom</label>
                  <input
                    type="text"
                    className="form-control"
                    id="prenom"
                    name="prenom"
                    value={formData.prenom}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="password" className="form-label">Nouveau mot de passe</label>
                  <input
                    type="password"
                    className="form-control"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="password_confirmation" className="form-label">Confirmer le mot de passe</label>
                  <input
                    type="password"
                    className="form-control"
                    id="password_confirmation"
                    name="password_confirmation"
                    value={formData.password_confirmation}
                    onChange={handleInputChange}
                  />
                </div>
                <button type="submit" className="btn btn-primary w-100">
                  Mettre à jour
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
