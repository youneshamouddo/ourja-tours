import axios from 'axios';
import { API_BASE_URL } from '../config';

const axiosInstance = axios.create({
  baseURL: API_BASE_URL+"/api",  
  headers: {
    'Accept': 'application/json',  
  },
});

export default axiosInstance;


