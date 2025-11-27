import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation
} from "react-router-dom";

import Header from "./components/Header/Header";
import Home from "./components/Home/Home";
import LoginPage from "./components/Loginpage/LoginPage";
import Footer from "./components/Footer/Footer";
import Cards from "./components/Cards/Cards";
import CartDrawer from "./components/CartDrawer/CartDrawer";
import CartPage from "./components/CartPage/CartPage";
import InvoicePage from "./components/InvoicePage/InvoicePage";

const AppContent = () => {
  const [showLogin, setShowLogin] = useState(false);
  const location = useLocation();

  // Hide header & footer on these pages:
  const hideLayout =
    location.pathname.startsWith("/product/") ||
    location.pathname.startsWith("/invoice");

  return (
    <>
      {/* Header (Hidden on product & invoice pages) */}
      {!hideLayout && <Header onLoginClick={() => setShowLogin(true)} />}

      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<Cards />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/invoice" element={<InvoicePage />} />
      </Routes>

      {/* Login Popup */}
      {showLogin && !hideLayout && (
        <LoginPage onClose={() => setShowLogin(false)} />
      )}

      {/* Footer (Hidden on product & invoice pages) */}
      {!hideLayout && <Footer onLoginClick={() => setShowLogin(true)} />}

      {/* Cart Drawer – Always visible */}
      <CartDrawer />
    </>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
};

export default App;
