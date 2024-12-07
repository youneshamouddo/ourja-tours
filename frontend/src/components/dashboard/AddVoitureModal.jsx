import React, { useState, useEffect } from "react";
import axiosInstance from "../../axiosConfig";
import Cookies from "js-cookie";

const AddVoitureModal = ({ show, onClose, marqueId, onAdd }) => {
  const [formData, setFormData] = useState({
    modele: "",
    immatriculation: "",
    coleur: "",
    prix: "",
    klm: "",
    passagers: "",
    bagages: "",
    boite_vitesse: "manuelle",
    carburant: "",
    taxe: "",
    taxe_period: "semestrielle",
    visite_technique: "",
    visite_technique_period: "semestrielle",
    assurance: "",
    assurance_period: "semestrielle",
    reparation: "",
    penalite: "",
    gamme_id: "", // This is now a select dropdown
    img: null,
  });

  const [loading, setLoading] = useState(false);
  const [gammes, setGammes] = useState([]); // To store fetched gamme options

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
  }, [show]);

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
      voitureData.append(key, formData[key]);
    });
    voitureData.append("marque_id", marqueId);

    try {
      const csrfToken = Cookies.get("XSRF-TOKEN");
      const response = await axiosInstance.post("/voitures", voitureData, {
        headers: { "X-XSRF-TOKEN": csrfToken },
      });

      onAdd(response.data.voiture);
      setFormData({ modele: "",
        immatriculation: "",
        coleur: "",
        prix: "",
        klm: "",
        passagers: "",
        bagages: "",
        boite_vitesse: "",
        carburant: "",
        taxe: "",
        taxe_period: "semestrielle",
        visite_technique: "",
        visite_technique_period: "semestrielle",
        assurance: "",
        assurance_period: "semestrielle",
        reparation: "",
        penalite: "",
        gamme_id: "", 
        img: null,});
      onClose();
    } catch (error) {
      console.error("Error adding voiture:", error);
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
            <h5 className="modal-title">Ajouter une Voiture</h5>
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

              {/* Taxe, Visite Technique, Assurance */}
              <div className="mb-3">
                <label>Taxe</label>
                <div className="d-flex">
                  <input
                    type="date"
                    className="form-control me-2"
                    name="taxe"
                    value={formData.taxe}
                    onChange={handleChange}
                    required
                  />
                  <select
                    name="taxe_period"
                    className="form-select"
                    value={formData.taxe_period}
                    onChange={handleChange}
                  >
                    <option value="semestrielle">Semestrielle</option>
                    <option value="annuelle">Annuelle</option>
                  </select>
                </div>
              </div>

              <div className="mb-3">
                <label>Visite Technique</label>
                <div className="d-flex">
                  <input
                    type="date"
                    className="form-control me-2"
                    name="visite_technique"
                    value={formData.visite_technique}
                    onChange={handleChange}
                    required
                  />
                  <select
                    name="visite_technique_period"
                    className="form-select"
                    value={formData.visite_technique_period}
                    onChange={handleChange}
                  >
                    <option value="semestrielle">Semestrielle</option>
                    <option value="annuelle">Annuelle</option>
                  </select>
                </div>
              </div>

              <div className="mb-3">
                <label>Assurance</label>
                <div className="d-flex">
                  <input
                    type="date"
                    className="form-control me-2"
                    name="assurance"
                    value={formData.assurance}
                    onChange={handleChange}
                    required
                  />
                  <select
                    name="assurance_period"
                    className="form-select"
                    value={formData.assurance_period}
                    onChange={handleChange}
                  >
                    <option value="semestrielle">Semestrielle</option>
                    <option value="annuelle">Annuelle</option>
                  </select>
                </div>
              </div>

              <div className="mb-3">
                <label>Réparation</label>
                <input
                  type="number"
                  className="form-control"
                  name="reparation"
                  value={formData.reparation}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label>Pénalité</label>
                <input
                  type="number"
                  className="form-control"
                  name="penalite"
                  value={formData.penalite}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Gamme Select */}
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
                  accept="image/*"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
                disabled={loading}
              >
                Fermer
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? "Ajout en cours..." : "Ajouter"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddVoitureModal;
