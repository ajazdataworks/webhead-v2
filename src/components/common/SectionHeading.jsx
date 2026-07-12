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

  /* Theme */

  const badgeClasses = dark
    ? `
      bg-white/10
      backdrop-blur-md
      border
      border-white/20
      text-[#F4D06F]
      shadow-lg
      shadow-blue-900/20
    `
    : `
      bg-blue-50
      border
      border-blue-100
      text-blue-700
    `;

  const titleClasses = dark
    ? "text-white"
    : "text-slate-900";

  const highlightClasses = dark
    ? `
      text-[#F4D06F]
      drop-shadow-[0_0_18px_rgba(244,208,111,.18)]
    `
    : "text-blue-700";

   const darkTitleClasses = dark
  ? "text-[#F4D06F]"
  : "text-slate-900";

  const subtitleClasses = dark
    ? "text-blue-100/90"
    : "text-slate-500";

  return (
    <div
      className={`flex flex-col ${alignment} w-full mb-12`}
    >
      {/* Badge */}

      {badge && (
        <span
          className={`
            inline-flex
            max-w-fit
            items-center
            rounded-full
            px-5
            py-2.5
            text-[11px]
            sm:text-xs
            font-semibold
            uppercase
            tracking-[0.18em]
            ${badgeClasses}
          `}
        >
          {badge}
        </span>
      )}

      {/* Title */}

     <h2
  style={{
    color: "red",
    fontSize: "80px",
    border: "5px solid yellow",
  }}
       className={`
  mt-6
  text-4xl
  sm:text-5xl
  lg:text-7xl
  font-black
  leading-[1.05]
  tracking-[-0.04em]
  ${darkTitleClasses}
`}
      >
        {title}

        {highlight && (
          <span
            className={`
              mt-3
              block
              ${highlightClasses}
            `}
          >
            {highlight}
          </span>
        )}
      </h2>

      {/* Subtitle */}

      {subtitle && (
        <p
          className={`
            mt-7
            max-w-3xl
            text-base
            lg:text-xl
            leading-9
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