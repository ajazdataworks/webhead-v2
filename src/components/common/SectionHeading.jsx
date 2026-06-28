import React from "react";

const SectionHeading = ({
  badge,
  title,
  highlight,
  subtitle,
  align = "center",
}) => {
  const alignment =
    align === "left"
      ? "text-left items-start"
      : "text-center items-center";

  return (
    <div className={`flex flex-col ${alignment} w-full mb-12`}>

      {badge && (
        <span
          className="
            inline-flex
            items-center
            rounded-full
            bg-blue-50
            px-4
            py-2
            text-xs
            sm:text-sm
            font-semibold
            uppercase
            tracking-wider
            text-blue-700
            border
            border-blue-100
          "
        >
          {badge}
        </span>
      )}

      <h2
        className="
          mt-5
          text-3xl
          sm:text-4xl
          lg:text-6xl
          font-bold
          leading-[1.1]
          text-slate-900
        "
      >
        {title}

        {highlight && (
         <span className="block mt-3 text-blue-700">
            {highlight}
          </span>
        )}
      </h2>

      {subtitle && (
        <p
          className="
            mt-5
            max-w-3xl
            text-sm
            sm:text-base
            lg:text-lg
            leading-7
            text-slate-500
          "
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;