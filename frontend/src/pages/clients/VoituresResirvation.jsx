import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setVoiture } from '../../redux/slices/resirvationSlice';
import axiosInstance from '../../axiosConfig';
import CarCard from '../../components/clients/carCard';
import LoadingSpinner from '../../components/clients/LoadingSpinner';
import ChangeResirvationDateLieu from '../../components/dashboard/ChangeResirvationDateLieu';

export default function VoituresResirvation() {
    const { lieu_prise, lieu_retour, date_debut, heure_debut, date_fin, heure_fin } = useSelector(
        (state) => state.resirvation
    );

    const dispatch = useDispatch();
    const [voitures, setVoitures] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        marque: '',
        gamme: '',
        carburant: '',
        priceMin: '',
        priceMax: '',
        boite_vitesse: '',
    });
    const [filterOptions, setFilterOptions] = useState({
        marques: [],
        gammes: [],
        carburants: [],
        boiteVitesse: ['manuelle', 'automatique'],
    });
    const [pagination, setPagination] = useState({
        current_page: 1,
        last_page: 1,
    });
    const [filterLoading, setFilterLoading] = useState(true); // Loading state for the filter options

    // Fetch filter options (marques, gammes, carburants)
    useEffect(() => {
        setFilterLoading(true); // Start loading filters
        axiosInstance.get('/voitures/filters')
            .then((response) => {
                setFilterOptions((prev) => ({
                    ...prev,
                    marques: response.data.marques,
                    gammes: response.data.gammes,
                    carburants: response.data.carburants,
                }));
                setFilterLoading(false); // Stop loading once filters are fetched
            })
            .catch((error) => {
                console.error('Error fetching filter options:', error);
                setFilterLoading(false); // Stop loading in case of error
            });
    }, []);

    // Fetch voitures based on filters and pagination
    useEffect(() => {
        dispatch(setVoiture(null)); // Reset voiture state
        const params = {
            lieu_prise,
            lieu_retour,
            date_debut,
            heure_debut,
            date_fin,
            heure_fin,
            marque: filters.marque,
            gamme: filters.gamme,
            carburant: filters.carburant,
            priceMin: filters.priceMin,
            priceMax: filters.priceMax,
            boite_vitesse: filters.boite_vitesse,
            page: pagination.current_page,
        };

        setLoading(true);
        axiosInstance.get('/voitures/all', { params })
            .then((response) => {
                setVoitures(response.data.voitures.data);
                setPagination({
                    current_page: response.data.voitures.current_page,
                    last_page: response.data.voitures.last_page,
                });
                setLoading(false);
            })
            .catch((error) => {
                console.error('Error fetching voitures:', error);
                setLoading(false);
            });
    }, [
        lieu_prise,
        lieu_retour,
        date_debut,
        heure_debut,
        date_fin,
        heure_fin,
        filters,
        pagination.current_page,
        dispatch,
    ]);

    // Handle filter change
    const handleFilterChange = (name, value) => {
        setFilters((prevFilters) => ({ ...prevFilters, [name]: value }));
    };

    // Handle page change
    const handlePageChange = (page) => {
        setPagination((prev) => ({
            ...prev,
            current_page: page,
        }));
    };

    return (
        <div>
            <ChangeResirvationDateLieu />
            <div className="container-fluid d-flex flex-column flex-lg-row">
                {/* Sidebar */}
                <div
                    className="filter-sidebar mt-5 col-lg-3 col-12 p-4 shadow-sm rounded-3 mb-4 mb-lg-0"
                    style={filterLoading ? { filter: 'blur(4px)' } : {}}
                >
                    <h4 className="mb-4 text-danger">Filtres</h4>
                    
                            <div className="mb-3">
                                <label htmlFor="marque" className="form-label">Marque :</label>
                                <select
                                    id="marque"
                                    className="form-select"
                                    onChange={(e) => handleFilterChange('marque', e.target.value)}
                                >
                                    <option value="">Sélectionnez une marque</option>
                                    {filterOptions.marques.map((marque) => (
                                        <option key={marque.id} value={marque.nom}>
                                            {marque.nom}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="mb-3">
                                <label htmlFor="gamme" className="form-label">Gamme :</label>
                                <select
                                    id="gamme"
                                    className="form-select"
                                    onChange={(e) => handleFilterChange('gamme', e.target.value)}
                                >
                                    <option value="">Sélectionnez une gamme</option>
                                    {filterOptions.gammes.map((gamme) => (
                                        <option key={gamme.id} value={gamme.nom}>
                                            {gamme.nom}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="mb-3">
                                <label htmlFor="carburant" className="form-label">Carburant :</label>
                                <select
                                    id="carburant"
                                    className="form-select"
                                    onChange={(e) => handleFilterChange('carburant', e.target.value)}
                                >
                                    <option value="">Sélectionnez un carburant</option>
                                    {filterOptions.carburants.map((carburant, index) => (
                                        <option key={index} value={carburant}>
                                            {carburant}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="mb-3">
                                <label htmlFor="boite_vitesse" className="form-label">Boîte de Vitesse :</label>
                                <select
                                    id="boite_vitesse"
                                    className="form-select"
                                    onChange={(e) => handleFilterChange('boite_vitesse', e.target.value)}
                                >
                                    <option value="">Sélectionnez une boîte de vitesse</option>
                                    {filterOptions.boiteVitesse.map((option, index) => (
                                        <option key={index} value={option}>
                                            {option}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="mb-3">
                                <label htmlFor="priceRange" className="form-label">Plage de Prix (MAD) :</label>
                                <div className="d-flex align-items-center">
                                    <input
                                        type="number"
                                        className="form-control me-2"
                                        id="priceMin"
                                        placeholder="Min"
                                        value={filters.priceMin}
                                        onChange={(e) => handleFilterChange('priceMin', e.target.value)}
                                    />
                                    <span>à</span>
                                    <input
                                        type="number"
                                        className="form-control ms-2"
                                        id="priceMax"
                                        placeholder="Max"
                                        value={filters.priceMax}
                                        onChange={(e) => handleFilterChange('priceMax', e.target.value)}
                                    />
                                </div>
                            </div>
                    
                </div>

                {/* Main Content */}
                <div className="col-lg-9 col-12 p-4">
                    {loading ? (
                        <LoadingSpinner />
                    ) : (
                        voitures.length > 0 ? (
                            <div>
                                <div className="row g-4 d-flex justify-content-center">
                                    {voitures.map((voiture) => (
                                        <div className="col-12 col-md-6 col-lg-4" key={voiture.id}>
                                            <CarCard voiture={voiture} />
                                        </div>
                                    ))}
                                </div>

                                {/* Pagination Controls */}
                                <div className="d-flex justify-content-center mt-4">
                                    <nav aria-label="Navigation de page">
                                        <ul className="pagination">
                                            <li
                                                className={`page-item ${pagination.current_page === 1 ? 'disabled' : ''}`}
                                            >
                                                <button
                                                    className="page-link"
                                                    onClick={() =>
                                                        handlePageChange(pagination.current_page - 1)
                                                    }
                                                >
                                                    Précédent
                                                </button>
                                            </li>
                                            {[...Array(pagination.last_page)].map((_, index) => (
                                                <li
                                                    className={`page-item ${
                                                        pagination.current_page === index + 1 ? 'active' : ''
                                                    }`}
                                                    key={index}
                                                >
                                                    <button
                                                        className="page-link"
                                                        onClick={() => handlePageChange(index + 1)}
                                                    >
                                                        {index + 1}
                                                    </button>
                                                </li>
                                            ))}
                                            <li
                                                className={`page-item ${
                                                    pagination.current_page === pagination.last_page ? 'disabled' : ''
                                                }`}
                                            >
                                                <button
                                                    className="page-link"
                                                    onClick={() =>
                                                        handlePageChange(pagination.current_page + 1)
                                                    }
                                                >
                                                    Suivant
                                                </button>
                                            </li>
                                        </ul>
                                    </nav>
                                </div>
                            </div>
                        ) : (
                            <div
                                className="d-flex justify-content-center align-items-center text-center"
                                style={{ height: '100vh' }}
                            >
                                <p>Aucune voiture ne correspond aux critères sélectionnés.</p>
                            </div>
                        )
                    )}
                </div>
            </div>
        </div>
    );
}
