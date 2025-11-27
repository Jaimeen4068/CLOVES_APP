import React, { useContext } from "react";
import "./InvoicePage.scss";
import { CartContext } from "../../context/CartContext";

const InvoicePage = () => {
  const { cart, totalPrice } = useContext(CartContext);

  const invoiceNumber = Math.floor(100000 + Math.random() * 900000);
  const today = new Date().toLocaleDateString();

  return (
    <div className="invoice-wrapper">

      <div className="invoice-box">
        <h1 className="invoice-title">Invoice</h1>

        <div className="invoice-info">
          <p><strong>Invoice No:</strong> #{invoiceNumber}</p>
          <p><strong>Date:</strong> {today}</p>
        </div>

        <hr />

        <table className="invoice-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Total</th>
            </tr>
          </thead>

          <tbody>
            {cart.map((item) => (
              <tr key={item.id}>
                <td>{item.title}</td>
                <td>{item.qty}</td>
                <td>${item.price.toFixed(2)}</td>
                <td>${(item.qty * item.price).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <hr />

        <h3 className="grand-total">Grand Total: ${totalPrice.toFixed(2)}</h3>

        <button className="print-btn" onClick={() => window.print()}>
          Print
        </button>
      </div>

    </div>
  );
};

export default InvoicePage;
