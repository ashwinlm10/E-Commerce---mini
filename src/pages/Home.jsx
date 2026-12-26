import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <h1>Welcome to ShopEasy</h1>
      <p>Your one stop shop for electronics and daily essentials.</p>
      <p>
        Browse our products, add what you like to the cart, and check out in a
        few clicks.
      </p>
      <Link to="/products">
        <button>Shop Now</button>
      </Link>
    </div>
  );
};

export default Home;
