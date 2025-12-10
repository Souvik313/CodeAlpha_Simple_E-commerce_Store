import React, {useState, useEffect} from 'react';
import {useNavigate, useParams} from 'react-router-dom';
import axios from 'axios';
import './Profile.css';
const Profile = () => {
    const userId = localStorage.getItem("userId");
    const navigate = useNavigate();
    const [user, setUser] = useState();
    const viewUser = async() => {
        try{
            const res = await axios.get(`http://localhost:5000/api/v1/users/${userId}`);
            if(res){
                setUser(res.data.data.user);
            }
            
        } catch(error) {
            console.log(error);
            navigate("/login");
        }
    };

    useEffect(() => {
        if(!localStorage.getItem("token")){
            navigate("/login");
            return;
        }

        viewUser();
    }, []);

    const handleLogout= () => {
        localStorage.removeItem("token");
        localStorage.removeItem("userId");
        navigate("/login");
    }

     return (
    !user ? (
        <p>Loading profile...</p>
    ) : (
        <div className="profile-page">
            <h2>Profile</h2>
            <div className="profile-card">
                <p><strong>Name:</strong> {user.name}</p>
                <p><strong>Email:</strong> {user.email}</p>

            </div>
            <div className="logout-button">
                <button onClick={handleLogout}>Logout</button>
            </div>
            <div className="view-orders" onClick={() => navigate("/orders")}>View orders</div>
        </div>
    )
);
};

export default Profile;


