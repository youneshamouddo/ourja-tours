import React from 'react';

export default function LoadingSpinner() {
  return (
    <div className="d-flex justify-content-center align-items-center" style={{ height: '300px' }}>
      <div className="spinner-border text-danger" style={{ width: '3rem', height: '3rem' }}></div>
      <span className="ms-3">Chargement...</span> 
    </div>
  );
}
