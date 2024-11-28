import React, { useState } from 'react';
import { Link } from 'react-router-dom'; 
import { API_BASE_URL } from '../../../config';

const Card = ({ image, name }) => {
  const [isLoading, setIsLoading] = useState(true);

  const handleImageLoad = () => {
    setIsLoading(false);
  };

  return (
    <div className="col-md-3 col-sm-6"> 
      <Link to="#" className="text-decoration-none"> 
        <div 
          className="card border-0 shadow-sm rounded-lg" 
          style={{
            filter: isLoading ? "blur(10px)" : "none",
            transition: "filter 0.3s ease-in-out",
            minHeight: "250px",  
            borderRadius: "8px", 
          }}
        >
          <div className="position-relative" style={{ flex: 1 }}>
            <img
              src={API_BASE_URL + "/storage/" + image}
              alt={name}
              className="card-img-top rounded-top"
              style={{
                height: "150px",  
                objectFit: "cover",
              }}
              onLoad={handleImageLoad}
            />
            <button
              className="btn btn-light btn-sm position-absolute top-0 end-0 m-2 rounded-circle"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <i className="bi bi-three-dots"></i>
            </button>
            <ul className="dropdown-menu">
              <li>
                <button className="dropdown-item text-danger">
                  <i className="bi bi-trash"></i> Delete
                </button>
              </li>
              <li>
                <button className="dropdown-item text-primary">
                  <i className="bi bi-pencil"></i> Update
                </button>
              </li>
            </ul>
          </div>
          {/* Updated card body with shorter height */}
          <div className="card-body text-center" style={{  backgroundColor: "#f0f0f0" ,height :"20px"}}>
            <h5 className="card-title fw-bold capitalize-first-letter " style={{ fontSize: "16px", color: "#101010"}}>
              {name}
            </h5>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default Card;
