import React, { useEffect, useState } from 'react';
import { Link , useNavigate} from 'react-router-dom';
import axios from 'axios';
import swiftcart from '../../assets/SwiftCart.png';
import './Navbar.css';
import search_icon from '../../assets/search.png';

const Navbar = () => {
    const navigate = useNavigate();
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [name , setName] = useState("");
    const [error , setError] = useState("");
    const userId = localStorage.getItem("userId");

useEffect(() => {
    const checkAuth = () => {
        const token = localStorage.getItem("token");
        setIsLoggedIn(!!token);
    };

    checkAuth();

    window.addEventListener("storage", checkAuth);
    const interval = setInterval(checkAuth, 300);

    return () => {
        window.removeEventListener("storage", checkAuth);
        clearInterval(interval);
    };
}, []);

const handleNameSearch = async() => {
    try{
    const res = await axios.get(`http://localhost:5000/api/v1/products/name/${name}` , {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
        }
    })

    if(!res) {
        setError("No such items in list")
    }
    const productId = res.data.product._id;
    navigate(`/products/id/${productId}`);
    
} catch(error) {
        console.log(error);
        alert("No such product found");
    } finally {
        setError("");
        setName("");
    }
}


    return (
        <div className='navbar'>
            <div className="navbar-components">
                <div className="navbar-components-left">
                    <img src={swiftcart} alt="nav-logo" className='nav-logo'/>
                    <h2>SwiftCart</h2>
                </div>

                <div className="navbar-components-middle">
                    <input 
                    type="text" 
                    placeholder='Search for products, brands and more'
                    value={name}
                    onChange = {(e) => setName(e.target.value)}
                    />
                    <button><img src={search_icon} alt="search-icon" onClick = {handleNameSearch}/></button>
                </div>

                <div className="navbar-components-right">
                    <ul> 
                        <Link to="/"><li>Home</li></Link> 
                        
                        {isLoggedIn 
                            ? <Link to="/orders"><li>Your orders</li></Link> 
                            : <Link to="/login"><li>Login</li></Link>
                        }

                        <Link to="/about"><li>About</li></Link> 
                        <Link to="/contact"><li>Contact</li></Link> 
                        <Link to="/cart"><li>Cart</li></Link> 
                        
                        {isLoggedIn && userId && (
                            <Link to={`/users/${userId}`}><li>Profile</li></Link>
                        )}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
