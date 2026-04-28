import React from "react";
import AddToCard from "./AddToCard";
import { useDispatch } from "react-redux";
import { removeAllItem } from "../app/slice";
const Header = () => {
  const removeAllDispatch = useDispatch();
  return (
    <div>
      <header>
        <div className="logo">MyShop</div>
        <nav>
          <ul>
            <li>
              <a href="#">Home</a>
            </li>
            <li>
              <a href="#">Products</a>
            </li>
            <li>
              <a href="#">Contact</a>
            </li>
          </ul>
        </nav>

        <div className="clareCard">
          <button
            className="btn"
            onClick={() => removeAllDispatch(removeAllItem())}
          >
            clare all
          </button>
          <AddToCard />
        </div>
      </header>
    </div>
  );
};

export default Header;
