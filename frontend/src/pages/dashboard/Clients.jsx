import React, { useEffect, useState } from 'react';
import axiosInstance from '../../axiosConfig';
import { useDispatch } from 'react-redux';
import { setTitle } from '../../redux/slices/titleSlice';
import LoadingSpinner from '../../components/dashboard/LoadingSpinner';
import Cookies from 'js-cookie';

export default function Clients() {
  const [clients, setClients] = useState([]);
  const [filteredClients, setFilteredClients] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [deleteClientId, setDeleteClientId] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null); 
  const [searchTerm, setSearchTerm] = useState(''); 
  const dispatch = useDispatch();

  const handleDelete = async () => {
    const csrfToken = Cookies.get('XSRF-TOKEN');
    setIsDeleting(true);
    try {
      await axiosInstance.delete(`/clients/by_admin/${deleteClientId}`, {
        headers: {
          'X-XSRF-TOKEN': csrfToken,
        },
      });
      setClients((prevClients) => prevClients.filter((client) => client.id !== deleteClientId));
      setFilteredClients((prevClients) => prevClients.filter((client) => client.id !== deleteClientId));
      setDeleteClientId(null);
    } catch (error) {
      console.error('Error deleting client:', error);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (value === '' ) {
      setFilteredClients(clients); 
    } else {
      const filtered = clients.filter(
        (client) =>
          client.user?.nom.toLowerCase().includes(value.toLowerCase()) ||
          client.user?.prenom.toLowerCase().includes(value.toLowerCase()) ||
          client.user?.email.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredClients(filtered); 
    }
  };

  const displayClients = () => {
    return filteredClients.map((client) => (
      <tr
        key={client.id}
        onClick={() => setSelectedClient(client)} 
        style={{ cursor: 'pointer' }}
      >
        <td>{client.user?.nom || '-'}</td>
        <td>{client.user?.prenom || '-'}</td>
        <td>{client.user?.email || '-'}</td>
        <td>{client.type || '-'}</td>
        <td>
          <button
            className="btn btn-sm btn-danger"
            onClick={(e) => {
              e.stopPropagation(); 
              setDeleteClientId(client.id);
            }}
          >
            Supprimer
          </button>
        </td>
      </tr>
    ));
  };

  useEffect(() => {
    const fetchClients = async () => {
      dispatch(setTitle('Liste des clients'));
      try {
        const response = await axiosInstance.get('/clients');
        setClients(response.data.clients || []);
        setFilteredClients(response.data.clients || []);
      } catch (error) {
        console.error('Error fetching clients:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchClients();
  }, [dispatch]);

  return (
    <>
      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="container my-5">
          {/* Search Input */}
          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Rechercher un client..."
              value={searchTerm}
              onChange={handleSearch}
            />
          </div>

          <div className="table-responsive shadow-sm rounded">
            <table className="table table-hover table-striped">
              <thead className="table-dark">
                <tr>
                  <th scope="col">Nom</th>
                  <th scope="col">Prenom</th>
                  <th scope="col">Email</th>
                  <th scope="col">Type</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody>{displayClients()}</tbody>
            </table>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteClientId && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          role="dialog"
          aria-labelledby="deleteModalLabel"
          aria-hidden="true"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
        >
          <div className="modal-dialog" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title" id="deleteModalLabel">Confirmer la suppression</h5>
                <button
                  type="button"
                  className="btn-close"
                  aria-label="Close"
                  onClick={() => setDeleteClientId(null)}
                ></button>
              </div>
              <div className="modal-body">
                <p>Êtes-vous sûr de vouloir supprimer ce client ?</p>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setDeleteClientId(null)}
                >
                  Annuler
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={handleDelete}
                  disabled={isDeleting}
                >
                  {isDeleting ? 'Suppression...' : 'Supprimer'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Client Details Modal */}
      {selectedClient && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          role="dialog"
          aria-labelledby="clientDetailsLabel"
          aria-hidden="true"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
        >
          <div className="modal-dialog modal-lg" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title" id="clientDetailsLabel">Détails du client</h5>
                <button
                  type="button"
                  className="btn-close"
                  aria-label="Close"
                  onClick={() => setSelectedClient(null)}
                ></button>
              </div>
              <div className="modal-body">
                <p><strong>Nom:</strong> {selectedClient.user?.nom || '-'}</p>
                <p><strong>Prénom:</strong> {selectedClient.user?.prenom || '-'}</p>
                <p><strong>Email:</strong> {selectedClient.user?.email || '-'}</p>
                <p><strong>Type:</strong> {selectedClient.type || '-'}</p>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setSelectedClient(null)}
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
