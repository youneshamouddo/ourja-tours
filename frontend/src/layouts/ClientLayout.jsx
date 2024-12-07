import React from 'react'
import { Outlet } from 'react-router-dom'

import NavBar from '../components/clients/NavBar';
import Footer from '../components/clients/Footer'
import '../css/clients/style.css';

export default function ClientLayout() {
  return (
    <>
      <NavBar/>
      <div className="mt-5">
        <Outlet/>
      </div>
      <Footer/>
    </>
  )
}
