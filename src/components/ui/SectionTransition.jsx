const SectionTransition = ({
  variant = "dot",
  color = "gold",
  size = "md",
  className = "",
}) => {
  const colors = {
    gold: "bg-[#C8A44D]",
    blue: "bg-blue-600",
    navy: "bg-slate-900",
  };

  const sizes = {
    sm: "h-2 w-2",
    md: "h-3 w-3",
    lg: "h-4 w-4",
  };

  return (
    <div
      className={`
        flex
        items-center
        justify-center
        py-6
        ${className}
      `}
    >
      {variant === "line" && (
        <div
          className="
            h-px
            w-32
            bg-linear-to-r
            from-transparent
            via-slate-300
            to-transparent
          "
        />
      )}

      {variant === "dot" && (
        <div
          className={`
            rounded-full
            shadow-lg
            ${colors[color]}
            ${sizes[size]}
          `}
        />
      )}

      {variant === "diamond" && (
        <div
          className={`
            rotate-45
            shadow-lg
            ${colors[color]}
            ${sizes[size]}
          `}
        />
      )}
    </div>
  );
};

export default SectionTransition;