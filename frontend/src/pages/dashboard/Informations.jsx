import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setTitle } from '../../redux/slices/titleSlice';
import UpdateProfileModal from '../../components/dashboard/UpdateProfileModal';
export default function Informations() {
  const { user } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const [showModal, setShowModal] = useState(false); 

  useEffect(() => {
    dispatch(setTitle("Informations de l'admin"));
  }, [dispatch]);

  const openModal = () => {
    setShowModal(true); 
  };

  const closeModal = () => {
    setShowModal(false); 
  };

  return (
    <div className="container my-5">
      <div className="card shadow-sm">
        <div className="card-header">
          <h5 className="mb-0">Détails du profil</h5>
        </div>
        <div className="card-body">
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              <strong>Nom:</strong> {user.nom || '-'}
            </li>
            <li className="list-group-item">
              <strong>Prénom:</strong> {user.prenom || '-'}
            </li>
            <li className="list-group-item">
              <strong>Email:</strong> {user.email || '-'}
            </li>
          </ul>
          <button className="btn btn-primary mt-3" onClick={openModal}>
            Mettre à jour les informations
          </button>
        </div>
      </div>

      {/* Modal for updating password */}
      <UpdateProfileModal
        user={user}
        showModal={showModal}
        closeModal={closeModal}
      />
    </div>
  );
}
