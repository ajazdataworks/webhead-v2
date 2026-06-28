const SectionDivider = ({
  width = "md",
  variant = "gold",
  icon = false,
  className = "",
}) => {
  const widths = {
    sm: "w-24",
    md: "w-36",
    lg: "w-52",
    xl: "w-72",
  };

  const variants = {
    gold: "via-[#C8A44D]",
    blue: "via-blue-600",
    mixed: "via-slate-700",
  };

  return (
    <div
      className={`
        flex
        items-center
        justify-center
        py-10
        ${className}
      `}
    >
      <div
        className={`
          h-px
          ${widths[width]}
          bg-linear-to-r
          from-transparent
          ${variants[variant]}
          to-transparent
        `}
      />

      {icon && (
        <div
          className="
            mx-4
            h-3
            w-3
            rounded-full
            bg-[#C8A44D]
            shadow-md
          "
        />
      )}

      {icon && (
        <div
          className={`
            h-px
            ${widths[width]}
            bg-linear-to-r
            from-transparent
            ${variants[variant]}
            to-transparent
          `}
        />
      )}
    </div>
  );
};

export default SectionDivider;