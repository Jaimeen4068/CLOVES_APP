import React, { useContext } from "react";
import "./Header.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMagnifyingGlass,
  faLocationDot,
  faCartShopping,
  faRightFromBracket,
} from "@fortawesome/free-solid-svg-icons";
import { faHeart } from "@fortawesome/free-regular-svg-icons";
import { CartContext } from "../../context/CartContext";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
  const { totalItems, setIsOpen } = useContext(CartContext);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  /* 🔓 LOGOUT HANDLER */
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // Force redirect safely
    navigate("/login", { replace: true });

    // Optional: refresh to reset protected routes
    window.location.reload();
  };

  return (
    <header className="clovers-header">

      {/* ================= TOP BAR ================= */}
      <div className="top-bar">
        <div className="container-fluid d-flex justify-content-between align-items-center">
          <div className="left-links">
            <span>About Us</span>
            <span>Customer Support</span>
          </div>

          <div className="center-text">
            Shop on the go, download our app. <span>Details</span>
          </div>

          {/* Show Logout only if user logged in */}
          {user && (
            <div
              className="right-login d-flex align-items-center"
              onClick={handleLogout}
              style={{ cursor: "pointer" }}
            >
              <FontAwesomeIcon
                icon={faRightFromBracket}
                className="me-2"
              />
              <span>Logout</span>
            </div>
          )}
        </div>
      </div>

      {/* ================= MAIN HEADER ================= */}
      <div className="main-header">
        <div className="container-fluid d-flex justify-content-between align-items-center">

          {/* LOGO */}
          <Link
            to="/"
            className="logo"
            style={{ textDecoration: "none", color: "white" }}
          >
            Clovers.
          </Link>

          {/* SEARCH ICON */}
          <div className="search-icon">
            <FontAwesomeIcon icon={faMagnifyingGlass} />
          </div>

          {/* ICONS */}
          <div className="icons d-flex align-items-center gap-4">
            <FontAwesomeIcon icon={faLocationDot} />
            <FontAwesomeIcon icon={faHeart} />

            {/* CART */}
            <div
              className="cart position-relative"
              onClick={() => setIsOpen((prev) => !prev)}
              style={{ cursor: "pointer" }}
            >
              <FontAwesomeIcon icon={faCartShopping} />
              {totalItems > 0 && (
                <span className="count">
                  {totalItems}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ================= BOTTOM NAV ================= */}
      <nav className="bottom-nav">
        <div className="container-fluid d-flex justify-content-center align-items-center gap-5">
          <span>Deals</span>
          <span>Food</span>
          <span>Beverages</span>
          <span>Household</span>
          <span>Personal Care</span>
          <span className="active">My Orders</span>
        </div>
      </nav>

    </header>
  );
};

export default Header;
