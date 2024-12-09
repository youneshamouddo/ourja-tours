import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setStep } from '../../redux/slices/resirvationSlice';

export default function ThirdStep() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setStep(3));
  }, [dispatch]);

  return (
    <div className="container mb-5 mt-5">
      <div className="card shadow-lg p-4 rounded-lg">
        <div className="card-body">
          <h2 className="card-title h3 mb-4">Détail du tarif de la location</h2>
          <hr className="my-4" />
          {/* À payer maintenant */}
          <div className="mb-4">
            <div className="d-flex justify-content-between mb-2">
              <span>Montant de la location</span>
              <span>914,50 MAD</span>
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span>Conducteur supplémentaire</span>
              <span>205,90 MAD</span>
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span>GPS</span>
              <span>514,70 MAD</span>
            </div>
            <div className="d-flex justify-content-between font-weight-bold mt-3">
              <span>Sous-total</span>
              <span>1.635,10 MAD</span>
            </div>
          </div>

          <hr className="my-4" />

          {/* À payer à la prise en charge */}
          

          {/* Final price */}
          <div className="d-flex justify-content-between  font-weight-bold">
            <span>Prix pour 5 jours :</span>
            <span>2.035,10 MAD</span>
          </div>

          <hr className="my-4" />

          <div className="d-flex justify-content-between h4 font-weight-bold">
            <span>Total :</span>
            <span>2.035,10 MAD</span>
          </div>
        </div>

        {/* Important message */}
        <div className="alert alert-danger mt-4">
          Important : Votre propre assurance automobile ne couvre probablement pas les voitures de location.
        </div>

      
        <div className="text-center  mt-4">
          <button className="btn btn-success w-100 py-2 rounded-pill">
            J’accepte
          </button>
        </div>
      </div>
    </div>
  );
}
