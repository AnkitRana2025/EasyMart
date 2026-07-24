import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Shop from "../pages/Shop";
import About from "../pages/About";
import Login from "../pages/Login";
import Register from "../pages/Register";


const AppRouters = () => {
  return (
    <Routes>

      {/* Main Pages */}
      <Route 
        path="/" 
        element={<Home />} 
      />

      <Route 
        path="/shop" 
        element={<Shop />} 
      />

      <Route 
        path="/about" 
        element={<About />} 
      />


      {/* Auth Pages */}
      <Route 
        path="/login" 
        element={<Login />} 
      />

      <Route 
        path="/register" 
        element={<Register />} 
      />


    </Routes>
  );
};

export default AppRouters;