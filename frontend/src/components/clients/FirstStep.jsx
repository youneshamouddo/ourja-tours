import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setResirvationOptions, setStep } from "../../redux/slices/resirvationSlice";
import axiosInstance from "../../axiosConfig";
import LoadingSpinner from "./LoadingSpinner"; // Import the LoadingSpinner component
import { API_BASE_URL } from "../../../config";
import { useNavigate } from "react-router-dom";
import { RESIRVATION_ClIENT } from "../../routers";
export default function FirstStep() {
  const [prix,setPrix]  = useState(0);
  const [voiture, setVoiture] = useState(null);
  const [place,setPlace] = useState({});
  const [options, setOptions] = useState([]);
  const [visibleContent, setVisibleContent] = useState(1);
  const [loading, setLoading] = useState(true); // Track loading state
  const dispatch = useDispatch();
  const { voiture_id,lieu_prise,lieu_retour,date_debut,date_fin,heure_debut,heure_fin } = useSelector((state) => state.resirvation);
  const combinedDebutDateTime = `${date_debut}T${heure_debut}`;
  const dateDebut = new Date(combinedDebutDateTime);
  const navigate = useNavigate();

  const formattedDebutDate = dateDebut.toLocaleString("fr-FR", {
    weekday: "short",  
    month: "short",    
    day: "2-digit",    
    year: "numeric",   
    hour: "2-digit",   
    minute: "2-digit", 
    hour12: false      
  }); 

  const combinedFinDateTime = `${date_fin}T${heure_fin}`;
  const dateFin = new Date(combinedFinDateTime);
  const formattedFinDate = dateFin.toLocaleString("fr-FR", {
    weekday: "short",  
    month: "short",    
    day: "2-digit",    
    year: "numeric",   
    hour: "2-digit",   
    minute: "2-digit", 
    hour12: false      
  }); 
  const diffInMs = dateFin.getTime() - dateDebut.getTime();
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));


  useEffect(() => {
    dispatch(setStep(1));

    const getVoiture = async () => {
      try {
        const response = await axiosInstance.get(`/voitures/${voiture_id}`);
        setVoiture(response.data.voiture);
      } catch (error) {
        console.log(error);
      }
    };

    const getOptions = async () => {
      try {
        const response = await axiosInstance.get(`/options_supplementaire`);
        const optionsWithQuantity = response.data.options.map((option) => ({
          ...option,
          quantity: 0, 
        }));
        setOptions(optionsWithQuantity);
      } catch (error) {
        console.log(error);
      }
    };

    const getPlace = async () =>{
      try {
        const response = await axiosInstance.get(`/places/${lieu_prise}`);
        setPlace(response.data.place);
      } catch (error) {
        console.log(error);
      }
    }

    const fetchData = async () => {
      await getPlace();
      await getVoiture();
      await getOptions();
      setLoading(false); // Set loading to false after data is fetched
    };

    fetchData();

  }, [dispatch, voiture_id]);

  const toggleVisibility = (id) => {
    setVisibleContent((prev) => (prev === id ? null : id));
  };

  const handleChangeQuantity = (option_id, action) => {
    setOptions((prevState) =>
      prevState.map((option) =>
        option.id === option_id
          ? { ...option, quantity: action === "increment" ? option.quantity + 1 : Math.max(option.quantity - 1, 0) }
          : option
      )
    );
  };

  const handleClick = () => {
    const optionsReservation = options
      .filter((option) => option.quantity > 0) 
      .map((option) => ({
        option_id: option.id,
        quantity: option.quantity,
      }));
      if(optionsReservation.length>0){
        dispatch(setResirvationOptions(optionsReservation));
      }
      navigate(RESIRVATION_ClIENT + '/2');
  };
  

  useEffect(() => {
    if (voiture && diffInDays) {
      setPrix(voiture.prix * diffInDays + Number(place.prix||0));
    }
  }, [voiture]);
  

  if (loading) {
    return <LoadingSpinner />; // Show spinner while loading
  }

  
  return (
    <div className="container my-4">
      {/* Step 1: Two Cards in the Same Row */}
      <div className="row mb-4">
        {/* Car Details Card */}
        <div className="col-md-6">
          <div className="card h-100 shadow-sm border-0">
            <div className="row g-0">
              <div className="col-5">
                <img
                  src={API_BASE_URL + "/storage/" + voiture.img}
                  className="img-fluid rounded-start h-100 w-100 object-fit-cover"
                  alt="Car Placeholder"
                />
              </div>
              <div className="col-7">
                <div className="card-body">
                  <h5 className="card-title capitalize-first-letter text-dark fw-bold mb-3">{voiture.marque.nom}</h5>
                  <div className="card-text">
                    <div className="d-flex align-items-center mb-2">
                      <i className="fas fa-car me-2"></i>
                      <strong>Modele:</strong> {voiture.modele}
                    </div>
                    <div className="d-flex align-items-center mb-2">
                      <i className="fas fa-layer-group me-2"></i>
                      <strong>Gamme:</strong> {voiture.gamme.nom}
                    </div>
                    <div className="d-flex align-items-center">
                      <i className="fas fa-tag me-2"></i>
                      <strong>Prix:</strong> {voiture.prix} MAD/JOUR
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reservation Place Card */}
        <div className="col-md-6">
          <div className="card h-100 shadow-sm border-0">
            <div className="card-body">
              <h5 className="card-title text-dark fw-bold mb-3">Reservation Details</h5>
              <p className="card-text">
                <strong>Prise en charge:</strong> {formattedDebutDate} <br />
                {lieu_prise} <br />
                <strong>Restitution:</strong> {formattedFinDate}<br />
                {lieu_retour} <br />
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Information */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h5 className="card-title text-dark fw-bold mb-3">Détail du tarif de la location</h5>
              <p className="card-text">
                <strong>Montant de la location:</strong>{place.prix? place.prix + "/MAD" : "Gratuit"}<br />
                {options.map((option)=>(option.quantity>0 ? <div key={option.id}><strong>{option.nom} : </strong>{option.prix * option.quantity}/MAD<br /></div> : null))}
                <strong>Prix pour {diffInDays} jours :</strong> {voiture.prix * diffInDays}/MAD<br />
                <strong>Total : </strong>
                {options.map((option)=>(option.quantity>0 ? option.prix * option.quantity +prix : prix))}/MAD<br />
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Options */}
      <div className="row mb-4">
        <div className="col-12">
          <h5 className="card-title text-dark fw-bold mb-3">Additional Options</h5>
          <div className="row">
            {options.map((option) => (
              <div className="col-md-4 mb-3" key={option.id}>
                <div className="card shadow-sm border-0">
                  <div className="card-body">
                    <h6 className="card-title text-dark fw-bold">{option.nom}</h6>
                    <p className="card-text">
                      {option.desc} <br />
                      <strong>Prix:</strong> ${option.prix}
                    </p>
                    <div className="d-flex align-items-center">
                      <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() => handleChangeQuantity(option.id, "decrement")}
                      >
                        -
                      </button>
                      <span className="mx-2">{option.quantity}</span>
                      <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() => handleChangeQuantity(option.id, "increment")}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Step 3: Final Information */}
      <div
        className="border rounded-lg"
        style={{ boxShadow: "0 .5rem 1rem rgba(0,0,0,.15)" }}
      >
        <h3
          className="px-3 py-2 text-dark fw-bold"
          style={{
            fontSize: "20px",
            marginLeft: "20px",
            marginTop: "15px",
            paddingBottom: "10px",
          }}
        >
          Tout sur votre prise en charge
        </h3>
        <div
          className="p-3"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
            gap: "1rem",
            borderBottom: "1px solid #dee2e6",
          }}
        >
          <button
            className={`info-btn1 ${
              visibleContent === 1 ? "active" : ""
            } btn btn-outline-danger btn-sm`}
            onClick={() => toggleVisibility(1)}
            style={{
              padding: "8px",
              borderRadius: "8px",
              fontSize: "14px",
              borderWidth: visibleContent === 1 ? "2px" : "1px",
            }}
          >
            <i className="fas fa-clock"></i>
            <span style={{ marginLeft: "5px" }}>À l’heure</span>
          </button>
          <button
            className={`info-btn1 ${
              visibleContent === 2 ? "active" : ""
            } btn btn-outline-danger btn-sm`}
            onClick={() => toggleVisibility(2)}
            style={{
              padding: "8px",
              borderRadius: "8px",
              fontSize: "14px",
              borderWidth: visibleContent === 2 ? "2px" : "1px",
            }}
          >
            <i className="fas fa-info-circle"></i>
            <span style={{ marginLeft: "5px" }}>Vos besoins</span>
          </button>
          <button
            className={`info-btn1 ${
              visibleContent === 3 ? "active" : ""
            } btn btn-outline-danger btn-sm`}
            onClick={() => toggleVisibility(3)}
            style={{
              padding: "8px",
              borderRadius: "8px",
              fontSize: "14px",
              borderWidth: visibleContent === 3 ? "2px" : "1px",
            }}
          >
            <i className="fas fa-hand-holding-usd"></i>
            <span style={{ marginLeft: "5px" }}>Garantie remboursable</span>
          </button>
        </div>

        {/* Content for each step */}
        {visibleContent === 1 && (
          <div className="p-3">
            <h6>Arrivez à l’heure:</h6>
            <p>Les sociétés de location de voitures vous permettent uniquement de récupérer les clés à l'heure de prise en charge qui vous a été assignée. Votre voiture vous est généralement garantie pendant une durée limitée après l’heure de prise en charge prévue. Ensuite, elle sera probablement proposée à un autre client.</p>
          </div>
        )}
        {visibleContent === 2 && (
          <div className="p-3">
            <h6>Lors de la prise en charge du véhicule, vous aurez besoin des éléments suivants :</h6>
              <ul>
                <li>Un passeport ou une carte d'identité</li>
                <li>Le permis de conduire de tous les conducteur</li>
                <li>Le conducteur doit être âgé de plus de 24 ans et détenir un permis de conduire valide depuis au moins deux an</li>
              </ul>

          </div>
        )}
        {visibleContent === 3 && (
          <div className="p-3">
            <h6>Dépôt de garantie remboursable:</h6>
            <p>Lors de la prise en charge, le conducteur principal devra disposer d'un dépôt de garantie remboursable compris entre 6 000 et 15 000 MAD. Le montant varie en fonction de la marque, du modèle, du type et de l'état du véhicule.</p>
          </div>
        )}
      </div>
      <div className="text-end" onClick={handleClick}>
        <button className="btn btn-success w-100 w-sm-25 mt-4">
            Continue
        </button>
      </div>

    </div>
  );
}
