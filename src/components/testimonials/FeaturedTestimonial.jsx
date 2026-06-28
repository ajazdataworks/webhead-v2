import {
  FaQuoteLeft,
  FaQuoteRight,
} from "react-icons/fa";

const FeaturedTestimonial = ({ testimonial }) => {
  return (
    <div
      className="
        relative
        overflow-hidden
        rounded-3xl
        border
        border-blue-100
        bg-linear-to-br
        from-[#0F172A]
        via-[#1E3A8A]
        to-[#0F172A]
        p-8
        lg:p-9
        text-white
        shadow-2xl
      "
    >
      {/* Background Glow */}

      <div
        className="
          absolute
          -right-20
          -top-20
          h-52
          w-52
          rounded-full
          bg-[#C8A44D]/20
          blur-[100px]
        "
      />

      <div
        className="
          absolute
          -left-20
          bottom-0
          h-48
          w-48
          rounded-full
          bg-blue-400/10
          blur-[100px]
        "
      />

      <div className="relative z-10">

        {/* Badge */}

        <div
          className="
            inline-flex
            items-center
            rounded-full
            border
            border-[#C8A44D]/40
            bg-[#C8A44D]/10
            px-4
            py-2
            text-[11px]
            font-semibold
            uppercase
            tracking-[0.18em]
            text-[#F4D06F]
          "
        >
          Featured Testimonial
        </div>

        {/* Quote */}

        <FaQuoteLeft
          className="
            mt-6
            text-4xl
            text-[#F4D06F]
            opacity-80
          "
        />

        {/* Testimonial */}

        <p
          className="
            mt-5
            text-lg
            leading-8
            text-blue-50
          "
        >
          "{testimonial.testimonial}"
        </p>

        <div className="mt-5 flex justify-end">

          <FaQuoteRight
            className="
              text-3xl
              text-[#F4D06F]
              opacity-80
            "
          />

        </div>

        {/* Divider */}

        <div
          className="
            my-6
            h-px
            bg-linear-to-r
            from-[#C8A44D]
            via-white/30
            to-transparent
          "
        />

        {/* Author */}

        <div className="flex items-center justify-between gap-5">

          <div>

            <h3
              className="
                text-xl
                font-bold
              "
            >
              {testimonial.name}
            </h3>

            <p
              className="
                mt-1
                font-semibold
                text-[#F4D06F]
              "
            >
              {testimonial.designation}
            </p>

            <p
              className="
                mt-1
                text-sm
                text-blue-100
              "
            >
              {testimonial.organization}
            </p>

          </div>

          {/* Executive Avatar */}

          <div
            className="
              hidden
              h-20
              w-20
              items-center
              justify-center
              rounded-full
              border-4
              border-[#C8A44D]
              bg-white/10
              text-2xl
              font-bold
              backdrop-blur
              lg:flex
            "
          >
            {testimonial.name.charAt(0)}
          </div>

        </div>

      </div>

    </div>
  );
};

export default FeaturedTestimonial;