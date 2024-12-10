import React from 'react';
import { Link } from 'react-router-dom';
import { COMPTE, CONTACT, HOME, LOGIN_CLIENT, REGISTER_CLIENT } from '../../routers';
import { useSelector } from 'react-redux';

export default function NavBar() {
  const {user} = useSelector((state)=>state.user);
  return (
    <nav className="navbar navbar-expand-lg  bg-white navbar-light shadow fixed-top">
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
          <Link to={HOME} className="nav-item nav-link active">
            Accueil
          </Link>  
          {user?<>
            <Link className="nav-item nav-link" to={COMPTE}>Votre compte</Link>
            <button className="nav-item nav-link">Logout</button></>
          :
          <>
            <Link to={LOGIN_CLIENT} className="nav-item nav-link">
              Login
            </Link>
            <Link to={REGISTER_CLIENT} className="nav-item nav-link">
              Register
            </Link>
          </>
          }
          
          
          <Link to={CONTACT} className="nav-item nav-link">
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}
