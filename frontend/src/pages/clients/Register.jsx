import React, { useEffect, useState } from "react";
import axiosInstance from "../../axiosConfig";
import Cookies from "js-cookie";
import { Link } from "react-router-dom";
import { HOME } from "../../routers";

export default function Register() {
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    password: "",
    password_confirmation: "",
    type: "",
    genre: "",
    date_naissance: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  useEffect(() => {
    const getCsrf = async () => {
      try {
        await axiosInstance.get("http://localhost:8000/sanctum/csrf-cookie");
      } catch (error) {
        console.log(error);
      }
    };
    getCsrf();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({}); // Clear previous errors

    // Password validation
    if (formData.password.length < 6) {
      setErrors({ password: "Le mot de passe doit contenir au moins 6 caractères." });
      setLoading(false);
      return;
    }

    if (formData.password !== formData.password_confirmation) {
      setErrors({ password_confirmation: "Les mots de passe ne correspondent pas." });
      setLoading(false);
      return;
    }

    // Age verification - Check if the user is older than 18
    const birthDate = new Date(formData.date_naissance);
    const age = new Date().getFullYear() - birthDate.getFullYear();
    const month = new Date().getMonth() - birthDate.getMonth();

    if (age < 18 || (age === 18 && month < 0)) {
      setErrors({ date_naissance: "Date non valide." });
      setLoading(false);
      return;
    }

    try {
      const csrfToken = Cookies.get("XSRF-TOKEN");
      const response = await axiosInstance.post("/register", formData, {
        headers: {
          "X-XSRF-TOKEN": csrfToken,
        },
      });

      setSuccessMessage("Un message a été envoyé à votre adresse e-mail pour la vérification.");
      setFormData({
        nom: "",
        prenom: "",
        email: "",
        password: "",
        password_confirmation: "",
        type: "",
        genre: "",
        date_naissance: "",
      }); // Reset form data
      console.log(response.data);
    } catch (error) {
      console.log(error);
      if (error.response && error.response.data) {
        setErrors(error.response.data.errors || {});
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
        <div className="card o-hidden border-0 shadow-lg my-5">
          <div className="card-body p-0">
            <div className="row">
              <div className="col-lg-5 d-none d-lg-block bg-register-image">
                <img
                  src="../../../public/assets/images/picture voiture.png"
                  alt="description location"
                  style={{ maxWidth: "100%", height: "auto" }}
                />
              </div>
              <div className="col-lg-7">
                <div className="p-5">
                  <div className="text-center">
                    <h1 className="h4 text-gray-900 mb-4">Créer un compte!</h1>
                  </div>

                  {/* Success Message */}
                  {successMessage && (
                    <div className="alert alert-success">{successMessage}</div>
                  )}

                  <form onSubmit={handleSubmit} className="user">
                    <div className="form-group row">
                      <div className="col-sm-6 mb-3 mb-sm-0">
                        <input
                          type="text"
                          className={`form-control form-control-user ${
                            errors.nom ? "is-invalid" : ""
                          }`}
                          id="nom"
                          name="nom"
                          placeholder="Nom"
                          value={formData.nom}
                          onChange={handleInputChange}
                          required
                        />
                        {errors.nom && (
                          <div className="invalid-feedback">{errors.nom}</div>
                        )}
                      </div>
                      <div className="col-sm-6">
                        <input
                          type="text"
                          className={`form-control form-control-user ${
                            errors.prenom ? "is-invalid" : ""
                          }`}
                          id="prenom"
                          name="prenom"
                          placeholder="Prenom"
                          value={formData.prenom}
                          onChange={handleInputChange}
                          required
                        />
                        {errors.prenom && (
                          <div className="invalid-feedback">{errors.prenom}</div>
                        )}
                      </div>
                    </div>

                    <div className="form-group">
                      <input
                        type="email"
                        className={`form-control form-control-user ${
                          errors.email ? "is-invalid" : ""
                        }`}
                        id="email"
                        name="email"
                        placeholder="Adresse Email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                      {errors.email && (
                        <div className="invalid-feedback">{errors.email}</div>
                      )}
                    </div>

                    <div className="form-group row">
                      <div className="col-sm-6 mb-3 mb-sm-0">
                        <input
                          type="password"
                          className={`form-control form-control-user ${
                            errors.password ? "is-invalid" : ""
                          }`}
                          id="password"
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
                      <div className="col-sm-6">
                        <input
                          type="password"
                          className={`form-control form-control-user ${
                            errors.password_confirmation ? "is-invalid" : ""
                          }`}
                          id="password_confirmation"
                          name="password_confirmation"
                          placeholder="Confirmez le mot de passe"
                          value={formData.password_confirmation}
                          onChange={handleInputChange}
                          required
                        />
                        {errors.password_confirmation && (
                          <div className="invalid-feedback">
                            {errors.password_confirmation}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="form-group">
                      <select
                        className={`form-control w-100 rounded ${
                          errors.type ? "is-invalid" : ""
                        }`}
                        id="type"
                        name="type"
                        value={formData.type}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="" disabled>
                          Sélectionnez un type
                        </option>
                        <option value="parti">Particulier</option>
                        <option value="société">Société</option>
                      </select>
                      {errors.type && (
                        <div className="invalid-feedback">{errors.type}</div>
                      )}
                    </div>

                    <div className="form-group">
                      <select
                        className={`form-control w-100 rounded ${
                          errors.genre ? "is-invalid" : ""
                        }`}
                        id="genre"
                        name="genre"
                        value={formData.genre}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="" disabled>
                          Sélectionnez un genre
                        </option>
                        <option value="homme">Homme</option>
                        <option value="femme">Femme</option>
                        <option value="personnalise">Personnalisé</option>
                      </select>
                      {errors.genre && (
                        <div className="invalid-feedback">{errors.genre}</div>
                      )}
                    </div>

                    <div className="form-group">
                      <input
                        type="date"
                        className={`form-control form-control-user ${
                          errors.date_naissance ? "is-invalid" : ""
                        }`}
                        id="date_naissance"
                        name="date_naissance"
                        placeholder="Date de naissance"
                        value={formData.date_naissance}
                        onChange={handleInputChange}
                        required
                      />
                      {errors.date_naissance && (
                        <div className="invalid-feedback">{errors.date_naissance}</div>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="btn btn-danger btn-user btn-block"
                      disabled={loading}
                    >
                      {loading ? "Enregistrement..." : "Enregistrer"}
                    </button>
                  </form>
                  <hr />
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
  );
}
