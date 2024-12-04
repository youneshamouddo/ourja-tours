import React, { useEffect, useState } from "react";
import MarqueCard from "../../components/dashboard/MarqueCard";
import { useDispatch } from "react-redux";
import { setTitle } from "../../redux/slices/titleSlice";
import axiosInstance from "../../axiosConfig";
import LoadingSpinner from "../../components/dashboard/LoadingSpinner";
import AddMarqueModal from "../../components/dashboard/AddMarqueModal";

const Marques = () => {
  const [marques, setMarques] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false); 
  const dispatch = useDispatch();

  useEffect(() => {
    axiosInstance
      .get("/voitures/marques")
      .then((response) => {
        setMarques(response.data.marques);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    dispatch(setTitle("Toutes les marques"));
  }, [dispatch]);

  
  const handleAddMarque = (newMarque) => {
    setMarques((prevMarques) => [...prevMarques, newMarque]);
  };

 
  const handleDeleteMarque = (marqueId) => {
    setMarques((prevMarques) => prevMarques.filter((marque) => marque.id !== marqueId));
  };

  
  const handleUpdateMarque = (marqueId, updatedData) => {
    setMarques((prevMarques) =>
      prevMarques.map((marque) =>
        marque.id === marqueId ? { ...marque, ...updatedData } : marque
      )
    );
  };

  return (
    <div className="container py-5">
      <div className="d-flex mb-4">
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <i className="bi bi-plus-lg"></i> Ajouter une Marque
        </button>
      </div>
      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="row g-4">
          {marques.map((marque) => (
            <MarqueCard
              key={marque.id}
              image={marque.image}
              name={marque.nom}
              marque_id={marque.id}
              onDelete={handleDeleteMarque}  
              onUpdate={handleUpdateMarque} 
            />
          ))}
        </div>
      )}

      {/* Modal for adding a new marque */}
      <AddMarqueModal
        show={showModal}
        onClose={() => setShowModal(false)}
        onAdd={handleAddMarque}
      />
    </div>
  );
};

export default Marques;
