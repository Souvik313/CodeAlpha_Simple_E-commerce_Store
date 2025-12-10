import React, {useState , useEffect} from 'react';
import axios from 'axios';
import { useParams , useNavigate,Link} from 'react-router-dom';
import {useFetchProducts} from '../../hooks/useFetchProducts.js';
import star_icon from '../../assets/star_icon.png';
import './ProductDetails.css';

const ProductDetails = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [cartAddingLoading , setCartAddingLoading] = useState(false);
    const { products,loading,error } = useFetchProducts(`/id/${id}`);
    const [similarProducts , setSimilarProducts] = useState([]);
    const product = Array.isArray(products)
    ?(products.length > 0 ? products[0] : null)
    :(products && typeof products === 'object' ? products : null)
    console.log("Fetched product:" , product);

      useEffect(() => {
    const fetchSimilarProducts = async () => {
      if (!product) return;

      try {
        const categoryId = product.category.toString();
        const categoryRes = await axios.get(
          `http://localhost:5000/api/v1/category/category/${categoryId}`
        );
        const categoryName = categoryRes.data.category.name;

        const similarRes = await axios.get(`http://localhost:5000/api/v1/products/category/${categoryName}`);

        const filtered = similarRes.data.data.filter(
          (p) => p._id.toString() !== id.toString()
        );

        setSimilarProducts(filtered);
      } catch (err) {
        console.log(err);
      }
    };

    fetchSimilarProducts();
  }, [product, id]);
    
    const handleAddToCart = async() => {
        setCartAddingLoading(true);
        try{
        const res = await axios.post("http://localhost:5000/api/v1/cart/add" , {
            productId: id,
            name: products.name,
            description: products.description,
            productImage: products.productImage,
            rating: products.rating,
            price: products.price,
            isInStock: products.isInStock,
            quantity: 1
        } , {
    headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
    }})
    } catch(error) {
        console.log(error);
    } finally{
        setCartAddingLoading(false);
    }
    }

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;
    if (!product) return <div>Product not found</div>;

    return (
        <div className="product-details">
            <div className="product-image">
                <img 
                    src={
                        product.productImage.startsWith('http')
                            ? product.productImage
                            : `${import.meta.env.REACT_APP_API_URL}${product.productImage}`
                    }
                    alt={product.name}
                />
            </div>
            <div className="product-info">
                <h1>{product.name}</h1>
                <p className="price">₹{product.price}</p>
                <p className="description">{product.description}</p>
                <p className="rating">{product.rating}<img className='rating-star' src={star_icon} alt="rating-symbol" /></p>
                <button className="add-to-cart" onClick={handleAddToCart} disabled={cartAddingLoading}>
                    {cartAddingLoading ? "Adding..." : "Add to Cart"}</button>
                <button className="buy-now" onClick={() => navigate("/order", {state: {cartItem: product}})}>Buy now</button>
            </div>
            <div className="similar-products-container">
                <h2>You might also like</h2>
                <div className="similar-products">
                    {similarProducts.length === 0 ? (
                        <p>No similar products</p>
                    ) : (
                        similarProducts.map((sp) => (
                        <Link key={sp._id} to={`/products/id/${sp._id}`} className="similar-card">
                            <img src={sp.productImage} alt={sp.name} />
                            <h3>{sp.name}</h3>
                            <p>₹{sp.price}</p>
                            <p>Rating: {sp.rating}</p>
                        </Link>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;