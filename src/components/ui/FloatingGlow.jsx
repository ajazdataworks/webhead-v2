const FloatingGlow = ({
  color = "blue",
  size = "lg",
  position = "",
}) => {
  const colors = {
    blue: "bg-blue-200/20",
    gold: "bg-[#C8A44D]/15",
    navy: "bg-slate-800/10",
  };

  const sizes = {
    sm: "h-40 w-40",
    md: "h-64 w-64",
    lg: "h-96 w-96",
    xl: "h-[32rem] w-[32rem]",
  };

  return (
    <div
      className={`
        absolute
        rounded-full
        blur-[140px]
        ${colors[color]}
        ${sizes[size]}
        ${position}
      `}
    />
  );
};

export default FloatingGlow;