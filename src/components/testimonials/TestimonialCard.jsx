import {
  FaQuoteLeft,
  FaArrowRight,
} from "react-icons/fa";

import GlassCard from "../ui/GlassCard";

const TestimonialCard = ({ testimonial }) => {
  const isGold = testimonial.id % 2 !== 0;
  return (
   <GlassCard
   variant="custom"
   border={false}
  className={`
    group
    relative
    flex
    h-full
    flex-col
    overflow-hidden
    p-6
    border
    transition-all
    duration-500

    ${
      isGold
        ? `
        border-[#F4D06F]/60
        bg-gradient-to-br
       from-[#E6C15A]
        via-[#C8A44D]
        to-[#8A5A00]
        `
        : `
        border-blue-400/20
        bg-gradient-to-br
       from-[#071B45]
        via-[#0B4DB8]
        to-[#021024]
                `
    }

    hover:-translate-y-2
    hover:shadow-[0_30px_80px_rgba(200,164,77,.35)]
  `}
  
>
 {/* Premium Shine */}

<div
  className="
    absolute
    inset-0
    bg-gradient-to-br
    from-white/10
    via-transparent
    to-transparent
    pointer-events-none
  "
/>

{/* Decorative Quote */}

<div
  className="
    absolute
    right-6
    top-4
    text-7xl
    font-black
    text-white/10
    pointer-events-none
  "
>
  "
</div>

      {/* Premium Gold Glow */}

     <div
  className={`
    absolute
    -right-10
    -top-10
    h-28
    w-28
    rounded-full
    blur-3xl

    ${
      isGold
        ? "bg-[#F6D87A]/20"
        : "bg-blue-400/15"
    }
  `}
/>

      {/* Quote Icon */}

     <div
  className={`
    relative
    flex
    h-12
    w-12
    items-center
    justify-center
    rounded-xl
    transition-all
    duration-300
    group-hover:scale-110

    ${
      isGold
        ? `
          bg-white/15
          border border-white/20
          text-white
          shadow-lg
        `
        : `
          bg-gradient-to-br
          from-[#F4D06F]
          to-[#E3B23C]
          text-[#003A99]
          shadow-lg
          shadow-[#C8A44D]/30
        `
    }
  `}
>
  <FaQuoteLeft size={18} />
</div>
        
      {/* Rating */}

      <div className="relative mt-4 flex gap-1">

        {Array.from({ length: 5 }).map((_, index) => (

          <span
            key={index}
            className="
              text-base
              text-[#C8A44D]
            "
          >
            ★
          </span>

        ))}

      </div>

        {/* Profile Image */}

       <div className="relative mx-auto mt-7 mb-8 w-fit">

            <div
              className="
                absolute
                -inset-1
                rounded-full
                bg-gradient-to-br
                from-[#C8A44D]
                via-[#F6D87A]
                to-[#C8A44D]
                opacity-70
                blur-[2px]
              "
            />

            <img
              src={testimonial.image}
              alt={testimonial.name}
              className="
                relative
                h-24
                w-24
                rounded-full
                border-4
                border-white
                object-cover
                shadow-lg
                transition-all
                duration-300
                group-hover:scale-105
              "
            />

          </div>

      {/* Testimonial */}

      <p
        className="
          relative
          mt-7
          flex-1
          text-[15px]
          leading-7
          text-white/95
        "
      >
        "{testimonial.testimonial}"
      </p>

      {/* Divider */}

      <div
       className={`
my-8
h-px
bg-gradient-to-r

${
isGold
?
"from-white via-[#FFF1B8] to-transparent"
:
"from-[#F4D06F] via-white/60 to-transparent"
}
`}
      />

      {/* Author */}

    <div className="relative mt-2 flex items-center justify-between gap-4">

       <div className="flex flex-1 justify-center">

      

          {/* Author Details */}

          <div className="flex-1 text-center">

            <h3
              className="
                text-lg
                font-bold
                leading-6
                text-white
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
                text-white/80
              "
            >
              {testimonial.organization}
            </p>

          </div>

        </div>

        {/* Arrow */}

        <div
        className={`
flex
h-11
w-11
items-center
justify-center
rounded-full
transition-all
duration-300
shadow-md

${
isGold
? `
bg-white/15
border
border-white/20
`
: `
bg-gradient-to-br
from-[#F6D87A]
to-[#E3B23C]
`
}
`}
        >

          <FaArrowRight
           className={`
text-sm
transition-all
duration-300
group-hover:translate-x-1

${
isGold
? "text-white"
: "text-[#003A99]"
}
`}
          />

        </div>

      </div>

      </GlassCard>
  );
};

export default TestimonialCard;