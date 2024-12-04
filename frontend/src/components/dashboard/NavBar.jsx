import React, { useState, useRef, useEffect } from 'react';
import { useSelector } from 'react-redux';
import axiosInstance from '../../axiosConfig';
import { Link, useNavigate } from 'react-router-dom';
import { ADMIN_LOGIN, INFORMATIONS } from '../../routers';
import Cookies from 'js-cookie';

export default function NavBar() {
  const { user } = useSelector((state) => state.user);
  const [isAlertsDropdownOpen, setIsAlertsDropdownOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const navigate = useNavigate();
  const modalRef = useRef(null); 

  
  const toggleAlertsDropdown = () => setIsAlertsDropdownOpen(!isAlertsDropdownOpen);
  const toggleUserDropdown = () => setIsUserDropdownOpen(!isUserDropdownOpen);

  
  const handleLogout = () => {
    const csrfToken = Cookies.get('XSRF-TOKEN');
    axiosInstance.post('/logout/admin', {}, {
      headers: {
        'X-XSRF-TOKEN': csrfToken,
      },
    })
      .then(() => {
        navigate(ADMIN_LOGIN);
      })
      .catch((error) => {
        console.error('Error during logout:', error);
      });
  };

  // Focus management for the modal
  useEffect(() => {
    if (showLogoutModal && modalRef.current) {
      modalRef.current.focus();
    }
  }, [showLogoutModal]);

  const closeModal = () => {
    setShowLogoutModal(false);
  };

  return (
    <>
      <nav className="navbar navbar-expand navbar-light bg-black topbar mb-4 static-top shadow">
        <img src="../../public/assets/images/logow PNG.png" alt="logo location" width="100px" />

        <ul className="navbar-nav ml-auto">
          {/* Alerts Dropdown */}
          <li className="nav-item dropdown no-arrow mx-1">
            <button
              className="nav-link dropdown-toggle"
              id="alertsDropdown"
              role="button"
              onClick={toggleAlertsDropdown}
              aria-haspopup="true"
              aria-expanded={isAlertsDropdownOpen ? 'true' : 'false'}
            >
              <i className="fas fa-bell fa-fw"></i>
              <span className="badge badge-danger badge-counter"></span>
            </button>
            <div
              className={`dropdown-list dropdown-menu dropdown-menu-right shadow animated--grow-in ${isAlertsDropdownOpen ? 'show' : ''}`}
              aria-labelledby="alertsDropdown"
            >
              <h6 className="dropdown-header">Alerts Center</h6>
              {/* Example Alerts */}
              <button className="dropdown-item d-flex align-items-center">
                <div className="mr-3">
                  <div className="icon-circle bg-primary">
                    <i className="fas fa-file-alt text-white"></i>
                  </div>
                </div>
                <div>
                  <div className="small text-gray-500">December 12, 2019</div>
                  <span className="font-weight-bold">A new monthly report is ready to download!</span>
                </div>
              </button>
            </div>
          </li>

          <div className="topbar-divider d-none d-sm-block"></div>

          {/* User Dropdown */}
          <li className="nav-item dropdown no-arrow">
            <button
              className="nav-link dropdown-toggle"
              id="userDropdown"
              role="button"
              onClick={toggleUserDropdown}
              aria-haspopup="true"
              aria-expanded={isUserDropdownOpen ? 'true' : 'false'}
            >
              <span className="mr-2 d-none d-lg-inline text-gray-600 small">{user.prenom} {user.nom}</span>
              <img className="img-profile rounded-circle" src="../../public/assets/images/profile.png" alt="Profile" />
            </button>
            <div
              className={`dropdown-menu dropdown-menu-right shadow animated--grow-in ${isUserDropdownOpen ? 'show' : ''}`}
              aria-labelledby="userDropdown"
            >
              <Link to={INFORMATIONS} className="dropdown-item">
                <i className="fas fa-user fa-sm fa-fw mr-2 text-gray-400"></i>
                Profile
              </Link>
              <div className="dropdown-divider"></div>
              <button
                className="dropdown-item"
                onClick={() => setShowLogoutModal(true)}
              >
                <i className="fas fa-sign-out-alt fa-sm fa-fw mr-2 text-gray-400"></i>
                Se déconnecter
              </button>
            </div>
          </li>
        </ul>
      </nav>

      {/* Logout Modal */}
      {showLogoutModal && (
        <div
          className="modal show d-block"
          tabIndex="-1"
          role="dialog"
          ref={modalRef}
          style={{ background: 'rgba(0, 0, 0, 0.5)' }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') closeModal();
          }}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirmation</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={closeModal}
                ></button>
              </div>
              <div className="modal-body">
                <p>Êtes-vous sûr de vouloir vous déconnecter ?</p>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={closeModal}
                >
                  Annuler
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={handleLogout}
                >
                  Se Déconnecter
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
