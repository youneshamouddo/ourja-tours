import React, { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import HeaderResirvation from "../../components/clients/HeaderResirvation";
import { HOME } from "../../routers";
import { useSelector } from "react-redux";
export default function Reservation() {
    const  {lieu_prise} = useSelector((state)=> state.resirvation); 
    const navigate = useNavigate();
    useEffect(() => {
        if(lieu_prise==null){
          navigate(HOME)
        }
      }, []);
    return(
        <div>
            <HeaderResirvation/>
            <Outlet/>
        </div>
        
    )
}
