import React from 'react';
import './Footer.css';
import {Link} from 'react-router-dom';

const Footer = () => {
    return(
    <footer className='footer'>
        <div className="footer-top">
            <div className="footer-section">
                <h3>COMPANY</h3>
                <ul>
                    <Link to="/about"><li>About Us</li></Link>
                    <li>Careers</li>
                    <li>Privacy Policy</li>
                    <li>Terms & Conditions</li>
                </ul>
            </div>

            <div className="footer-section">
                <h3>CONNECT</h3>
                <ul>
                    <a href="mailto:thisissouvik.2024@gmail.com"><li>Email: support@estore.com</li></a>
                    <li>Phone: +91 9932322013</li>
                    <li>Instagram</li>
                    <li>Facebook</li>
                </ul>
            </div>
      </div>

       <div className="footer-bottom">
        <p>© {new Date().getFullYear()} SwiftCart. All rights reserved.</p>
      </div>
    </footer>
    )
};

export default Footer;