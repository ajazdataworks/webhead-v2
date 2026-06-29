const backgrounds = {
  white: "bg-white",

  light: "bg-gradient-to-br from-slate-50 via-white to-blue-50/20",

  dark: "bg-[#0F172A] text-white",

  blue: "bg-blue-50",

  transparent: "",
};

const spacing = {
  sm: "py-16",

  md: "py-20",

  lg: "py-24",

  xl: "py-32",
};

const Section = ({
  children,
  background = "white",
  size = "lg",
  className = "",
}) => {
  return (
    <section
      className={`
        relative
        overflow-hidden

        ${backgrounds[background]}

        ${spacing[size]}

        ${className}
      `}
    >
      {children}
    </section>
  );
};

export default Section;