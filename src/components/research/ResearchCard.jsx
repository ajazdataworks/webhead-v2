import { motion } from "framer-motion";

const ResearchCard = ({
  icon,
  title,
  description,
}) => {
  return (
    <motion.div
      whileHover={{
        y: -10,
      }}
      className="group"
    >
      <div
        className="
          relative
          h-full
          overflow-hidden
          rounded-[30px]
          border
          border-white/70
          bg-white/90
          p-8
          shadow-[0_20px_55px_rgba(15,23,42,.08)]
          backdrop-blur-xl
          transition-all
          duration-300
          hover:border-blue-300
          hover:shadow-[0_35px_75px_rgba(29,78,216,.15)]
        "
      >

        <div
          className="
            mb-8
            flex
            h-18
            w-18
            items-center
            justify-center
            rounded-2xl
            bg-gradient-to-br
            from-blue-600
            to-blue-800
            text-3xl
            text-white
            transition-all
            duration-300
            group-hover:scale-110
          "
        >
          {icon}
        </div>

        <h3 className="text-2xl font-bold text-slate-900">
          {title}
        </h3>

        <p className="mt-5 text-slate-600 leading-8">
          {description}
        </p>

      </div>
    </motion.div>
  );
};

export default ResearchCard;