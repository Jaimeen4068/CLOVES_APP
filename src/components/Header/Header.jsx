import React from "react";
import "./Header.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faMagnifyingGlass,
  faLocationDot,
  faCartShopping,
} from "@fortawesome/free-solid-svg-icons";
import { faHeart } from "@fortawesome/free-regular-svg-icons";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { Link } from "react-router-dom";

const Header = ({ onLoginClick }) => {
  const { totalItems, setIsOpen } = useContext(CartContext);

  return (
    <header className="clovers-header">
      <div className="top-bar">
        <div className="container-fluid d-flex justify-content-between align-items-center">
          <div className="left-links">
            <a href="#">About Us</a>
            <a href="#">Customer Support</a>
          </div>

          <div className="center-text">
            Shop on the go, download our app. <a href="#">Details</a>
          </div>

          <div
            className="right-login d-flex align-items-center"
            onClick={onLoginClick}
            style={{ cursor: "pointer" }}
          >
            <FontAwesomeIcon icon={faUser} className="me-2" />
            <span>Log In</span>
          </div>
        </div>
      </div>

      <div className="main-header">
        <div className="container-fluid d-flex justify-content-between align-items-center">

          {/* ⭐ FIXED — LOGO NOW CLICKABLE ⭐ */}
          <Link to="/" className="logo" style={{ textDecoration: "none", color: "white" }}>
            Clovers.
          </Link>

          <div className="search-icon">
            <FontAwesomeIcon icon={faMagnifyingGlass} />
          </div>

          <div className="icons d-flex align-items-center gap-4">
            <FontAwesomeIcon icon={faLocationDot} />
            <FontAwesomeIcon icon={faHeart} />

            <div
              className="cart position-relative"
              onClick={() => setIsOpen(true)}
              style={{ cursor: "pointer" }}
            >
              <FontAwesomeIcon icon={faCartShopping} />
              {totalItems > 0 && <span className="count">{totalItems}</span>}
            </div>
          </div>
        </div>
      </div>

      <nav className="bottom-nav">
        <div className="container-fluid d-flex justify-content-center align-items-center gap-5">
          <a href="#">Deals</a>
          <a href="#">Food</a>
          <a href="#">Beverages</a>
          <a href="#">Household</a>
          <a href="#">Personal Care</a>
          <a href="#" className="active">My Orders</a>
        </div>
      </nav>
    </header>
  );
};

export default Header;
