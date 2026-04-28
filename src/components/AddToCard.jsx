import React from "react";
import { useSelector } from "react-redux";

const AddToCard = () => {
  const selector = useSelector((state) => state.cart.value);
  console.log(selector);
  return (
    <div>
      <div className="cart">
        🛒
        <span className="cart-count">{selector}</span>
      </div>
    </div>
  );
};

export default AddToCard;
