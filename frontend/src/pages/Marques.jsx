import React, { useEffect, useState } from 'react';
import Card from '../components/dashboard/Card'; 
import { useDispatch } from 'react-redux';
import { setTitle } from '../redux/slices/titleSlice';
import axiosInstance from '../axiosConfig';
import LoadingSpinner from '../components/dashboard/LoadingSpinner';

const Marques = () => {
  const [marques, setMarques] = useState([]);
  const [loading, setLoading] = useState(true);  
  const dispatch = useDispatch();

  useEffect(() => {
    axiosInstance.get('/voitures/marques')  
      .then((response) => {
        setMarques(response.data.data);
        setLoading(false);  
      })
      .catch((error) => {
        console.error('Error fetching data:', error);
        setLoading(false);  
      });
  }, []);

  dispatch(setTitle('Toutes les marques'));  

  return (
    <div className="container py-5">
      {loading ? (
        <LoadingSpinner />  
      ) : (
        <div className="row g-4">
          {marques.map((marque) => (
            <Card key={marque.id} image={marque.image} name={marque.nom} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Marques;
