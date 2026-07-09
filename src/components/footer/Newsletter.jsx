import { motion } from "framer-motion";
import { useState } from "react";
import { FaArrowRight } from "react-icons/fa";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // TODO:
    // Connect with your backend / Mailchimp / Brevo

    console.log(email);

    setEmail("");
  };

  return (
    <motion.section
      initial={{
        opacity: 0,
        y: 35,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.7,
      }}
      className="
        mt-24
        overflow-hidden
        rounded-[36px]
        border
        border-white/10
        bg-white/5
        p-8
        backdrop-blur-xl
        lg:p-12
      "
    >

      <div
        className="
          flex
          flex-col
          items-center
          justify-between
          gap-10
          lg:flex-row
        "
      >

        {/* Left */}

        <div className="max-w-xl">

          <span
            className="
              inline-flex
              rounded-full
              border
              border-blue-400/30
              bg-blue-500/10
              px-5
              py-2
              text-sm
              font-semibold
              uppercase
              tracking-[0.2em]
              text-blue-300
            "
          >
            Stay Updated
          </span>

          <h2
            className="
              mt-6
              text-3xl
              font-black
              text-white
              lg:text-5xl
            "
          >
            Subscribe To Our
            <span className="block text-[#C8A44D]">
              Newsletter
            </span>
          </h2>

          <p
            className="
              mt-5
              text-lg
              leading-8
              text-slate-300
            "
          >
            Receive the latest updates on Artificial Intelligence,
            enterprise software, industry trends, research
            initiatives and upcoming training programs.
          </p>

        </div>

        {/* Right */}

        <form
          onSubmit={handleSubmit}
          className="
            flex
            w-full
            max-w-xl
            flex-col
            gap-4
            sm:flex-row
          "
        >

          <input
            type="email"
            required
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            placeholder="Enter your email address"
            className="
              flex-1
              rounded-2xl
              border
              border-white/10
              bg-white/10
              px-6
              py-4
              text-white
              placeholder:text-slate-400
              outline-none
              transition-all
              duration-300
              focus:border-blue-400
            "
          />

          <motion.button
            whileHover={{
              scale: 1.04,
            }}
            whileTap={{
              scale: 0.97,
            }}
            type="submit"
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
              hover:shadow-[0_20px_45px_rgba(29,78,216,.35)]
            "
          >

            Subscribe

            <FaArrowRight />

          </motion.button>

        </form>

      </div>

    </motion.section>
  );
};

export default Newsletter;