import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { setTitle } from "../../redux/slices/titleSlice";
import axiosInstance from "../../axiosConfig";
import LoadingSpinner from "../../components/dashboard/LoadingSpinner";
import OptionCard from "../../components/dashboard/OptionCard";
import AddOptionModal from "../../components/dashboard/AddOptionModal";

const OptionSupplementaire = () => {
  const [options, setOptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  
  useEffect(() => {
    axiosInstance
      .get("/options_supplementaire")
      .then((response) => {
        setOptions(response.data.options);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Erreur lors de la récupération des options :", error);
        setLoading(false);
      });
  }, []);

  
  useEffect(() => {
    dispatch(setTitle("Toutes les options supplémentaires"));
  }, [dispatch]);

  
  const handleAddOption = (newOption) => {
    setOptions((prevOptions) => [...prevOptions, newOption]);
  };

 
  const handleDeleteOption = (optionId) => {
    setOptions((prevOptions) => prevOptions.filter((option) => option.id !== optionId));
  };

  
  const handleUpdateOption = (optionId, updatedData) => {
    setOptions((prevOptions) =>
      prevOptions.map((option) =>
        option.id === optionId ? { ...option, ...updatedData } : option
      )
    );
  };

  return (
    <div className="container py-5">
      <div className="d-flex mb-4">
        <AddOptionModal onAddOption={handleAddOption} />
      </div>
      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="row g-4">
          {options.map((option) => (
            <OptionCard
              key={option.id}
              id={option.id}
              nom={option.nom}
              prix={option.prix}
              desc={option.desc}
              onDelete={handleDeleteOption}
              onUpdate={handleUpdateOption}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default OptionSupplementaire;
