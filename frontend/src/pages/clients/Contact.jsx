import React, { useState, useEffect } from 'react';
import SwipeableAlert from '../../components/clients/SwipeableAlert';
import axiosInstance from '../../axiosConfig';
import Cookies from 'js-cookie'; // Ensure this is imported for handling cookies

export default function Contact() {
  const [formData, setFormData] = useState({
    lastName: '',
    firstName: '',
    phone: '',
    email: '',
    message: ''
  });
  const [errorMessages, setErrorMessages] = useState([]);
  const [loading, setLoading] = useState(false); // Add a loading state
  const [successMessage, setSuccessMessage] = useState(null);
  
  // Fetch CSRF token when the component mounts
  useEffect(() => {
    const getCsrfToken = async () => {
      try {
        await axiosInstance.get('http://localhost:8000/sanctum/csrf-cookie');
      } catch (error) {
        console.error("Error fetching CSRF token:", error);
      }
    };
    getCsrfToken();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Reset errors and success message before checking
    setErrorMessages([]);
    setSuccessMessage(null);

    // Check if all fields are filled
    const errors = [];
    Object.keys(formData).forEach((key) => {
      if (!formData[key]) {
        // Displaying error messages in French
        let errorMessage = '';
        switch (key) {
          case 'lastName':
            errorMessage = 'Le nom est requis';
            break;
          case 'firstName':
            errorMessage = 'Le prénom est requis';
            break;
          case 'phone':
            errorMessage = 'Le téléphone est requis';
            break;
          case 'email':
            errorMessage = 'L\'email est requis';
            break;
          case 'message':
            errorMessage = 'Le message est requis';
            break;
          default:
            errorMessage = `${key} est requis`;
        }
        errors.push(errorMessage);
      }
    });

    if (errors.length > 0) {
      setErrorMessages(errors);
      return; // Prevent form submission if there are errors
    }

    // Set loading state to true while the message is being sent
    setLoading(true);

    try {
      const csrfToken = Cookies.get('XSRF-TOKEN'); // Get CSRF token from cookies

      // Send the form data to the server using axios, with CSRF token in the header
      const response = await axiosInstance.post('clients/contact', formData, {
        headers: {
          'X-XSRF-TOKEN': csrfToken, // Add CSRF token to the request header
        }
      });

      // Handle the success response
      if (response.data.success) {
        setSuccessMessage('Message envoyé avec succès');
        setFormData({
          lastName: '',
          firstName: '',
          phone: '',
          email: '',
          message: ''
        });
      }
    } catch (error) {
        console.log(error)
      setErrorMessages(['Une erreur est survenue. Veuillez réessayer.']);
    } finally {
      // Set loading state to false when the request is complete
      setLoading(false);
    }
  };

  return (
    <div>
      <div
        className="container-fluid pt-4 page-header mb-5 p-0"
        style={{ backgroundImage: 'url(../../../public/assets/images/pexels-pixabay-248747.jpg)' }}
      >
        <div className="container-fluid page-header-inner py-5">
          <div className="container text-center">
            <h1 className="display-3 text-white mb-3 animated slideInDown">Contacter nous</h1>
          </div>
        </div>
      </div>

      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
            <h1 className="mb-5">Contact pour toute question</h1>
          </div>
          <div className="row g-4">
            <div className="col-md-6 wow fadeIn" data-wow-delay="0.1s">
              <iframe
                className="position-relative rounded w-100 h-100"
                style={{ minHeight: '350px', border: '0' }}
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d13227.978658737362!2d-6.832744!3d34.0183479!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda76b84ec68f413%3A0xdb0e85d33ef4fbde!2sourja%20tours!5e0!3m2!1sfr!2sma!4v1729941545652!5m2!1sfr!2sma"
                frameBorder="0"
                allowFullScreen=""
                aria-hidden="false"
                tabIndex="0"
              ></iframe>
            </div>
            <div className="col-md-6">
              <div className="wow fadeInUp" data-wow-delay="0.2s">
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <div className="form-floating">
                        <input
                          type="text"
                          className="form-control"
                          id="lastName"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleChange}
                          placeholder="Votre Nom"
                        />
                        <label htmlFor="lastName">Nom</label>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-floating">
                        <input
                          type="text"
                          className="form-control"
                          id="firstName"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleChange}
                          placeholder="Votre Prénom"
                        />
                        <label htmlFor="firstName">Prénom</label>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-floating">
                        <input
                          type="text"
                          className="form-control"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="Votre Téléphone"
                        />
                        <label htmlFor="phone">Téléphone</label>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-floating">
                        <input
                          type="email"
                          className="form-control"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Votre Email"
                        />
                        <label htmlFor="email">Email</label>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-floating">
                        <textarea
                          className="form-control"
                          placeholder="Laisser un message ici"
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          style={{ height: '100px' }}
                        ></textarea>
                        <label htmlFor="message">Message</label>
                      </div>
                    </div>
                    <div className="col-12">
                      <button className="btn btn-danger w-100 py-3" type="submit" disabled={loading}>
                        {loading ? 'Envoi en cours...' : 'Envoyer un message'}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Show error messages if there are any */}
      {errorMessages.length > 0 && (
        <SwipeableAlert
          messages={errorMessages}
          onClose={() => setErrorMessages([])}
        />
      )}

      {/* Show success message if the form is successfully submitted */}
      {successMessage && (
        <SwipeableAlert
          messages={[successMessage]}
          onClose={() => setSuccessMessage(null)}
          type = {"success"}
        />
      )}
    </div>
  );
}
