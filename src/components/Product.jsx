import React from "react";
import "./product.css";
import { useDispatch } from "react-redux";
import { addItem, removeItem } from "../app/slice";
const Product = () => {
  const dispatch = useDispatch();

  return (
    <div>
      <div className="product-card">
        <img
          src="https://www.fastrack.in/dw/image/v2/BKDD_PRD/on/demandware.static/-/Sites-titan-master-catalog/default/dw5a755061/images/Fastrack/Catalog/38153NP01_1.jpg?sw=360&sh=360"
          alt="Product"
        />
        <h2 className="product-title">Smart Watch</h2>
        <p className="product-price">₹2,999</p>
        <p className="product-desc">
          Stylish smartwatch with heart rate monitor and fitness tracking.
        </p>
        <button className="btn" onClick={() => dispatch(addItem(1))}>
          Add to Cart
        </button>
        <button
          className="remove-btn btn"
          onClick={() => dispatch(removeItem(1))}
        >
          Remove Cart
        </button>
      </div>
    </div>
  );
};

export default Product;
