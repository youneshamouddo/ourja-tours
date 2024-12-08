import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setDateAndPlace } from "../../redux/slices/resirvationSlice";
import SwipeableAlert from "../clients/SwipeableAlert";
import axiosInstance from "../../axiosConfig";

export default function ChangeResirvationDateLieu() {
  const dispatch = useDispatch();

  // Redux state
  const { lieu_prise, lieu_retour, date_debut, heure_debut, date_fin, heure_fin } = useSelector(
    (state) => state.resirvation
  );

  // Local states
  const [formData, setFormData] = useState({
    lieu_prise: lieu_prise || "",
    lieu_retour: lieu_retour || "",
    date_debut: date_debut || "",
    heure_debut: heure_debut || "",
    date_fin: date_fin || "",
    heure_fin: heure_fin || "",
  });

  const [places, setPlaces] = useState([]);
  const [errors, setErrors] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false); // Track loading state

  // Fetch places
  useEffect(() => {
    const fetchPlaces = async () => {
      setLoading(true); // Set loading to true when fetching
      try {
        const response = await axiosInstance.get("/places");
        setPlaces(response.data.places);
      } catch (error) {
        setErrors((prevErrors) => [
          ...prevErrors,
          "Erreur lors du chargement des lieux. Veuillez réessayer.",
        ]);
      } finally {
        setLoading(false); // Set loading to false after the fetch
      }
    };

    fetchPlaces();
  }, []);

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle form submission
  const handleSearch = async (e) => {
    e.preventDefault();
    const validationErrors = [];

    const currentDate = new Date().toISOString().split("T")[0];

    // Validate form inputs
    if (!formData.lieu_prise) validationErrors.push("Veuillez sélectionner un lieu de prise en charge.");
    if (!formData.lieu_retour) validationErrors.push("Veuillez sélectionner un lieu de restitution.");
    if (!formData.date_debut) validationErrors.push("Veuillez sélectionner une date de début.");
    if (!formData.heure_debut) validationErrors.push("Veuillez sélectionner une heure de début.");
    if (!formData.date_fin) validationErrors.push("Veuillez sélectionner une date de fin.");
    if (!formData.heure_fin) validationErrors.push("Veuillez sélectionner une heure de fin.");
    if (formData.date_debut > formData.date_fin) validationErrors.push("La date de fin doit être supérieure à la date de début.");
    if (formData.date_debut === formData.date_fin && formData.heure_debut === formData.heure_fin) {
      validationErrors.push("La date et l'heure de début ne doivent pas être identiques à la date et l'heure de fin.");
    }
    if (formData.date_debut < currentDate) {
      validationErrors.push("La date de début doit être aujourd'hui ou une date ultérieure.");
    }

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      dispatch(setDateAndPlace(formData));
      setErrors([]);  // Clear errors after success
      setShowModal(false);  // Close modal on success
    } catch (error) {
      setErrors(["Erreur lors de la modification de la réservation. Veuillez réessayer."]);
    }
  };

  // Handle closing swipeable alert
  const handleCloseAlert = () => setErrors([]);

  return (
    <div className="container mt-5 pt-5">
      {/* SwipeableAlert component on top */}
      <div style={{ position: 'absolute', top: 10, left: 0, right: 0, zIndex: 1051 }}>
        <SwipeableAlert messages={errors} onClose={handleCloseAlert} duration={3000} />
      </div>

      {/* Blur effect on the container while loading */}
      <div
        className="row"
        style={{
          filter: loading ? "blur(5px)" : "none", // Apply blur if loading
          pointerEvents: loading ? "none" : "auto", // Disable interactions while loading
        }}
      >
        <div className="col-md-12">
          <div className="card shadow-sm">
            <div className="card-body">
              <div className="row">
                <div className="col-md-8">
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="reservation-info">
                      <div className="p-4">
                        <p>
                          <strong>Lieu de prise en charge:</strong>{" "}
                          {places.find((place) => place.id === parseInt(formData.lieu_prise))?.nom}
                        </p>
                        <p>
                          <strong>Date début:</strong> {`${formData.date_debut}, ${formData.heure_debut}`}
                        </p>
                      </div>
                    </div>

                    <div className="separator">
                      <span className="fs-4">{">"}</span>
                    </div>

                    <div className="reservation-info">
                      <div className="p-4">
                        <p>
                          <strong>Lieu de restitution:</strong>{" "}
                          {places.find((place) => place.id === parseInt(formData.lieu_retour))?.nom}
                        </p>
                        <p>
                          <strong>Date fin:</strong> {`${formData.date_fin}, ${formData.heure_fin}`}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-md-4 d-flex justify-content-center align-items-center">
                  <button
                    type="button"
                    className="btn btn-danger w-100"
                    onClick={() => setShowModal(true)}
                  >
                    Modifier
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Modal */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            zIndex: 1050,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            className="modal-content"
            style={{
              backgroundColor: "white",
              padding: "20px",
              borderRadius: "5px",
              boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
              maxWidth: "500px",
              width: "100%",
            }}
          >
            <div className="modal-header">
              <h5 className="modal-title">Modifier la Réservation</h5>
              <button
                type="button"
                className="btn-close"
                onClick={() => setShowModal(false)}
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleSearch}>
                {/* Form Fields */}
                <div className="row g-3">
                  <div className="col-md-6">
                    <label htmlFor="lieu_prise">Lieu de prise en charge</label>
                    <select
                      className="form-select"
                      name="lieu_prise"
                      value={formData.lieu_prise}
                      onChange={handleInputChange}
                    >
                      <option value="" disabled>
                        Sélectionner Lieu de prise en charge
                      </option>
                      {places.map((place) => (
                        <option key={place.id} value={place.id}>
                          {place.nom}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="lieu_retour">Lieu de restitution</label>
                    <select
                      className="form-select"
                      name="lieu_retour"
                      value={formData.lieu_retour}
                      onChange={handleInputChange}
                    >
                      <option value="" disabled>
                        Sélectionner Lieu de restitution
                      </option>
                      {places.map((place) => (
                        <option key={place.id} value={place.id}>
                          {place.nom}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                {/* Date and Time Fields */}
                <div className="row g-3 mt-3">
                  <div className="col-md-6">
                    <label htmlFor="date_debut">Date début</label>
                    <input
                      type="date"
                      id="date_debut"
                      className="form-control"
                      name="date_debut"
                      value={formData.date_debut}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="heure_debut">Heure début</label>
                    <input
                      type="time"
                      className="form-control"
                      name="heure_debut"
                      value={formData.heure_debut}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
                <div className="row g-3 mt-3">
                  <div className="col-md-6">
                    <label htmlFor="date_fin">Date fin</label>
                    <input
                      type="date"
                      className="form-control"
                      name="date_fin"
                      value={formData.date_fin}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="heure_fin">Heure fin</label>
                    <input
                      type="time"
                      className="form-control"
                      name="heure_fin"
                      value={formData.heure_fin}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
                {/* Submit Button */}
                <div className="row mt-4">
                  <div className="col-12 text-end">
                    <button className="btn btn-danger" type="submit">
                      Rechercher
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
