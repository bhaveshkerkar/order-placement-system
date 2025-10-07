import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Register from "./components/Register";
import Login from "./components/Login";
import ProductList from "./components/ProductList";
import Order from "./components/Order";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [selectedProducts, setSelectedProducts] = useState([]);

  return (
    <Router>
      <div style={{ padding: "20px" }}>
        <nav>
          <Link to="/register" style={{ margin: "10px" }}>
            Register
          </Link>
          <Link to="/login" style={{ margin: "10px" }}>
            Login
          </Link>
          <Link to="/products" style={{ margin: "10px" }}>
            Products
          </Link>
          <Link to="/order" style={{ margin: "10px" }}>
            Order
          </Link>
        </nav>

        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login setToken={setToken} />} />
          <Route
            path="/products"
            element={
              <ProductList
                selectedProducts={selectedProducts}
                setSelectedProducts={setSelectedProducts}
              />
            }
          />
          <Route
            path="/order"
            element={<Order token={token} products={selectedProducts} />}
          />
          <Route
            path="/"
            element={<h2>Welcome to Order Placement System</h2>}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
