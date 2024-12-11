import React, { useState, useEffect } from 'react';
import axiosInstance from '../../axiosConfig';
import Cookies from 'js-cookie'; 
import { useNavigate } from 'react-router-dom'; 
import { HOME, MARQUES } from '../../routers';
import { useDispatch, useSelector } from 'react-redux';
import { clearUser } from '../../redux/slices/userSlice';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState([]);
  const [loadingAuth, setLoadingAuth] = useState(true); 
  const navigate = useNavigate();
  const dispacth = useDispatch();

  
  useEffect(() => {

    
    dispacth(clearUser());
    const checkAuth = async () => {
      try {
        await axiosInstance.get('http://localhost:8000/sanctum/csrf-cookie');
        const response = await axiosInstance.get('http://localhost:8000/api/user');
  
        if (response.data) {
          navigate(MARQUES);
        }
      } catch (error) {
        setLoadingAuth(false);
      }
    };
  
    checkAuth();
  }, [navigate]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setErrors([]);

    try {
      await axiosInstance.get('http://localhost:8000/sanctum/csrf-cookie');
      const csrfToken = Cookies.get('XSRF-TOKEN');

      const response = await axiosInstance.post('/login/admin', {
        email,
        password,
      }, {
        headers: {
          'X-XSRF-TOKEN': csrfToken,
        },
      });

      if (response.data.success) {
        
        navigate(MARQUES);
      } else {
        setErrors([response.data.error]);
      }
    } catch (error) {
      if (error.response && error.response.data.errors) {
        setErrors(Object.values(error.response.data.errors).flat());
      } else if (error.response && error.response.data.error) {
        setErrors([error.response.data.error]);
      } else {
        setErrors(['Une erreur est survenue. Veuillez réessayer.']);
      }
    } finally {
      setLoading(false);
    }
  };

  
  if (loadingAuth) {
    return  
  }

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-xl-10 col-lg-12 col-md-9">
          <div className="card o-hidden border-0 shadow-lg my-5">
            <div className="card-body p-0">
              <div className="row">
                <div className="col-lg-6 d-none d-lg-block bg-login-image">
                  <img
                    src="../../public/assets/images/picture car.png"
                    alt="info-agence"
                    width="500px"
                    className="img-fluid"
                  />
                </div>
                <div className="col-lg-6">
                  <div className="p-5">
                    <div className="text-center">
                      <h1 className="h4 text-gray-900 mb-4">Bienvenue</h1>
                    </div>
                    {errors.length > 0 && (
                      <div className="alert alert-danger">
                        <ul className="mb-0">
                          {errors.map((error, index) => (
                            <li key={index}>{error}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <form onSubmit={handleSubmit} className="user">
                      <div className="form-group">
                        <input
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          name="email"
                          type="email"
                          className="form-control form-control-user"
                          id="exampleInputEmail"
                          placeholder="Adresse e-mail"
                          required
                        />
                      </div>
                      <div className="form-group">
                        <input
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          name="password"
                          type="password"
                          className="form-control form-control-user"
                          id="exampleInputPassword"
                          placeholder="Mot de passe"
                          required
                        />
                      </div>
                      <button
                        type="submit"
                        className="btn btn-primary btn-user btn-block"
                        disabled={loading}
                      >
                        {loading ? 'Connexion...' : 'Se connecter'}
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
