import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { API_BASE_URL } from '../../../config';
import { VOITURES } from '../../routers';
import axiosInstance from '../../axiosConfig';
import Cookies from 'js-cookie';

const MarqueCard = ({ image, name, marque_id, onDelete, onUpdate }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [nom, setNom] = useState(name); 
  const [updatedImage, setUpdatedImage] = useState(null); 
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleImageLoad = () => {
    setIsLoading(false);
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const csrfToken = Cookies.get('XSRF-TOKEN');
      await axiosInstance.delete(`/voitures/marques/${marque_id}`, {
        headers: {
          'X-XSRF-TOKEN': csrfToken,
        },
      });
      onDelete(marque_id); 
      setShowDeleteModal(false); 
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setIsUpdating(true);
  
    const formData = new FormData();
    formData.append("_method", "put"); 
    formData.append("nom", nom);
    if (updatedImage) formData.append("image", updatedImage);
  
    try {
      const csrfToken = Cookies.get('XSRF-TOKEN');
      const response = await axiosInstance.post(  
        `/voitures/marques/${marque_id}`,
        formData,
        {
          headers: {
            'X-XSRF-TOKEN': csrfToken,
          },
        }
      );

      onUpdate(marque_id, { nom : response.data.marque.nom, image: response.data.marque.image });
      setShowUpdateModal(false); 
    } catch (error) {
      console.error("Error updating marque:", error);
    } finally {
      setIsUpdating(false);
    }
  };
  

  return (
    <div className="col-md-3 col-sm-6">
      {/* Link applied only to the image */}
      <Link to={"/" + marque_id + VOITURES} className="text-decoration-none">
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
              src={API_BASE_URL + '/storage/' + image}
              alt={name}
              className="card-img-top rounded-top"
              style={{
                height: '150px',
                objectFit: 'cover',
              }}
              onLoad={handleImageLoad}
            />
            {/* Dropdown menu for Delete and Update inside the card */}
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
                    setShowDeleteModal(true); // Show delete modal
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
                    setShowUpdateModal(true); // Show update modal
                  }}
                >
                  <i className="bi bi-pencil"></i> Modifier
                </button>
              </li>
            </ul>
          </div>
          {/* Updated card body with shorter height */}
          <div className="card-body text-center" style={{ backgroundColor: '#f0f0f0', height: '20px' }}>
            <h5 className="card-title fw-bold capitalize-first-letter" style={{ fontSize: '16px', color: '#101010' }}>
              {name}
            </h5>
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
                <h5 className="modal-title" id="deleteModalLabel">Confirmer la suppression</h5>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                  onClick={() => setShowDeleteModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                Êtes-vous sûr de vouloir supprimer cette marque ?
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowDeleteModal(false)}>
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

      {/* Update Modal */}
      {showUpdateModal && (
        <div
          className={`modal fade show ${showUpdateModal ? 'd-block' : ''}`}
          tabIndex="-1"
          aria-labelledby="updateModalLabel"
          aria-hidden={!showUpdateModal}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title" id="updateModalLabel">Modifier la Marque</h5>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                  onClick={() => setShowUpdateModal(false)}
                ></button>
              </div>
              <form onSubmit={handleUpdate}>
                <div className="modal-body">
                  <div className="form-group">
                    <label>Nom de la marque</label>
                    <input
                      type="text"
                      className="form-control"
                      value={nom}
                      onChange={(e) => setNom(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Image</label>
                    <input
                      type="file"
                      className="form-control"
                      onChange={(e) => setUpdatedImage(e.target.files[0])}
                      accept="image/*"
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowUpdateModal(false)}>
                    Fermer
                  </button>
                  <button type="submit" className="btn btn-primary" disabled={isUpdating}>
                    {isUpdating ? 'Mise à jour...' : 'Mettre à jour'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MarqueCard;
