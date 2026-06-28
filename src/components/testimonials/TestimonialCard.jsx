import {
  FaQuoteLeft,
  FaArrowRight,
} from "react-icons/fa";

import GlassCard from "../ui/GlassCard";

const TestimonialCard = ({ testimonial }) => {
  return (
    <GlassCard
      className="
        group
        flex
        h-full
        flex-col
        p-6
      "
    >
      {/* Quote Icon */}

      <div
        className="
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-xl
          bg-blue-50
          text-blue-700
          transition-all
          duration-300
          group-hover:bg-blue-700
          group-hover:text-white
        "
      >
        <FaQuoteLeft size={18} />
      </div>

      {/* Testimonial */}

      <p
        className="
          mt-5
          flex-1
          text-[15px]
          leading-7
          text-slate-600
        "
      >
        "{testimonial.testimonial}"
      </p>

      {/* Divider */}

      <div
        className="
          my-5
          h-px
          bg-linear-to-r
          from-[#C8A44D]
          via-slate-200
          to-transparent
        "
      />

      {/* Author */}

      <div className="flex items-start justify-between gap-4">

        <div>

          <h3
            className="
              text-lg
              font-bold
              text-slate-900
            "
          >
            {testimonial.name}
          </h3>

          <p
            className="
              mt-1
              text-sm
              font-semibold
              text-[#C8A44D]
            "
          >
            {testimonial.designation}
          </p>

          <p
            className="
              mt-1
              text-sm
              text-slate-500
            "
          >
            {testimonial.organization}
          </p>

        </div>

        <div
          className="
            flex
            h-9
            w-9
            items-center
            justify-center
            rounded-full
            bg-blue-50
            transition-all
            duration-300
            group-hover:bg-[#C8A44D]/15
          "
        >
          <FaArrowRight
            className="
              text-sm
              text-blue-700
              transition-all
              duration-300
              group-hover:translate-x-1
              group-hover:text-[#C8A44D]
            "
          />
        </div>

      </div>
    </GlassCard>
  );
};

export default TestimonialCard;