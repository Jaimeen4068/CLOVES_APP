import React, { useContext, useEffect } from "react";
import { CartContext } from "../../context/CartContext";
import { jsPDF } from "jspdf";

const InvoicePage = () => {
  const { cart, totalPrice, clearCart } =
    useContext(CartContext);

  const invoiceNumber =
    Math.floor(100000 + Math.random() * 900000);
  const today = new Date().toLocaleDateString();

  useEffect(() => {
    if (cart.length === 0) return;

    const doc = new jsPDF();

    doc.text("Invoice", 90, 20);
    doc.text(`Invoice No: ${invoiceNumber}`, 20, 40);
    doc.text(`Date: ${today}`, 20, 48);

    let y = 60;

    cart.forEach((item) => {
      doc.text(item.title, 20, y);
      doc.text(`Qty: ${item.qty}`, 100, y);
      doc.text(
        `$${(item.qty * item.price).toFixed(2)}`,
        150,
        y
      );
      y += 10;
    });

    doc.text(
      `Total: $${totalPrice.toFixed(2)}`,
      120,
      y + 10
    );

    doc.save(`Invoice-${invoiceNumber}.pdf`);

    clearCart();
  }, []);

  return (
    <div style={{ padding: 50 }}>
      <h1>Invoice Downloaded Successfully ✅</h1>
    </div>
  );
};

export default InvoicePage;
