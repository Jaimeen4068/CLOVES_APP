import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faInstagram,
  faTwitter,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import { Link } from "react-router-dom";
import "./Footer.scss";

const Footer = ({ onLoginClick }) =>{
  return (
    <footer className="footer-section text-white">
      <div className="container-fluid py-5">
        <div className="row">
          {/* Left Section */}
          <div className="col-md-3 mb-4">
            <h2 className="fw-bold brand">Clovers.</h2>
            <h2 className="fw-semibold mt-4">Need Help?</h2>
            <p className="mb-1" style={{fontSize:'20px'}}>
              Visit our <Link to="/support" className="footer-link">Customer Support</Link><br />
              or call us at
            </p>
            <h5 className="fw-bold"style={{fontSize:'23px'}}>123-456-7890</h5>

            <div className="social-icons">
              <a href="#"><FontAwesomeIcon icon={faFacebookF} /></a>
              <a href="#"><FontAwesomeIcon icon={faInstagram} /></a>
              <a href="#"><FontAwesomeIcon icon={faTwitter} /></a>
              <a href="#"><FontAwesomeIcon icon={faYoutube} /></a>
            </div>
          </div>

          {/* Menu */}
          <div className="col-md-2 mb-4">
            <h2 className="fw-semibold">Menu</h2>
            <ul className="list-unstyled sem mt-3" style={{fontSize:'20px'}}>
              <li><Link to="/deals" className="footer-link">Deals</Link></li>
              <li><Link to="/food" className="footer-link">Food</Link></li>
              <li><Link to="/beverages" className="footer-link">Beverages</Link></li>
              <li><Link to="/household" className="footer-link">Household</Link></li>
              <li><Link to="/personal-care" className="footer-link">Personal Care</Link></li>
              <li><Link to="/orders" className="footer-link">My Orders</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="col-md-3 mb-4">
            <h2 className="fw-semibold">Categories</h2>
            <ul className="list-unstyled sem mt-3"style={{fontSize:'20px'}}>
              <li><Link to="/vegetables" className="footer-link">Vegetables</Link></li>
              <li><Link to="/bakery" className="footer-link">Bakery</Link></li>
              <li><Link to="/wine" className="footer-link">Wine</Link></li>
              <li><Link to="/dairy-eggs" className="footer-link">Dairy & Eggs</Link></li>
              <li><Link to="/meat-poultry" className="footer-link">Meat & Poultry</Link></li>
              <li><Link to="/soft-drinks" className="footer-link">Soft Drinks</Link></li>
              <li><Link to="/cleaning-supplies" className="footer-link">Cleaning Supplies</Link></li>
              <li><Link to="/cereal-snacks" className="footer-link">Cereal & Snacks</Link></li>
            </ul>
          </div>

          {/* Info */}
          <div className="col-md-2 mb-4">
            <h2 className="fw-semibold">Info</h2>
            <ul className="list-unstyled sem mt-3"style={{fontSize:'20px'}}>
              <li><Link to="/faq" className="footer-link">FAQ</Link></li>
              <li><Link to="/about" className="footer-link">About Us</Link></li>
              <li><Link to="/support" className="footer-link">Customer Support</Link></li>
              <li><Link to="/locations" className="footer-link">Locations</Link></li>
            </ul>
          </div>

          {/* My Choice */}
          <div className="col-md-2 mb-4">
            <h2 className="fw-semibold">My Choice</h2>
            <ul className="list-unstyled sem mt-3"style={{fontSize:'20px'}}>
              <li><Link to="/favorites" className="footer-link">Favorites</Link></li>
              <li><Link to="/orders" className="footer-link">My Orders</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <hr className="footer-divider" />

      <div className="footer-bottom text-center py-3">
        <Link to="/shipping" className="footer-link mx-3">Shipping & Returns</Link>
        <Link to="/terms" className="footer-link mx-3">Terms & Conditions</Link>
        <Link to="/payments" className="footer-link mx-3">Payment Methods</Link>
      </div>
    </footer>
  );
};

export default Footer;
