import React from "react";

const PrimaryButton = ({
  children,
  type = "button",
  onClick,
  href,
  target = "_self",
  className = "",
  disabled = false,
}) => {
  const baseClasses = `
    inline-flex
    items-center
    justify-center
    rounded-xl
    bg-blue-700
    px-6
    py-3
    text-sm
    sm:text-base
    font-semibold
    text-white
    shadow-lg
    transition-all
    duration-300
    hover:bg-blue-800
    hover:-translate-y-1
    hover:shadow-xl
    focus:outline-none
    focus:ring-4
    focus:ring-blue-200
    disabled:cursor-not-allowed
    disabled:opacity-60
    ${className}
  `;

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
        className={baseClasses}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
    >
      {children}
    </button>
  );
};

export default PrimaryButton;