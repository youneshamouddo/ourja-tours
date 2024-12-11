import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';
import { HOME } from '../routers';

export default function NotFound() {
  return (
    <div className="container d-flex justify-content-center align-items-center vh-100 ">
      <div className="text-center">
        <i className="fas fa-exclamation-triangle text-danger" style={{ fontSize: '6rem' }}></i>
        <h1 className="display-1 text-dark mt-4">Oups!</h1>
        <h2 className="text-muted">La page que vous cherchez est introuvable.</h2>
        <p className="text-muted mt-3">
          La page que vous essayez d'atteindre n'existe pas ou a été déplacée. Essayez de retourner à la page d'accueil.
        </p>
        <Link to={HOME} className="btn btn-danger btn-lg mt-4">Retour à l'accueil</Link>
      </div>
    </div>
  );
}
