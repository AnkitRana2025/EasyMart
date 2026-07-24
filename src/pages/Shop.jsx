import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../component/sections/ProductCard";
import Navbar from "../component/layout/Navbar";
import Footer from "../component/layout/footer";
import AppRouters from "../routers/AppRouters";

const Shop = () => {
  const [products, setProducts] = useState([]);

  const getProducts = async () => {
    const res = await axios.get("https://dummyjson.com/products?limit=80");
    setProducts(res.data.products);
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <>
    <Navbar />
    {/* <AppRouters /> */}
    <section className="min-h-screen bg-background py-12">

      {/* Heading */}
      <div className="mx-auto mb-12 max-w-7xl px-6">

        <h1 className="text-4xl font-bold text-text">
          Our Products
        </h1>

        <p className="mt-2 text-muted">
          Explore our premium collection of products.
        </p>

      </div>

      {/* Products Grid */}
      <div className="mx-auto grid max-w-7xl gap-8 px-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

        {products.map((item) => (
          <ProductCard
            key={item.id}
            product={item}
          />
        ))}

      </div>

    </section>
    <Footer />
    </>
  );
};

export default Shop;