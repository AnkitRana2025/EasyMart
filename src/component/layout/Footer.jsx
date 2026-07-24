import React from "react";
import { ShoppingBag, Send } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaGithub,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="mt-24 border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-16">

        {/* Top Section */}
        <div className="mb-16 grid gap-12 lg:grid-cols-2">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white shadow-md">
                <ShoppingBag size={26} />
              </div>

              <h2 className="text-3xl font-bold text-text">
                Easy<span className="text-primary">Mart</span>
              </h2>
            </div>

            <p className="mt-6 max-w-md leading-7 text-muted">
              Discover premium products with a seamless shopping experience.
              Fast delivery, secure payments, and quality products—all in one
              place.
            </p>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-2xl font-semibold text-text">
              Subscribe to our Newsletter
            </h3>

            <p className="mt-3 text-muted">
              Get updates on new arrivals, discounts, and exclusive offers.
            </p>

            <div className="mt-6 flex overflow-hidden rounded-2xl border border-border bg-background">
              <input
                type="email"
                placeholder="Enter your email..."
                className="w-full bg-transparent px-5 py-4 text-text outline-none placeholder:text-muted"
              />

              <button className="flex items-center gap-2 bg-primary px-6 font-medium text-white transition hover:bg-primary-hover">
                <Send size={18} />
                Subscribe
              </button>
            </div>
          </div>

        </div>

        {/* Footer Links */}
        <div className="grid gap-10 border-y border-border py-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Shop */}
          <div>
            <h4 className="mb-5 text-lg font-semibold text-text">
              Shop
            </h4>

            <ul className="space-y-3 text-muted">
              <li className="cursor-pointer transition hover:text-primary">All Products</li>
              <li className="cursor-pointer transition hover:text-primary">Categories</li>
              <li className="cursor-pointer transition hover:text-primary">Top Rated</li>
              <li className="cursor-pointer transition hover:text-primary">New Arrivals</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-5 text-lg font-semibold text-text">
              Company
            </h4>

            <ul className="space-y-3 text-muted">
              <li className="cursor-pointer transition hover:text-primary">About</li>
              <li className="cursor-pointer transition hover:text-primary">Careers</li>
              <li className="cursor-pointer transition hover:text-primary">Blog</li>
              <li className="cursor-pointer transition hover:text-primary">Terms & Conditions</li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="mb-5 text-lg font-semibold text-text">
              Support
            </h4>

            <ul className="space-y-3 text-muted">
              <li className="cursor-pointer transition hover:text-primary">Contact Us</li>
              <li className="cursor-pointer transition hover:text-primary">FAQs</li>
              <li className="cursor-pointer transition hover:text-primary">Privacy Policy</li>
              <li className="cursor-pointer transition hover:text-primary">Return Policy</li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="mb-5 text-lg font-semibold text-text">
              Follow Us
            </h4>

            <div className="flex gap-4">

              <button className="flex h-11 w-11 items-center justify-center rounded-xl border border-border transition-all duration-300 hover:-translate-y-1 hover:bg-primary hover:text-white hover:shadow-lg">
                <FaFacebookF size={18} />
              </button>

              <button className="flex h-11 w-11 items-center justify-center rounded-xl border border-border transition-all duration-300 hover:-translate-y-1 hover:bg-primary hover:text-white hover:shadow-lg">
                <FaInstagram size={18} />
              </button>

              <button className="flex h-11 w-11 items-center justify-center rounded-xl border border-border transition-all duration-300 hover:-translate-y-1 hover:bg-primary hover:text-white hover:shadow-lg">
                <FaTwitter size={18} />
              </button>

              <button className="flex h-11 w-11 items-center justify-center rounded-xl border border-border transition-all duration-300 hover:-translate-y-1 hover:bg-primary hover:text-white hover:shadow-lg">
                <FaGithub size={18} />
              </button>

            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-center text-sm text-muted md:flex-row">

          <p>© 2026 EasyMart. All Rights Reserved.</p>

          <p>
            Designed & Developed with ❤️ using React + Tailwind CSS
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;