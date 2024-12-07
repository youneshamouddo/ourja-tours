import React from 'react';
import { useSelector } from 'react-redux';

export default function HeaderReservation() {
  const activeStep  = useSelector((state)=> state.resirvation.step); 
  
  const stepLineStyle = {
    height: '4px',
    width: '33.33%', // Each step gets equal width
    backgroundColor: '#e0e0e0', // Inactive state
    borderRadius: '5px',
    transition: 'background-color 0.3s ease',
  };

  const activeStepLineStyle = {
    ...stepLineStyle,
    backgroundColor: 'red', 
  };

  const stepLabelStyle = {
    fontSize: '18px', // Larger text
    fontWeight: '600', // Bolder text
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
                Step 1: Choose Car
              </span>
            </div>

            <div className="text-center" style={{ flex: 1 }}>
              <span
                className={`text-${activeStep >= 2 ? 'danger' : 'muted'}`}
                style={stepLabelStyle}
              >
                Step 2: Pick Up & Drop Off
              </span>
            </div>

            <div className="text-center" style={{ flex: 1 }}>
              <span
                className={`text-${activeStep >= 3 ? 'danger' : 'muted'}`}
                style={stepLabelStyle}
              >
                Step 3: Confirm Reservation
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
