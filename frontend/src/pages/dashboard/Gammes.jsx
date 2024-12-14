import React, { useState, useEffect } from 'react';
import axiosInstance from '../../axiosConfig';
import LoadingSpinner from '../../components/dashboard/LoadingSpinner';
import { useDispatch } from 'react-redux';
import Cookies from 'js-cookie';
import { setTitle } from '../../redux/slices/titleSlice';

export default function Gammes() {
  const [gammes, setGammes] = useState([]);
  const [loading, setLoading] = useState(true); // For initial data loading
  const [newGammeName, setNewGammeName] = useState('');
  const [isAdding, setIsAdding] = useState(false); // Loading state for adding
  const [editingGamme, setEditingGamme] = useState(null); // Holds the gamme being edited
  const [editName, setEditName] = useState(''); // Holds the updated name for editing
  const [updatingId, setUpdatingId] = useState(null); // Tracks which gamme is being updated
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
      return; 
    }

    setIsAdding(true);
    try {
      const csrfToken = Cookies.get('XSRF-TOKEN');
      const response = await axiosInstance.post(
        '/gammes',
        { nom: newGammeName },
        {
          headers: {
            'X-XSRF-TOKEN': csrfToken, 
          },
        }
      );

      setGammes((prevGammes) => [...prevGammes, response.data.gamme]);
      setNewGammeName('');
    } catch (error) {
      console.error('Failed to add gamme:', error);
    } finally {
      setIsAdding(false);
    }
  };

  const handleEditGamme = (gamme) => {
    setEditingGamme(gamme);
    setEditName(gamme.nom);
  };

  const handleUpdateGamme = async (e) => {
    e.preventDefault();
    if (!editName.trim()) {
      return;
    }

    setUpdatingId(editingGamme.id); // Set the ID of the gamme being updated
    try {
      const csrfToken = Cookies.get('XSRF-TOKEN');
      const response = await axiosInstance.put(
        `/gammes/${editingGamme.id}`,
        { nom: editName },
        {
          headers: {
            'X-XSRF-TOKEN': csrfToken, 
          },
        }
      );

      setGammes((prevGammes) =>
        prevGammes.map((g) => (g.id === editingGamme.id ? response.data.gamme : g))
      );
      setEditingGamme(null);
      setEditName('');
    } catch (error) {
      console.error('Failed to update gamme:', error);
    } finally {
      setUpdatingId(null); // Clear the updating state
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
              disabled={isAdding}
            />
            <button className="btn btn-primary" type="submit" disabled={isAdding}>
              {isAdding ? 'Ajout en cours...' : 'Ajouter'}
            </button>
          </div>
        </form>
      </div>

      <div className="row">
        {gammes.map((gamme) => (
          <div className="col-md-3 mb-3" key={gamme.id}>
            <div className="card shadow-sm">
              <div className="card-body">
                {editingGamme && editingGamme.id === gamme.id ? (
                  <form onSubmit={handleUpdateGamme}>
                    <input
                      type="text"
                      className="form-control mb-2"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      disabled={updatingId === gamme.id}
                    />
                    <button
                      className="btn btn-success btn-sm"
                      type="submit"
                      disabled={updatingId === gamme.id}
                    >
                      {updatingId === gamme.id ? 'Mise à jour...' : 'Enregistrer'}
                    </button>
                  </form>
                ) : (
                  <>
                    <span>{gamme.nom}</span>
                    <button
                      className="btn btn-link btn-sm text-primary float-end"
                      onClick={() => handleEditGamme(gamme)}
                    >
                      Modifier
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
