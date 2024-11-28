import React from 'react'
import NavBar from '../components/dashboard/NavBar'
import SideBar from '../components/dashboard/SideBar'
import Footer from '../components/dashboard/Footer'
import ButtonTop from '../components/dashboard/ButtonTop'
import { Outlet } from 'react-router-dom'
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "../css/dashboard/sb-admin-2.min.css";
import "../css/dashboard/custom.css";
import { useSelector } from 'react-redux'

export default function Layout() {
  const title = useSelector((state) => state.title.value);
  return (
      <div id="wrapper">
        <SideBar/>
        <div id="content-wrapper" className="d-flex flex-column">
            <div id="content">
                <NavBar/>
                <div className='m-4'>
                    <h3 className="text-center modern-title">
                        {title}
                    </h3>
                    <Outlet/>
                </div>
            </div>
            <Footer/>
        </div>
        <ButtonTop/>
    </div>

  )
}
