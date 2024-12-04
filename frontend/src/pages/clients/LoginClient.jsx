import React from "react";

export default function LoginClient() {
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
        {/* Outer Row */}
        <div className="row justify-content-center">
          <div className="col-xl-10 col-lg-12 col-md-9">
            <div className="card o-hidden border-0 shadow-lg my-5">
              <div className="card-body p-0">
                {/* Nested Row within Card Body */}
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
                      <form className="user">
                        <div className="form-group">
                          <input
                            type="email"
                            className="form-control form-control-user"
                            id="exampleInputEmail"
                            aria-describedby="emailHelp"
                            placeholder="Email Address"
                          />
                        </div>
                        <div className="form-group">
                          <input
                            type="password"
                            className="form-control form-control-user"
                            id="exampleInputPassword"
                            placeholder="Password"
                          />
                        </div>
                        <div className="form-group">
                          <div className="custom-control custom-checkbox small">
                            <input
                              type="checkbox"
                              className="custom-control-input"
                              id="customCheck"
                            />
                            <label
                              className="custom-control-label"
                              htmlFor="customCheck"
                            >
                              Mémoriser le mot de passe
                            </label>
                          </div>
                        </div>
                        <a
                          href="index.html"
                          className="btn btn-danger btn-user btn-block"
                        >
                          Se connecter
                        </a>
                      </form>
                      <hr />
                      <div className="text-center">
                        <a className="small" href="oublie mot de passe.html">
                          Mot de passe oublié ?
                        </a>
                      </div>
                      <div className="text-center">
                        <a className="small" href="enregistrer.html">
                          Créer nouveau compte !
                        </a>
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
