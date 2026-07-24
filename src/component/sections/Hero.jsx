import React from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));

  const userName = loggedUser?.name || "Guest";

  return (
    <section className="bg-background">
      <div className="mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl items-center px-6">

        <div className="max-w-3xl">

          {/* Greeting */}
          <span className="mb-5 inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            👋 Welcome Back, {userName}
          </span>

          {/* Heading */}
          <h1 className="text-5xl font-extrabold leading-tight text-text md:text-6xl">
            Discover Everything
            <span className="block text-primary">
              You Love, All in One Place.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
            EasyMart brings together quality products, seamless shopping,
            secure checkout, and fast delivery—making every purchase simple,
            reliable, and enjoyable.
          </p>

          {/* CTA */}
          <div className="mt-10 flex gap-4">

            <button
              onClick={() => navigate("/shop")}
              className="flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-primary-hover"
            >
              Explore Store
              <ArrowRight size={18} />
            </button>

            <button
              onClick={() => navigate("/about")}
              className="rounded-xl border border-border bg-surface px-6 py-3 font-semibold text-text transition hover:bg-background"
            >
              Learn More
            </button>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;