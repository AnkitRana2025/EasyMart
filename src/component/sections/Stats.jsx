import React, { useEffect, useState } from "react";
import {
  ShoppingCart,
  Wallet,
  Star,
  LayoutGrid,
} from "lucide-react";

import axios from "axios";
import { useCart } from "../../context/CartContext";


const Stats = () => {

  const {
    cartCount,
    cartTotal,
  } = useCart();


  const [categoryCount, setCategoryCount] = useState(0);



  const getCategories = async () => {

    try {

      const res = await axios.get(
        "https://dummyjson.com/products/categories"
      );


      setCategoryCount(res.data.length);


    } catch (error) {

      console.log("Category Error:", error);

    }

  };



  useEffect(() => {

    getCategories();

  }, []);




  return (

    <section className="mx-auto max-w-7xl px-6 py-10">

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">



        {/* Cart Items */}

        <div className="rounded-3xl border border-border bg-surface p-6 shadow-sm">

          <div className="flex justify-between">

            <div className="rounded-2xl bg-primary/10 p-3">
              <ShoppingCart 
                className="text-primary"
                size={26}
              />
            </div>

            <span className="text-xs text-muted">
              Items
            </span>

          </div>


          <h2 className="mt-6 text-4xl font-bold text-text">
            {cartCount}
          </h2>


          <p className="mt-2 text-muted">
            Products in Cart
          </p>

        </div>






        {/* Cart Value */}

        <div className="rounded-3xl border border-border bg-surface p-6 shadow-sm">


          <div className="flex justify-between">


            <div className="rounded-2xl bg-green-100 p-3">

              <Wallet 
                className="text-green-600"
                size={26}
              />

            </div>


            <span className="text-xs text-muted">
              Total
            </span>


          </div>



          <h2 className="mt-6 text-4xl font-bold text-text">

            ${cartTotal.toFixed(2)}

          </h2>



          <p className="mt-2 text-muted">
            Cart Value
          </p>


        </div>






        {/* Top Rated */}

        <div className="rounded-3xl border border-border bg-surface p-6 shadow-sm">


          <div className="flex justify-between">


            <div className="rounded-2xl bg-yellow-100 p-3">

              <Star 
                className="fill-yellow-500 text-yellow-500"
                size={26}
              />

            </div>


            <span className="text-xs text-muted">
              Rating
            </span>


          </div>



          <h2 className="mt-6 text-4xl font-bold text-text">
            4.9★
          </h2>


          <p className="mt-2 text-muted">
            Top Rated Product
          </p>


        </div>








        {/* Categories */}

        <div className="rounded-3xl border border-border bg-surface p-6 shadow-sm">


          <div className="flex justify-between">


            <div className="rounded-2xl bg-purple-100 p-3">

              <LayoutGrid 
                className="text-purple-600"
                size={26}
              />

            </div>


            <span className="text-xs text-muted">
              Categories
            </span>


          </div>



          <h2 className="mt-6 text-4xl font-bold text-text">

            {categoryCount}

          </h2>



          <p className="mt-2 text-muted">
            Available Categories
          </p>



        </div>



      </div>


    </section>

  );
};


export default Stats;