import React from 'react';

export default function NavBar() {
  return (
    <nav className="navbar  navbar-expand-lg bg-white navbar-light shadow sticky-top p-0">
      <a href="index.html" className="navbar-brand d-flex align-items-center px-4 px-lg-5">
        <img style={{ width: '100px' }} src="../../../public/assets/images/logow PNG.png" alt="car" />
      </a>

      <button
        type="button"
        className="navbar-toggler me-4"
        data-bs-toggle="collapse"
        data-bs-target="#navbarCollapse"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse  navbar-collapse" id="navbarCollapse">
        <div className="navbar-nav navbar-nav-client ms-auto p-4 p-lg-0">
          <a href="index.html" className="nav-item nav-link active">
            Accueil
          </a>
          <a href="Réservation.html" className="nav-item nav-link">
            Réservation
          </a>
          <a href="login.html" className="nav-item nav-link">
            Login
          </a>
          <a href="contact.html" className="nav-item nav-link">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}
