import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import HeaderResirvation from "../../components/clients/HeaderResirvation";

export default function Reservation() {
    return(
        <div>
            <HeaderResirvation/>
            <Outlet/>
        </div>
        
    )
}
