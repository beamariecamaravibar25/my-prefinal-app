import React from "react";
import "./TotalsDisplay.css";

const TotalsDisplay = ({ products }) => {
  // Compute total quantity and total price
  const totalQuantity = products.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = products.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="totals-display">
      <h3>Inventory Summary</h3>
      <div className="totals-grid">
        <div className="totals-item">
          <span>Total Products:</span>
          <strong>{products.length}</strong>
        </div>
        <div className="totals-item">
          <span>Total Quantity:</span>
          <strong>{totalQuantity}</strong>
        </div>
        <div className="totals-item">
          <span>Total Value:</span>
          <strong>₱{totalAmount.toLocaleString()}</strong>
        </div>
      </div>
    </div>
  );
};

export default TotalsDisplay;