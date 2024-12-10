import React, { useState, useEffect } from 'react';
import axiosInstance from '../../axiosConfig';
import LoadingSpinner from '../../components/dashboard/LoadingSpinner';
import Cookies from 'js-cookie';
import { useDispatch } from 'react-redux';
import { setTitle } from '../../redux/slices/titleSlice';

export default function Lieux() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newPlace, setNewPlace] = useState({ nom: '', prix: '' }); 
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingPlace, setEditingPlace] = useState(null);
  const [errors, setErrors] = useState({});
  const dispacth = useDispatch()

  useEffect(() => {
    dispacth(setTitle('Liste des lieux'));
    const fetchPlaces = async () => {
      try {
        const response = await axiosInstance.get('/places');
        setPlaces(response.data.places || []); 
      } catch (error) {
        console.error('Failed to fetch places:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPlaces();
  }, []);

  const validateForm = () => {
    const validationErrors = {};
    if (!newPlace.nom.trim()) validationErrors.nom = 'Le champ Nom est obligatoire.';
    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0;
  };

  const handleCreateOrUpdate = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    const csrfToken = Cookies.get('XSRF-TOKEN');
    const headers = {
      'X-XSRF-TOKEN': csrfToken,
    };

    try {
      if (editingPlace) {
        
        const response = await axiosInstance.put(`/places/${editingPlace.id}`, newPlace, {
          headers,
        });
        setPlaces((prevPlaces) =>
          prevPlaces.map((place) =>
            place.id === editingPlace.id ? { ...place, ...response.data.place } : place
          )
        );
        setEditingPlace(null);
      } else {
        // Create a new place
        const response = await axiosInstance.post('/places', newPlace, { headers });
        setPlaces((prevPlaces) => [...prevPlaces, response.data.place]);
      }

      setNewPlace({ nom: '', prix: '' }); 
    } catch (error) {
      console.error('Failed to save place:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (place) => {
    setNewPlace({ nom: place.nom, prix: place.prix || '' }); 
    setEditingPlace(place); 
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="container mt-4">

      <form onSubmit={handleCreateOrUpdate} className="mb-4">
        <div className="row g-3">
          <div className="col-md-6">
            <input
              type="text"
              className="form-control"
              placeholder="Nom"
              value={newPlace.nom}
              onChange={(e) => setNewPlace({ ...newPlace, nom: e.target.value })}
              disabled={isSubmitting}
            />
            {errors.nom && <small className="text-danger">{errors.nom}</small>}
          </div>
          <div className="col-md-4">
            <input
              type="number"
              className="form-control"
              placeholder="Prix (laissez vide pour gratuit)"
              value={newPlace.prix || ''} 
              onChange={(e) => setNewPlace({ ...newPlace, prix: e.target.value })}
              disabled={isSubmitting}
            />
          </div>
          <div className="col-md-2">
            <button className="btn btn-primary w-100" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'En cours...' : editingPlace ? 'Modifier' : 'Ajouter'}
            </button>
          </div>
        </div>
      </form>

      <div className="row">
        {places.map((place) => (
          <div className="col-md-4 mb-3" key={place.id}>
            <div className="card shadow-sm">
              <div className="card-body d-flex justify-content-between align-items-center">
                <div>
                  <h5>{place.nom}</h5>
                  <p className="mb-0">Prix: {place.prix ? `${place.prix} MAD` : 'Gratuit'}</p>
                </div>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => handleEdit(place)}
                >
                  Modifier
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
