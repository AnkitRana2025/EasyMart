import React from "react";
import { X, ShoppingCart } from "lucide-react";
import { useCart } from "../../context/CartContext";
import CartItem from "./CartItem";

const CartDrawer = () => {
  const {
    isCartOpen,
    closeCart,
    cartItems,
    cartTotal,
  } = useCart();

  return (
    <>
      {/* Overlay */}
      <div
        onClick={closeCart}
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-all duration-300 ${
          isCartOpen
            ? "visible opacity-100"
            : "invisible opacity-0"
        }`}
      />

      {/* Drawer */}
      <aside
        className={`fixed right-0 top-0 z-50 flex h-screen w-full max-w-md flex-col bg-surface shadow-2xl transition-all duration-300 ${
          isCartOpen
            ? "translate-x-0"
            : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border p-6">
          <div className="flex items-center gap-3">
            <ShoppingCart
              size={24}
              className="text-primary"
            />

            <div>
              <h2 className="text-2xl font-bold text-text">
                Your Cart
              </h2>

              <p className="text-sm text-muted">
                {cartItems.length} Product
                {cartItems.length !== 1 && "s"}
              </p>
            </div>
          </div>

          <button
            onClick={closeCart}
            className="rounded-xl p-2 transition hover:bg-background"
          >
            <X size={22} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {cartItems.length === 0 ? (
            <div className="mt-24 flex flex-col items-center justify-center">
              <ShoppingCart
                size={70}
                className="text-muted"
              />

              <h3 className="mt-6 text-2xl font-bold text-text">
                Your Cart is Empty
              </h3>

              <p className="mt-2 text-center text-muted">
                Looks like you haven't added anything yet.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {cartItems.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="border-t border-border bg-background p-6">

            <div className="mb-3 flex items-center justify-between">
              <span className="text-muted">
                Subtotal
              </span>

              <span className="font-semibold text-text">
                ${cartTotal.toFixed(2)}
              </span>
            </div>

            <div className="mb-3 flex items-center justify-between">
              <span className="text-muted">
                Shipping
              </span>

              <span className="font-semibold text-green-600">
                Free
              </span>
            </div>

            <div className="mb-6 flex items-center justify-between border-t border-border pt-4">
              <span className="text-xl font-bold text-text">
                Total
              </span>

              <span className="text-3xl font-bold text-primary">
                ${cartTotal.toFixed(2)}
              </span>
            </div>

            <button className="w-full rounded-2xl bg-primary py-4 text-lg font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:bg-primary-hover">
              Proceed to Checkout
            </button>

          </div>
        )}
      </aside>
    </>
  );
};

export default CartDrawer;