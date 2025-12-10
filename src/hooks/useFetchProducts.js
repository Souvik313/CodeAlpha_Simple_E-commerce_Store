import { useState, useEffect } from 'react';

const API_URL = import.meta.env.REACT_APP_API_URL || 'http://localhost:5000';

export const useFetchProducts = (endpoint) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const response = await fetch(`${API_URL}/api/v1/products${endpoint}`);
                
                if (!response.ok) {
                    throw new Error(`Failed to fetch products: ${response.statusText}`);
                }
                
                const data = await response.json();
                setProducts(data.data || data.product || []);
                setError(null);
            } catch (err) {
                setError(err.message);
                setProducts([]);
                console.error('Error fetching products:', err);
            } finally {
                setLoading(false);
            }
        };

        if (endpoint) {
            fetchData();
        }
    }, [endpoint]);

    return { products, loading, error };
};

