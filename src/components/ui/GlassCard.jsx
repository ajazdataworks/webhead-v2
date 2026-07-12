import GradientBorder from "./GradientBorder";

const GlassCard = ({
  children,
  className = "",
  variant = "default",
  padding = "p-8",
  hover = true,
  border = true,
  glow = false,
}) => {
  const variants = {
    default:
      `
      bg-gradient-to-br
      from-white
      via-white
      to-slate-50/90
      backdrop-blur-xl
      `,

    premium:
      `
      bg-gradient-to-br
      from-white
      via-slate-50
      to-blue-50/40
      backdrop-blur-2xl
      `,

    outline:
      `
      bg-white/90
      backdrop-blur-xl
      `,

    dark:
      `
      bg-gradient-to-br
      from-[#081528]/95
      via-[#0F2D67]/95
      to-[#06132D]/95
      backdrop-blur-2xl
      text-white
      `,

    custom: "",
  };

  return (
    <div
      className={`
        group
        relative
        overflow-hidden
        rounded-[30px]

        ${padding}

        ${variants[variant]}

        ${
          border
            ? `
            border
            border-white/10
            `
            : ""
        }

        shadow-[0_20px_60px_rgba(0,0,0,.18)]

        transition-all
        duration-500
        ease-out

        ${
          hover
            ? `
              hover:-translate-y-2
              hover:shadow-[0_35px_80px_rgba(0,0,0,.30)]
            `
            : ""
        }

        ${className}
      `}
    >
      {/* Premium Gold Top Border */}

      {variant !== "custom" && <GradientBorder />}

      {/* Blue Ambient Glow */}

      {glow && (
        <div
          className="
            absolute
            -left-20
            -bottom-20
            h-44
            w-44
            rounded-full
            bg-blue-500/10
            blur-[110px]
            transition-all
            duration-500
          "
        />
      )}

      {/* Gold Ambient Glow */}

      {glow && (
        <div
          className="
            absolute
            -right-20
            -top-20
            h-44
            w-44
            rounded-full
            bg-[#F4D06F]/10
            blur-[110px]
            transition-all
            duration-500
          "
        />
      )}

      {/* Premium Reflection */}

      {variant !== "custom" && (
        <div
          className="
            pointer-events-none
            absolute
            inset-0
            opacity-0
            transition-opacity
            duration-500
            group-hover:opacity-100
            bg-gradient-to-br
            from-white/15
            via-transparent
            to-transparent
          "
        />
      )}

      {/* Premium Inner Border */}

      <div
        className="
          pointer-events-none
          absolute
          inset-[1px]
          rounded-[28px]
          border
          border-white/5
        "
      />

      {/* Content */}

      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default GlassCard;