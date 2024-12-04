import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axiosInstance from "../../axiosConfig";
import { useDispatch } from "react-redux";
import VoitureCard from "../../components/dashboard/VoitureCard";
import LoadingSpinner from "../../components/dashboard/LoadingSpinner";
import AddVoitureModal from "../../components/dashboard/AddVoitureModal"; 
import { setTitle } from "../../redux/slices/titleSlice";

export default function Voitures() {
  const { id } = useParams();
  const [voitures, setVoitures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [marqueName, setMarqueName] = useState("");
  const [showModal, setShowModal] = useState(false); 
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setTitle(""));
    axiosInstance
      .get(`voitures/marques/${id}`)
      .then((response) => {
        setMarqueName(response.data.marque.nom);
        dispatch(setTitle(response.data.marque.nom));
      })
      .catch((error) => {
        console.error("Error fetching marque name:", error);
      });

    axiosInstance
      .get(`/voitures/all/${id}`)
      .then((response) => {
        setVoitures(response.data.voitures);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching voitures:", error);
        setLoading(false);
      });
  }, [id, dispatch]);

  const handleAddVoiture = (newVoiture) => {
    setVoitures((prevVoitures) => [...prevVoitures, newVoiture]);
  };

  const handleDeleteVoiture = (voitureId) => {
    setVoitures((prevVoitures) => prevVoitures.filter((v) => v.id !== voitureId));
  };

  const handleUpdateVoiture = (voitureId, updatedData) => {
    setVoitures((prevVoitures) =>
      prevVoitures.map((voiture) =>
        voiture.id === voitureId ? { ...voiture, ...updatedData } : voiture
      )
    );
  };

  return (
    <div className="container py-5">
      {loading ? (
        <LoadingSpinner />
      ) : (
        <>
          <div className="d-flex justify-content-between mb-4">
            <button className="btn btn-primary" onClick={() => setShowModal(true)}>
              <i className="bi bi-plus-lg"></i> Ajouter une Voiture
            </button>
          </div>
          <div className="row g-4">
            {voitures.map((voiture) => (
              <VoitureCard
                key={voiture.id}
                voiture={voiture}
                onDelete={handleDeleteVoiture}
                onUpdate={handleUpdateVoiture} 
              />
            ))}
          </div>
        </>
      )}

      {/* Add Voiture Modal */}
      <AddVoitureModal
        show={showModal}
        onClose={() => setShowModal(false)}
        marqueId={id} 
        onAdd={handleAddVoiture}
      />
    </div>
  );
}
