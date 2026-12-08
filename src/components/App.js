
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import "./../styles/App.css";

const products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Mobile", price: 20000 },
  { id: 3, name: "Headphones", price: 2000 },
  { id: 4, name: "Keyboard", price: 1500 }
];

const App = () => {
  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart);
  const wishlist = useSelector((state) => state.wishlist);
  const discount = useSelector((state) => state.discount);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const finalTotal = total - (total * discount) / 100;

  return (
    <div>
      {/* Do not remove the main div */}

      <h1>Shopping Cart</h1>

      <h2>Products</h2>

      {products.map((product) => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>Price: ₹{product.price}</p>

          <button onClick={() => dispatch({
            type: "ADD_TO_CART",
            payload: product
          })}>
            Add to Cart
          </button>

          <button onClick={() => dispatch({
            type: "ADD_TO_WISHLIST",
            payload: product
          })}>
            Add to Wishlist
          </button>
        </div>
      ))}

      <hr />

      <h2>My Cart</h2>

      {cart.map((item) => (
        <div key={item.id}>
          <h3>{item.name}</h3>
          <p>Price: ₹{item.price}</p>
          <p>Quantity: {item.quantity}</p>

          <button onClick={() => dispatch({
            type: "INCREASE_QUANTITY",
            payload: item.id
          })}>
            +
          </button>

          <button onClick={() => dispatch({
            type: "DECREASE_QUANTITY",
            payload: item.id
          })}>
            -
          </button>

          <button onClick={() => dispatch({
            type: "REMOVE_FROM_CART",
            payload: item.id
          })}>
            Remove
          </button>
        </div>
      ))}

      <h3>Total: ₹{total}</h3>
      <h3>Discount: {discount}%</h3>
      <h2>Final Total: ₹{finalTotal}</h2>

      <button onClick={() => dispatch({
        type: "APPLY_COUPON",
        payload: "SAVE10"
      })}>
        Apply SAVE10
      </button>

      <button onClick={() => dispatch({
        type: "APPLY_COUPON",
        payload: "SAVE20"
      })}>
        Apply SAVE20
      </button>

      <hr />

      <h2>Wishlist</h2>

      {wishlist.map((item) => (
        <div key={item.id}>
          <h3>{item.name}</h3>

          <button onClick={() => dispatch({
            type: "REMOVE_FROM_WISHLIST",
            payload: item.id
          })}>
            Remove from Wishlist
          </button>
        </div>
      ))}
    </div>
  );
};

export default App;
