import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { CLIENTS, GAMMES, MARQUES, OPTION_SUPPLEMENTAIRE, RESIRVATIONS } from '../../routers'

export default function SideBar() {
  
  const [collapsed, setCollapsed] = useState({
    collapseVehicules: false,
    collapseReservations: false,
    collapseclients: false
  });


  const toggleCollapse = (section) => {
    setCollapsed((prevState) => {
      return {
        ...prevState,
        [section]: !prevState[section],
        ...(section !== 'collapseVehicules' && { collapseVehicules: false }), 
        ...(section !== 'collapseReservations' && { collapseReservations: false }), 
        ...(section !== 'collapseclients' && { collapseclients: false }) 
      };
    });
  };

  return (
    <ul className="navbar-nav bg-gradient-primary sidebar sidebar-dark accordion" id="accordionSidebar">
      <hr className="sidebar-divider my-0" />

      {/* Dashboard */}
      <li className="nav-item active">
        <a className="nav-link" href="index.html">
          <i className="fas fa-fw fa-tachometer-alt"></i>
          <span>Dashboard</span>
        </a>
      </li>

      {/* Vehicules */}
      <li className="nav-item">
        <button
          className={`nav-link ${collapsed.collapseVehicules ? '' : 'collapsed'}`}
          onClick={() => toggleCollapse('collapseVehicules')}
          data-toggle="collapse"
          data-target="#collapseVehicules"
          aria-expanded={collapsed.collapseVehicules ? 'true' : 'false'}
          aria-controls="collapseVehicules"
        >
          <i className="fa-solid fa-car"></i>
          <span>Vehicules</span>
        </button>
        <div
          id="collapseVehicules"
          className={`collapse ${collapsed.collapseVehicules ? 'show' : ''}`}
          aria-labelledby="headingVehicules"
          data-parent="#accordionSidebar"
        >
          <div className="bg-white py-2 collapse-inner rounded">
            <Link className="collapse-item" to={MARQUES}>Parc de voitures</Link>
            <Link className="collapse-item" to={GAMMES}>Gammes de voiture</Link>
          </div>
        </div>
      </li>

      {/* Reservations */}
      <li className="nav-item">
        <button
          className={`nav-link ${collapsed.collapseReservations ? '' : 'collapsed'}`}
          onClick={() => toggleCollapse('collapseReservations')}
          data-toggle="collapse"
          data-target="#collapseReservations"
          aria-expanded={collapsed.collapseReservations ? 'true' : 'false'}
          aria-controls="collapseReservations"
        >
          <i className="fa-regular fa-calendar"></i>
          <span>Resirvations</span>
        </button>
        <div
          id="collapseReservations"
          className={`collapse ${collapsed.collapseReservations ? 'show' : ''}`}
          aria-labelledby="headingReservations"
          data-parent="#accordionSidebar"
        >
          <div className="bg-white py-2 collapse-inner rounded">
            <Link className="collapse-item" to={RESIRVATIONS}>Liste resirvations</Link> 
          </div>
        </div>
      </li>

      {/* Clients */}
      <li className="nav-item">
        <button
          className={`nav-link ${collapsed.collapseclients ? '' : 'collapsed'}`}
          href="#"
          onClick={() => toggleCollapse('collapseclients')}
          data-toggle="collapse"
          data-target="#collapseclients"
          aria-expanded={collapsed.collapseclients ? 'true' : 'false'}
          aria-controls="collapseclients"
        >
          <i className="fa-solid fa-users"></i>
          <span>Clients</span>
        </button>
        <div
          id="collapseclients"
          className={`collapse ${collapsed.collapseclients ? 'show' : ''}`}
          aria-labelledby="headingclients"
          data-parent="#accordionSidebar"
        >
          <div className="bg-white py-2 collapse-inner rounded">
            <Link className="collapse-item" to={CLIENTS}>Liste des clients</Link>
          </div>
        </div>
      </li>

      <hr className="sidebar-divider" />

      {/* Les dépenses */}
      <div className="sidebar-heading">Les dépenses</div>
      <li className="nav-item">
        <Link className="nav-link" to={OPTION_SUPPLEMENTAIRE}>
          <i className="fas fa-fw fa-table"></i>
          <span>Option supplementaire</span>
        </Link>
      </li>

      <hr className="sidebar-divider" />
    </ul>
  );
}
