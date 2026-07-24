import React from "react";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { useCart } from "../../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

      {/* Image */}
      <div className="relative flex h-72 items-center justify-center overflow-hidden bg-background p-8">

        <button className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-md transition hover:bg-primary hover:text-white">
          <Heart size={20} />
        </button>

        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-52 object-contain transition duration-500 group-hover:scale-110"
        />

      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-4 p-6">

        <div className="flex items-center justify-between">

          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold capitalize text-primary">
            {product.category}
          </span>

          <div className="flex items-center gap-1 text-sm font-medium text-yellow-500">
            <Star size={16} fill="currentColor" />
            {product.rating}
          </div>

        </div>

        <h3 className="line-clamp-2 min-h-[56px] text-lg font-bold leading-7 text-text">
          {product.title}
        </h3>

        <p className="line-clamp-2 text-sm leading-6 text-muted">
          {product.description}
        </p>

        <div className="mt-auto flex items-center justify-between pt-4">

          <div>
            <p className="text-3xl font-bold text-primary">
              ${product.price}
            </p>

            <span className="text-sm text-muted">
              {product.stock} in stock
            </span>
          </div>

          <button
            onClick={() => addToCart(product)}
            className="flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-primary-hover"
          >
            <ShoppingCart size={18} />
            Add
          </button>

        </div>

      </div>

    </div>
  );
};

export default ProductCard;