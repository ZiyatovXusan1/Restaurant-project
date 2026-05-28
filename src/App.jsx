import React, { useState } from "react";

import Header from "./components/Header";
import Savat from "./components/Savat";

import { Route, Routes } from "react-router-dom";

import Home from "./pages/home/Home";
import Dastafka from "./pages/dastafka/Dastafka";
import Zakaz from "./pages/zakaz/Zakaz";
import Menu from "./pages/menu/Menu";
import './App.css'
function App() {
  const [cart, setCart] = useState([]);

  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div>
      <Header cart={cart} setIsCartOpen={setIsCartOpen} />

      <Savat
        cart={cart}
        setCart={setCart}
        isCartOpen={isCartOpen}
        setIsCartOpen={setIsCartOpen}
      />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/dastafka"
          element={<Dastafka cart={cart} setCart={setCart} />}
        />

        <Route path="/zakaz" element={<Zakaz />} />

        <Route path="/menu" element={<Menu />} />
      </Routes>
    </div>
  );
}

export default App;
