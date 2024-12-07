import React from 'react';

const FilterSidebar = () => {
  return (
    <div
      className= "p-4"
      
      
    >
      {/* Sidebar content (filters) */}
      <div className="mb-4">
        <label className="form-label">Marque</label>
        <select className="form-select">
          <option>MARQUE</option>
          <option>Hyundai</option>
          <option>Mercedes</option>
        </select>
      </div>
      
      <div className="mb-4">
        <label className="form-label">Modèle</label>
        <select className="form-select">
          <option>MODEL</option>
          <option>Santa Fe</option>
          <option>G-Class</option>
        </select>
      </div>

      <div className="mb-4">
        <label className="form-label">Année</label>
        <select className="form-select">
          <option>Année</option>
          <option>2023</option>
          <option>2022</option>
        </select>
      </div>

      <div className="mb-4">
        <label className="form-label">Prix Max</label>
        <input type="range" className="form-range" min="0" max="100000" step="1000" />
        <p className="text-center">100,000</p>
      </div>
      
      <div className="mb-4">
        <label className="form-label">Type de Carburant</label>
        <select className="form-select">
          <option>Carburant</option>
          <option>Essence</option>
          <option>Diesel</option>
        </select>
      </div>
    </div>
  );
};

export default FilterSidebar;
