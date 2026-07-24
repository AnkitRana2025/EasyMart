import React, { useState } from "react";
import { 
  ShoppingCart, 
  User, 
  Menu, 
  X 
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";


const Navbar = () => {

  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);


  const {
    cartCount,
    openCart,
  } = useCart();


  const loggedUser = JSON.parse(
    localStorage.getItem("loggedUser")
  );



  const handleLogout = () => {

    localStorage.removeItem("loggedUser");

    navigate("/login");

  };




  const navItems = [
    {
      name:"Home",
      path:"/"
    },
    {
      name:"Shop",
      path:"/shop"
    },
    {
      name:"About",
      path:"/about"
    }
  ];




  return (

<header className="sticky top-0 z-50 border-b border-border bg-surface/95 backdrop-blur-lg">


<div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6">



{/* Logo */}

<div
onClick={()=>navigate("/")}
className="flex cursor-pointer items-center gap-3"
>

<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-xl font-bold text-white">
E
</div>


<h1 className="text-xl sm:text-2xl font-bold text-text">
Easy<span className="text-primary">Mart</span>
</h1>


</div>






{/* Desktop Navigation */}

<nav className="hidden md:flex items-center gap-10 text-[15px] font-medium">


{
navItems.map((item)=>(
<NavLink
key={item.path}
to={item.path}

className={({isActive})=>
isActive
?
"font-semibold text-primary"
:
"text-muted hover:text-primary transition"
}

>

{item.name}

</NavLink>
))
}


</nav>







{/* Right Side */}


<div className="flex items-center gap-3">



{/* Cart */}

<button
onClick={openCart}
className="
relative flex h-11 w-11 
items-center justify-center
rounded-xl border border-border
hover:bg-background transition
"
>


<ShoppingCart size={20}/>


{
cartCount > 0 && (

<span
className="
absolute -right-2 -top-2
flex h-6 w-6 items-center
justify-center rounded-full
bg-primary text-xs font-bold
text-white
"
>

{cartCount}

</span>

)

}


</button>








{/* User Desktop */}

{
loggedUser && (

<div className="
hidden lg:flex
items-center gap-2
rounded-xl border border-border
px-4 py-2.5
">

<User size={18}/>

<span>
{loggedUser.name}
</span>


</div>

)

}






{/* Login / Logout */}

{
loggedUser ? (

<button

onClick={handleLogout}

className="
hidden sm:block
rounded-xl bg-primary
px-5 py-3
font-medium text-white
hover:bg-primary-hover
transition
"

>

Logout

</button>

)

:(

<button

onClick={()=>navigate("/login")}

className="
hidden sm:block
rounded-xl bg-primary
px-5 py-3
font-medium text-white
hover:bg-primary-hover
transition
"

>

Login

</button>

)

}







{/* Mobile Menu Button */}

<button

onClick={()=>setMenuOpen(!menuOpen)}

className="
flex md:hidden
h-11 w-11
items-center justify-center
rounded-xl border border-border
"

>

{
menuOpen 
?
<X/>
:
<Menu/>
}

</button>



</div>


</div>








{/* Mobile Menu */}

{
menuOpen && (

<div className="
md:hidden
border-t border-border
bg-surface
px-6 py-5
space-y-5
">


{
navItems.map((item)=>(

<NavLink

key={item.path}

to={item.path}

onClick={()=>setMenuOpen(false)}

className={({isActive})=>

isActive
?
"block font-semibold text-primary"
:
"block text-muted hover:text-primary"

}

>

{item.name}

</NavLink>


))

}



{
loggedUser && (

<div className="
flex items-center gap-3
border-t border-border
pt-4
">

<User size={18}/>

<span>
{loggedUser.name}
</span>

</div>

)

}




{
loggedUser ? (

<button
onClick={handleLogout}
className="
w-full rounded-xl
bg-primary py-3
text-white font-medium
"
>
Logout
</button>

)

:(

<button

onClick={()=>navigate("/login")}

className="
w-full rounded-xl
bg-primary py-3
text-white font-medium
"

>

Login

</button>

)

}



</div>

)

}


</header>

  );
};


export default Navbar;