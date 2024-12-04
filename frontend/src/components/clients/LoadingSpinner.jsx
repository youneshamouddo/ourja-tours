import React from 'react';

export default function LoadingSpinner() {
  return (
    <div
      id="spinner"
      className="show bg-white position-fixed translate-middle w-100 vh-100 top-50 start-50 d-flex align-items-center justify-content-center"
    >
      <div
        className="spinner-border text-danger"
        role="status"
        style={{ width: '3rem', height: '3rem' }} // React style object
      >
        <span className="sr-only">Loading...</span>
      </div>
    </div>
  );
}
