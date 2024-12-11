import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setStep } from '../../redux/slices/resirvationSlice';
import { useNavigate } from 'react-router-dom';
import { PAYMENT } from '../../routers';

export default function ThirdStep() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  useEffect(() => {
    dispatch(setStep(3));
  }, [dispatch]);

  const handleClick = () =>{
    navigate(PAYMENT);
  }

  const {voitureObject,prix_lieu,date_debut,heure_debut,date_fin,heure_fin,options} = useSelector((state)=> state.resirvation)
  const combinedDebutDateTime = `${date_debut}T${heure_debut}`;
  const dateDebut = new Date(combinedDebutDateTime);


   

  const combinedFinDateTime = `${date_fin}T${heure_fin}`;
  const dateFin = new Date(combinedFinDateTime);
  
  const diffInMs = dateFin.getTime() - dateDebut.getTime();
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
  let prix = voitureObject.prix * Number(diffInDays) + Number(prix_lieu);

  options.forEach((option)=>{
    prix+=Number(option.option_prix);
  })

 


  return (
    <div className="container mb-5 mt-5">
      <div className="card shadow-lg p-4 rounded-lg">
        <div className="card-body">
          <h2 className="card-title h3 mb-4">Détail du tarif de la location</h2>
          <hr className="my-4" />
          
          <div className="mb-4">
            <div className="d-flex justify-content-between mb-2">
              <span>Montant de la location</span>
              <span>{prix_lieu ? prix_lieu+" MAD" : "Gratuit"}</span>
            </div>
            {
              options.map((option)=>(
                <div key={option.id} className="d-flex justify-content-between mb-2">
                  <span>{option.option_nom} x{option.quantity}</span>
                  <span>{option.option_prix} MAD</span>
                </div>
              ))
            }
          </div>

          <hr className="my-4" />

         
          

         
          <div className="d-flex justify-content-between  font-weight-bold">
            <span>Prix pour {diffInDays} jours : </span>
            <span>{voitureObject.prix * diffInDays} MAD</span>
          </div>

          <hr className="my-4" />

          <div className="d-flex justify-content-between h4 font-weight-bold">
            <span>Total :</span>
            <span>{prix} MAD</span>
          </div>
        </div>

        
        <div className="alert alert-danger mt-4">
          Important : Votre propre assurance automobile ne couvre probablement pas les voitures de location.
        </div>

      
        <div className="text-center  mt-4">
          <button onClick={handleClick} className="btn btn-success w-100 py-2 rounded-pill">
            J’accepte
          </button>
        </div>
      </div>
    </div>
  );
}
