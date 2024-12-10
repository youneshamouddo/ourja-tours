import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setStep } from '../../redux/slices/resirvationSlice';
import SwipeableAlert from './SwipeableAlert'; 
import axiosInstance from "../../axiosConfig";
import Cookies from 'js-cookie';
import { useNavigate } from 'react-router-dom';
import { RESIRVATION_ClIENT } from '../../routers';

export default function SecondStep() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector(state => state.user);

  const [formData, setFormData] = useState({
    telephone: '',
    adresse: '',
    permis: '',
    permis_image: null,
    cin: '',
    cin_image: null,
    passeport: '',
    passeport_image: null,
    marocain: null,
    ice: '',
    societe : '',
  });

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if(user.client.societe || user.client.marocain || user.passeport){
      navigate(RESIRVATION_ClIENT + '/3');
    }

    dispatch(setStep(2));
  }, [dispatch]);

  const handleInputChange = (e) => {
    const { name, type, value, checked, files } = e.target;

    setFormData((prevData) => {
      if (type === 'checkbox') {
        return { ...prevData, [name]: checked };
      } else if (type === 'file') {
        return { ...prevData, [name]: files[0] }; 
      } else {
        return { ...prevData, [name]: value };
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessages([]); 
    const formDataToSubmit = new FormData();
    for (const key in formData) {
      if (formData[key] !== null) {
        formDataToSubmit.append(key, formData[key]);
      }
    }
    formDataToSubmit.append('_method', 'PUT');
    
    try {
      const csrfToken = Cookies.get('XSRF-TOKEN');
      const response = await axiosInstance.post('/clients', formDataToSubmit, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'X-XSRF-TOKEN': csrfToken,
        },
      });

      if (response.data.success) {
        navigate(RESIRVATION_ClIENT + '/3');

      }
    } catch (error) {
      setType("error");
      if (error.response && error.response.data) {
        const errors = error.response.data.errors || [];
        const errorMessages = Object.values(errors).flat().map(msg => ({ msg, type: 'error' }));
        setMessages(errorMessages);
      } else {
        setMessages([{ msg: 'Une erreur s\'est produite, veuillez réessayer.', type: 'error' }]);
      }
    } finally {
      setLoading(false);
    }
  };

  const formattedMessages = messages.map(message => message.msg);

  return (
    <div className="container mt-5">
      <SwipeableAlert messages={formattedMessages}  onClose={() => setMessages([])} />

      <form onSubmit={handleSubmit} className="row g-3">
        <div className="col-md-6">
          <label className="form-label">Téléphone</label>
          <input
            type="text"
            className="form-control"
            name="telephone"
            value={formData.telephone}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">Adresse</label>
          <input
            type="text"
            className="form-control"
            name="adresse"
            value={formData.adresse}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">Permis</label>
          <input
            type="text"
            className="form-control"
            name="permis"
            value={formData.permis}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className="col-md-6">
          <label className="form-label">Image du Permis</label>
          <input
            type="file"
            className="form-control"
            name="permis_image"
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">CIN</label>
          <input
            type="text"
            className="form-control"
            name="cin"
            value={formData.cin}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className="col-md-6">
          <label className="form-label">Image du CIN</label>
          <input
            type="file"
            className="form-control"
            name="cin_image"
            onChange={handleInputChange}
            required
          />
        </div>

        {user?.client.type === 'parti' && (
          <>
            <div className="col-md-6">
              <label className="form-label">Passeport</label>
              <input
                type="text"
                className="form-control"
                name="passeport"
                value={formData.passeport}
                onChange={handleInputChange}
                disabled={formData.marocain}
                required={!formData.marocain}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Image du Passeport</label>
              <input
                type="file"
                className="form-control"
                name="passeport_image"
                onChange={handleInputChange}
                disabled={formData.marocain}
                required={!formData.marocain}
              />
            </div>
            <div className="col-md-12">
              <label className="form-check-label">Êtes-vous marocain ?</label>
              <input
                type="checkbox"
                name="marocain"
                checked={formData.marocain}
                onChange={handleInputChange}
                className="form-check-input me-2 ml-2"
              />
            </div>
          </>
        )}

        {user?.client.type === 'société' && (
          <>
          <div className="col-md-6">
            <label className="form-label">ICE</label>
            <input
              type="text"
              className="form-control"
              name="ice"
              value={formData.ice}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Societe</label>
            <input
              type="text"
              className="form-control"
              name="societe"
              value={formData.societe}
              onChange={handleInputChange}
              required
            />
          </div>
          </>
        )}
        <div className="col-12">
          <button type="submit" className="btn mb-4 btn-success w-100" disabled={loading}>
            {loading ? 'Chargement...' : 'Continuer'}
          </button>
        </div>
      </form>
    </div>
  );
}
