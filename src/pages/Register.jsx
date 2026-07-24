import React, { useState } from "react";
import { User, Mail, Lock, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Register = () => {

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });
const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    if (!user.name || !user.email || !user.password) {
      alert("Please fill all fields");
      return;
    }


    localStorage.setItem(
      "user",
      JSON.stringify(user)
    );


    alert("Account Created Successfully");


    setUser({
      name: "",
      email: "",
      password: "",
    });

  };


  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6 py-12">


      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-border bg-surface shadow-xl md:grid-cols-2">



        {/* Form */}

        <div className="order-2 p-8 md:order-1 md:p-12">


          <h2 className="text-3xl font-bold text-text">
            Create Account
          </h2>


          <p className="mt-2 text-muted">
            Join EasyMart and start shopping today.
          </p>



          <form 
            onSubmit={handleRegister}
            className="mt-8 space-y-5"
          >


            {/* Name */}

            <div className="relative">

              <User 
                className="absolute left-4 top-4 text-muted"
                size={20}
              />

              <input
                type="text"
                placeholder="Full Name"
                value={user.name}
                onChange={(e)=>
                  setUser({
                    ...user,
                    name:e.target.value
                  })
                }
                className="w-full rounded-xl border border-border bg-background py-4 pl-12 pr-4 outline-none transition focus:border-primary"
              />

            </div>




            {/* Email */}

            <div className="relative">

              <Mail 
                className="absolute left-4 top-4 text-muted"
                size={20}
              />

              <input
                type="email"
                placeholder="Email Address"
                value={user.email}
                onChange={(e)=>
                  setUser({
                    ...user,
                    email:e.target.value
                  })
                }
                className="w-full rounded-xl border border-border bg-background py-4 pl-12 pr-4 outline-none transition focus:border-primary"
              />

            </div>





            {/* Password */}

            <div className="relative">

              <Lock 
                className="absolute left-4 top-4 text-muted"
                size={20}
              />

              <input
                type="password"
                placeholder="Password"
                value={user.password}
                onChange={(e)=>
                  setUser({
                    ...user,
                    password:e.target.value
                  })
                }
                className="w-full rounded-xl border border-border bg-background py-4 pl-12 pr-4 outline-none transition focus:border-primary"
              />

            </div>





            <button
              type="submit"
              className="w-full rounded-xl bg-primary py-4 font-semibold text-white transition hover:bg-primary-hover"
            >
              Create Account
            </button>



          </form>




          <p className="mt-8 text-center text-sm text-muted">
  Already have an account?

  <span
    onClick={() => navigate("/login")}
    className="ml-1 cursor-pointer font-semibold text-primary hover:underline"
  >
    Login
  </span>
</p>


        </div>







        {/* Right Panel */}

        <div className="order-1 bg-primary p-12 text-white md:order-2">


          <div className="flex items-center gap-3">


            <div className="rounded-2xl bg-white/20 p-3">

              <ShoppingBag size={28}/>

            </div>



            <h1 className="text-3xl font-bold">
              EasyMart
            </h1>


          </div>





          <h2 className="mt-16 text-5xl font-bold leading-tight">

            Start Your
            <br/>
            Shopping Journey

          </h2>





          <p className="mt-6 text-white/80">

            Create an account and unlock personalized shopping,
            exclusive offers and faster checkout.

          </p>


        </div>



      </div>


    </div>
  );
};


export default Register;