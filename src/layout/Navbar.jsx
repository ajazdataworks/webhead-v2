import { useState, useEffect } from "react";
import {
  Link,
  NavLink,
  useLocation,
} from "react-router-dom";

import { motion, AnimatePresence } from "framer-motion";

import {
  HiOutlineMenu,
  HiOutlineX,
} from "react-icons/hi";

import {
  FaArrowRight,
} from "react-icons/fa";

import logo from "../assets/images/webhead-logo.png";

const navLinks = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "Solutions",
    path: "/solutions",
  },
  {
    name: "Industries",
    path: "/industries",
  },
  {
    name: "Training",
    path: "/training",
  },
  {
    name: "Research",
    path: "/research",
  },
  {
    name: "About",
    path: "/about",
  },
  {
    name: "Contact",
    path: "/contact",
  },
];

const Navbar = () => {

  const location = useLocation();

  const [mobileOpen, setMobileOpen] = useState(false);

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {

  const handleScroll = () => {
    setScrolled(window.scrollY > 10);
  };
  handleScroll(); // Check scroll position on mount

  window.addEventListener("scroll", handleScroll);

  return () =>
    window.removeEventListener("scroll", handleScroll);

}, []);

useEffect(() => {
  setMobileOpen(false);
}, [location.pathname]);

 return (
   <header
className="
fixed
top-4
inset-x-0
z-[100]
pointer-events-none
"
>
  <div
  className="
    mx-auto
    max-w-[1500px]
    px-5
  "
>

  {/* Scroll Progress */}

<motion.div
  className="
    fixed
    left-0
    top-0
    w-full
    h-[3px]
    z-[110]
    bg-gradient-to-r
    from-[#1D4ED8]
    via-[#3B82F6]
    to-[#C8A44D]
    origin-left
  "
animate={{
scaleX: scrolled ? 1 : 0
}}
style={{
transformOrigin:"left"
}}
  transition={{
    duration: 0.45,
  }}
/>
<motion.div

initial={{
y:-40,
opacity:0,
}}

animate={{
y:0,
opacity:1,
}}

transition={{
duration:.65,
ease:"easeOut",
}}

className={`
relative
z-20
w-full
flex
pointer-events-auto
items-center
justify-between
h-24
rounded-2xl
border
px-8
transition-all
duration-500

${
scrolled
?
"bg-white/92 backdrop-blur-xl border-slate-200 shadow-[0_20px_60px_rgba(15,23,42,.10)]"
:
"bg-white/82 backdrop-blur-lg border-white/50 shadow-[0_12px_35px_rgba(15,23,42,.06)]"
}
`}
>
  {/* Premium Background Glow */}

<div
  className="
    absolute
    z-0
    -left-16
    -top-16
    h-48
    w-48
    rounded-full
    bg-blue-300/20
    blur-[65px]
    pointer-events-none
  "
/>

<div
  className="
    absolute
    z-0
    -right-16
    -bottom-16
    h-40
    w-40
    rounded-full
    bg-[#C8A44D]/10
    blur-[65px]
    pointer-events-none
  "
/>

          {/* Logo */}

<Link
to="/"
className="relative z-20"
>

<motion.img
  whileHover={{
    scale: 1.06,
    rotate: -1,
  }}
  transition={{
    duration: 0.25,
  }}

src={logo}

alt="Webhead Technologies"

className="
h-[64px]
lg:h-[68px]
xl:h-[72px]
w-auto
object-contain
select-none
"
/>

</Link>

          {/* Desktop Navigation */}

        <nav
className="
relative
z-20
hidden
lg:flex
items-center
gap-7
xl:gap-9
"
>

{navLinks.map((item)=>{

const active =
location.pathname===item.path;

return(

<NavLink

key={item.name}

to={item.path}

className="
relative
group
py-2
"

>

<span

className={`
text-base
font-semibold
tracking-[0.02em]
transition-all
duration-300

${
active
?
"text-blue-700"
:
"text-slate-700 group-hover:text-blue-700"
}

`}

>

{item.name}

</span>

<span
  className={`
    absolute
    left-1/2
    -translate-x-1/2
    -bottom-2
    h-[3px]
    rounded-full
    bg-gradient-to-r
    from-[#1D4ED8]
    to-[#C8A44D]
    transition-all
    duration-300

    ${
      active
        ? "w-9"
        : "w-0 group-hover:w-9"
    }
  `}
/>

</NavLink>

);

})}

</nav>

          {/* CTA */}

         {/* Premium CTA */}
        <motion.div
className="relative z-20  hidden lg:block"
whileHover={{ scale:1.04 }}
whileTap={{ scale:.98 }}
>

<Link
to="/contact"
className="
flex
group
relative
overflow-hidden
items-center
gap-2.5
rounded-2xl
bg-gradient-to-r
from-[#003A99]
to-[#0A4CC9]
px-8
py-[15px]
font-semibold
text-white
shadow-[0_18px_45px_rgba(29,78,216,.28)]
transition-all
duration-300
hover:shadow-[0_24px_60px_rgba(29,78,216,.40)]
"
>

Schedule Consultation

<FaArrowRight/>

<span
className="
absolute
pointer-events-none
inset-0
-translate-x-full
bg-gradient-to-r
from-transparent
via-white/20
to-transparent
transition-transform
duration-700
group-hover:translate-x-full
"
/>

</Link>
</motion.div>

          {/* Mobile Button */}
        <button

onClick={() =>
setMobileOpen(!mobileOpen)
}

className="
relative
z-20
flex lg:hidden
h-12
w-12
items-center
justify-center
rounded-xl
border
border-slate-200
bg-white
text-3xl
text-slate-800
shadow-lg
transition-all
duration-300
hover:bg-blue-700
hover:text-white
lg:hidden
"

>

{
mobileOpen
?
<HiOutlineX/>
:
<HiOutlineMenu/>
}

</button>


      {/* Mobile Menu */}

     <AnimatePresence>

{
mobileOpen && (

<>

<motion.div

initial={{
opacity:0,
}}

animate={{
opacity:1,
}}

exit={{
opacity:0,
}}

onClick={()=>
setMobileOpen(false)
}

className="
fixed
inset-0
z-40
bg-slate-900/40
backdrop-blur-sm
lg:hidden
"
/>

<motion.div

initial={{
x:"100%",
}}

animate={{
x:0,
}}

exit={{
x:"100%",
}}

transition={{
type:"spring",
stiffness:280,
damping:28,
}}

className="
fixed
right-0
top-0
z-[130]
flex
h-screen
w-[380px]
max-w-[92vw]
flex-col
border-l
border-slate-200
bg-white
shadow-[0_20px_80px_rgba(15,23,42,.18)]
lg:hidden
"

>

<div
className="
flex
items-center
justify-between
border-b
border-slate-100
px-6
py-6
"
>

<img

src={logo}

alt="logo"

className="h-14"
/>

<button

onClick={()=>
setMobileOpen(false)
}

className="
text-3xl
text-slate-700
"

>

<HiOutlineX/>

</button>

</div>

<nav

className="
flex
flex-col
px-7
py-8
"

>

{

navLinks.map((item)=>{

const active =
location.pathname===item.path;

return(

<NavLink

key={item.name}

to={item.path}

onClick={()=>
setMobileOpen(false)
}

className={`
py-4
border-b
border-slate-100
text-lg
font-semibold
transition-all
duration-300

${
active
?
"text-blue-700"
:
"text-slate-700 hover:text-blue-700"
}

`}

>

{item.name}

</NavLink>

);

})

}

</nav>

<div
className="
mt-auto
border-t
border-slate-100
p-7
"
>
<Link
to="/contact"
onClick={() => setMobileOpen(false)}
className="
flex
w-full
items-center
justify-center
gap-3
rounded-xl
bg-gradient-to-r
from-[#003A99]
to-[#0A4CC9]
py-4
font-semibold
text-white
shadow-lg
"
>

Schedule Consultation

<FaArrowRight/>

</Link>

</div>

</motion.div>

</>

)

}

</AnimatePresence>
{/* Premium Bottom Accent */}

<div
  className="
    absolute
    bottom-0
    left-10
    right-10
    h-[2px]
    rounded-full
    bg-gradient-to-r
    from-transparent
    via-[#C8A44D]
    to-transparent
    opacity-70
  "
/>
</motion.div>
</div>
</header>
  );

};

export default Navbar;