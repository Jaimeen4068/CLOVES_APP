import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { CartProvider } from "./context/CartContext";

import Header from "./components/Header/Header";
import Home from "./components/Home/Home";
import Footer from "./components/Footer/Footer";
import CartDrawer from "./components/CartDrawer/CartDrawer";
import CartPage from "./components/CartPage/CartPage";
import InvoicePage from "./components/InvoicePage/InvoicePage";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>

        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/invoice" element={<InvoicePage />} />
        </Routes>

        <Footer />
        <CartDrawer />

      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
