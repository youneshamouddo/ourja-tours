import React, { useEffect, useState } from "react";
import axiosInstance from "../../axiosConfig";
import LoadingSpinner from "./LoadingSpinner";

export default function Carousel() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true); 

  useEffect(() => {
    axiosInstance
      .get("/places")
      .then((response) => {
        setPlaces(response.data.places);
        setLoading(false); 
      })
      .catch((error) => {
        console.error("Error fetching places:", error);
        setLoading(false); 
      });
  }, []);

  return (
    <div>
      {loading && <LoadingSpinner />} {/* Show spinner while loading */}
      <div id="header-carousel" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className="carousel-item active">
            {/* Background Image */}
            <img
              className="w-100"
              style={{ maxHeight: "600px", objectFit: "cover" }}
              src="../../../public/assets/images/stylish-black-woman-car-salon.jpg"
              alt="Stylish black woman in a car salon"
            />

            {/* Text Section */}
            <div
              className="carousel-caption d-flex flex-column justify-content-start align-items-center text-center"
              style={{ top: "15%" }}
            >
              <div className="container">
                <h1
                  className="text-uppercase text-white fw-bold mb-3"
                  style={{ fontSize: "2.8rem" }}
                >
                  Ourja Tours
                </h1>
                <p style={{ fontSize: "18px" }}>
                  Explorez les merveilles du Maroc. Louez une voiture et
                  laissez-vous guider par la route.
                </p>
              </div>
            </div>

            {/* Search Form Section */}
            <div
              className="position-absolute start-50 translate-middle-x bg-light p-5 rounded shadow-lg"
              style={{
                bottom: "50px",
                maxWidth: "950px",
                width: "90%",
                zIndex: 10,
              }}
            >
              <h4 className="text-center text-danger fw-bold mb-4">
                Réservez Maintenant
              </h4>
              <form>
                <div className="row g-3">
                  {/* Pickup Location */}
                  <div className="col-sm-6">
                    <select className="form-select form-select-sm" required>
                      <option value="" disabled selected>
                        Lieu de prise en charge
                      </option>
                      {places.map((place) => (
                        <option key={place.id} value={place.id}>
                          {place.nom}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Drop-off Location */}
                  <div className="col-sm-6">
                    <select className="form-select form-select-sm" required>
                      <option value="" disabled selected>
                        Lieu de restitution
                      </option>
                      {places.map((place) => (
                        <option key={place.id} value={place.id}>
                          {place.nom}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Pickup Date */}
                  <div className="col-6 col-sm-3">
                    <input
                      type="date"
                      className="form-control form-control-sm"
                      required
                    />
                  </div>

                  {/* Pickup Time */}
                  <div className="col-6 col-sm-3">
                    <input
                      type="time"
                      className="form-control form-control-sm"
                      required
                    />
                  </div>

                  {/* Drop-off Date */}
                  <div className="col-6 col-sm-3">
                    <input
                      type="date"
                      className="form-control form-control-sm"
                      required
                    />
                  </div>

                  {/* Drop-off Time */}
                  <div className="col-6 col-sm-3">
                    <input
                      type="time"
                      className="form-control form-control-sm"
                      required
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="col-12">
                    <button
                      className="btn btn-danger btn-sm w-100"
                      type="submit"
                      style={{ color: "white" }}
                    >
                      Rechercher
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
