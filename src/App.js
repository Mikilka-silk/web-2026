import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { FallingLeaves } from "falling-leaves/react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import ItemPage from "./pages/ItemPage";
import Cart from "./pages/Cart";

import "./css/App.css";
import "./css/media.css";

function App() {
  return (
    <Router>
      <div className="leaves-overlay">
        <FallingLeaves
          count={65}
          colors={["#c85a32", "#d4a359", "#8c3b2b", "#5e775e", "#e09f3e"]}
          speed={1}
          wind={2}
        />
      </div>

      <div className="win-app-container">
        <Header />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/item/:id" element={<ItemPage />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
