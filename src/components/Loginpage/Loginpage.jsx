import React, { useState } from "react";
import "./LoginPage.scss";

const LoginPage = ({ onClose }) => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="login-overlay">
      <div className="login-container">

        {/* Close Button */}
        <button className="close-btn" onClick={onClose}>
          ✖
        </button>

        {/* Title */}
        <h2>{isLogin ? "Login" : "Create Account"}</h2>

        {/* FORM */}
        <form>
          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              className="input-box"
              required
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            className="input-box"
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="input-box"
            required
          />

          {/* Submit Button */}
          <button type="submit" className="submit-btn">
            {isLogin ? "Login" : "Register"}
          </button>
        </form>

        {/* Toggle Login/Register */}
        <p className="switch-text">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <span onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? " Create one" : " Login"}
          </span>
        </p>

      </div>
    </div>
  );
};

export default LoginPage;
