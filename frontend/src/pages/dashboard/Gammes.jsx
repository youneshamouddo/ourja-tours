import React, { useState, useEffect } from 'react';
import axios from 'axios';

import axiosInstance from '../../axiosConfig';
import LoadingSpinner from '../../components/dashboard/LoadingSpinner';

export default function Gammes() {
  const [gammes, setGammes] = useState([]);
  const [loading, setLoading] = useState(true);

 
  useEffect(() => {
    const fetchGammes = async () => {
      try {
        const response = await axiosInstance.get('/gammes');
        setGammes(response.data.gammes);
      } catch (error) {
        console.error('Failed to fetch gammes:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchGammes();
  }, []);

  // Delete a gamme
  const deleteGamme = async (id) => {
    try {
      await axiosInstance.delete(`/gammes/${id}`);
      // Update the state to remove the deleted gamme
      setGammes((prevGammes) => prevGammes.filter((gamme) => gamme.id !== id));
    } catch (error) {
      console.error('Failed to delete gamme:', error);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Gammes</h2>
      <div className="row">
        {gammes.map((gamme) => (
          <div className="col-md-3 mb-3" key={gamme.id}>
            <div className="card shadow-sm">
              <div className="card-body d-flex justify-content-between align-items-center">
                <span>{gamme.nom}</span>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteGamme(gamme.id)}
                >
                  &times;
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
