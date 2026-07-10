import React from "react";

const SectionHeading = ({
  badge,
  title,
  highlight,
  subtitle,
  align = "center",
  dark = false,
}) => {
  const alignment =
    align === "left"
      ? "text-left items-start"
      : "text-center items-center";
      const badgeClasses = dark
  ? "bg-white/10 border border-white/20 text-[#F4D06F]"
  : "bg-blue-50 border border-blue-100 text-blue-700";

const titleClasses = dark
  ? "text-white"
  : "text-slate-900";

const highlightClasses = dark
  ? "text-[#F4D06F]"
  : "text-blue-700";

const subtitleClasses = dark
  ? "text-blue-100"
  : "text-slate-500";

  return (
    <div className={`flex flex-col ${alignment} w-full mb-12`}>

      {badge && (
        <span
         className={`
            inline-flex
            items-center
            rounded-full
            px-4
            py-2
            text-xs
            sm:text-sm
            font-semibold
            uppercase
            tracking-wider
            ${badgeClasses}
          `}
        >
          {badge}
        </span>
      )}

      <h2
       className={`
            mt-5
            text-3xl
            sm:text-4xl
            lg:text-6xl
            font-bold
            leading-[1.1]
            ${titleClasses}
          `}
      >
        {title}

        {highlight && (
        <span className={`block mt-3 ${highlightClasses}`}>
            {highlight}
          </span>
        )}
      </h2>

      {subtitle && (
        <p
         className={`
                mt-5
                max-w-3xl
                text-sm
                sm:text-base
                lg:text-lg
                leading-7
                ${subtitleClasses}
              `}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;