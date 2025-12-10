import React , {useState, useEffect} from 'react';
import {Link} from 'react-router-dom';
import { useParams } from 'react-router-dom';
import './Body.css';

const Body = ({title , category}) => {

    const [products , setProducts] = useState([]);
    const [loading , setLoading] = useState(true);
    const [error , setError] = useState(null);
    const {categoryName} = useParams();
    const cat = (categoryName || category || '').trim();

    useEffect(() => {
        const fetchProducts = async() => {
            try{
                setLoading(true);
                setError(null);

                if(!cat){
                    setProducts([]);
                    setLoading(false);
                    return;
                }


                const API_URL = import.meta.env.REACT_APP_API_URL || "http://localhost:5000";
                const response = await fetch(`${API_URL}/api/v1/products/category/${cat}`);

                if(!response.ok){
                    throw new Error("Failed to fetch products");
                }

                const data = await response.json();
                setProducts(data.data || []);

            } catch(error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    } , [category]);

    if(loading) {
        return (<div className="loading">Loading products...</div>);
    }
    if(error) {
        return(
        <div className="error">Error: {error}</div>
        )
    }

    return(
        <div className="body">
            <div className="product-type">{title}</div>
                <div className="products-container">
                    {products.length === 0 ? (
                        <p> No products found</p>)
                    : products.map(product => (
                        <Link key={product._id} to={`/products/id/${product._id}`} className="product-card">
                        <img
                            src={
                                product.productImage
                                    ? (product.productImage.startsWith('http') ? product.productImage : `${import.meta.env.REACT_APP_API_URL || 'http://localhost:5000'}${product.productImage}`)
                                    : '/images/placeholder.jpg'
                            }
                            alt={product.name}
                        />
                        <h3>{product.name}</h3>
                        <p>₹{product.price}</p>
                    </Link>
                ))}
                    
                </div>
        </div>
    )
};

export default Body;