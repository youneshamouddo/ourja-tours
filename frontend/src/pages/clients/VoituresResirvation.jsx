import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setVoiture } from '../../redux/slices/resirvationSlice';
import axiosInstance from '../../axiosConfig';
import CarCard from '../../components/clients/carCard';
import LoadingSpinner from '../../components/clients/LoadingSpinner';

export default function VoituresResirvation() {
    const lieu_prise = useSelector(state => state.resirvation.lieu_prise);
    const lieu_retour = useSelector(state => state.resirvation.lieu_retour);
    const date_debut = useSelector(state => state.resirvation.date_debut);
    const heure_debut = useSelector(state => state.resirvation.heure_debut);
    const date_fin = useSelector(state => state.resirvation.date_fin);
    const heure_fin = useSelector(state => state.resirvation.heure_fin);
    
    
    const dispatch = useDispatch();
    const [voitures, setVoitures] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({ brand: '', priceRange: '', seats: '' }); // Filter state

    useEffect(() => {
        dispatch(setVoiture(null));
        const params = {
            lieu_prise,
            lieu_retour,
            date_debut,
            heure_debut,
            date_fin,
            heure_fin,
            ...filters, // Include filters in the API request
        };

        axiosInstance.get('/voitures/all', { params })
            .then((response) => {
                setVoitures(response.data.voitures);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching voitures:", error);
                setLoading(false);
            });
    }, [lieu_prise, lieu_retour, date_debut, heure_debut, date_fin, heure_fin, filters, dispatch]);

    const handleFilterChange = (name, value) => {
        setFilters((prevFilters) => ({ ...prevFilters, [name]: value }));
    };

    return (
        <div className="d-flex">
            {/* Sidebar */}
            <div className="filter-sidebar" style={{ width: '250px', padding: '20px', borderRight: '1px solid #ccc' }}>
                <h4>Filters</h4>
                <div className="filter-group">
                    <label htmlFor="brand">Brand:</label>
                    <input
                        type="text"
                        id="brand"
                        name="brand"
                        placeholder="Enter brand"
                        onChange={(e) => handleFilterChange('brand', e.target.value)}
                    />
                </div>
                <div className="filter-group">
                    <label htmlFor="priceRange">Price Range:</label>
                    <input
                        type="text"
                        id="priceRange"
                        name="priceRange"
                        placeholder="Enter price range"
                        onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                    />
                </div>
                <div className="filter-group">
                    <label htmlFor="seats">Number of Seats:</label>
                    <input
                        type="number"
                        id="seats"
                        name="seats"
                        placeholder="Enter seats"
                        onChange={(e) => handleFilterChange('seats', e.target.value)}
                    />
                </div>
            </div>

            {/* Main Content */}
            <div className="main-content" style={{ flex: 1, padding: '20px' }}>
                {loading ? (
                    <LoadingSpinner />
                ) : (
                    <div className="d-flex flex-wrap justify-content-around">
                        {voitures.length > 0 ? (
                            voitures.map((voiture) => (
                                <CarCard  key={voiture.id} voiture={voiture} />
                            ))
                        ) : (
                            <p>No cars found based on the selected criteria.</p>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
