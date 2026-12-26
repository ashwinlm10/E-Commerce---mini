import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cart, removeFromCart , clearCart} = useContext(CartContext);

  if (cart.length === 0) {
    return <h2>Your cart is empty</h2>;
  }

  const total = cart.reduce((acc, item) => {
    return acc + item.price * item.quantity;
  }, 0);

  return (
    <div>
      <h1>CART</h1>
      {cart.map((items, index) => {
        return (
          <div key={index}>
            <h3>{items.name}</h3>
            <h3>₹{items.price}</h3>
            <h3>Quantity: {items.quantity}</h3>
            <button onClick={() => removeFromCart(index)}>Delete item</button>
          </div>
        );
    })}
      <h3>The Total price of the product is: ₹{total}</h3>
    <button onClick={clearCart}>Clear cart</button>
    </div>
  );
};

export default Cart;
