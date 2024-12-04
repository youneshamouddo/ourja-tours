import React from 'react';

export default function Footer() {
  return (
    <div className="container-fluid bg-dark text-light footer pt-5 mt-5 wow fadeIn" data-wow-delay="0.1s">
      <div className="container py-5">
        <div className="row g-5">
          {/* Address Section */}
          <div className="col-lg-3 col-md-6">
            <h4 className="text-light mb-4">Address</h4>
            <p className="mb-2">
              <i className="fa fa-map-marker-alt me-3"></i> rue moulay sliman residence, Av. Moulay Ismail, Rabat
            </p>
            <p className="mb-2">
              <i className="fa fa-phone-alt me-3"></i>0661-537213
            </p>
            <p className="mb-2">
              <i className="fa fa-envelope me-3"></i>info@example.com
            </p>
            <div className="d-flex pt-2">
              <a className="btn btn-outline-light btn-social" href="#">
                <i className="fab fa-instagram"></i>
              </a>
              <a className="btn btn-outline-light btn-social" href="https://www.facebook.com/Ourjatrs/">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a className="btn btn-outline-light btn-social" href="https://www.tiktok.com/@ourja.tours">
                <i className="fab fa-tiktok"></i>
              </a>
              <a
                className="btn btn-outline-light btn-social"
                href="https://www.linkedin.com/in/ourja-tours-5aaa852bb/?originalSubdomain=ma"
              >
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>
          {/* Opening Hours Section */}
          <div className="col-lg-3 col-md-6">
            <h4 className="text-light mb-4">Horaire d'ouverture</h4>
            <h6 className="text-light">Lundi - Dimanche</h6>
            <p className="mb-4">Ouvert 24h/24h</p>
          </div>
          {/* Services Section */}
          <div className="col-lg-3 col-md-6">
            <h4 className="text-light mb-4">Services</h4>
            <a className="btn btn-link" href="#">
              Réservation de véhicule en ligne
            </a>
            <a className="btn btn-link" href="#">
              Sélection de type de véhicule
            </a>
            <a className="btn btn-link" href="#">
              Options supplémentaires
            </a>
          </div>
          {/* Sign Up Section */}
          <div className="col-lg-3 col-md-6">
            <h4 className="text-light mb-4">Se connecter</h4>
            <div className="position-relative mx-auto" style={{ maxWidth: '400px' }}>
              <a href="login.html">
                <button
                  type="button"
                  className="btn btn-danger py-2 position-absolute top-0 end-0 mt-2 me-7"
                >
                  SignUp
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
