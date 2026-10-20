import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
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

  const [consultationOpen, setConsultationOpen] = useState(false);
  const [consultationStatus, setConsultationStatus] = useState({
  type: "",
  message: "",
});

const [consultationSubmitting, setConsultationSubmitting] =
  useState(false);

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


useEffect(() => {
  const openConsultation = () => {
    setConsultationOpen(true);
    setConsultationStatus({ type: "", message: "" });
  };

  window.addEventListener(
    "open-consultation",
    openConsultation
  );

  return () => {
    window.removeEventListener(
      "open-consultation",
      openConsultation
    );
  };
}, []);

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


<button
  type="button"
  onClick={() => setConsultationOpen(true)}
  className="flex group relative overflow-hidden items-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#003A99] to-[#0A4CC9] px-8 py-[15px] font-semibold text-white shadow-[0_18px_45px_rgba(29,78,216,.28)] transition-all duration-300 hover:shadow-[0_24px_60px_rgba(29,78,216,.40)]"
>
  Schedule Consultation

  <FaArrowRight />

  <span
    className="absolute pointer-events-none inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
  />
</button>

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

<button
  type="button"
  onClick={() => {
    setMobileOpen(false);
    setConsultationOpen(true);
  }}
  className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#003A99] to-[#0A4CC9] py-4 font-semibold text-white shadow-lg"
>
  Schedule Consultation
  <FaArrowRight />
</button>


</div>

</motion.div>

</>

)

}

</AnimatePresence>

{consultationOpen && createPortal(
  <div
   
    className="fixed inset-0 z-[200] flex items-start justify-center overflow-y-auto bg-slate-950/60 p-3 backdrop-blur-sm sm:items-center sm:p-5"
    onClick={(e) => {
      if (e.target === e.currentTarget) {
        setConsultationOpen(false);
      }
    }}
  >
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      
      className="relative my-auto max-h-[calc(100dvh-24px)] w-full max-w-lg overflow-y-auto overscroll-contain rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl sm:max-h-[min(88dvh,800px)] sm:p-7"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-title"
    >
      <button
        type="button"
        onClick={() => setConsultationOpen(false)}
        className="absolute right-4 top-4 rounded-lg p-2 text-2xl text-slate-500 hover:bg-slate-100"
        aria-label="Close consultation form"
      >
        <HiOutlineX />
      </button>

      <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
        Let's Talk
      </p>

      <h2
        id="consultation-title"
        className="mt-2 pr-8 text-2xl font-black text-slate-900 sm:text-3xl"
      >
        Schedule a Consultation
      </h2>

      <p className="mt-3 text-sm leading-6 text-slate-600">
        Tell us a little about your needs. Our team will get back to you.
      </p>

      <form
        className="mt-6 space-y-4"
        onSubmit={async (e) => {
          e.preventDefault();

          const form = e.currentTarget;
          const formData = new FormData(form);

          setConsultationStatus({
            type: "",
            message: "",
          });
          setConsultationSubmitting(true);

          try {
            const response = await fetch("/api/consultation", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(
                Object.fromEntries(formData.entries())
              ),
            });

            const result = await response.json().catch(() => ({}));

            if (!response.ok) {
              throw new Error(
                result.message || "Unable to send your request."
              );
            }

            setConsultationStatus({
              type: "success",
              message: "Thank you! Your consultation request has been sent.",
            });
            form.reset();
          } catch (error) {
            setConsultationStatus({
              type: "error",
              message:
                error.message ||
                "Something went wrong. Please try again.",
            });
          } finally {
            setConsultationSubmitting(false);
          }
        }}
      >
        <div>
          <label
            htmlFor="consultation-name"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Full name *
          </label>
          <input
            id="consultation-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={100}
            required
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            placeholder="Your name"
          />
        </div>

        <div>
          <label
            htmlFor="consultation-email"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Email address *
          </label>
          <input
            id="consultation-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            placeholder="you@company.com"
          />
        </div>

        <div>
          <label
            htmlFor="consultation-phone"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Phone number (optional)
          </label>
          <input
            id="consultation-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={30}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            placeholder="Your phone number"
          />
        </div>

        <div>
          <label
            htmlFor="consultation-service"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Service required *
          </label>
          <select
            id="consultation-service"
            name="service"
            required
            defaultValue=""
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          >
            <option value="" disabled>
              Select a service
            </option>
            <option value="AI and Machine Learning">
              AI and Machine Learning
            </option>
            <option value="Enterprise Software">
              Enterprise Software
            </option>
            <option value="Web Development">
              Web Development
            </option>
            <option value="Training Programs">
              Training Programs
            </option>
            <option value="Research Collaboration">
              Research Collaboration
            </option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="consultation-message"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Project details *
          </label>
          <textarea
            id="consultation-message"
            name="message"
            rows={4}
            maxLength={3000}
            required
            className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            placeholder="Briefly describe your requirements..."
          />
        </div>

        {consultationStatus.message && (
          <p
            role={
              consultationStatus.type === "error"
                ? "alert"
                : "status"
            }
            className={`rounded-xl px-4 py-3 text-sm ${
              consultationStatus.type === "success"
                ? "border border-green-200 bg-green-50 text-green-800"
                : "border border-red-200 bg-red-50 text-red-800"
            }`}
          >
            {consultationStatus.message}
          </p>
        )}

        <button
          type="submit"
          disabled={consultationSubmitting}
          className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#003A99] to-[#0A4CC9] px-5 py-4 font-semibold text-white shadow-lg transition hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
        >
          {consultationSubmitting
            ? "Sending Request..."
            : "Request Consultation"}
          {!consultationSubmitting && <FaArrowRight />}
        </button>

        <p className="text-center text-xs leading-5 text-slate-500">
          Your details will be used to respond to your consultation request.
        </p>
      </form>
    </motion.div>
  </div>
, document.body)}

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