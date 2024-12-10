import React, { useState, useEffect } from 'react';
import axiosInstance from '../../axiosConfig';
import LoadingSpinner from '../../components/dashboard/LoadingSpinner';
import { useDispatch } from 'react-redux';
import Cookies from 'js-cookie';
import { setTitle } from '../../redux/slices/titleSlice';

export default function Gammes() {
  const [gammes, setGammes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newGammeName, setNewGammeName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setTitle('Liste des gammes'));
    const fetchGammes = async () => {
      try {
        const response = await axiosInstance.get('/gammes');
        setGammes(response.data.gammes || []);
      } catch (error) {
        console.error('Failed to fetch gammes:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchGammes();
  }, [dispatch]);

  const handleAddGamme = async (e) => {
    e.preventDefault();
    if (!newGammeName.trim()) {
      return; // Prevent submission if input is empty
    }

    setIsSubmitting(true);
    try {
      // Retrieve CSRF token from cookies
      const csrfToken = Cookies.get('XSRF-TOKEN');

      // Make POST request with CSRF token in headers
      const response = await axiosInstance.post(
        '/gammes',
        { nom: newGammeName },
        {
          headers: {
            'X-XSRF-TOKEN': csrfToken, // Set CSRF token in request headers
          },
        }
      );

      // Update the list of gammes
      setGammes((prevGammes) => [...prevGammes, response.data.gamme]);
      setNewGammeName(''); // Clear input field
    } catch (error) {
      console.error('Failed to add gamme:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="container mt-4">
      <div className="mb-4">
        <form onSubmit={handleAddGamme}>
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              placeholder="Nom de la gamme"
              value={newGammeName}
              onChange={(e) => setNewGammeName(e.target.value)}
              disabled={isSubmitting}
            />
            <button className="btn btn-primary" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Ajout en cours...' : 'Ajouter'}
            </button>
          </div>
        </form>
      </div>

      <div className="row">
        {gammes.map((gamme) => (
          <div className="col-md-3 mb-3" key={gamme.id}>
            <div className="card shadow-sm">
              <div className="card-body">
                <span>{gamme.nom}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
