import React, { useState, useEffect } from "react";
import axiosInstance from "../../axiosConfig";
import Cookies from "js-cookie";
import { Link, useNavigate } from "react-router-dom";
import { HOME, REGISTER_CLIENT, RESET_PASSWORD } from "../../routers";

export default function LoginClient() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false, // Track the "Remember Me" checkbox
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ message: "", type: "" });
  const navigate = useNavigate();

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

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: type === "checkbox" ? checked : value, // Handle checkbox for "Remember Me"
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});
    setAlert({ message: "", type: "" });

    try {
      const csrfToken = Cookies.get("XSRF-TOKEN");
      const response = await axiosInstance.post(
        "/login", 
        formData, 
        {
          headers: {
            "X-XSRF-TOKEN": csrfToken,
          },
        }
      );

      if (response.data.success) {
        // Handle successful login
        navigate(HOME);
      } else {
        setAlert({ message: response.data.error, type: "danger" });
      }
    } catch (error) {
      console.error("Login error:", error);

      if (error.response) {
        const status = error.response.status;

        if (status === 401 || status === 403) {
          setAlert({ message: error.response.data.error, type: "danger" });
        } else {
          setAlert({
            message: "Une erreur inattendue est survenue. Veuillez réessayer.",
            type: "danger",
          });
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to bottom, #1e01fa, #dc3545)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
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
                        <h1 className="h4 text-gray-900 mb-4">Bienvenue</h1>
                      </div>

                      {/* Alert Section */}
                      {alert.message && (
                        <div className={`alert alert-${alert.type}`}>
                          {alert.message}
                        </div>
                      )}

                      <form onSubmit={handleSubmit} className="user">
                        <div className="form-group">
                          <input
                            type="email"
                            className={`form-control form-control-user ${
                              errors.email ? "is-invalid" : ""
                            }`}
                            id="exampleInputEmail"
                            name="email"
                            aria-describedby="emailHelp"
                            placeholder="Adresse Email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                          />
                          {errors.email && (
                            <div className="invalid-feedback">{errors.email}</div>
                          )}
                        </div>
                        <div className="form-group">
                          <input
                            type="password"
                            className={`form-control form-control-user ${
                              errors.password ? "is-invalid" : ""
                            }`}
                            id="exampleInputPassword"
                            name="password"
                            placeholder="Mot de passe"
                            value={formData.password}
                            onChange={handleInputChange}
                            required
                          />
                          {errors.password && (
                            <div className="invalid-feedback">{errors.password}</div>
                          )}
                        </div>
                        <div className="form-group">
                          <div className="custom-control custom-checkbox small">
                            <input
                              type="checkbox"
                              className="custom-control-input"
                              id="customCheck"
                              name="remember"
                              checked={formData.remember}
                              onChange={handleInputChange}
                            />
                            <label
                              className="custom-control-label"
                              htmlFor="customCheck"
                            >
                              Mémoriser le mot de passe
                            </label>
                          </div>
                        </div>
                        <button
                          type="submit"
                          className="btn btn-danger btn-user btn-block"
                          disabled={loading}
                        >
                          {loading ? "Connexion..." : "Se connecter"}
                        </button>
                      </form>
                      <hr />
                      <div className="text-center">
                        <Link to={RESET_PASSWORD} className="small" href="oublie mot de passe.html">
                          Mot de passe oublié ?
                        </Link>
                      </div>
                      <div className="text-center">
                        <Link className="small" to={REGISTER_CLIENT} href="enregistrer.html">
                          Créer un nouveau compte !
                        </Link>
                      </div>
                      <div className="text-center">
                        <Link to={HOME} className="small" href="oublie mot de passe.html">
                          Retour à la page d'accuiel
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
    </div>
  );
}
