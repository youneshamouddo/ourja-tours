import { createBrowserRouter } from "react-router-dom";
import Marques from "../pages/Marques";
import Layout from "../layouts/Layout"

export const MARQUES = '/marques';

export const router = createBrowserRouter([
    {
        element: <Layout/>,
        children : [
           {
            path: MARQUES,
            element : <Marques/>
           }
        ]
    }
])