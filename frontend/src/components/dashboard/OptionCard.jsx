import React, { useState } from 'react';
import { API_BASE_URL } from '../../../config';
import axiosInstance from '../../axiosConfig';
import Cookies from 'js-cookie';

const OptionCard = ({ id, nom, prix, desc, onDelete, onUpdate }) => {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [updatedNom, setUpdatedNom] = useState(nom);
  const [updatedPrix, setUpdatedPrix] = useState(prix);
  const [updatedDesc, setUpdatedDesc] = useState(desc);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const csrfToken = Cookies.get('XSRF-TOKEN');
      await axiosInstance.delete(`/options_supplementaire/${id}`, {
        headers: {
          'X-XSRF-TOKEN': csrfToken,
        },
      });
      onDelete(id);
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

    const updatedData = {
      nom: updatedNom,
      prix: updatedPrix,
      desc: updatedDesc,
    };

    try {
      const csrfToken = Cookies.get('XSRF-TOKEN');
      const response = await axiosInstance.put(
        `/options_supplementaire/${id}`,
        updatedData,
        {
          headers: {
            'X-XSRF-TOKEN': csrfToken,
          },
        }
      );
      onUpdate(id, response.data.option); 
      setShowUpdateModal(false);
    } catch (error) {
      console.error('Erreur lors de la mise à jour:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="col-md-4 col-sm-6 mb-4">
      <div className="card border-0 shadow rounded-lg overflow-hidden">
        <div
          className="card-header text-white text-center py-3"
          style={{
            background: 'linear-gradient(135deg, #6a11cb, #2575fc)',
          }}
        >
          <h5 className="card-title fw-bold mb-0">{nom}</h5>
        </div>
        <div className="card-body text-center p-4">
          <p className="card-text text-muted mb-2">{desc}</p>
          <p className="card-text text-primary fw-bold">{prix} MAD</p>
          {/* Action buttons */}
          <div className="d-flex justify-content-center gap-2 mt-3">
            <button
              className="btn btn-outline-danger btn-sm rounded-pill px-4"
              onClick={() => setShowDeleteModal(true)}
            >
              Supprimer
            </button>
            <button
              className="btn btn-outline-primary btn-sm rounded-pill px-4"
              onClick={() => setShowUpdateModal(true)}
            >
              Modifier
            </button>
          </div>
        </div>
      </div>

      {/* Delete Modal */}
      {showDeleteModal && (
        <div
          className={`modal fade show ${showDeleteModal ? 'd-block' : ''}`}
          tabIndex="-1"
          aria-hidden={!showDeleteModal}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirmer la suppression</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowDeleteModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                Êtes-vous sûr de vouloir supprimer cette option supplémentaire ?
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

      {/* Update Modal */}
      {showUpdateModal && (
        <div
          className={`modal fade show ${showUpdateModal ? 'd-block' : ''}`}
          tabIndex="-1"
          aria-hidden={!showUpdateModal}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Modifier l'option supplémentaire</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowUpdateModal(false)}
                ></button>
              </div>
              <form onSubmit={handleUpdate}>
                <div className="modal-body">
                  <div className="form-group mb-3">
                    <label>Nom</label>
                    <input
                      type="text"
                      className="form-control"
                      value={updatedNom}
                      onChange={(e) => setUpdatedNom(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group mb-3">
                    <label>Prix </label>
                    <input
                      type="number"
                      className="form-control"
                      value={updatedPrix}
                      onChange={(e) => setUpdatedPrix(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group mb-3">
                    <label>Description</label>
                    <textarea
                      className="form-control"
                      value={updatedDesc}
                      onChange={(e) => setUpdatedDesc(e.target.value)}
                      rows="3"
                      required
                    ></textarea>
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowUpdateModal(false)}
                  >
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

export default OptionCard;
