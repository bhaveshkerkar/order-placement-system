import React from "react";
import axios from "axios";

const Order = ({ token, products }) => {
  const handleOrder = async () => {
    const totalAmount = products.reduce((acc, p) => acc + p.price, 0);
    await axios.post(
      "http://localhost:3000/api/orders",
      {
        products: products.map((p) => ({ product: p._id, quantity: 1 })),
        totalAmount,
      },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    alert("Order placed successfully!");
  };

  return <button onClick={handleOrder}>Place Order</button>;
};

export default Order;
