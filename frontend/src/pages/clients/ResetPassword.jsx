import React, { useEffect, useState } from 'react';
import axiosInstance from "../../axiosConfig";
import Cookies from "js-cookie";
import { Link } from 'react-router-dom';
import { HOME } from '../../routers';

export default function ResetPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false); 

  const handleEmailChange = (event) => {
    setEmail(event.target.value);
  };

  useEffect(() => {
    const getCsrf = async () => {
      try {
        await axiosInstance.get("http://localhost:8000/sanctum/csrf-cookie");
      } catch (error) {
        console.error("Error fetching CSRF token:", error);
      }
    };
    getCsrf();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();

   
    setMessage('');
    setError('');
    
    setIsLoading(true); // Start loading

    try {
      const csrfToken = Cookies.get("XSRF-TOKEN");
      const response = await axiosInstance.post('/search-email', { email },{
        headers: {
          "X-XSRF-TOKEN": csrfToken,
        },
      });

      if (response.data.success) {
        setMessage(response.data.message); 
      } else {
        setError(response.data.message); 
      }
    } catch (err) {
      
      if (err.response && err.response.data) {
        setError(err.response.data.message || 'Une erreur est survenue. Veuillez réessayer plus tard.');
      } else {
        setError('Une erreur est survenue. Veuillez réessayer plus tard.');
      }
    } finally {
      setIsLoading(false); 
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(to bottom, #1e01fa, #dc3545)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-10 col-lg-12 col-md-9">
            <div className="card o-hidden border-0 shadow-lg my-5">
              <div className="card-body p-0">
                <div className="row">
                  
                  <div className="col-lg-6 d-none d-lg-block bg-login-image">
                    <img
                      src="../../../public/assets/images/picture car.png"
                      alt="info-agence"
                      style={{ maxWidth: "100%", height: "auto" }}
                    />
                  </div>
                  
                  <div className="col-lg-6">
                    <div className="p-5">
                      <div className="text-center">
                        <h1 className="h4 text-gray-900 mb-2">Trouvez votre compte</h1>
                        <p className="mb-4">
                          Veuillez entrer votre e-mail pour rechercher votre compte!
                        </p>
                      </div>
                      <form className="user" onSubmit={handleSubmit}>
                        <div className="form-group">
                          <input
                            type="email"
                            className="form-control form-control-user"
                            id="exampleInputEmail"
                            aria-describedby="emailHelp"
                            placeholder="Adresse Email"
                            value={email}
                            onChange={handleEmailChange}
                          />
                        </div>
                        <button
                          type="submit"
                          className="btn btn-danger btn-user btn-block"
                          disabled={isLoading} 
                        >
                          {isLoading ? 'Chargement...' : 'Rechercher'} 
                        </button>
                      </form>
                      
                      {message && (
                        <div className="alert alert-success mt-3" role="alert">
                          {message}
                        </div>
                      )}
                      {error && (
                        <div className="alert alert-danger mt-3" role="alert">
                          {error}
                        </div>
                      )}
                    </div>
                    <div className="text-center">
                      <Link to={HOME} className="small">
                        Retour à la page d'accueil
                      </Link>
                    </div>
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
