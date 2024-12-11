import { createBrowserRouter } from "react-router-dom";
import Marques from "../pages/dashboard/Marques";
import Layout from "../layouts/Layout"
import Voitures from "../pages/dashboard/Voitures";
import Login from "../pages/dashboard/Login";
import VoitureInfo from "../pages/dashboard/VoitureInfo";
import OptionSupplementaire from "../pages/dashboard/OptionSupplementaire";
import Clients from "../pages/dashboard/Clients";
import Resirvations from "../pages/dashboard/Resirvations";
import Informations from "../pages/dashboard/Informations";
import ClientLayout from "../layouts/ClientLayout";
import Home from "../pages/clients/Home";
import LoginClient from "../pages/clients/LoginClient";
import Register from "../pages/clients/Register";
import VoituresResirvation from "../pages/clients/VoituresResirvation";
import Resirvation from "../pages/clients/Resirvation";
import FirstStep from "../components/clients/FirstStep";
import SecondStep from "../components/clients/SecondStep";
import Gammes from "../pages/dashboard/Gammes";
import Contact from "../pages/clients/Contact";
import ThirdStep from "../components/clients/ThirdStep";
import Payment from "../pages/clients/Payment";
import Compte from "../pages/clients/Compte";
import Lieux from "../pages/dashboard/Lieux";
import ResetPassword from "../pages/clients/ResetPassword";
import NotFound from "../pages/NotFound";

export const MARQUES = '/marques';
export const VOITURES = '/voitures';
export const ADMIN_LOGIN = '/admin/login';
export const VOITURE_INFO ='/voiture';
export const OPTION_SUPPLEMENTAIRE = "/option_supplementaire";
export const CLIENTS = '/clients';
export const RESIRVATIONS = '/resirvations';
export const INFORMATIONS = '/informations';
export const HOME = '/';
export const LOGIN_CLIENT = '/login'
export const REGISTER_CLIENT = '/register'
export const VOITURES_CLIENT = '/voitures'
export const RESIRVATION_ClIENT = '/voitures/resirvation'
export const GAMMES = '/gammes'
export const CONTACT = '/contact'
export const PAYMENT = '/payment'
export const COMPTE = '/compte'
export const PLACES = '/lieux'
export const RESET_PASSWORD = '/réinitialiser'


export const router = createBrowserRouter([
    {
        element: <Layout/>,
        children : [
           {
            path: MARQUES,
            element : <Marques/>
           },
           {
            path :"/:id" +VOITURES,
            element : <Voitures/>
           },
           {
            path : VOITURE_INFO+"/:id",
            element : <VoitureInfo/>
           },
           {
            path : OPTION_SUPPLEMENTAIRE,
            element : <OptionSupplementaire/>
           },
           {
            path : CLIENTS,
            element : <Clients/>
           },
           {
            path : RESIRVATIONS,
            element :<Resirvations/>
           },
           {
            path : INFORMATIONS,
            element : <Informations/>
           },
           {
            path : GAMMES,
            element : <Gammes/>
           },
           {
            path : PLACES,
            element : <Lieux/>
           }

        
                       
        ]
    },{
        path : ADMIN_LOGIN,
        element : <Login/>
    },
    {
        element : <ClientLayout/>,
        children:[
            {
                path : HOME,
                element : <Home/>
            },
            {
                path : VOITURES_CLIENT,
                element : <VoituresResirvation/>
            },
            {
                element: <Resirvation />,
                children:[
                    {
                        path : RESIRVATION_ClIENT+'/1',
                        element : <FirstStep/>
                    },
                    {
                        path : RESIRVATION_ClIENT + '/2',
                        element : <SecondStep/>
                    },
                    {
                        path : RESIRVATION_ClIENT + '/3',
                        element : <ThirdStep/>
                    }
                ]
            },
            {
                path : CONTACT,
                element : <Contact/>
            },
            {
                path : PAYMENT,
                element : <Payment/>
            },
            {
                path : COMPTE,
                element : <Compte/>
            }
        ]
    },
    {
        path : LOGIN_CLIENT,
        element : <LoginClient/>
    },
    {
        path : REGISTER_CLIENT,
        element : <Register/>
    },
    {
        path : RESET_PASSWORD,
        element : <ResetPassword/>
    },{
        path:"*",
        element:<NotFound/>
    }
])