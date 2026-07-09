import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowLeft, FaHome } from "react-icons/fa";

const NotFound = () => {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50 px-6">

      {/* Background */}

      <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-blue-300/20 blur-[140px]" />

      <div className="absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-[#C8A44D]/10 blur-[140px]" />

      <motion.div
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative mx-auto max-w-3xl text-center"
      >

        <span className="text-8xl font-black text-blue-700 lg:text-[170px]">
          404
        </span>

        <h1 className="mt-6 text-4xl font-black text-slate-900 lg:text-6xl">
          Page Not Found
        </h1>

        <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-slate-600">
          The page you are looking for may have been removed,
          renamed or is temporarily unavailable.
        </p>

        <div className="mt-12 flex flex-col justify-center gap-5 sm:flex-row">

          <Link
            to="/"
            className="
              inline-flex
              items-center
              justify-center
              gap-3
              rounded-2xl
              bg-gradient-to-r
              from-[#003A99]
              to-[#0A4CC9]
              px-8
              py-4
              font-semibold
              text-white
              shadow-xl
              transition-all
              duration-300
              hover:-translate-y-1
            "
          >
            <FaHome />
            Back To Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="
              inline-flex
              items-center
              justify-center
              gap-3
              rounded-2xl
              border
              border-slate-300
              px-8
              py-4
              font-semibold
              text-slate-700
              transition-all
              duration-300
              hover:border-blue-700
              hover:text-blue-700
            "
          >
            <FaArrowLeft />
            Go Back
          </button>

        </div>

      </motion.div>

    </section>
  );
};

export default NotFound;