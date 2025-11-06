import React from "react";
import "./ProductCard.css";

const ProductCard = ({ product, onIncrease, onDecrease }) => {
  const subtotal = product.price * product.quantity;

  return (
    <div className={`product-card ${product.quantity < 5 ? "low-stock" : ""}`}>
      <img
        src={product.image}
        alt={product.name}
        className="product-image"
      />

      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="category">{product.category}</p>
        <p>{product.description}</p>
        <p>Price: ₱{product.price.toLocaleString()}</p>
        <p>
          Quantity: <strong>{product.quantity}</strong>
        </p>
        <p>
          Subtotal: ₱<strong>{subtotal.toLocaleString()}</strong>
        </p>
      </div>

      <div className="product-actions">
        <button onClick={() => onIncrease(product.id)}>+</button>
        <button
          onClick={() => onDecrease(product.id)}
          disabled={product.quantity === 0}
        >
          -
        </button>
      </div>

      {product.quantity < 5 && (
        <p className="low-stock-warning">⚠️ Low Stock!</p>
      )}
    </div>
  );
};

export default ProductCard;
