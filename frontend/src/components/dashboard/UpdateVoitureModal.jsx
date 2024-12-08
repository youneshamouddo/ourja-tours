import React, { useEffect, useState } from "react";
import axiosInstance from "../../axiosConfig";
import Cookies from "js-cookie";

const UpdateVoitureModal = ({ show, onClose, voiture, onUpdate }) => {
  const [formData, setFormData] = useState({
    modele: '',
    immatriculation: '',
    coleur: '',
    prix: '',
    klm: '',
    passagers: '',
    bagages: '',
    boite_vitesse: '',
    carburant: '',
    taxe: '',
    taxe_period: '',
    visite_technique: '',
    visite_technique_period: '',
    assurance: '',
    assurance_period: '',
    reparation: '',
    penalite: '',
    gamme_id: '',
    img: null,
  });

  const [gammes, setGammes] = useState([]);

  useEffect(() => {
    // Fetch gammes when the modal is shown
    const fetchGammes = async () => {
      try {
        const response = await axiosInstance.get("/gammes"); // Replace with your actual endpoint
        setGammes(response.data.gammes); // Assuming response.data is an array of gammes
      } catch (error) {
        console.error("Error fetching gammes:", error);
      }
    };

    if (show) {
      fetchGammes();
    }

    // If voiture is updated, update the form data
    if (voiture) {
      setFormData({
        modele: voiture.modele || '',
        immatriculation: voiture.immatriculation || '',
        coleur: voiture.coleur || '',
        prix: voiture.prix || '',
        klm: voiture.klm || '',
        passagers: voiture.passagers || '',
        bagages: voiture.bagages || '',
        boite_vitesse: voiture.boite_vitesse || '',
        carburant: voiture.carburant || '',
        taxe: voiture.taxe || '',
        taxe_period: voiture.taxe_period || '',
        visite_technique: voiture.visite_technique || '',
        visite_technique_period: voiture.visite_technique_period || '',
        assurance: voiture.assurance || '',
        assurance_period: voiture.assurance_period || '',
        reparation: voiture.reparation || '',
        penalite: voiture.penalite || '',
        gamme_id: voiture.gamme ? voiture.gamme.id : '', 
        img: null,
      });
    }
  }, [show, voiture,gammes]); // Re-run if voiture or show changes

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "file" ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const voitureData = new FormData();
    Object.keys(formData).forEach((key) => {
      if (formData[key] !== null) {
        voitureData.append(key, formData[key]);
      }
    });
    voitureData.append("_method", "PUT");
    try {
      const csrfToken = Cookies.get("XSRF-TOKEN");
      const response = await axiosInstance.post(`/voitures/${voiture.id}`, voitureData, {
        headers: { "X-XSRF-TOKEN": csrfToken },
      });

      onUpdate(voiture.id, {
        modele: response.data.voiture.modele,
        immatriculation: response.data.voiture.immatriculation,
        img: response.data.voiture.img,
      });
      onClose();
    } catch (error) {
      console.error("Error updating voiture:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!show) return null;

  return (
    <div className="modal d-block" tabIndex="-1" role="dialog">
      <div className="modal-dialog modal-lg" role="document">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Modifier la voiture</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body" style={{ maxHeight: "400px", overflowY: "auto" }}>
              {/* Fields */}
              <div className="mb-3">
                <label>Modèle</label>
                <input
                  type="text"
                  className="form-control"
                  name="modele"
                  value={formData.modele}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label>Immatriculation</label>
                <input
                  type="text"
                  className="form-control"
                  name="immatriculation"
                  value={formData.immatriculation}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label>Couleur</label>
                <input
                  type="text"
                  className="form-control"
                  name="coleur"
                  value={formData.coleur}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label>Prix</label>
                <input
                  type="text"
                  className="form-control"
                  name="prix"
                  value={formData.prix}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label>Kilométrage</label>
                <input
                  type="text"
                  className="form-control"
                  name="klm"
                  value={formData.klm}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label>Passagers</label>
                <input
                  type="number"
                  className="form-control"
                  name="passagers"
                  value={formData.passagers}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label>Bagages</label>
                <input
                  type="number"
                  className="form-control"
                  name="bagages"
                  value={formData.bagages}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label>Boîte de Vitesse</label>
                <select
                  className="form-select"
                  name="boite_vitesse"
                  value={formData.boite_vitesse}
                  onChange={handleChange}
                  required
                >
                  <option value="manuelle">Manuelle</option>
                  <option value="automatique">Automatique</option>
                </select>
              </div>

              <div className="mb-3">
                <label>Carburant</label>
                <input
                  type="text"
                  className="form-control"
                  name="carburant"
                  value={formData.carburant}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label>Gamme</label>
                <select
                  className="form-select"
                  name="gamme_id"
                  value={formData.gamme_id}
                  onChange={handleChange}
                  required
                >
                  <option value="">Sélectionner une gamme</option>
                  {gammes.map((gamme) => (
                    <option key={gamme.id} value={gamme.id}>
                      {gamme.nom}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <label>Image</label>
                <input
                  type="file"
                  className="form-control"
                  name="img"
                  onChange={handleChange}
                  accept="image/*"
                />
              </div>
            </div>

            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Fermer
              </button>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? "Mise à jour..." : "Mettre à jour"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UpdateVoitureModal;
