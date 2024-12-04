import axios from 'axios';
import { API_BASE_URL } from '../config';


const axiosInstance = axios.create({
  baseURL: API_BASE_URL + "/api",  
  headers: {
    'Accept': 'application/json',  
  },
  withCredentials: true, 
});







export default axiosInstance;



