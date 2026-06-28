const SectionBadge = ({
  children,
  className = "",
  variant = "primary",
  size = "md",
  icon = null,
}) => {
  const variants = {
    primary:
      "border-blue-100 bg-blue-50 text-blue-700",

    gold:
      "border-[#C8A44D]/30 bg-[#FFF8E8] text-[#A67C00]",

    dark:
      "border-slate-700 bg-slate-900 text-white",

    outline:
      "border-slate-300 bg-white text-slate-700",
  };

  const sizes = {
    sm: "px-4 py-1.5 text-[11px]",

    md: "px-5 py-2 text-xs",

    lg: "px-6 py-3 text-sm",
  };

  return (
    <div
      className={`
        inline-flex
        items-center
        gap-2
        rounded-full
        border
        font-semibold
        uppercase
        tracking-[0.2em]
        shadow-sm
        transition-all
        duration-300

        ${variants[variant]}

        ${sizes[size]}

        ${className}
      `}
    >
      {icon && (
        <span className="flex items-center justify-center">
          {icon}
        </span>
      )}

      <span>{children}</span>
    </div>
  );
};

export default SectionBadge;