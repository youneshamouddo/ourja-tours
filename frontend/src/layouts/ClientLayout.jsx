import React, { useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import NavBar from '../components/clients/NavBar';
import Footer from '../components/clients/Footer';
import '../css/clients/style.css';
import { useDispatch, useSelector } from 'react-redux';
import { fetchClientUser } from '../redux/slices/userSlice';
import LoadingLayout from '../components/clients/LoadingLayout';
import { MARQUES } from '../routers';

export default function ClientLayout() {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true); // Local loading state
  const location = useLocation(); // Hook to get current location
  const {user} = useSelector((state)=>state.user)
  const navigate = useNavigate()

  useEffect(() => {
    const checkAuth = async () => {
      await dispatch(fetchClientUser());
      setLoading(false);
    };
    checkAuth();
  }, [dispatch]);

  useEffect(() => {
    // Scroll to the top whenever the location changes
    window.scrollTo(0, 0);
  }, [location]);

  useEffect(()=> {
        
    if(user?.type === "admin"){
        navigate(MARQUES);
    }
},[user])

  return (
    <>
      {/* Show loading spinner while fetching user data */}
      {loading && <LoadingLayout />}

      <NavBar />
      <div className="mt-5">
        <Outlet />
      </div>
      <Footer />
    </>
  );
}
