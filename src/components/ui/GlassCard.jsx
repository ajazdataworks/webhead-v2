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
      "bg-gradient-to-br from-white via-white to-slate-50/90 backdrop-blur-sm",

    premium:
      "bg-gradient-to-br from-white via-slate-50 to-blue-50/40 backdrop-blur-md",

    outline:
      "bg-white/90 backdrop-blur-sm",

    dark:
      "bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white",
  };

  return (
    <div
      className={`
        group
        relative
        overflow-hidden
        rounded-3xl

        ${padding}

        ${variants[variant]}

        ${border ? "border border-slate-200/80" : ""}

        shadow-[0_8px_30px_rgba(15,23,42,0.06)]

        transition-all
        duration-500
        ease-out

        ${
          hover
            ? `
              hover:-translate-y-2
              hover:border-[#C8A44D]/70
              hover:shadow-[0_20px_45px_rgba(15,23,42,0.12)]
            `
            : ""
        }

        ${className}
      `}
    >
      {/* Premium Top Border */}

      <GradientBorder />

      {/* Soft Hover Glow */}

      {glow && (
        <div
          className="
            absolute
            -right-16
            -top-16
            h-44
            w-44
            rounded-full
            bg-blue-100/20
            blur-3xl
            transition-all
            duration-500
            group-hover:bg-[#C8A44D]/15
          "
        />
      )}

      {/* Subtle Reflection */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          opacity-0
          transition-opacity
          duration-500
          group-hover:opacity-100
          bg-linear-to-br
          from-white/40
          via-transparent
          to-transparent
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