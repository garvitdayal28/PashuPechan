import React from "react";

const Card = ({
  title,
  children,
  className = "",
  compact = false,
  fitContent = false,
}) => {
  return (
    <div
      className={`bg-white rounded-lg sm:rounded-xl shadow-lg overflow-hidden w-full ${
        fitContent ? "h-fit" : "h-full"
      } ${className}`}
    >
      {title && (
        <div
          className={`px-3 sm:px-6 ${
            compact ? "py-2 sm:py-3" : "py-2 sm:py-4"
          } bg-[#9C7F60] text-white`}
        >
          <h3 className="text-base sm:text-lg font-bold m-0">{title}</h3>
        </div>
      )}
      <div className={`${compact ? "p-2 sm:p-4" : "p-3 sm:p-6"}`}>
        {children}
      </div>
    </div>
  );
};

export default Card;
