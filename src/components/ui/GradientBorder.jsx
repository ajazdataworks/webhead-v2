const GradientBorder = ({
  className = "",
  animated = true,
}) => {
  return (
    <div
      className={`
        absolute
        left-0
        top-0
        h-[3px]
        w-full
        overflow-hidden
        rounded-t-3xl

        bg-linear-to-r
        from-[#C8A44D]
        via-[#F6D87A]
        to-[#C8A44D]

        transition-all
        duration-500

        ${
          animated
            ? "group-hover:brightness-110 group-hover:shadow-[0_0_14px_rgba(200,164,77,0.45)]"
            : ""
        }

        ${className}
      `}
    />
  );
};

export default GradientBorder;