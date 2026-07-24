import React from "react";
import {
  ShoppingBag,
  ShieldCheck,
  Truck,
  Headphones,
  Sparkles,
} from "lucide-react";
import Navbar from "../component/layout/Navbar";
import Footer from "../component/layout/footer";
import AppRouters from "../routers/AppRouters";

const About = () => {
  return (
    <main className="bg-background">
      <Navbar />
      <section className="mx-auto flex min-h-[70vh] max-w-7xl items-center px-6 py-20">

        <div className="max-w-3xl">

          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <Sparkles size={16}/>
            About EasyMart
          </span>


          <h1 className="mt-6 text-5xl font-extrabold leading-tight text-text md:text-6xl">

            Making Online Shopping
            <span className="block text-primary">
              Simple & Enjoyable
            </span>

          </h1>


          <p className="mt-6 text-lg leading-8 text-muted">
            EasyMart is a modern ecommerce platform designed to bring
            quality products, secure payments, and a seamless shopping
            experience together in one place.
          </p>


        </div>

      </section>



      {/* Mission */}
      <section className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-10 lg:grid-cols-2">


          <div className="rounded-3xl border border-border bg-surface p-10">

            <h2 className="text-3xl font-bold text-text">
              Our Mission
            </h2>

            <p className="mt-5 leading-8 text-muted">
              Our mission is to make online shopping faster, easier,
              and more reliable by providing customers with premium
              products and an amazing digital experience.
            </p>

          </div>



          <div className="rounded-3xl bg-primary p-10 text-white">

            <h2 className="text-3xl font-bold">
              Why Choose EasyMart?
            </h2>

            <p className="mt-5 leading-8 text-white/80">
              From discovering products to receiving your order,
              we focus on every small detail to deliver a smooth
              shopping journey.
            </p>

          </div>


        </div>

      </section>




      {/* Features */}
      <section className="mx-auto max-w-7xl px-6 py-16">


        <h2 className="mb-10 text-center text-4xl font-bold text-text">
          What Makes Us Different
        </h2>


        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">


          <Feature
            icon={<ShoppingBag/>}
            title="Quality Products"
            text="Carefully selected products from trusted brands."
          />


          <Feature
            icon={<Truck/>}
            title="Fast Delivery"
            text="Quick and reliable delivery experience."
          />


          <Feature
            icon={<ShieldCheck/>}
            title="Secure Payment"
            text="Safe and protected checkout system."
          />


          <Feature
            icon={<Headphones/>}
            title="24/7 Support"
            text="Always ready to help our customers."
          />


        </div>

      </section>




      {/* Stats */}
      <section className="mx-auto max-w-7xl px-6 py-16">


        <div className="grid gap-6 rounded-3xl bg-surface p-10 sm:grid-cols-2 lg:grid-cols-4">


          <Stat number="10K+" text="Happy Customers"/>

          <Stat number="500+" text="Products"/>

          <Stat number="99%" text="Customer Satisfaction"/>

          <Stat number="24/7" text="Support"/>


        </div>


      </section>



      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-20">


        <div className="rounded-3xl bg-primary px-8 py-16 text-center text-white">


          <h2 className="text-4xl font-bold">
            Start Shopping With EasyMart
          </h2>


          <p className="mx-auto mt-4 max-w-xl text-white/80">
            Discover thousands of products and enjoy a premium
            shopping experience today.
          </p>


          <button className="mt-8 rounded-xl bg-white px-8 py-3 font-semibold text-primary transition hover:scale-105">
            Explore Products
          </button>


        </div>


      </section>

 <Footer />  

    </main>
  );
};



const Feature = ({icon,title,text}) => (
  <div className="rounded-3xl border border-border bg-surface p-6 transition hover:-translate-y-2 hover:shadow-xl">

    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
      {icon}
    </div>

    <h3 className="mt-5 text-xl font-bold text-text">
      {title}
    </h3>

    <p className="mt-3 text-sm leading-6 text-muted">
      {text}
    </p>

  </div>
);



const Stat = ({number,text}) => (
  <div className="text-center">

    <h3 className="text-4xl font-bold text-primary">
      {number}
    </h3>

    <p className="mt-2 text-muted">
      {text}
    </p>  
  </div>
);


export default About;