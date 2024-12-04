import React, { useState } from 'react';
import axiosInstance from '../../axiosConfig';
import Cookies from 'js-cookie';

const AddMarqueModal = ({ show, onClose, onAdd }) => {
  const [nom, setNom] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("nom", nom);
    formData.append("image", image);

    try {
      const csrfToken = Cookies.get('XSRF-TOKEN');

      const response = await axiosInstance.post(
        '/voitures/marques', 
        formData,{
          headers: {
            'X-XSRF-TOKEN': csrfToken,
          },
        }
      );

      onAdd(response.data.marque);
      onClose(); // Close the modal
      
      setNom(""); 
      setImage(null); 
    } catch (error) {
      console.error("Error adding marque:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!show) return null;

  return (
    <div className="modal d-block" tabIndex="-1" role="dialog">
      <div className="modal-dialog" role="document">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Ajouter une Marque</h5>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
            ></button>
          </div>
          <form onSubmit={handleSubmit}>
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
                  onChange={(e) => setImage(e.target.files[0])}
                  accept="image/*"
                  required
                />
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Fermer
              </button>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? "Ajout..." : "Ajouter"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddMarqueModal;
