import React from 'react';

export default function About() {
  return (
    <div className="container-xxl py-5">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-6 pt-4" style={{ minHeight: '400px' }}>
            <div className="position-relative h-100 wow fadeIn" data-wow-delay="0.1s">
              <img
                className="position-absolute img-fluid w-100 h-80"
                src="../../../public/assets/images/side-view-hands-holding-car-key.jpg"
                style={{ objectFit: 'cover' }}
                alt="Hands holding a car key"
              />
            </div>
          </div>
          <div className="col-lg-6">
            <h1 className="mb-4">
              <span className="text-danger">Ourja tours </span> meilleur agence de location de voiture
            </h1>
            <p className="mb-4">
              Notre agence de location de voitures offre une expérience complète et flexible pour répondre à vos
              besoins de mobilité. Grâce à notre plateforme en ligne intuitive, vous pouvez facilement réserver un
              véhicule parmi une large gamme de voitures adaptées à tous les budgets.
            </p>
            <div className="row g-4 mb-3 pb-3">
              <div className="col-12 wow fadeIn" data-wow-delay="0.1s">
                <div className="d-flex">
                  <div
                    className="bg-light d-flex flex-shrink-0 align-items-center justify-content-center mt-1"
                    style={{ width: '45px', height: '45px' }}
                  >
                    <span className="fw-bold text-secondary">01</span>
                  </div>
                  <div className="ps-3">
                    <h6>Réservation de véhicule en ligne</h6>
                    <span>Les clients peuvent consulter la disponibilité des véhicules</span>
                  </div>
                </div>
              </div>
              <div className="col-12 wow fadeIn" data-wow-delay="0.3s">
                <div className="d-flex">
                  <div
                    className="bg-light d-flex flex-shrink-0 align-items-center justify-content-center mt-1"
                    style={{ width: '45px', height: '45px' }}
                  >
                    <span className="fw-bold text-secondary">02</span>
                  </div>
                  <div className="ps-3">
                    <h6>Sélection de type de véhicule</h6>
                    <span>L'agence propose un catalogue de voitures varié</span>
                  </div>
                </div>
              </div>
              <div className="col-12 wow fadeIn" data-wow-delay="0.5s">
                <div className="d-flex">
                  <div
                    className="bg-light d-flex flex-shrink-0 align-items-center justify-content-center mt-1"
                    style={{ width: '45px', height: '45px' }}
                  >
                    <span className="fw-bold text-secondary">03</span>
                  </div>
                  <div className="ps-3">
                    <h6>Support client et assistance routière</h6>
                    <span>L'agence offre un service de support client pour répondre aux questions</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
