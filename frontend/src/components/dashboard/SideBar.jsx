import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { MARQUES } from '../../routers'

export default function SideBar() {
  // State to manage which section is open
  const [collapsed, setCollapsed] = useState({
    collapseVehicules: false,
    collapseReservations: false,
    collapseclients: false
  });

  // Toggle collapse for the given section, closing others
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
          <span>Reservations</span>
        </button>
        <div
          id="collapseReservations"
          className={`collapse ${collapsed.collapseReservations ? 'show' : ''}`}
          aria-labelledby="headingReservations"
          data-parent="#accordionSidebar"
        >
          <div className="bg-white py-2 collapse-inner rounded">
            <a className="collapse-item" href="Reservations/Liste reservations.html">Liste reservations</a>
            <a className="collapse-item" href="Reservations/Planing.html">Planing</a>
            <a className="collapse-item" href="Reservations/check disponibilite.html">Check disponibilite</a>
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
            <a className="collapse-item" href="Clients/Liste des clients.html">Liste des clients</a>
            <a className="collapse-item" href="Clients/nouveaux clients.html">Nouveaux clients</a>
          </div>
        </div>
      </li>

      <hr className="sidebar-divider" />

      {/* Les dépenses */}
      <div className="sidebar-heading">Les dépenses</div>
      <li className="nav-item">
        <a className="nav-link" href="option supplementaire.html">
          <i className="fas fa-fw fa-table"></i>
          <span>Option supplementaire</span>
        </a>
      </li>

      <hr className="sidebar-divider" />
    </ul>
  );
}
