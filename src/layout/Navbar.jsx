import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import logo from "../assets/images/webhead-logo.png";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Solutions", path: "/solutions" },
  { name: "Industries", path: "/industries" },
  { name: "Workforce", path: "/workforce" },
  { name: "Research", path: "/research" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg"
          : "bg-white"
      }`}
    >
      <div className="max-w-350 mx-auto px-4 sm:px-6 lg:px-10">

        <div className="flex items-center justify-between h-20">

          {/* Logo */}

          <Link to="/">
            <img
              src={logo}
              alt="Webhead Technologies"
              className="h-16 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}

          <nav className="hidden lg:flex items-center gap-8">

            {navLinks.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="font-medium text-slate-700 transition hover:text-blue-700"
              >
                {item.name}
              </Link>
            ))}

          </nav>

          {/* CTA */}

          <button
            className="
              hidden
              lg:inline-flex
              items-center
              rounded-xl
              bg-[#0F172A]
              px-6
              py-3
              text-white
              font-semibold
              transition
              hover:bg-[#1E3A8A]
            "
          >
            Schedule Consultation
          </button>

          {/* Mobile Button */}

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-3xl text-slate-800"
          >
            {mobileOpen ? <HiOutlineX /> : <HiOutlineMenu />}
          </button>

        </div>

      </div>

      {/* Mobile Menu */}

      {mobileOpen && (

        <div className="lg:hidden border-t bg-white">

          <div className="flex flex-col px-6 py-5 gap-5">

            {navLinks.map((item) => (

              <Link
                key={item.name}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className="font-medium text-slate-700"
              >
                {item.name}
              </Link>

            ))}

            <button
              className="
                mt-4
                rounded-xl
                bg-[#0F172A]
                py-3
                text-white
                font-semibold
              "
            >
              Schedule Consultation
            </button>

          </div>

        </div>

      )}

    </header>
  );
};

export default Navbar;