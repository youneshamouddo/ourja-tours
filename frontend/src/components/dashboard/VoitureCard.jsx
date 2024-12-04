import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { API_BASE_URL } from '../../../config';
import { VOITURE_INFO } from '../../routers';
import axiosInstance from '../../axiosConfig';
import Cookies from 'js-cookie';
import UpdateVoitureModal from './UpdateVoitureModal';

const VoitureCard = ({ voiture, onDelete ,onUpdate }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showUpdateModal,setShowUpdateModal] = useState(false);

  const handleImageLoad = () => {
    setIsLoading(false);
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const csrfToken = Cookies.get('XSRF-TOKEN');
      await axiosInstance.delete(`/voitures/${voiture.id}`, {
        headers: {
          'X-XSRF-TOKEN': csrfToken,
        },
      });
      onDelete(voiture.id); 
      setShowDeleteModal(false); 
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="col-md-3 col-sm-6">
      <Link
        to={`${VOITURE_INFO}/${voiture.id}`}
        className="text-decoration-none"
      >
        <div
          className="card border-0 shadow-sm rounded-lg"
          style={{
            filter: isLoading ? 'blur(10px)' : 'none',
            transition: 'filter 0.3s ease-in-out',
            minHeight: '250px',
            borderRadius: '8px',
          }}
        >
          <div className="position-relative" style={{ flex: 1 }}>
            <img
              src={`${API_BASE_URL}/storage/${voiture.img}`}
              alt={voiture.modele}
              className="card-img-top rounded-top"
              style={{
                height: '150px',
                objectFit: 'cover',
              }}
              onLoad={handleImageLoad}
            />
            {/* Dropdown menu for Delete inside the card */}
            <button
              className="btn btn-light btn-sm position-absolute top-0 end-0 m-2 rounded-circle"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <i className="bi bi-three-dots"></i>
            </button>
            <ul className="dropdown-menu">
              <li>
                <button
                  className="dropdown-item text-danger"
                  onClick={(e) => {
                    e.preventDefault();
                    setShowDeleteModal(true); 
                  }}
                >
                  <i className="bi bi-trash"></i> Supprimer
                </button>
              </li>
              <li>
                <button
                  className="dropdown-item text-primary"
                  onClick={(e) => {
                    e.preventDefault();
                    setShowUpdateModal(true); 
                  }}
                >
                  <i className="bi bi-pencil"></i> Modifier
                </button>
              </li>
            </ul>
          </div>
          <div
            className="card-body text-center"
            style={{
              backgroundColor: '#f0f0f0',
              padding: '10px',
            }}
          >
            <h5
              className="card-title fw-bold capitalize-first-letter"
              style={{ fontSize: '16px', color: '#101010', margin: '0' }}
            >
              {voiture.modele}
            </h5>
            <p
              className="card-text"
              style={{
                fontSize: '14px',
                color: '#6c757d',
                marginTop: '5px',
              }}
            >
              {voiture.immatriculation}
            </p>
          </div>
        </div>
      </Link>

      {/* Delete Modal */}
      {showDeleteModal && (
        <div
          className={`modal fade show ${showDeleteModal ? 'd-block' : ''}`}
          tabIndex="-1"
          aria-labelledby="deleteModalLabel"
          aria-hidden={!showDeleteModal}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title" id="deleteModalLabel">
                  Confirmer la suppression
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                  onClick={() => setShowDeleteModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                Êtes-vous sûr de vouloir supprimer cette voiture ?
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowDeleteModal(false)}
                >
                  Annuler
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={handleDelete}
                  disabled={isDeleting}
                >
                  {isDeleting ? 'Suppression...' : 'Supprimer'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      <UpdateVoitureModal 
        show = {showUpdateModal}
        onClose={() => setShowUpdateModal(false)}
        voiture={voiture}
        onUpdate={onUpdate}
      
      />
    </div>
  );
};

export default VoitureCard;
