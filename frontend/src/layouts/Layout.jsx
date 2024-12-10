import React, { useEffect, useState } from 'react';
import NavBar from '../components/dashboard/NavBar';
import SideBar from '../components/dashboard/SideBar';
import Footer from '../components/dashboard/Footer';
import ButtonTop from '../components/dashboard/ButtonTop';
import { Outlet, useNavigate } from 'react-router-dom';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "../css/dashboard/sb-admin-2.min.css";
import "../css/dashboard/custom.css";
import { useSelector ,useDispatch } from 'react-redux';
import { ADMIN_LOGIN, HOME } from '../routers';
import { fetchUser } from '../redux/slices/userSlice';

export default function Layout() {
    const navigate = useNavigate();
    const title = useSelector((state) => state.title.value);
    const {user}  = useSelector((state)=> state.user)
   

    const [loading, setLoading] = useState(true); 
    const dispatch = useDispatch();
    useEffect(() => {
        const checkAuth = async () => {
            
               const result =  await dispatch(fetchUser());

                if (fetchUser.rejected.match(result)) {
                    navigate(ADMIN_LOGIN);
                }else {
                    setLoading(false);
                }

               
                
               
        };

        checkAuth(); 
    }, [navigate]);


    useEffect(()=> {
        
        if(user?.type === "client"){
            navigate(HOME);
        }
    },[user])

    if (loading) {
        return 
    }

    return (
        <div id="wrapper">
            <SideBar />
            <div id="content-wrapper" className="d-flex flex-column">
                <div id="content">
                    <NavBar />
                    <div className='m-4'>
                        <h3 className="capitalize-first-letter text-center modern-title">
                            {title} 
                        </h3>
                        <Outlet />
                    </div>
                </div>
                <Footer />
            </div>
            <ButtonTop />
        </div>
    );
}
