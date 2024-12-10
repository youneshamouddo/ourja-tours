import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Home from '../../pages/clients/Home';
import { HOME } from '../../routers';

export default function HeaderReservation() {
  const activeStep  = useSelector((state)=> state.resirvation.step); 
  const {user} =  useSelector((state)=> state.user); 

  

  
  
  const stepLineStyle = {
    height: '4px',
    width: '33.33%', 
    backgroundColor: '#e0e0e0', 
    borderRadius: '5px',
    transition: 'background-color 0.3s ease',
  };

  const activeStepLineStyle = {
    ...stepLineStyle,
    backgroundColor: 'red', 
  };

  const stepLabelStyle = {
    fontSize: '18px', 
    fontWeight: '600', 
    transition: 'color 0.3s ease',
  };

  return (
    <div className="container mt-5">
      <div className=" row justify-content-center">
        <div className="col-12 col-md-8">
          {/* Step Labels */}
          <div className="mt-5 pt-4 d-flex justify-content-between align-items-center">
            <div className="text-center" style={{ flex: 1 }}>
              <span
                className={` text-${activeStep >= 1 ? 'danger' : 'muted'}`}
                style={stepLabelStyle}
              >
                Étape 1
              </span>
            </div>

            <div className="text-center" style={{ flex: 1 }}>
              <span
                className={`text-${activeStep >= 2 ? 'danger' : 'muted'}`}
                style={stepLabelStyle}
              >
               Étape  2
              </span>
            </div>

            <div className="text-center" style={{ flex: 1 }}>
              <span
                className={`text-${activeStep >= 3 ? 'danger' : 'muted'}`}
                style={stepLabelStyle}
              >
                Étape 3
              </span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4">
            <div className="d-flex justify-content-between">
              <div
                style={activeStep >= 1 ? activeStepLineStyle : stepLineStyle}
              />
              <div
                style={activeStep >= 2 ? activeStepLineStyle : stepLineStyle}
              />
              <div
                style={activeStep >= 3 ? activeStepLineStyle : stepLineStyle}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
