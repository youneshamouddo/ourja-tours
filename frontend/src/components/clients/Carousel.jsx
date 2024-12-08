import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axiosInstance from "../../axiosConfig";
import SwipeableAlert from "./SwipeableAlert";
import LoadingSpinner from "./LoadingSpinner"; // Your spinner component
import { setDateAndPlace } from "../../redux/slices/resirvationSlice";
import { useNavigate } from "react-router-dom";
import { VOITURES_CLIENT } from "../../routers";
export default function Carousel() {
  const lieu_prise = useSelector(state => state.resirvation.lieu_prise);
  const lieu_retour = useSelector(state => state.resirvation.lieu_retour);
  const date_debut = useSelector(state => state.resirvation.date_debut);
  const heure_debut = useSelector(state => state.resirvation.heure_debut);
  const date_fin = useSelector(state => state.resirvation.date_fin);
  const heure_fin = useSelector(state => state.resirvation.heure_fin);
  const navigate = useNavigate();
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    lieu_prise: lieu_prise || "",
    lieu_retour: lieu_retour || "",
    date_debut: date_debut || "",
    heure_debut: heure_debut || "",
    date_fin: date_fin || "",
    heure_fin: heure_fin || "",
  });
  const [errors, setErrors] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    setLoading(true);
    axiosInstance
      .get("/places")
      .then((response) => {
        setPlaces(response.data.places);
        setLoading(false); // Stop spinner once data is fetched
      })
      .catch((error) => {
        console.error("Error fetching places:", error);
        setLoading(false);
      });
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const newErrors = [];

    // Validation
    const currentDate = new Date().toISOString().split('T')[0]; // Get today's date in YYYY-MM-DD format

    if (!formData.lieu_prise) newErrors.push("Veuillez sélectionner un lieu de prise en charge.");
    if (!formData.lieu_retour) newErrors.push("Veuillez sélectionner un lieu de restitution.");
    if (!formData.date_debut) newErrors.push("Veuillez sélectionner une date de début.");
    if (!formData.heure_debut) newErrors.push("Veuillez sélectionner une heure de début.");
    if (!formData.date_fin) newErrors.push("Veuillez sélectionner une date de fin.");
    if (!formData.heure_fin) newErrors.push("Veuillez sélectionner une heure de fin.");
    if (formData.date_debut > formData.date_fin) newErrors.push("La date de fin doit être supérieure à la date de début.");
    if (formData.date_debut === formData.date_fin && formData.heure_debut === formData.heure_fin && 
      formData.date_debut !== "" && formData.date_fin !== ""
    ) {
      newErrors.push("La date et l'heure de début ne doivent pas être identiques à la date et l'heure de fin.");
    }

    // Check if `date_debut` is today or after today's date
    if (formData.date_debut < currentDate) {
      newErrors.push("La date de début doit être aujourd'hui ou une date ultérieure.");
    }


    if (newErrors.length > 0) {
      setErrors(newErrors);
      return;
    }

    // Dispatch to Redux
    dispatch(
      setDateAndPlace({
        lieu_prise: formData.lieu_prise,
        lieu_retour: formData.lieu_retour,
        date_debut: formData.date_debut,
        heure_debut: formData.heure_debut,
        date_fin: formData.date_fin,
        heure_fin: formData.heure_fin,
      })
    );

    // Reset errors
    setErrors([]);

    navigate(VOITURES_CLIENT);
  };

  if(loading){
    return  <LoadingSpinner />
  }

  return (
    <header className="bg-dark text-light d-flex align-items-center py-5 vh-100"
            style={{
              backgroundImage: 'url(/assets/images/stylish-black-woman-car-salon.jpg)', // Replace with the actual path to your image
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
            }}
    
    >
      <SwipeableAlert
        messages={errors}
        onClose={() => setErrors([])}
        duration={3000}
      />
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 text-center text-lg-start">
            <h1 className="display-4 fw-bold">Ourja Tours</h1>
            <p className="lead">
              Explorez les merveilles du Maroc. Louez une voiture et laissez-vous guider par la route.
            </p>
          </div>
          <div className="col-lg-6">
            <div className="bg-light text-dark p-4 rounded shadow-lg">
              <h4 className="text-center text-danger fw-bold mb-3">Réservez Maintenant</h4>
              <form onSubmit={handleSearch}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <select
                      className="form-select"
                      name="lieu_prise"
                      value={formData.lieu_prise}
                      onChange={handleInputChange}
                    >
                      <option value="" disabled>
                        Lieu de prise en charge
                      </option>
                      {places.map((place) => (
                        <option key={place.id} value={place.id}>
                          {place.nom}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-6">
                    <select
                      className="form-select"
                      name="lieu_retour"
                      value={formData.lieu_retour}
                      onChange={handleInputChange}
                    >
                      <option value="" disabled>
                        Lieu de restitution
                      </option>
                      {places.map((place) => (
                        <option key={place.id} value={place.id}>
                          {place.nom}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="date_debut">Date debut</label>
                    <input
                      type="date"
                      id="date_debut"
                      className="form-control"
                      name="date_debut"
                      value={formData.date_debut}
                      onChange={handleInputChange}
                      placeholder="Date de début"
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="heure_debut">Heure debut</label>
                    <input
                      id="heure_debut"
                      type="time"
                      className="form-control"
                      name="heure_debut"
                      value={formData.heure_debut}
                      onChange={handleInputChange}
                      placeholder="Heure de début"
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="date_fin">Date fin</label>
                    <input
                      id="date_fin"
                      type="date"
                      className="form-control"
                      name="date_fin"
                      value={formData.date_fin}
                      onChange={handleInputChange}
                      placeholder="Date de fin"
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="heure_fin">Heure fin</label>
                    <input
                      id="heure_fin"
                      type="time"
                      className="form-control"
                      name="heure_fin"
                      value={formData.heure_fin}
                      onChange={handleInputChange}
                      placeholder="Heure de fin"
                    />
                  </div>
                  <div className="col-12">
                    <button className="btn btn-danger w-100" type="submit">
                      Rechercher
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
