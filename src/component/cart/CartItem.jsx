import React from "react";
import { Plus, Minus, Trash2 } from "lucide-react";
import { useCart } from "../../context/CartContext";

const CartItem = ({ item }) => {
  const {
    increaseQty,
    decreaseQty,
    removeFromCart,
  } = useCart();

  return (
    <div className="rounded-2xl border border-border bg-background p-4 transition hover:shadow-md">
      <div className="flex gap-4">

        {/* Image */}
        <div className="h-20 w-20 overflow-hidden rounded-xl bg-white">
          <img
            src={item.thumbnail}
            alt={item.title}
            className="h-full w-full object-contain"
          />
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col">

          <h3 className="line-clamp-2 font-semibold text-text">
            {item.title}
          </h3>

          <p className="mt-1 text-sm capitalize text-muted">
            {item.category}
          </p>

          <div className="mt-2 flex items-center justify-between">

            <p className="text-xl font-bold text-primary">
              ${item.price}
            </p>

            <button
              onClick={() => removeFromCart(item.id)}
              className="rounded-lg p-2 text-red-500 transition hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 size={18} />
            </button>

          </div>

          {/* Quantity */}
          <div className="mt-4 flex items-center justify-between">

            <div className="flex items-center gap-2">

              <button
                onClick={() => decreaseQty(item.id)}
                className="rounded-lg border border-border p-2 transition hover:bg-surface"
              >
                <Minus size={16} />
              </button>

              <span className="min-w-8 text-center font-semibold">
                {item.quantity}
              </span>

              <button
                onClick={() => increaseQty(item.id)}
                className="rounded-lg border border-border p-2 transition hover:bg-surface"
              >
                <Plus size={16} />
              </button>

            </div>

            <p className="font-semibold text-text">
              ${(item.price * item.quantity).toFixed(2)}
            </p>

          </div>

        </div>

      </div>
    </div>
  );
};

export default CartItem;