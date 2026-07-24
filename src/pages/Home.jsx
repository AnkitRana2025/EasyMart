import React, { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../component/layout/Navbar";
import Hero from "../component/sections/Hero";
import Stats from "../component/sections/Stats";
import ProductHighlights from "../component/sections/ProductHighlights";
import Footer from "../component/layout/Footer";

const Home = () => {
  const [products, setProducts] = useState([]);

  const getProducts = async () => {
    try {
      const res = await axios.get(
        "https://dummyjson.com/products?limit=80"
      );

      setProducts(res.data.products);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <>
      <Navbar />

      <Hero />

      <Stats />

      <ProductHighlights products={products} />

      <Footer />
    </>
  );
};

export default Home;