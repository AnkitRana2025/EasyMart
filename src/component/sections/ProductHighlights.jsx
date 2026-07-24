import React from "react";
import { ArrowRight, Star, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ProductList = ({ title, icon, products, badgeColor }) => {
  const navigate = useNavigate();

  return (
    <div className="rounded-3xl border border-border bg-surface p-6 shadow-sm">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`rounded-xl p-2 ${badgeColor}`}>
            {icon}
          </div>

          <div>
            <h2 className="text-xl font-bold text-text">
              {title}
            </h2>

            <p className="text-sm text-muted">
              {products.length} Products Available
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate("/shop")}
          className="flex items-center gap-2 font-semibold text-primary transition-all hover:gap-3"
        >
          View All
          <ArrowRight size={18} />
        </button>
      </div>

      {/* Products */}
      <div className="space-y-4">
        {products.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between rounded-2xl border border-border p-3 transition hover:bg-background"
          >
            <div className="flex items-center gap-4">

              <img
                src={item.thumbnail}
                alt={item.title}
                className="h-16 w-16 rounded-xl object-cover"
              />

              <div>
                <h3 className="line-clamp-1 font-semibold text-text">
                  {item.title}
                </h3>

                <p className="text-sm capitalize text-muted">
                  {item.category}
                </p>
              </div>

            </div>

            <div className="text-right">

              <div className="mb-1 flex items-center justify-end gap-1 text-yellow-500">
                <Star
                  size={14}
                  fill="currentColor"
                />
                <span className="text-sm">
                  {item.rating.toFixed(1)}
                </span>
              </div>

              <p className="font-bold text-primary">
                ${item.price}
              </p>

            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

const ProductHighlights = ({ products }) => {

  const topRated = [...products]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 7);

  const arrivals = [...products]
    .sort((a, b) => b.id - a.id)
    .slice(0, 7);

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">

      <div className="mb-10">
        <h2 className="text-4xl font-bold text-text">
          Featured Products
        </h2>

        <p className="mt-2 text-muted">
          Explore our top-rated products and latest arrivals.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">

        <ProductList
          title="Top Rated"
          icon={
            <Star
              size={22}
              className="fill-yellow-500 text-yellow-500"
            />
          }
          products={topRated}
          badgeColor="bg-yellow-100"
        />

        <ProductList
          title="New Arrivals"
          icon={
            <Sparkles
              size={22}
              className="text-primary"
            />
          }
          products={arrivals}
          badgeColor="bg-primary/10"
        />

      </div>

    </section>
  );
};

export default ProductHighlights;