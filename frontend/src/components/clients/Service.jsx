import React from 'react';
import imgKeys from '../../../public/assets/images/keys-2265003_1280.jpg';
import { Link } from 'react-router-dom';
import { CONTACT } from '../../routers';
export default function Service() {
  return (
    <div className="container-xxl service py-5">
      <div className="container">
        <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
          <h1 className="mb-5">Explorer nos Services</h1>
        </div>
        <div className="row g-4 wow fadeInUp" data-wow-delay="0.3s">
          <div className="col-lg-4">
            <div className="nav w-100 nav-pills me-4">
              <button
                className="nav-link w-100 d-flex align-items-center text-start p-4 mb-4 active service-btn"
                data-bs-toggle="pill"
                data-bs-target="#tab-pane-1"
                type="button"
              >
                <i className="fa fa-car-side fa-2x me-3 service-icon"></i>
                <h4 className="m-0 service-text">Location de véhicules courte et longue durée</h4>
              </button>
              <button
                className="nav-link w-100 d-flex align-items-center text-start p-4 mb-4 service-btn"
                data-bs-toggle="pill"
                data-bs-target="#tab-pane-2"
                type="button"
              >
                <i className="fa fa-car fa-2x me-3 service-icon"></i>
                <h4 className="m-0 service-text">Véhicules avec chauffeur</h4>
              </button>
              <button
                className="nav-link w-100 d-flex align-items-center text-start p-4 mb-4 service-btn"
                data-bs-toggle="pill"
                data-bs-target="#tab-pane-3"
                type="button"
              >
                <i className="fa fa-cog fa-2x me-3 service-icon"></i>
                <h4 className="m-0 service-text">Équipements supplémentaires</h4>
              </button>
              <button
                className="nav-link w-100 d-flex align-items-center text-start p-4 mb-0 service-btn"
                data-bs-toggle="pill"
                data-bs-target="#tab-pane-4"
                type="button"
              >
                <i className="fa-solid fa-percent fa-2x me-3 service-icon"></i>
                <h4 className="m-0 service-text">Surclassement et promotions</h4>
              </button>
            </div>
          </div>
          <div className="col-lg-8">
            <div className="tab-content w-100">
              {/* Tab 1 */}
              <div className="tab-pane fade show active" id="tab-pane-1">
                <div className="row g-4">
                  <div className="col-md-6" style={{ minHeight: '350px' }}>
                    <div className="position-relative h-100">
                      <img
                        className="position-absolute img-fluid w-100 h-100"
                        src={imgKeys}
                        style={{ objectFit: 'cover' }}
                        alt=""
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <h3 className="mb-3">Location flexible de véhicules</h3>
                    <p className="mb-4">
                      Offre une flexibilité adaptée à tous les besoins de mobilité. La location courte durée et grande
                      permet de disposer d’un véhicule pendant quelques heures ou sur plusieurs semaines, mois.
                    </p>
                    <p>
                      <i className="fa fa-check text-danger me-3"></i>Flexibilité
                    </p>
                    <p>
                      <i className="fa fa-check text-danger me-3"></i>Économies
                    </p>
                    <p>
                      <i className="fa fa-check text-danger me-3"></i>Accès à une flotte variée
                    </p>
                    <Link to={CONTACT} className="btn btn-danger py-3 px-5 mt-3">
                      Contacter nous<i className="fa fa-arrow-right ms-3"></i>
                    </Link>
                  </div>
                </div>
              </div>
              {/* Tab 2 */}
              <div className="tab-pane fade" id="tab-pane-2">
                <div className="row g-4">
                  <div className="col-md-6" style={{ minHeight: '350px' }}>
                    <div className="position-relative h-100">
                      <img
                        className="position-absolute img-fluid w-100 h-100"
                        src={imgKeys}
                        style={{ objectFit: 'cover' }}
                        alt=""
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <h3 className="mb-3">Véhicules avec chauffeur</h3>
                    <p className="mb-4">
                      Ce service consiste à louer un véhicule accompagné d’un chauffeur professionnel. 
         Ce type de location est souvent utilisé pour les déplacements privés, professionnels ou touristiques, offrant confort et tranquillité d’esprit aux clients.
                    </p>
                    <p>
                      <i className="fa fa-check text-danger me-3"></i>Déplacements professionnels

                    </p>
                    <p>
                      <i className="fa fa-check text-danger me-3"></i>Transport VIP

                    </p>
                    <p>
                      <i className="fa fa-check text-danger me-3"></i>Circuits touristiques personnalisés
                    </p>
                    <Link to={CONTACT} className="btn btn-danger py-3 px-5 mt-3">
                      Contacter nous<i className="fa fa-arrow-right ms-3"></i>
                    </Link>
                  </div>
                </div>
              </div>
              {/* Tab 3 */}
              <div className="tab-pane fade" id="tab-pane-3">
                <div className="row g-4">
                  <div className="col-md-6" style={{ minHeight: '350px' }}>
                    <div className="position-relative h-100">
                      <img
                        className="position-absolute img-fluid w-100 h-100"
                        src={imgKeys}
                        style={{ objectFit: 'cover' }}
                        alt=""
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <h3 className="mb-3">Équipements supplémentaires</h3>
                    <p className="mb-4">
                      Il s'agit des options ou accessoires proposés par une agence de location de voitures pour améliorer 
                      le confort, la sécurité ou l'expérience globale des clients. 
                    </p>
                    <p>
                      <i className="fa fa-check text-danger me-3"></i>GPS intégré

                    </p>
                    <p>
                      <i className="fa fa-check text-danger me-3"></i>Sièges pour enfants

                    </p>
                    <p>
                      <i className="fa fa-check text-danger me-3"></i>Wi-Fi embarqué
                    </p>
                    <Link to={CONTACT} className="btn btn-danger py-3 px-5 mt-3">
                      Contacter nous<i className="fa fa-arrow-right ms-3"></i>
                    </Link>
                  </div>
                </div>
              </div>
              {/* Tab 4 */}
              <div className="tab-pane fade" id="tab-pane-4">
                <div className="row g-4">
                  <div className="col-md-6" style={{ minHeight: '350px' }}>
                    <div className="position-relative h-100">
                      <img
                        className="position-absolute img-fluid w-100 h-100"
                        src={imgKeys}
                        style={{ objectFit: 'cover' }}
                        alt=""
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <h3 className="mb-3">Surclassement et promotions</h3>
                    <p className="mb-4">
                    Le surclassement permet d'obtenir un véhicule de catégorie supérieure sans frais supplémentaires, 
                 tandis que les promotions incluent des réductions ou des avantages spéciaux pour fidéliser ou attirer des clients.

                    </p>
                    <p>
                      <i className="fa fa-check text-danger me-3"></i>Offres saisonnières 

                    </p>
                    <p>
                      <i className="fa fa-check text-danger me-3"></i>Programme de fidélité

                    </p>
                    <p>
                      <i className="fa fa-check text-danger me-3"></i>Surclassements gratuits pour événements spéciaux
                    </p>
                    <Link to={CONTACT} className="btn btn-danger py-3 px-5 mt-3">
                      Contacter nous<i className="fa fa-arrow-right ms-3"></i>
                    </Link>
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
