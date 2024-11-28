import React, { useState } from 'react';

export default function NavBar() {
  // State to manage visibility of the dropdowns
  const [isAlertsDropdownOpen, setIsAlertsDropdownOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);

  // Toggle the alerts dropdown
  const toggleAlertsDropdown = () => {
    setIsAlertsDropdownOpen(!isAlertsDropdownOpen);
  };

  // Toggle the user dropdown
  const toggleUserDropdown = () => {
    setIsUserDropdownOpen(!isUserDropdownOpen);
  };

  return (
    <nav className="navbar navbar-expand navbar-light bg-black topbar mb-4 static-top shadow">
      <img src="../../public/assets/images/logow PNG.png" alt="logo location" width="100px"/>

      <ul className="navbar-nav ml-auto">

        {/* Alerts Dropdown */}
        <li className="nav-item dropdown no-arrow mx-1">
          <a
            className="nav-link dropdown-toggle"
            href="#"
            id="alertsDropdown"
            role="button"
            onClick={toggleAlertsDropdown}
            aria-haspopup="true"
            aria-expanded={isAlertsDropdownOpen ? 'true' : 'false'}
          >
            <i className="fas fa-bell fa-fw"></i>
            <span className="badge badge-danger badge-counter"></span>
          </a>
          <div
            className={`dropdown-list dropdown-menu dropdown-menu-right shadow animated--grow-in ${isAlertsDropdownOpen ? 'show' : ''}`}
            aria-labelledby="alertsDropdown"
          >
            <h6 className="dropdown-header">
              Alerts Center
            </h6>
            <a className="dropdown-item d-flex align-items-center" href="#">
              <div className="mr-3">
                <div className="icon-circle bg-primary">
                  <i className="fas fa-file-alt text-white"></i>
                </div>
              </div>
              <div>
                <div className="small text-gray-500">December 12, 2019</div>
                <span className="font-weight-bold">A new monthly report is ready to download!</span>
              </div>
            </a>
            <a className="dropdown-item d-flex align-items-center" href="#">
              <div className="mr-3">
                <div className="icon-circle bg-success">
                  <i className="fas fa-donate text-white"></i>
                </div>
              </div>
              <div>
                <div className="small text-gray-500">December 7, 2019</div>
                $290.29 has been deposited into your account!
              </div>
            </a>
            <a className="dropdown-item d-flex align-items-center" href="#">
              <div className="mr-3">
                <div className="icon-circle bg-warning">
                  <i className="fas fa-exclamation-triangle text-white"></i>
                </div>
              </div>
              <div>
                <div className="small text-gray-500">December 2, 2019</div>
                Spending Alert: We've noticed unusually high spending for your account.
              </div>
            </a>
            <a className="dropdown-item text-center small text-gray-500" href="#">Tout les alertes</a>
          </div>
        </li>

        <div className="topbar-divider d-none d-sm-block"></div>

        {/* User Dropdown */}
        <li className="nav-item dropdown no-arrow">
          <a
            className="nav-link dropdown-toggle"
            href="#"
            id="userDropdown"
            role="button"
            onClick={toggleUserDropdown}
            aria-haspopup="true"
            aria-expanded={isUserDropdownOpen ? 'true' : 'false'}
          >
            <span className="mr-2 d-none d-lg-inline text-gray-600 small">Administrateurs</span>
            <img className="img-profile rounded-circle" src="../../public/assets/images/profile.png" alt="Profile"/>
          </a>
          <div
            className={`dropdown-menu dropdown-menu-right shadow animated--grow-in ${isUserDropdownOpen ? 'show' : ''}`}
            aria-labelledby="userDropdown"
          >
            <a className="dropdown-item" href="#">
              <i className="fas fa-user fa-sm fa-fw mr-2 text-gray-400"></i>
              Profile
            </a>
            <a className="dropdown-item" href="#">
              <i className="fas fa-cogs fa-sm fa-fw mr-2 text-gray-400"></i>
              Paramètres
            </a>
            <div className="dropdown-divider"></div>
            <a className="dropdown-item" href="#" data-toggle="modal" data-target="#logoutModal">
              <i className="fas fa-sign-out-alt fa-sm fa-fw mr-2 text-gray-400"></i>
              Se déconnecter
            </a>
          </div>
        </li>

      </ul>
    </nav>
  );
}
