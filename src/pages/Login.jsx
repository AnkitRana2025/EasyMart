import React, { useState } from "react";
import { Mail, Lock, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Login = () => {

  const navigate = useNavigate();


  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });



  const handleLogin = (e) => {

    e.preventDefault();


    const savedUser = JSON.parse(
      localStorage.getItem("user")
    );


    if (!savedUser) {
      alert("Please create an account first");
      return;
    }



    if (
      savedUser.email === loginData.email &&
      savedUser.password === loginData.password
    ) {

      localStorage.setItem(
        "loggedUser",
        JSON.stringify(savedUser)
      );


      alert("Login Successful");


      navigate("/");

    } 
    else {

      alert("Invalid Email or Password");

    }

  };



  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6 py-12">

      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-border bg-surface shadow-xl md:grid-cols-2">



        {/* Left */}

        <div className="hidden bg-primary p-12 text-white md:flex md:flex-col md:justify-between">

          <div>

            <div className="flex items-center gap-3">

              <div className="rounded-2xl bg-white/20 p-3">
                <ShoppingBag size={28}/>
              </div>


              <h1 className="text-3xl font-bold">
                Easy<span className="text-white/70">Mart</span>
              </h1>

            </div>



            <h2 className="mt-16 text-5xl font-bold leading-tight">

              Welcome Back
              <br/>
              Shopper!

            </h2>



            <p className="mt-6 text-white/80">
              Login to continue your shopping journey and discover
              amazing products.
            </p>


          </div>



          <p className="text-sm text-white/70">
            Premium shopping experience made simple.
          </p>


        </div>





        {/* Form */}

        <div className="p-8 md:p-12">


          <h2 className="text-3xl font-bold text-text">
            Login
          </h2>


          <p className="mt-2 text-muted">
            Enter your details to access your account.
          </p>




          <form 
            onSubmit={handleLogin}
            className="mt-8 space-y-5"
          >




            {/* Email */}

            <div className="relative">

              <Mail 
                className="absolute left-4 top-4 text-muted" 
                size={20}
              />


              <input

                type="email"

                placeholder="Email address"

                value={loginData.email}

                onChange={(e)=>
                  setLoginData({
                    ...loginData,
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

                value={loginData.password}


                onChange={(e)=>
                  setLoginData({
                    ...loginData,
                    password:e.target.value
                  })
                }


                className="w-full rounded-xl border border-border bg-background py-4 pl-12 pr-4 outline-none transition focus:border-primary"

              />


            </div>





            <div className="flex justify-between text-sm">


              <label className="flex items-center gap-2 text-muted">

                <input type="checkbox"/>

                Remember me

              </label>



              <span className="cursor-pointer text-primary">

                Forgot Password?

              </span>


            </div>





            <button

              type="submit"

              className="w-full rounded-xl bg-primary py-4 font-semibold text-white transition hover:bg-primary-hover"

            >

              Login

            </button>



          </form>






          <p className="mt-8 text-center text-sm text-muted">

            Don't have an account?


            <span 
              onClick={()=>navigate("/register")}
              className="ml-1 cursor-pointer font-semibold text-primary"
            >

              Register

            </span>


          </p>




        </div>


      </div>

    </div>
  );
};

export default Login;