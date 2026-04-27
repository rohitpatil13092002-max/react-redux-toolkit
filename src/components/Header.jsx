import React from "react";
import AddToCard from "./AddToCard";

const Header = () => {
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
        <AddToCard />
      </header>
    </div>
  );
};

export default Header;
