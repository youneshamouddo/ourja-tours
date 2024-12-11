import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { COMPTE, CONTACT, HOME, LOGIN_CLIENT, REGISTER_CLIENT } from '../../routers';
import { useDispatch, useSelector } from 'react-redux';
import axiosInstance from '../../axiosConfig';
import Cookies from 'js-cookie';
import LoadingLayout from './LoadingLayout';

export default function NavBar() {
  const [isLoading, setIsLoading] = useState(false); 
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.user);

  const handleClick = () => {
    setIsLoading(true); // Show the loading spinner
    const csrfToken = Cookies.get('XSRF-TOKEN');

    axiosInstance
      .post(
        '/logout',
        {},
        {
          headers: {
            'X-XSRF-TOKEN': csrfToken,
          },
        }
      )
      .then(() => {
        setIsLoading(false); 
        navigate(LOGIN_CLIENT);
      })
      .catch((error) => {
        console.error('Error during logout:', error);
        setIsLoading(false);
      });
  };

  if (isLoading) {
    return <LoadingLayout />; 
  }

  return (
    <nav className="navbar navbar-expand-lg bg-white navbar-light shadow fixed-top">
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

      <div className="collapse navbar-collapse" id="navbarCollapse">
        <div className="navbar-nav navbar-nav-client ms-auto p-4 p-lg-0">
          <Link to={HOME} className="nav-item nav-link active">
            Accueil
          </Link>
          {user ? (
            <>
              <Link className="nav-item nav-link" to={COMPTE}>
                Votre compte
              </Link>
              <Link onClick={handleClick} className="nav-item nav-link ">
                Se déconnecter
              </Link>
            </>
          ) : (
            <>
              <Link to={LOGIN_CLIENT} className="nav-item nav-link">
                Se connecter
              </Link>
              <Link to={REGISTER_CLIENT} className="nav-item nav-link">
                S'inscrire
              </Link>
            </>
          )}
          <Link to={CONTACT} className="nav-item nav-link">
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}
