import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 350);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>

      {visible && (

        <motion.button
          initial={{
            opacity: 0,
            scale: 0.6,
            y: 20,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            scale: 0.6,
            y: 20,
          }}
          transition={{
            duration: 0.25,
          }}
          onClick={scrollTop}
          className="
            fixed
            bottom-8
            right-8
            z-[200]
            flex
            h-14
            w-14
            items-center
            justify-center
            rounded-full
            bg-gradient-to-r
            from-[#003A99]
            to-[#0A4CC9]
            text-white
            shadow-[0_18px_45px_rgba(29,78,216,.35)]
            transition-all
            duration-300
            hover:scale-110
            hover:shadow-[0_25px_60px_rgba(29,78,216,.45)]
          "
          aria-label="Scroll to top"
        >
          <FaArrowUp />
        </motion.button>

      )}

    </AnimatePresence>
  );
};

export default ScrollToTop;