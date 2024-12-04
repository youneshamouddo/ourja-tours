import React, { useState } from "react";
import axiosInstance from "../../axiosConfig";
import Cookies from "js-cookie";

const AddOptionModal = ({ onAddOption }) => {
  const [showModal, setShowModal] = useState(false);
  const [nom, setNom] = useState("");
  const [prix, setPrix] = useState("");
  const [desc, setDesc] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsAdding(true);

    const newOption = { nom, prix, desc };

    try {
      const csrfToken = Cookies.get("XSRF-TOKEN");
      const response = await axiosInstance.post("/options_supplementaire", newOption, {
        headers: {
          "X-XSRF-TOKEN": csrfToken,
        },
      });

      onAddOption(response.data.option);

      setNom("");
      setPrix("");
      setDesc("");
      setShowModal(false);
    } catch (error) {
      console.error("Erreur lors de l'ajout de l'option :", error);
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <>
      {/* Button to trigger modal */}
      <button className="btn btn-primary" onClick={() => setShowModal(true)}>
        <i className="bi bi-plus-lg"></i> Ajouter une Option supplémentaire
      </button>

      {/* Modal */}
      {showModal && (
        <div className={`modal fade show d-block`} tabIndex="-1" aria-hidden={!showModal}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Ajouter une Option Supplémentaire</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  <div className="form-group mb-3">
                    <label>Nom</label>
                    <input
                      type="text"
                      className="form-control"
                      value={nom}
                      onChange={(e) => setNom(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group mb-3">
                    <label>Prix</label>
                    <input
                      type="number"
                      className="form-control"
                      value={prix}
                      onChange={(e) => setPrix(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group mb-3">
                    <label>Description</label>
                    <textarea
                      className="form-control"
                      value={desc}
                      onChange={(e) => setDesc(e.target.value)}
                      rows="3"
                      required
                    ></textarea>
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowModal(false)}
                  >
                    Fermer
                  </button>
                  <button type="submit" className="btn btn-primary" disabled={isAdding}>
                    {isAdding ? "Ajout en cours..." : "Ajouter"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AddOptionModal;
